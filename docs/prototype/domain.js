/* Phase 08 — business simulation only. No server, authentication or payment integration. */
(function(root, factory) {
  const api=factory(); if(typeof module==='object'&&module.exports) module.exports=api; else root.BA=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const NOW='2026-12-20T10:30:00+07:00', DAY='2026-12-20';
const roles={QL:'Quản lý cửa hàng',TN:'Thu ngân',DT:'Nhân viên đổi trả',KHO:'Nhân viên kho',KT:'Kế toán',QT:'Quản trị viên'};
const statuses={draft:'Nháp / Đang kiểm tra',wait:'Chờ thanh toán',paid:'Đã xác minh thu',recon:'Chờ đối soát thu',complete:'Hoàn tất',approval:'Chờ duyệt',ready:'Đủ điều kiện',accepted:'Đã chấp nhận · Chờ hoàn/bàn giao',done:'Hoàn tất',rejected:'Từ chối',cancel_approval:'Chờ duyệt hủy',cancel_refund:'Chờ hoàn do hủy',cancelling:'Chờ trả hàng khách',cancelled:'Đã hủy',prepared:'Đã chuẩn bị',unknown:'Chưa rõ',success:'Thành công đúng',failed:'Thất bại chắc chắn',mismatch:'Sai lệch',resolved:'Đã xử lý có căn cứ',open:'Mở',partial:'Hoàn một phần',approved:'Đã duyệt',denied:'Từ chối',applied:'Đã thực hiện'};
const copy=x=>JSON.parse(JSON.stringify(x));
const fail=msg=>{throw new Error(msg)};
const assert=(v,msg)=>{if(!v)fail(msg)};
const int=(x,min=0)=>{const n=Number(x);assert(Number.isSafeInteger(n)&&n>=min,'Vui lòng nhập số nguyên hợp lệ.');return n};
const signed=x=>{const n=Number(x);assert(Number.isSafeInteger(n),'Số lượng điều chỉnh phải là số nguyên.');return n};
const text=(v,msg='Vui lòng nhập căn cứ hoặc lý do.')=>{const s=String(v??'').trim();assert(s.length>0&&s.length<=200,msg);return s};
const must=(r,...allowed)=>assert(allowed.includes(r),'Bạn không có quyền thực hiện thao tác này.');
function by(list,id){const v=list.find(x=>x.id===id);assert(v,'Không tìm thấy hồ sơ.');return v}
function id(s,p){s.seq++;return p+'-'+String(s.seq).padStart(4,'0')}
function sku(s,k){return by(s.products,k)}
const rowQty=l=>l.qty;
function event(s,role,source,action,detail){s.audit.unshift({id:id(s,'NK'),at:NOW,role,source,action,detail});}
function movement(s,role,k,source,db,dr,du,detail){
 const p=sku(s,k);p.b+=db;p.r+=dr;p.u+=du;
 assert(p.b>=0&&p.r>=0&&p.u>=0&&p.r<=p.b,'Tồn sau thao tác không hợp lệ.');
 s.moves.unshift({id:id(s,'K'),at:NOW,sku:k,source,db,dr,du,b:p.b,r:p.r,u:p.u,detail,role});
}
function priceLines(s,raw,discount=0,canInactive=false){
 assert(Array.isArray(raw)&&raw.length,'Chọn ít nhất một sản phẩm.');
 const seen=new Set();
 let rows=raw.map((l,i)=>{const p=sku(s,l.sku),q=int(l.qty,1);assert(q<=1000,'Số lượng demo tối đa 1.000 mỗi dòng.');assert(!seen.has(p.id),'Gộp số lượng SKU trùng.');seen.add(p.id);
   assert(p.active||canInactive,'Sản phẩm đã ngừng bán.');
   const g=q*p.price-(l.promo?Math.min(q*p.price,q*(p.promo||0)):0);
   return {id:'L'+(i+1),sku:p.id,name:p.name,qty:q,unit:p.price,promo:!!l.promo,g,discount:0,a:g,units:[]};
 });
 const G=rows.reduce((n,l)=>n+l.g,0); const D=int(discount);assert(Number.isSafeInteger(G)&&G<=100000000000,'Giá trị vượt giới hạn dữ liệu demo.');
 assert([0,10001].includes(D),'Chỉ dùng mức giảm hóa đơn đã cấu hình (0 hoặc 10.001 ₫).');
 assert(D<=G,'Giảm giá vượt giá trị hàng.');
 if(G && D){const order=rows.map((l,i)=>({i,rem:D*l.g%G})).sort((a,b)=>b.rem-a.rem||a.i-b.i);
   rows.forEach(l=>l.discount=Math.floor(D*l.g/G));
   let left=D-rows.reduce((a,l)=>a+l.discount,0); for(let k=0;k<left;k++)rows[order[k].i].discount++;
 }
 rows.forEach(l=>{l.a=l.g-l.discount;const q=Math.floor(l.a/l.qty),r=l.a%l.qty;l.units=Array.from({length:l.qty},(_,i)=>q+(i<r?1:0))});
 return {lines:rows,G,D,A:G-D};
}
function actualEvent(s,source,kind,amount,method,ref,at=NOW){
 amount=int(amount); if(!amount)return;
 ref=text(ref,'Cần tham chiếu chứng từ mô phỏng.');
 assert(!s.cash.some(e=>e.ref===ref),'Tham chiếu đã ghi nhận. Hãy tra chứng từ trước khi tiếp tục.');
 s.cash.unshift({id:id(s,'TIEN'),source,kind,amount,method,ref,at,verifiedAt:NOW});
}
function activeHold(s,k,ignore){
 return s.invoices.filter(v=>v.id!==ignore&&v.hold).flatMap(v=>v.lines).filter(l=>l.sku===k).reduce((a,l)=>a+l.qty,0)
   +s.returns.filter(v=>v.id!==ignore&&v.hold).flatMap(v=>v.replacement).filter(l=>l.sku===k).reduce((a,l)=>a+l.qty,0);
}
function setHold(s,role,source,lines,delta){lines.forEach(l=>movement(s,role,l.sku,source,0,delta*l.qty,0,delta>0?'Giữ tồn':'Giải phóng giữ tồn'))}
function checkStock(s,lines,ignore){lines.forEach(l=>assert(sku(s,l.sku).active&&sku(s,l.sku).b-activeHold(s,l.sku,ignore)>=l.qty,'Tồn khả dụng không đủ cho '+l.name+'.'))}
function sourceMethod(s,r){return by(s.invoices,r.invoice).method}
function touchCustomer(s,customer){if(customer){const c=by(s.customers,customer);if(!c.last||c.last<DAY)c.last=DAY}}
const sourceDone=s=>s==='accepted'||s==='done';
const reserved=s=>['approval','ready','recon','accepted','done'].includes(s);
function remaining(s,invoice,line,ignore){
 const blocked=new Set();s.returns.filter(r=>r.id!==ignore&&r.invoice===invoice&&reserved(r.status)).forEach(r=>r.items.filter(i=>i.line===line.id).forEach(i=>i.positions.forEach(p=>blocked.add(p))));
 return line.units.map((value,pos)=>({pos,value})).filter(x=>!blocked.has(x.pos));
}
function qFor(s,k){return s.returns.filter(r=>!sourceDone(r.status)&&!r.returned).reduce((n,r)=>n+r.items.filter(i=>i.sku===k).reduce((z,i)=>z+(i.received||0),0),0)}
function xFor(s,r){return r.f+s.returns.filter(v=>v.id!==r.id&&v.invoice===r.invoice&&reserved(v.status)).reduce((n,v)=>n+v.f,0)}
function daysFrom(d){return Date.parse(d.slice(0,10)+'T00:00:00+07:00')}
function reasons(s,r){
 const inv=by(s.invoices,r.invoice), a=[];
 if(daysFrom(r.date)-daysFrom(inv.at)>=8*86400000)a.push('Ngoài hạn D+7');
 if(r.missing)a.push('Mất chứng từ giấy · có căn cứ thay thế');
 if(r.items.some(i=>i.bad>0||sku(s,i.sku).restricted))a.push('Hàng/nhóm cần xem xét ngoại lệ');
 return a;
}
function requires(s,r){return reasons(s,r).length>0||(r.f>0&&xFor(s,r)>2000000)}
function refreshApprovals(s,invoice){
 s.returns.filter(r=>r.invoice===invoice&&['ready','approval'].includes(r.status)).forEach(r=>{
  r.x=xFor(s,r);
  if(requires(s,r)&&(!r.approved||r.approved.version!==r.version||(r.f>0&&r.x>2000000&&r.approved.x<=2000000))){r.approved=null;r.status='approval'}
  else if(!requires(s,r)&&r.status==='approval'){r.status='ready'}
 });
}
function calculateReturn(s,r,lock=false,preserve=false){
 const inv=by(s.invoices,r.invoice);assert(inv.status==='complete','Chỉ dùng hóa đơn đã hoàn tất.');
 assert(r.items.length,'Chọn hàng trả.');
 r.items.forEach(i=>{
  const l=by(inv.lines,i.line);assert(i.sku===l.sku,'SKU không khớp hóa đơn.');
  const available=remaining(s,inv.id,l,r.id);assert(available.length>=i.qty,'Lượng hoặc vị trí trả không còn đủ.');
  const picked=preserve?i.positions.map(pos=>available.find(z=>z.pos===pos)):available.slice(0,i.qty);
  assert(picked.length===i.qty&&picked.every(Boolean)&&new Set(picked.map(z=>z.pos)).size===i.qty,'Vị trí quyền trả đã giữ không còn hợp lệ.');
  if(lock) i.positions=picked.map(z=>z.pos);
  i.value=picked.reduce((n,z)=>n+z.value,0);
 });
 r.c=r.items.reduce((n,i)=>n+i.value,0);
 r.s=r.type==='doi'?r.replacement.reduce((n,l)=>n+l.a,0):0;
 r.k=Math.min(r.c,r.s);r.t=Math.max(r.s-r.c,0);r.f=Math.max(r.c-r.s,0);
 r.x=xFor(s,r);
}
function lockedC(s,r){const inv=by(s.invoices,r.invoice);return r.items.reduce((n,i)=>n+i.positions.reduce((x,p)=>x+by(inv.lines,i.line).units[p],0),0)}
function obligation(s,source,kind,n,method){
 if(n===0)return null; assert(!s.obligations.some(o=>o.source===source),'Nguồn đã có nghĩa vụ hoàn.');
 const o={id:id(s,'NVH'),source,kind,n,p:0,h:0,method,at:NOW,attempts:[],closedAt:null};s.obligations.unshift(o);return o;
}
function sourceRecord(s,o){return o.kind==='ban-huy'?by(s.invoices,o.source):by(s.returns,o.source)}
function canPay(s,o){const r=sourceRecord(s,o);return o.kind==='ban-huy'?r.delivery!=='pending':o.kind==='huy-doi'?r.returned: r.delivery==='done'}
function openAttempt(o){return o.attempts.find(a=>['prepared','unknown','mismatch'].includes(a.status))}
function oStatus(o){return o.closedAt?'Đã hoàn đủ':openAttempt(o)?'Chờ đối soát':o.p>0?'Hoàn một phần':'Chờ hoàn'}
function finalize(s,o){
 if(o.p===o.n&&o.h===0&&!openAttempt(o)){o.closedAt=o.closedAt||NOW}
 const r=sourceRecord(s,o);
 if(o.closedAt&&canPay(s,o)){if(o.kind==='ban-huy'||o.kind==='huy-doi')r.status='cancelled';else r.status='done'}
}
function tryCloseReturn(s,r){
 if(r.status==='accepted'&&r.delivery==='done'&&(r.f===0||s.obligations.some(o=>o.source===r.id&&o.closedAt)))r.status='done';
 if(r.status==='cancelling'&&r.returned)r.status=r.cancelTarget||'cancelled';
 if(r.status==='cancel_refund'&&r.returned&&s.obligations.some(o=>o.source===r.id&&o.closedAt))r.status='cancelled';
}
const commands={
 saveSale(s,role,p){
  must(role,'TN');const calc=priceLines(s,p.lines,p.discount);assert(['Tiền mặt','Chuyển khoản'].includes(p.method),'Chọn phương thức thanh toán.');
  if(p.customer)by(s.customers,p.customer);
  let v=p.id?by(s.invoices,p.id):null;
  if(v){assert(v.status==='draft','Chỉ sửa nháp; dùng chốt lại nếu đang giữ.');Object.assign(v,calc,{method:p.method,customer:p.customer||'',discount:calc.D})}
  else {v={id:id(s,'HD'),kind:'ban',...calc,discount:calc.D,customer:p.customer||'',method:p.method,owner:'TN',status:'draft',hold:false,paid:0,delivery:'none',at:NOW};s.invoices.unshift(v)}
  event(s,role,v.id,'Lưu nháp','Chưa ghi sổ hoặc doanh số');return v.id;
 },
 holdSale(s,role,p){
  must(role,'TN'); const calc=priceLines(s,p.lines,p.discount);
  let v=p.id?by(s.invoices,p.id):null;
  assert(!v||['draft','wait'].includes(v.status)&&v.paid===0,'Không sửa/chốt khi đã thu hoặc đang đối soát.');
  assert(['Tiền mặt','Chuyển khoản'].includes(p.method),'Chọn phương thức.');if(p.customer)by(s.customers,p.customer);
  checkStock(s,calc.lines,v?.id);
  if(!v){v={id:id(s,'HD'),kind:'ban',owner:'TN',at:NOW,paid:0,delivery:'none',hold:false};s.invoices.unshift(v)}
  if(v.hold)setHold(s,role,v.id,v.lines,-1);
  Object.assign(v,calc,{discount:calc.D,method:p.method,customer:p.customer||'',hold:true,status:'wait'});
  setHold(s,role,v.id,v.lines,1);event(s,role,v.id,'Chốt và giữ tồn','Giá trị '+v.A);return v.id;
 },
 salePay(s,role,p){
  must(role,'TN');const v=by(s.invoices,p.id);assert(v.status==='wait','Không được thu lại hoặc thu khi chưa chốt.');
  if(v.A===0){v.paid=0;v.status='paid';event(s,role,v.id,'Không cần thu','Hóa đơn 0 đồng');return v.id}
  if(p.result==='unknown'){v.status='recon';v.paymentState='unknown';event(s,role,v.id,'Thu chưa rõ','Chặn thu lại, chuyển KT');return v.id}
  const amt=v.method==='Tiền mặt'?int(p.amount)-int(p.change):int(p.amount);
  assert(amt>=0,'Tiền thối vượt tiền nhận.');actualEvent(s,v.id,'thu',amt,v.method,p.ref);v.paid=amt;
  v.status=amt===v.A?'paid':'recon';v.paymentState=amt===v.A?'correct':'mismatch';event(s,role,v.id,'Xác minh thu',String(amt));return v.id;
 },
 resolveSale(s,role,p){
  must(role,'KT');const v=by(s.invoices,p.id);assert(v.status==='recon','Không có khoản thu cần đối soát.');
  text(p.reason);if(v.paymentState==='mismatch'){assert(p.result==='cancel','Số đã xác minh lệch: chuyển hủy, không sửa giá.');return commands.cancelSaleInternal(s,role,v,p.reason)}
  if(p.result==='unknown'){event(s,role,v.id,'Tiếp tục đối soát',p.reason);return v.id}
  const amt=p.result==='none'?0:int(p.amount);
  if(amt)actualEvent(s,v.id,'thu',amt,v.method,p.ref);
  v.paid=amt;v.paymentState=amt===0?'none':amt===v.A?'correct':'mismatch';v.status=amt===v.A?'paid':amt===0?'wait':'recon';
  event(s,role,v.id,'Đối soát thu',p.reason);return v.id;
 },
 finishSale(s,role,p){
  must(role,'TN');const v=by(s.invoices,p.id);assert(v.status==='paid'&&v.paid===v.A&&v.hold,'Chưa xác minh đủ thu hoặc chưa giữ tồn.');
  v.lines.forEach(l=>movement(s,role,l.sku,v.id,-l.qty,-l.qty,0,'Xuất bán'));
  v.hold=false;v.status='complete';v.at=NOW;v.delivery='pending';touchCustomer(s,v.customer);event(s,role,v.id,'Hoàn tất bán','Chờ bàn giao hàng thực tế');return v.id;
 },
 cancelSaleInternal(s,role,v,reason){
  if(v.hold)setHold(s,role,v.id,v.lines,-1);v.hold=false;v.status=v.paid>0?'cancel_approval':'cancelled';event(s,role,v.id,'Quyết định không tiếp tục',(v.paid>0?'Chờ quản lý duyệt hoàn thực thu':'Không phát sinh tiền')+' · Lý do: '+text(reason));return v.id;
 },
 cancelSale(s,role,p){
  must(role,'TN');const v=by(s.invoices,p.id);assert(['draft','wait','paid'].includes(v.status)||v.status==='recon'&&v.paymentState==='mismatch','Thu chưa rõ hoặc hóa đơn đã kết thúc: không hủy trực tiếp.');
  text(p.reason);return commands.cancelSaleInternal(s,role,v,p.reason);
 },
 handSale(s,role,p){must(role,'KHO');const v=by(s.invoices,p.id);assert(v.kind==='ban'&&v.status==='complete'&&v.delivery==='pending','Không có bàn giao bán đang chờ.');v.delivery='done';event(s,role,v.id,'Xác nhận giao đủ','Không xuất kho lần hai');return v.id},
 createReturn(s,role,p){
  must(role,'DT');const inv=by(s.invoices,p.invoice);assert(inv.status==='complete'&&inv.delivery==='done','Hóa đơn phải hoàn tất và hàng đã giao.');
  assert(['tra','doi'].includes(p.type),'Chọn phương án.');
  const seen=new Set();let items=p.items.filter(i=>Number(i.qty)>0).map(i=>{const l=by(inv.lines,i.line),qty=int(i.qty,1);assert(!seen.has(l.id),'Dòng bị trùng.');seen.add(l.id);return {line:l.id,sku:l.sku,name:l.name,qty,positions:[],value:0,received:0,good:0,bad:0}});
  const replacement=p.type==='doi'?priceLines(s,p.replacement,p.discount||0).lines:[];
  assert(!p.missing||String(p.evidence||'').trim(),'Mất chứng từ: cần căn cứ thay thế.');
  const date=String(p.date||DAY);assert(/^\d{4}-\d{2}-\d{2}$/.test(date)&&date>=inv.at.slice(0,10)&&date<=DAY,'Ngày tiếp nhận không hợp lệ trong dữ liệu demo.');
  const r={id:id(s,'YC'),invoice:inv.id,type:p.type,items,replacement,reason:text(p.reason),missing:!!p.missing,evidence:p.missing?text(p.evidence):'',date,at:NOW,version:1,status:'draft',hold:false,paid:0,returned:false,delivery:'none',approved:null,owner:'DT'};
  calculateReturn(s,r);s.returns.unshift(r);event(s,role,r.id,'Tiếp nhận','Chờ kho xác nhận hàng');return r.id;
 },
 inspect(s,role,p){
  must(role,'KHO');const r=by(s.returns,p.id);assert(r.status==='draft'&&r.items.every(i=>!i.received),'Chỉ xác nhận hàng một lần trước gửi.');
  r.items.forEach(i=>{const z=p.items.find(x=>x.line===i.line);assert(z,'Thiếu kết quả kiểm.');const good=int(z.good),bad=int(z.bad);assert(good+bad===i.qty,'Lượng đạt + lỗi phải đúng lượng tiếp nhận.');Object.assign(i,{received:i.qty,good,bad})});
  event(s,role,r.id,'Nhận và kiểm hàng Q','Chưa tăng B/U');return r.id;
 },
 sendReturn(s,role,p){
  must(role,'DT');const r=by(s.returns,p.id);assert(r.status==='draft'&&r.items.every(i=>i.received===i.qty),'Cần kiểm tra và giữ đủ hàng khách.');
  calculateReturn(s,r,true);checkStock(s,r.replacement,r.id);r.hold=r.replacement.length>0;
  if(r.hold)setHold(s,role,r.id,r.replacement,1);
  r.status='ready';refreshApprovals(s,r.invoice);event(s,role,r.id,'Gửi yêu cầu','Phiên bản '+r.version+' · '+statuses[r.status]);return r.id;
 },
 reviseReturn(s,role,p){
  must(role,'DT');const r=by(s.returns,p.id);assert(['ready','approval'].includes(r.status)&&r.paid===0&&r.type==='doi','Chỉ sửa hàng thay thế khi chưa thu/chấp nhận.');
  const calc=priceLines(s,p.replacement,p.discount||0);checkStock(s,calc.lines,r.id);
  if(r.hold)setHold(s,role,r.id,r.replacement,-1);r.replacement=calc.lines;r.hold=true;setHold(s,role,r.id,r.replacement,1);
  r.version++;r.approved=null;calculateReturn(s,r,true,true);r.status='ready';refreshApprovals(s,r.invoice);event(s,role,r.id,'Sửa phương án','Duyệt cũ hết hiệu lực, phiên bản '+r.version);return r.id;
 },
 approveReturn(s,role,p){
  must(role,'QL');const r=by(s.returns,p.id);assert(r.status==='approval','Không còn yêu cầu chờ duyệt.');assert(r.owner!==role,'Cần quản lý khác người gửi.');const reason=text(p.reason);
  if(p.decision==='deny'){commands.cancelReturnInternal(s,role,r,'rejected',reason);event(s,role,r.id,'Từ chối',reason)}
  else {r.approved={version:r.version,x:xFor(s,r),reason,role};r.status='ready';event(s,role,r.id,'Duyệt ngoại lệ',reason)}
  return r.id;
 },
 payTopup(s,role,p){
  must(role,'TN');const r=by(s.returns,p.id);assert(r.status==='ready'&&r.t>0&&r.paid===0,'Không có khoản thu thêm được phép.');
  if(p.result==='unknown'){r.status='recon';r.paymentState='unknown';event(s,role,r.id,'Thu T chưa rõ','Chuyển KT');return r.id}
  const amount=int(p.amount);actualEvent(s,r.id,'thu',amount,sourceMethod(s,r),p.ref);r.paid=amount;r.paymentState=amount===r.t?'correct':'mismatch';if(amount!==r.t)r.status='recon';event(s,role,r.id,'Xác minh thu thêm',String(amount));return r.id;
 },
 resolveTopup(s,role,p){
  must(role,'KT');const r=by(s.returns,p.id);assert(r.status==='recon','Không có thu T cần xác minh.');text(p.reason);
  if(r.paymentState==='mismatch'){assert(p.result==='cancel','Thu lệch đã xác minh: chuyển hủy.');return commands.cancelReturnInternal(s,role,r,'cancelled',p.reason)}
  if(p.result==='unknown'){event(s,role,r.id,'Tiếp tục đối soát',p.reason);return r.id}
  const amount=p.result==='none'?0:int(p.amount);if(amount)actualEvent(s,r.id,'thu',amount,sourceMethod(s,r),p.ref);
  r.paid=amount;r.paymentState=amount===0?'none':amount===r.t?'correct':'mismatch';r.status=amount===r.t||amount===0?'ready':'recon';refreshApprovals(s,r.invoice);event(s,role,r.id,'Đối soát T',p.reason);return r.id;
 },
 cancelReturnInternal(s,role,r,target,reason){
  if(r.hold)setHold(s,role,r.id,r.replacement,-1);r.hold=false; r.cancelTarget=target;
  r.returned=r.items.every(i=>!i.received);
  r.status=r.paid>0?'cancel_approval':r.returned?target:'cancelling';refreshApprovals(s,r.invoice);
  event(s,role,r.id,'Không tiếp tục','Giải phóng quyền/giữ; trả Q thực tế nếu có · Lý do: '+text(reason));return r.id;
 },
 cancelReturn(s,role,p){must(role,'DT');const r=by(s.returns,p.id);assert(['draft','ready','approval'].includes(r.status)||r.status==='recon'&&r.paymentState==='mismatch','Không hủy khi đã chấp nhận hoặc thu chưa rõ.');text(p.reason);return commands.cancelReturnInternal(s,role,r,'cancelled',p.reason)},
 approveCancel(s,role,p){
  must(role,'QL');const r=p.kind==='ban-huy'?by(s.invoices,p.id):by(s.returns,p.id);
  assert(r.status==='cancel_approval'&&r.paid>0&&r.owner!==role,'Không có đề nghị hủy có thu hợp lệ.');
  text(p.reason);obligation(s,r.id,p.kind,r.paid,p.kind==='ban-huy'?r.method:sourceMethod(s,r));r.status='cancel_refund';event(s,role,r.id,'Duyệt hoàn do hủy',p.reason);return r.id;
 },
 acceptReturn(s,role,p){
  must(role,'DT');const r=by(s.returns,p.id);assert(r.status==='ready','Chưa đủ điều kiện chấp nhận.');
  assert(r.items.every(i=>i.received===i.qty&&i.positions.length===i.qty),'Chưa giữ đủ hàng/quyền trả.');
  const x=xFor(s,r);assert(!requires(s,r)||r.approved&&r.approved.version===r.version&&(!(r.f>0&&x>2000000)||r.approved.x>2000000),'Phải đánh giá và duyệt lại hạn mức.');
  assert(r.t===r.paid,'Chưa xác minh đúng tiền thu thêm.');
  assert(lockedC(s,r)===r.c,'Giá trị vị trí đã thay đổi.');
  r.items.forEach(i=>movement(s,role,i.sku,r.id,i.good,0,i.bad,'Chấp nhận hàng trả'));
  if(r.type==='doi'){
   assert(r.hold,'Chưa giữ đủ hàng thay thế.');
   r.replacement.forEach(l=>movement(s,role,l.sku,r.id,-l.qty,-l.qty,0,'Xuất hàng thay thế'));
   const inv={id:id(s,'HD'),kind:'doi',owner:'DT',status:'complete',hold:false,at:NOW,lines:copy(r.replacement),A:r.s,G:r.replacement.reduce((a,l)=>a+l.g,0),D:r.replacement.reduce((a,l)=>a+l.discount,0),discount:0,method:sourceMethod(s,r),customer:by(s.invoices,r.invoice).customer,paid:r.t,credit:r.k,source:r.id,delivery:'pending'};
   s.invoices.unshift(inv);r.newInvoice=inv.id;r.delivery='pending';
  }else r.delivery='done';
  r.hold=false;r.status='accepted';r.acceptedAt=NOW;touchCustomer(s,by(s.invoices,r.invoice).customer);
  if(r.f>0)obligation(s,r.id,'tra-doi',r.f,sourceMethod(s,r));
  tryCloseReturn(s,r);event(s,role,r.id,'Chấp nhận trả/đổi','C='+r.c+' · F='+r.f+'; tiền và hàng theo dõi riêng');return r.id;
 },
 handReturn(s,role,p){
  must(role,'KHO');const r=by(s.returns,p.id);
  if(r.status==='accepted'&&r.delivery==='pending'){r.delivery='done';if(r.newInvoice)by(s.invoices,r.newInvoice).delivery='done';}
  else {assert(['cancelling','cancel_approval','cancel_refund','rejected'].includes(r.status)&&!r.returned,'Không có hàng trả khách đang chờ.');r.returned=true;}
  tryCloseReturn(s,r);event(s,role,r.id,'Xác nhận bàn giao đủ','Không ghi kho lần hai');return r.id;
 },
 preparePayout(s,role,p){
  must(role,'KT');const o=by(s.obligations,p.id);assert(canPay(s,o),'Chưa xác nhận đủ bàn giao theo nguồn.');assert(!o.closedAt&&!openAttempt(o),'Đang đối soát lần chi trước; không chi mới.');
  const amount=int(p.amount,1);assert(amount<=o.n-o.p-o.h,'Số chi vượt phần còn được phép.');
  const a={id:id(s,'LC'),amount,status:'prepared',ref:'',at:NOW,actual:0};o.attempts.unshift(a);o.h=amount;event(s,role,o.id,'Chuẩn bị lần chi',a.id+' · '+amount);return o.id;
 },
 resultPayout(s,role,p){
  must(role,'KT');const o=by(s.obligations,p.id),a=openAttempt(o);assert(a&&a.status!=='mismatch','Không có lần chi chờ ghi hoặc đang sai lệch cần xử lý riêng.');
  const reason=text(p.reason);
  if(p.result==='unknown'){a.status='unknown';event(s,role,o.id,'Chi chưa rõ',reason);return o.id}
  if(p.result==='failed'){a.status='failed';o.h=0;event(s,role,o.id,'Chắc chắn chưa chi',reason);return o.id}
  const actual=int(p.actual,1);const ref=text(p.ref);
  actualEvent(s,o.source,'chi',actual,o.method,ref);a.actual=actual;a.ref=ref;
  if(actual===a.amount&&p.result==='correct'){a.status='success';a.verifiedAt=NOW;o.p+=actual;o.h=0;finalize(s,o)}
  else {a.status='mismatch';a.issue=reason}
  event(s,role,o.id,a.status==='success'?'Xác minh chi đúng':'Sai lệch thực chi',reason);return o.id;
 },
 resolveMismatch(s,role,p){must(role,'KT');const o=by(s.obligations,p.id),a=openAttempt(o);assert(a?.status==='mismatch','Không có sai lệch đang mở.');let valid=int(p.valid);assert(valid<=a.actual&&valid<=o.n-o.p,'Số đối chiếu hợp lệ không được vượt thực chi / nghĩa vụ.');text(p.reason,'Cần căn cứ xử lý sai lệch đã xác nhận.');a.status='resolved';a.valid=valid;a.resolvedAt=NOW;o.p+=valid;o.h=0;finalize(s,o);event(s,role,o.id,'Đối chiếu sai lệch có căn cứ',p.reason);return o.id},
 receive(s,role,p){must(role,'KHO');const v=sku(s,p.sku),qty=int(p.qty,1);text(p.reason);assert(['b','u'].includes(p.group),'Chọn phân loại.');const ref=id(s,'PN');movement(s,role,v.id,ref,p.group==='b'?qty:0,0,p.group==='u'?qty:0,'Nhập: '+p.reason);event(s,role,ref,'Nhập kho',p.reason);return ref},
 proposeAdjust(s,role,p){must(role,'KHO');sku(s,p.sku);const db=signed(p.db),du=signed(p.du);assert(db!==0||du!==0,'Chưa thay đổi số lượng.');const a={id:id(s,'DC'),sku:p.sku,db,du,reason:text(p.reason),owner:'KHO',status:'approval',at:NOW};s.adjustments.unshift(a);event(s,role,a.id,'Đề nghị điều chỉnh','Chưa đổi tồn');return a.id},
 decideAdjust(s,role,p){must(role,'QL');const a=by(s.adjustments,p.id);assert(a.status==='approval'&&a.owner!==role,'Không có phiếu chờ duyệt độc lập.');a.status=p.decision==='deny'?'denied':'approved';a.decision=text(p.reason);event(s,role,a.id,'Quyết định phiếu',a.decision);return a.id},
 applyAdjust(s,role,p){must(role,'KHO');const a=by(s.adjustments,p.id);assert(a.status==='approved','Cần phiếu được duyệt và chưa thực hiện.');const v=sku(s,a.sku);assert(v.b+a.db>=v.r&&v.u+a.du>=0,'Điều chỉnh làm tồn khả dụng hoặc U âm. Cần rà soát lại.');movement(s,role,a.sku,a.id,a.db,0,a.du,'Điều chỉnh đã duyệt');a.status='applied';event(s,role,a.id,'Thực hiện điều chỉnh',a.reason);return a.id},
 productSave(s,role,p){must(role,'QL');const name=text(p.name),price=int(p.price),promo=int(p.promo||0);assert(promo<=price,'Giảm giá vượt đơn giá.');
  let v=s.products.find(z=>z.id===p.id);if(p.edit){assert(v,'SKU không tồn tại');assert(p.active||v.r===0,'SKU còn giữ tồn, cần xử lý trước ngừng bán.');Object.assign(v,{name,price,promo,group:text(p.group),active:!!p.active,restricted:!!p.restricted,version:v.version+1})}
  else{assert(!v,'Mã SKU đã tồn tại.');v={id:text(p.id),name,price,promo,group:text(p.group),active:!!p.active,restricted:!!p.restricted,version:1,b:0,r:0,u:0};s.products.push(v)}
  event(s,role,v.id,'Cập nhật danh mục','Phiên bản '+v.version+'; giữ giá hóa đơn đã chốt');return v.id
 },
 saveCustomer(s,role,p){must(role,'TN','DT','QL');assert(p.consent,'Chỉ lưu hồ sơ khi khách đồng ý.');const name=text(p.name);let c=p.id?by(s.customers,p.id):null;if(c){c.name=name;c.contact=String(p.contact||'').slice(0,50)}else{c={id:id(s,'KH'),name,contact:String(p.contact||'').slice(0,50),last:DAY,hidden:false};s.customers.unshift(c)}event(s,role,c.id,'Lưu hồ sơ khách mẫu','Có đồng ý; dữ liệu giả');return c.id},
 hideCustomer(s,role,p){must(role,'QL');const c=by(s.customers,p.id);assert(c.last<='2025-12-20','Chưa đủ 12 tháng trong fixture.');c.hidden=true;c.contact='';event(s,role,c.id,'Ẩn liên hệ','Giữ khóa liên kết hóa đơn');return c.id},
 roleRequest(s,role,p){must(role,'QL');by(s.staff,p.person);assert(roles[p.target],'Vai trò không hợp lệ');const v={id:id(s,'CQ'),person:p.person,target:p.target,reason:text(p.reason),status:'approved'};s.rights.unshift(v);event(s,role,v.id,'Xác nhận căn cứ quyền',v.reason);return v.id},
 applyRole(s,role,p){must(role,'QT');const v=by(s.rights,p.id);assert(v.status==='approved','Chưa có căn cứ hoặc đã áp dụng.');const user=by(s.staff,v.person);user.roles=Array.from(new Set([...user.roles,v.target]));v.status='applied';event(s,role,v.id,'Gán quyền có căn cứ','Mô phỏng phân quyền, không đổi vai trò demo');return v.id},
 issue(s,role,p){must(role,'TN','DT','KHO','KT','QL');const ref=text(p.source);assert([...s.invoices,...s.returns,...s.obligations,...s.products,...s.adjustments].some(x=>x.id===ref),'Nguồn không tồn tại.');const v={id:id(s,'SV'),source:ref,reason:text(p.reason),assignee:text(p.assignee),role,status:'open',at:NOW};s.issues.unshift(v);event(s,role,v.id,'Bàn giao cuối ca',ref);return v.id}
};
function validate(s){
 s.products.forEach(p=>assert(Number.isInteger(p.b)&&Number.isInteger(p.r)&&Number.isInteger(p.u)&&p.b>=p.r&&p.r>=0&&p.u>=0&&p.r===activeHold(s,p.id),'Sai bất biến tồn của '+p.id));
 const positions=new Set();
 s.returns.filter(r=>reserved(r.status)).forEach(r=>{
  const inv=by(s.invoices,r.invoice);
  r.items.forEach(i=>{const line=by(inv.lines,i.line);
   assert(i.positions.length===i.qty&&i.positions.every(p=>Number.isInteger(p)&&p>=0&&p<line.units.length),'Vị trí quyền trả ngoài hạn mức.');
   assert(i.value===i.positions.reduce((n,p)=>n+line.units[p],0),'Giá trị dòng trả không khớp vị trí.');
   i.positions.forEach(p=>{let k=r.invoice+'/'+i.line+'/'+p;assert(!positions.has(k),'Quyền trả trùng.');positions.add(k)})
  });
  assert(lockedC(s,r)===r.c&&r.c===r.k+r.f&&r.s===r.k+r.t&&r.t*r.f===0,'Sai bất biến giá trị trả/đổi.');
 });
 s.obligations.forEach(o=>{assert(o.n>0&&o.p>=0&&o.h>=0&&o.p+o.h<=o.n,'Sai bất biến nghĩa vụ.');assert(o.h=== (openAttempt(o)?.amount||0),'Sai số giữ chi.');if(o.closedAt)assert(o.n===o.p&&o.h===0,'Đóng nghĩa vụ sai.')});
 assert(new Set(s.cash.map(x=>x.ref)).size===s.cash.length,'Trùng chứng từ tiền.');
 assert(new Set(s.obligations.map(x=>x.source)).size===s.obligations.length,'Trùng nghĩa vụ nguồn.');
 return true;
}
function transact(s,role,action,payload={}){
 assert(commands[action]&&action!=='cancelSaleInternal'&&action!=='cancelReturnInternal','Thao tác không hỗ trợ.');
 const next=copy(s),result=commands[action](next,role,payload);
 validate(next);return {state:next,result};
}
function seed(){
 let s={version:8,seq:100,products:[
  {id:'ST-A',name:'Sổ tay bìa cứng',group:'Văn phòng phẩm',price:100000,promo:10000,b:20,r:0,u:1,active:true,version:1},
  {id:'BN-B',name:'Bình nước 600 ml',group:'Gia dụng',price:120000,promo:0,b:12,r:0,u:0,active:true,version:1},
  {id:'BN-80',name:'Bình nước 400 ml',group:'Gia dụng',price:80000,promo:0,b:8,r:0,u:0,active:true,version:1},
  {id:'BN-120',name:'Bình giữ nhiệt',group:'Gia dụng',price:120000,promo:0,b:6,r:0,u:0,active:true,version:1},
  {id:'TUI-A',name:'Túi vải canvas',group:'Phụ kiện',price:150000,promo:0,b:9,r:0,u:0,active:true,version:1},
  {id:'VS-A',name:'Bộ chăm sóc cá nhân',group:'Cá nhân',price:180000,promo:0,b:5,r:0,u:0,active:true,version:1,restricted:true},
  {id:'VIP-A',name:'Bộ quà tặng cao cấp',group:'Quà tặng',price:2500000,promo:0,b:3,r:0,u:0,active:true,version:1},
  {id:'ZERO',name:'Túi giấy khuyến mãi',group:'Phụ kiện',price:0,promo:0,b:20,r:0,u:0,active:true,version:1},
  {id:'ST-X',name:'Sổ tay mẫu cũ',group:'Văn phòng phẩm',price:60000,promo:0,b:0,r:0,u:2,active:false,version:1}
 ],invoices:[],returns:[],obligations:[],moves:[],cash:[],audit:[],adjustments:[],issues:[],
 customers:[{id:'KH-GIA01',name:'Khách mẫu An',contact:'Liên hệ mẫu 01',last:'2025-12-19',hidden:false},{id:'KH-GIA02',name:'Khách mẫu Bình',contact:'Liên hệ mẫu 02',last:DAY,hidden:false}],
 staff:Object.entries(roles).map(([k,name])=>({id:k+'-A',name,roles:[k],active:true})),rights:[]};
 function tx(role,action,p){const t=transact(s,role,action,p);s=t.state;return t.result}
 function sold(lines,discount,method,at,ref){
  const calc=priceLines(s,lines,discount),v={id:ref,kind:'ban',owner:'TN',...calc,discount,method,customer:'',paid:calc.A,status:'complete',hold:false,delivery:'done',at};
  s.invoices.unshift(v);calc.lines.forEach(l=>{movement(s,'TN',l.sku,v.id,-l.qty,0,0,'Xuất bán mẫu');s.moves[0].at=at});
  actualEvent(s,v.id,'thu',v.A,method,'THU-'+ref,at);return ref;
 }
 sold([{sku:'ST-A',qty:2,promo:true},{sku:'BN-B',qty:1}],10001,'Tiền mặt','2026-12-18T09:00:00+07:00','HD-E01');
 sold([{sku:'ST-A',qty:1}],0,'Chuyển khoản','2026-12-19T11:00:00+07:00','HD-DOI');
 sold([{sku:'ST-A',qty:3}],0,'Tiền mặt','2026-12-19T14:00:00+07:00','HD-HOAN');
 sold([{sku:'VIP-A',qty:1}],0,'Chuyển khoản','2026-12-13T11:00:00+07:00','HD-DUYET');
 // Seed a refund due, with real underlying accepted inventory/position data.
 const r1=tx('DT','createReturn',{invoice:'HD-HOAN',type:'tra',items:[{line:'L1',qty:3}],reason:'Khách đổi nhu cầu',date:DAY});
 tx('KHO','inspect',{id:r1,items:[{line:'L1',good:3,bad:0}]});tx('DT','sendReturn',{id:r1});tx('DT','acceptReturn',{id:r1});
 const r2=tx('DT','createReturn',{invoice:'HD-DUYET',type:'tra',items:[{line:'L1',qty:1}],reason:'Khách yêu cầu trả hàng',date:DAY,missing:true,evidence:'Chứng từ thay thế mô phỏng'});
 tx('KHO','inspect',{id:r2,items:[{line:'L1',good:1,bad:0}]});tx('DT','sendReturn',{id:r2});
 const v=tx('TN','holdSale',{lines:[{sku:'TUI-A',qty:1}],discount:0,method:'Chuyển khoản'});
 tx('TN','salePay',{id:v,result:'unknown'});
 tx('KHO','proposeAdjust',{sku:'BN-B',db:-1,du:0,reason:'Kiểm kê mẫu: lệch một đơn vị'});
 return s;
}
function report(s,from='2026-12-01',to=DAY){
 const within=t=>t&&t.slice(0,10)>=from&&t.slice(0,10)<=to;
 const sale=s.invoices.filter(v=>v.status==='complete'&&within(v.at)).reduce((n,v)=>n+v.A,0);
 const returned=s.returns.filter(v=>sourceDone(v.status)&&within(v.acceptedAt)).reduce((n,v)=>n+v.c,0);
 const cash=s.cash.filter(e=>within(e.at)),income=cash.filter(e=>e.kind==='thu').reduce((n,e)=>n+e.amount,0),out=cash.filter(e=>e.kind==='chi').reduce((n,e)=>n+e.amount,0);
 const debt=s.obligations.filter(o=>o.at.slice(0,10)<=to).reduce((n,o)=>n+o.n-o.attempts.reduce((z,a)=>z+(a.resolvedAt?.slice(0,10)<=to?(a.valid||0):a.status==='success'&&(a.verifiedAt||a.at).slice(0,10)<=to?a.actual:0),0),0);
 return {sale,returned,net:sale-returned,income,out,cashNet:income-out,debt};
}
return {roles,statuses,NOW,DAY,seed,transact,validate,priceLines,remaining,qFor,xFor,reasons,requires,report,oStatus,openAttempt,canPay,copy};
});
