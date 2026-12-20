/* Regression for the demo model and serverless template rendering. Not MVP UAT. */
'use strict';
const assert=require('node:assert/strict'), BA=require('../docs/prototype/domain.js'), vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const fresh=()=>BA.seed();
let s,passed=0;
const get=(arr,id)=>arr.find(x=>x.id===id);
const tx=(role,action,p)=>{const r=BA.transact(s,role,action,p);s=r.state;return r.result};
function blocked(role,action,p){const before=JSON.stringify(s);assert.throws(()=>BA.transact(s,role,action,p));assert.equal(JSON.stringify(s),before)}
function test(name,fn){s=fresh();fn();assert(BA.validate(s));console.log('PASS',name);passed++}
function newReturn(invoice,type,qty=1,replacement=[]){return tx('DT','createReturn',{invoice,type,items:[{line:'L1',qty}],replacement,reason:'Thử nghiệp vụ',date:BA.DAY})}
function inspectAndSend(id,n,good=n){tx('KHO','inspect',{id,items:[{line:'L1',good,bad:n-good}]});tx('DT','sendReturn',{id})}
test('P01 Allocation E-01 and zero product',()=>{
 const v=BA.priceLines(s,[{sku:'ST-A',qty:2,promo:true},{sku:'BN-B',qty:1}],10001);
 assert.equal(v.A,289999);assert.deepEqual(v.lines.map(l=>l.discount),[6001,4000]);assert.deepEqual(v.lines[0].units,[87000,86999]);
 assert.equal(BA.priceLines(s,[{sku:'ZERO',qty:1}],0).A,0);assert.throws(()=>BA.priceLines(s,[{sku:'ZERO',qty:1}],10001))
});
test('P02 Sale hold → verify cash → fulfill → delivery; role and repeat guards',()=>{
 const v=get(s.products,'ST-A'),b=v.b,r=v.r;
 const id=tx('TN','saveSale',{lines:[{sku:'ST-A',qty:2}],discount:0,method:'Tiền mặt'});
 assert.equal(get(s.products,'ST-A').b,b);assert.equal(get(s.products,'ST-A').r,r);
 tx('TN','holdSale',{id,lines:[{sku:'ST-A',qty:2}],discount:0,method:'Tiền mặt'});
 assert.equal(get(s.products,'ST-A').r,r+2);
 blocked('TN','finishSale',{id});blocked('QL','salePay',{id});
 tx('TN','salePay',{id,result:'correct',amount:300000,change:100000,ref:'TC-SALE-01'});
 tx('TN','finishSale',{id});assert.equal(get(s.products,'ST-A').b,b-2);assert.equal(get(s.products,'ST-A').r,r);
 blocked('TN','finishSale',{id});blocked('TN','cancelSale',{id,reason:'Không hợp lệ'});
 tx('KHO','handSale',{id});assert.equal(get(s.products,'ST-A').b,b-2);assert.equal(get(s.invoices,id).delivery,'done')
});
test('P03 Stock insufficiency and unknown collection blocks',()=>{
 const id=tx('TN','holdSale',{lines:[{sku:'BN-80',qty:8}],discount:0,method:'Chuyển khoản'});
 blocked('TN','holdSale',{lines:[{sku:'BN-80',qty:1}],discount:0,method:'Tiền mặt'});
 tx('TN','salePay',{id,result:'unknown'});
 blocked('TN','salePay',{id,result:'correct',amount:640000,ref:'X'});blocked('TN','cancelSale',{id,reason:'Thử'});
 tx('KT','resolveSale',{id,result:'none',reason:'Chưa thu chắc chắn'});
 tx('TN','cancelSale',{id,reason:'Hủy mẫu'});
 assert.equal(get(s.products,'BN-80').r,0);assert.equal(get(s.invoices,id).status,'cancelled')
});
test('P04 Return E-01 position, Q, consume and nonrepeat',()=>{
 const b=get(s.products,'ST-A').b,u=get(s.products,'ST-A').u;
 const id=newReturn('HD-E01','tra');
 tx('KHO','inspect',{id,items:[{line:'L1',good:1,bad:0}]});assert.equal(BA.qFor(s,'ST-A'),1);assert.equal(get(s.products,'ST-A').b,b);
 tx('DT','sendReturn',{id});assert.equal(get(s.returns,id).c,87000);
 tx('DT','acceptReturn',{id});assert.equal(BA.qFor(s,'ST-A'),0);assert.equal(get(s.products,'ST-A').b,b+1);assert.equal(get(s.products,'ST-A').u,u);
 const id2=newReturn('HD-E01','tra');inspectAndSend(id2,1);
 assert.equal(get(s.returns,id2).c,86999);blocked('DT','createReturn',{invoice:'HD-E01',type:'tra',items:[{line:'L1',qty:1}],reason:'Thử',date:BA.DAY});
 blocked('DT','acceptReturn',{id});assert(s.obligations.some(o=>o.source===id&&o.n===87000))
});
test('P05 Reject/return Q without receiving into shop stock',()=>{
 const b=get(s.products,'ST-A').b;const id=newReturn('HD-DOI','doi',1,[{sku:'BN-80',qty:1}]);inspectAndSend(id,1,0);
 assert.equal(get(s.returns,id).status,'approval');assert.equal(BA.qFor(s,'ST-A'),1);assert.equal(get(s.products,'BN-80').r,1);
 tx('QL','approveReturn',{id,decision:'deny',reason:'Không đạt chính sách'});
 assert.equal(get(s.products,'BN-80').r,0);assert.equal(BA.qFor(s,'ST-A'),1);
 tx('KHO','handReturn',{id});assert.equal(BA.qFor(s,'ST-A'),0);assert.equal(get(s.products,'ST-A').b,b);assert.equal(get(s.returns,id).status,'rejected')
});
test('P06 Exchange higher, topup guard and inherited payment',()=>{
 const id=newReturn('HD-DOI','doi',1,[{sku:'BN-120',qty:1}]);inspectAndSend(id,1);
 let r=get(s.returns,id);assert.deepEqual([r.c,r.s,r.k,r.t,r.f],[100000,120000,100000,20000,0]);
 blocked('DT','acceptReturn',{id});tx('TN','payTopup',{id,result:'correct',amount:20000,ref:'T-01'});
 tx('DT','acceptReturn',{id});r=get(s.returns,id);const v=get(s.invoices,r.newInvoice);
 assert.equal(v.A,120000);assert.equal(v.paid,20000);assert.equal(v.credit,100000);assert.equal(v.method,'Chuyển khoản');assert(!s.obligations.some(o=>o.source===id));
 tx('KHO','handReturn',{id});assert.equal(get(s.returns,id).status,'done');assert.equal(get(s.invoices,v.id).delivery,'done')
});
test('P07 Exchange cheaper, new source, refund gated by handover',()=>{
 const id=newReturn('HD-DOI','doi',1,[{sku:'BN-80',qty:1}]);inspectAndSend(id,1);tx('DT','acceptReturn',{id});
 let r=get(s.returns,id),o=s.obligations.find(x=>x.source===id);assert.equal(o.n,20000);blocked('KT','preparePayout',{id:o.id,amount:20000});
 tx('KHO','handReturn',{id});tx('KT','preparePayout',{id:o.id,amount:20000});tx('KT','resultPayout',{id:o.id,result:'correct',actual:20000,ref:'CHI-01',reason:'Chứng từ mẫu đúng'});
 assert.equal(get(s.returns,id).status,'done');
 const next=newReturn(r.newInvoice,'tra');inspectAndSend(next,1);assert.equal(get(s.returns,next).c,80000)
});
test('P08 Approval, threshold and revision',()=>{
 let r=s.returns.find(x=>x.invoice==='HD-DUYET');assert.equal(r.status,'approval');assert.equal(r.f,2500000);blocked('DT','approveReturn',{id:r.id,decision:'approve',reason:'Không'});
 tx('QL','approveReturn',{id:r.id,decision:'approve',reason:'Giấy thay thế'});tx('DT','acceptReturn',{id:r.id});
 assert.equal(s.obligations.find(o=>o.source===r.id).n,2500000);
 const id=newReturn('HD-DOI','doi',1,[{sku:'BN-80',qty:1}]);inspectAndSend(id,1,0);tx('QL','approveReturn',{id,decision:'approve',reason:'Hàng lỗi có căn cứ'});
 tx('DT','reviseReturn',{id,replacement:[{sku:'BN-120',qty:1}],discount:0});
 assert.equal(get(s.returns,id).version,2);assert.equal(get(s.returns,id).status,'approval');assert.equal(get(s.products,'BN-80').r,0);assert.equal(get(s.products,'BN-120').r,1)
});
test('P09 Refund partial/unknown/fail/retry and proof duplicate',()=>{
 const id=s.obligations[0].id;
 tx('KT','preparePayout',{id,amount:200000});tx('KT','resultPayout',{id,result:'unknown',reason:'Chưa có chứng từ'});
 blocked('KT','preparePayout',{id,amount:100000});
 tx('KT','resultPayout',{id,result:'correct',actual:200000,ref:'CHI-200',reason:'Đã xác minh'});
 assert.deepEqual([get(s.obligations,id).p,get(s.obligations,id).h],[200000,0]);
 blocked('KT','preparePayout',{id,amount:150000});tx('KT','preparePayout',{id,amount:100000});
 tx('KT','resultPayout',{id,result:'failed',reason:'Chắc chắn chưa chi'});
 tx('KT','preparePayout',{id,amount:100000});blocked('KT','resultPayout',{id,result:'correct',actual:100000,ref:'CHI-200',reason:'Trùng'});
 tx('KT','resultPayout',{id,result:'correct',actual:100000,ref:'CHI-100',reason:'Đã xác minh'});
 assert.equal(get(s.obligations,id).p,300000);assert.equal(get(s.returns,get(s.obligations,id).source).status,'done')
});
test('P10 Mismatch records actual separately from P',()=>{
 const id=s.obligations[0].id;tx('KT','preparePayout',{id,amount:200000});tx('KT','resultPayout',{id,result:'mismatch',actual:210000,ref:'CHI-LECH',reason:'Sai số'});
 let o=get(s.obligations,id);assert.deepEqual([o.p,o.h,BA.report(s).out],[0,200000,210000]);blocked('KT','preparePayout',{id,amount:100000});
 tx('KT','resolveMismatch',{id,valid:200000,reason:'Căn cứ đã xử lý khoản lệch ngoài MVP'});
 o=get(s.obligations,id);assert.deepEqual([o.p,o.h,BA.report(s).out],[200000,0,210000])
});
test('P11 Cancel paid sale obligations from actual amount',()=>{
 const id=tx('TN','holdSale',{lines:[{sku:'ST-A',qty:5}],discount:0,method:'Chuyển khoản'});
 tx('TN','salePay',{id,result:'correct',amount:550000,ref:'THU-550'});tx('KT','resolveSale',{id,result:'cancel',reason:'Thu lệch đã xác minh'});
 assert.equal(get(s.invoices,id).status,'cancel_approval');tx('QL','approveCancel',{id,kind:'ban-huy',reason:'Đồng ý hoàn thực thu'});
 const o=s.obligations.find(z=>z.source===id);assert.equal(o.n,550000);assert.equal(get(s.invoices,id).status,'cancel_refund');
 tx('KT','preparePayout',{id:o.id,amount:550000});tx('KT','resultPayout',{id:o.id,result:'correct',actual:550000,ref:'CHI-550',reason:'Đã xác minh'});
 assert.equal(get(s.invoices,id).status,'cancelled')
});
test('P12 Cancel exchange with actual T and Q handover',()=>{
 const id=newReturn('HD-DOI','doi',1,[{sku:'BN-120',qty:1}]);inspectAndSend(id,1);tx('TN','payTopup',{id,result:'correct',amount:20000,ref:'T-HUY'});
 tx('DT','cancelReturn',{id,reason:'Khách không tiếp tục'});tx('QL','approveCancel',{id,kind:'huy-doi',reason:'Hoàn thực thu'});
 let o=s.obligations.find(x=>x.source===id);assert.equal(o.n,20000);assert.equal(BA.qFor(s,'ST-A'),1);blocked('KT','preparePayout',{id:o.id,amount:20000});
 tx('KHO','handReturn',{id});tx('KT','preparePayout',{id:o.id,amount:20000});tx('KT','resultPayout',{id:o.id,result:'correct',actual:20000,ref:'CHI-T',reason:'Đã xác minh'});
 assert.equal(get(s.returns,id).status,'cancelled');assert.equal(BA.qFor(s,'ST-A'),0)
});
test('P13 Stock request approval and guard, intake U',()=>{
 const a=tx('KHO','proposeAdjust',{sku:'BN-80',db:-8,du:0,reason:'Kiểm kê'});blocked('KHO','applyAdjust',{id:a});
 tx('QL','decideAdjust',{id:a,decision:'approve',reason:'Duyệt'});
 tx('TN','holdSale',{lines:[{sku:'BN-80',qty:1}],discount:0,method:'Tiền mặt'});blocked('KHO','applyAdjust',{id:a});
 const b=get(s.products,'ST-A').b,u=get(s.products,'ST-A').u;tx('KHO','receive',{sku:'ST-A',qty:2,group:'u',reason:'Hàng lỗi'});
 assert.deepEqual([get(s.products,'ST-A').b,get(s.products,'ST-A').u],[b,u+2])
});
test('P14 Catalog change preserves historic invoice, scope & customer privacy',()=>{
 const old=get(s.invoices,'HD-E01').A;blocked('TN','productSave',{id:'ST-A',edit:true,name:'Sổ',price:200000,group:'Mẫu',active:true});
 tx('QL','productSave',{id:'ST-A',edit:true,name:'Sổ tay',price:110000,promo:10000,group:'Văn phòng phẩm',active:true});
 assert.equal(get(s.invoices,'HD-E01').A,old);assert.equal(BA.priceLines(s,[{sku:'ST-A',qty:1}],0).A,110000);
 blocked('KHO','saveCustomer',{name:'Khách giả',consent:true});tx('QL','hideCustomer',{id:'KH-GIA01'});assert.equal(get(s.customers,'KH-GIA01').contact,'')
});
test('P15 Reports separate returned values, actual cash and debt',()=>{
 const base=BA.report(s);assert.deepEqual([base.sale,base.returned,base.net,base.income,base.debt],[3189999,300000,2889999,3189999,300000]);
 const id=s.obligations[0].id;tx('KT','preparePayout',{id,amount:300000});tx('KT','resultPayout',{id,result:'correct',actual:300000,ref:'CHI-ALL',reason:'Đã xác minh'});
 const after=BA.report(s);assert.equal(after.net,base.net);assert.equal(after.out,300000);assert.equal(after.debt,0)
});
test('P16 Role rights and shift issue preserve hold',()=>{
 const b=get(s.products,'TUI-A').r;const id=tx('QL','roleRequest',{person:'TN-A',target:'DT',reason:'Thử có căn cứ'});
 blocked('QL','applyRole',{id});tx('QT','applyRole',{id});assert(get(s.staff,'TN-A').roles.includes('DT'));
 tx('TN','issue',{source:s.invoices.find(x=>x.status==='recon').id,reason:'Thu chưa rõ',assignee:'KT-A'});
 assert.equal(get(s.products,'TUI-A').r,b);assert.equal(s.issues.length,1)
});
test('P17 Zero-value sale and equal-value exchange',()=>{
 const id=tx('TN','holdSale',{lines:[{sku:'ZERO',qty:1}],discount:0,method:'Chuyển khoản'});
 const n=s.cash.length;tx('TN','salePay',{id});tx('TN','finishSale',{id});tx('KHO','handSale',{id});assert.equal(s.cash.length,n);
 const d=newReturn('HD-DOI','doi',1,[{sku:'ST-A',qty:1}]);inspectAndSend(d,1);tx('DT','acceptReturn',{id:d});
 assert(!s.obligations.some(o=>o.source===d));tx('KHO','handReturn',{id:d});assert.equal(get(s.returns,d).status,'done')
});
// Phase 09 — issues found in end-to-end trace review. These are model tests, not TC/UAT execution.
test('P18 Revision changes replacement only, preserves locked E-01 position',()=>{
 const a=newReturn('HD-E01','tra');inspectAndSend(a,1);
 const b=newReturn('HD-E01','doi',1,[{sku:'BN-80',qty:1}]);inspectAndSend(b,1);
 assert.equal(get(s.returns,b).c,86999);assert.deepEqual(get(s.returns,b).items[0].positions,[1]);
 tx('DT','cancelReturn',{id:a,reason:'Khách đổi ý'}); // Position 1 becomes free.
 tx('DT','reviseReturn',{id:b,replacement:[{sku:'BN-120',qty:1}],discount:0});
 const d=get(s.returns,b);assert.deepEqual(d.items[0].positions,[1]);assert.deepEqual([d.c,d.s,d.k,d.t,d.f],[86999,120000,86999,33001,0]);
 assert.equal(d.version,2);assert.equal(BA.remaining(s,'HD-E01',get(s.invoices,'HD-E01').lines[0])[0].pos,0);
});
test('P19 Recent sale and accepted return update customer last transaction',()=>{
 const v=tx('TN','holdSale',{lines:[{sku:'BN-80',qty:1}],method:'Tiền mặt',customer:'KH-GIA01'});
 assert.equal(get(s.customers,'KH-GIA01').last,'2025-12-19');
 tx('TN','salePay',{id:v,result:'correct',amount:80000,change:0,ref:'KH-SALE-TEST'});
 tx('TN','finishSale',{id:v});assert.equal(get(s.customers,'KH-GIA01').last,BA.DAY);
 blocked('QL','hideCustomer',{id:'KH-GIA01'});
 // Independent old customer / source fixture; a return is also a transaction.
 s.customers.push({id:'KH-R-FIX',name:'Khách mẫu',contact:'Mẫu',last:'2025-12-19',hidden:false});
 get(s.invoices,'HD-E01').customer='KH-R-FIX';
 const d=newReturn('HD-E01','tra');inspectAndSend(d,1);tx('DT','acceptReturn',{id:d});
 assert.equal(get(s.customers,'KH-R-FIX').last,BA.DAY);blocked('QL','hideCustomer',{id:'KH-R-FIX'});
});
test('P20 Cancellation reason retained for both sources and known mismatch',()=>{
 const v=tx('TN','holdSale',{lines:[{sku:'BN-80',qty:1}],method:'Tiền mặt'});
 tx('TN','cancelSale',{id:v,reason:'Khách không mua mẫu'});
 assert(s.audit.some(a=>a.source===v&&a.detail.includes('Khách không mua mẫu')));
 const d=newReturn('HD-E01','tra');tx('DT','cancelReturn',{id:d,reason:'Khách không trả mẫu'});
 assert(s.audit.some(a=>a.source===d&&a.detail.includes('Khách không trả mẫu')));
 const m=tx('TN','holdSale',{lines:[{sku:'BN-80',qty:1}],method:'Chuyển khoản'});
 tx('TN','salePay',{id:m,result:'correct',amount:81000,ref:'THU-LECH-P20'});
 tx('KT','resolveSale',{id:m,result:'cancel',reason:'Đã xác minh lệch mẫu'});
 assert(s.audit.some(a=>a.source===m&&a.detail.includes('Đã xác minh lệch mẫu')));
});
test('P21 Revision crosses strict refund approval threshold',()=>{
 const v=tx('TN','holdSale',{lines:[{sku:'VIP-A',qty:1}],method:'Tiền mặt'});
 tx('TN','salePay',{id:v,result:'correct',amount:2500000,change:0,ref:'THU-P21'});
 tx('TN','finishSale',{id:v});tx('KHO','handSale',{id:v});
 const d=newReturn(v,'doi',1,[{sku:'ST-A',qty:5}]);inspectAndSend(d,1);
 assert.equal(get(s.returns,d).f,2000000);assert.equal(get(s.returns,d).status,'ready');
 tx('DT','reviseReturn',{id:d,replacement:[{sku:'ST-A',qty:4}],discount:0});
 assert.equal(get(s.returns,d).f,2100000);assert.equal(get(s.returns,d).status,'approval');
 blocked('DT','acceptReturn',{id:d});
});
// Render templates in a minimal DOM harness to detect JS exceptions and check role routing.
// This cannot certify browser layout, focus, event dispatch, or accessibility.
const nodes={app:{innerHTML:''},modal:{open:false,showModal(){this.open=true},close(){this.open=false}},'modal-content':{innerHTML:''},toast:{innerHTML:''}};
const issues=[];
const context=vm.createContext({BA,console:{error:x=>issues.push(String(x)),log:console.log},localStorage:{getItem:()=>null,setItem(){}},sessionStorage:{getItem:()=>null,setItem(){}},document:{getElementById:i=>nodes[i]||{focus(){}},addEventListener(){},querySelector:()=>({addEventListener(){}})},location:{hash:''},window:{addEventListener(){},scrollTo(){}},setTimeout:()=>0,clearTimeout(){},HTMLFormElement:function(){}});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../docs/prototype/app.js'),'utf8'),context);
const matrix={QL:['home','invoices','returns','approvals','refunds','catalog','inventory','customers','reports','shift','staff','audit'],TN:['home','sales','invoices','returns','catalog','inventory','customers','shift'],DT:['home','invoices','returns','new-return','catalog','inventory','customers','shift'],KHO:['home','invoices','returns','catalog','inventory','shift'],KT:['home','invoices','returns','refunds','reports','shift','audit'],QT:['home','staff','audit']};
let renders=0;
for(const [r,paths] of Object.entries(matrix)){
 for(const p of paths){vm.runInContext('role='+JSON.stringify(r)+';location.hash='+JSON.stringify('#'+p)+';sale=null;newR=null;render()',context);assert(nodes.app.innerHTML.includes('<h1>'));assert(!nodes.app.innerHTML.includes('Không thể hiển thị màn hình'),r+' '+p);renders++}
 for(const t of ['invoice','return','refund']){
  const allowed=paths.includes(({invoice:'invoices',return:'returns',refund:'refunds'})[t]);if(!allowed)continue;
  vm.runInContext("location.hash='#"+t+":'+state."+({invoice:'invoices',return:'returns',refund:'obligations'})[t]+"[0].id;render()",context);
  assert(!nodes.app.innerHTML.includes('Không thể hiển thị màn hình'));renders++;
 }
}
vm.runInContext("role='KHO';location.hash='#invoice:'+state.invoices[0].id;render()",context);
assert(!nodes.app.innerHTML.includes('Tiền đã xác minh'));
assert(!nodes.app.innerHTML.includes('Phân bổ từng vị trí'));
vm.runInContext("role='QT';location.hash='#refunds';render()",context);assert.equal(context.location.hash,'home');
vm.runInContext("role='DT';location.hash='#new-return';makeReturn('HD-E01');newR.type='doi';newR.items={L1:1};newR.replacement=[{sku:'ZERO',qty:1}];newR.discount=10001;render()",context);
assert(nodes.app.innerHTML.includes('Giảm giá vượt giá trị hàng'));assert(/data-action="create-return"[^>]* disabled/.test(nodes.app.innerHTML));
console.log('PASS invalid replacement estimate displays error and disables submit (markup only).');
assert.equal(issues.length,0,JSON.stringify(issues));
console.log('PASS render '+renders+' màn hình / vai trò trong DOM harness; không kiểm chứng bố cục browser.');
console.log('TOTAL '+passed+' model checks; prototype simulation only, not MVP tests.');
