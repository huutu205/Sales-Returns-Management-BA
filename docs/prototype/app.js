/* Browser-only prototype. All changes are demo data, local to this browser. */
'use strict';
const {roles,statuses,DAY,NOW}=BA, STORE='sales-returns-ba-v08';
const app=document.getElementById('app'), modal=document.getElementById('modal'), mc=document.getElementById('modal-content');
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=v=>Number(v||0).toLocaleString('vi-VN')+' ₫';
const num=v=>Number(v||0).toLocaleString('vi-VN');
const date=v=>v?String(v).slice(0,10).split('-').reverse().join('/'):'—';
const pick=(list,id)=>list.find(x=>x.id===id);
let state,role='QL',sale=null,newR=null,reportRange={from:'2026-12-01',to:DAY},toastTimer,dialogHandler;
try{state=JSON.parse(localStorage.getItem(STORE));if(state?.version!==8)throw Error('version');BA.validate(state)}catch{state=BA.seed()}
try{const r=sessionStorage.getItem(STORE+'-role');if(r==='out'||roles[r])role=r}catch{}
function persist(){try{localStorage.setItem(STORE,JSON.stringify(state))}catch{notify('Không lưu được bộ nhớ trình duyệt. Dữ liệu chỉ tồn tại trong phiên này.',true)}}
function notify(msg,error=false){clearTimeout(toastTimer);document.getElementById('toast').innerHTML='<div class="toast-msg '+(error?'error':'')+'">'+e(msg)+'</div>';toastTimer=setTimeout(()=>document.getElementById('toast').innerHTML='',4800)}
function route(path){if(location.hash.slice(1)===path)render();else location.hash=path}
function setRole(v){const was=role;role=v;try{sessionStorage.setItem(STORE+'-role',v)}catch{};sale=null;newR=null;const path=location.hash.slice(1)||'home';if(was!=='out'&&v!=='out'&&canPage(activePage())&&path!=='new-return')route(path);else route('home')}
function run(action,payload,next,message='Đã ghi nhận thao tác mô phỏng.'){const r=BA.transact(state,role,action,payload);state=r.state;persist();if(modal.open)modal.close();notify(message);if(typeof next==='function')next=next(r.result);if(next)route(next);else render();return r.result}
const nav=[
 ['home','Tổng quan','⌂','TẤT CẢ',['QL','TN','DT','KHO','KT','QT']],
 ['sales','Bán hàng tại quầy','▤','GIAO DỊCH',['TN']],
 ['invoices','Hóa đơn','▧','GIAO DỊCH',['QL','TN','DT','KHO','KT']],
 ['returns','Đổi trả hàng','↔','GIAO DỊCH',['QL','TN','DT','KHO','KT']],
 ['approvals','Phê duyệt','✓','GIAO DỊCH',['QL']],
 ['refunds','Hoàn tiền & đối soát','◈','GIAO DỊCH',['QL','KT']],
 ['catalog','Sản phẩm & giá','▦','VẬN HÀNH',['QL','TN','DT','KHO']],
 ['inventory','Kho hàng','▥','VẬN HÀNH',['QL','KHO','TN','DT']],
 ['customers','Khách hàng','◎','VẬN HÀNH',['QL','TN','DT']],
 ['reports','Báo cáo','▥','VẬN HÀNH',['QL','KT']],
 ['shift','Đối soát cuối ca','◷','VẬN HÀNH',['QL','TN','DT','KHO','KT']],
 ['staff','Tài khoản & quyền','♙','QUẢN TRỊ',['QL','QT']],
 ['audit','Nhật ký thao tác','≡','QUẢN TRỊ',['QL','KT','QT']]
];
const pageMap={invoice:'invoices',return:'returns','new-return':'returns',refund:'refunds'};
const activePage=()=>{const x=location.hash.slice(1).split(':')[0]||'home';return pageMap[x]||x};
const canPage=p=>nav.some(n=>n[0]===p&&n[4].includes(role));
const roleOpts=()=>Object.entries(roles).map(([k,n])=>'<option value="'+k+'" '+(role===k?'selected':'')+'>'+e(n)+'</option>').join('');
const button=(label,action,opts={})=>'<button type="button" class="btn '+(opts.cls||'')+'" data-action="'+e(action)+'"'+(opts.id!==undefined?' data-id="'+e(opts.id)+'"':'')+(opts.extra?' data-extra="'+e(opts.extra)+'"':'')+(opts.disabled?' disabled title="'+e(opts.disabled)+'"':'')+'>'+e(label)+'</button>';
const link=(name,to,cls='')=>'<a class="'+e(cls)+'" href="#'+e(to)+'">'+e(name)+'</a>';
const badge=(val,label)=>{const green=['complete','done','paid','ready','approved','applied','success','resolved'], amber=['wait','approval','accepted','cancel_approval','cancel_refund','cancelling','unknown','prepared','partial','open'],red=['rejected','denied','mismatch','recon','failed','cancelled'];return '<span class="badge '+(green.includes(val)?'green':amber.includes(val)?'amber':red.includes(val)?'red':'blue')+'">'+e(label||statuses[val]||val)+'</span>'};
const oBadge=o=>badge(o.closedAt?'done':BA.openAttempt(o)?'unknown':o.p?'partial':'open',BA.oStatus(o));
const head=(title,sub,actions='')=>'<div class="pagehead"><div><h1>'+e(title)+'</h1><p>'+e(sub)+'</p></div><div class="actions">'+actions+'</div></div>';
const card=(title,body,actions='',sub='')=>'<section class="card"><div class="card-head"><div><h2>'+e(title)+'</h2>'+(sub?'<p>'+e(sub)+'</p>':'')+'</div>'+actions+'</div>'+body+'</section>';
const inside=x=>'<div class="card-body">'+x+'</div>';
const note=(msg,type='info')=>'<div class="note '+type+'"><span aria-hidden="true">ⓘ</span><span>'+e(msg)+'</span></div>';
const fields=xs=>'<div class="details">'+xs.map(([a,b])=>'<div><span>'+e(a)+'</span><strong>'+e(b)+'</strong></div>').join('')+'</div>';
const kpi=(label,value,hint,sym)=>'<div class="card kpi"><div class="kpi-label">'+e(label)+'<span class="kpi-symbol" aria-hidden="true">'+e(sym)+'</span></div><div class="kpi-value">'+e(value)+'</div><div class="kpi-hint">'+e(hint)+'</div></div>';
const summary=xs=>'<div class="summary">'+xs.map(([a,b,cls])=>'<div class="summary-row '+(cls||'')+'"><span>'+e(a)+'</span><strong>'+e(b)+'</strong></div>').join('')+'</div>';
const tdMoney=x=>'<span class="numeric">'+e(money(x))+'</span>';
function table(headers,rows,compact=false){return '<div class="table-wrap '+(compact?'compact':'')+'"><table><thead><tr>'+headers.map(x=>'<th'+(typeof x==='object'?' class="'+x.cls+'"':'')+'>'+e(typeof x==='object'?x.label:x)+'</th>').join('')+'</tr></thead><tbody>'+(!rows.length?'<tr><td class="table-empty" colspan="'+headers.length+'">Chưa có dữ liệu</td></tr>':rows.map(r=>{const x=Array.isArray(r)?{cells:r}:r;return '<tr '+(x.search!==undefined?'data-search="'+e(x.search.toLowerCase())+'" data-status="'+e(x.status||'')+'"':'')+'>'+x.cells.map((c,i)=>'<td'+(typeof headers[i]==='object'?' class="'+headers[i].cls+'"':'')+'>'+c+'</td>').join('')+'</tr>'}).join(''))+'</tbody></table></div>'}
const moneyH=label=>({label,cls:'money'});
const filter=(placeholder,opts=[])=>'<div class="toolbar"><input type="search" aria-label="'+e(placeholder)+'" placeholder="'+e(placeholder)+'" data-filter="search">'+(opts.length?'<select aria-label="Lọc trạng thái" data-filter="status"><option value="">Tất cả trạng thái</option>'+opts.map(([v,n])=>'<option value="'+e(v)+'">'+e(n)+'</option>').join('')+'</select>':'')+'</div>';
const empty=(title,msg)=>'<div class="empty"><b>'+e(title)+'</b>'+e(msg)+'</div>';
const label=(name,control,cls='')=>'<label class="field '+cls+'"><span>'+e(name)+'</span>'+control+'</label>';
const input=(name,value='',type='text',extra='')=>'<input name="'+e(name)+'" value="'+e(value)+'" type="'+type+'" '+extra+'>';
const select=(name,opts,value='',extra='')=>'<select name="'+e(name)+'" '+extra+'>'+opts.map(([k,n])=>'<option value="'+e(k)+'" '+(String(k)===String(value)?'selected':'')+'>'+e(n)+'</option>').join('')+'</select>';
const textarea=(name,value='',extra='')=>'<textarea name="'+e(name)+'" '+extra+'>'+e(value)+'</textarea>';
const check=(name,checked,text)=>'<label class="check"><input type="checkbox" name="'+name+'" '+(checked?'checked':'')+'>'+e(text)+'</label>';
const optsProducts=(all=false)=>state.products.filter(p=>all||p.active).map(p=>[p.id,p.id+' · '+p.name+' · '+money(p.price)+' · khả dụng '+(p.b-p.r)]);
const optsCustomers=()=>[['','Khách lẻ (không lưu hồ sơ)'],...state.customers.filter(c=>!c.hidden).map(c=>[c.id,c.name])];
const formFoot=(text='Xác nhận')=>'<div class="form-footer">'+button('Quay lại','close-modal')+'<button class="btn primary" type="submit">'+e(text)+'</button></div>';
function showDialog(title,body,handler,submit='Xác nhận'){dialogHandler=handler;mc.innerHTML='<div class="modal-head"><h2 id="modal-title">'+e(title)+'</h2><button type="button" class="close" data-action="close-modal" aria-label="Đóng">×</button></div><div class="modal-body"><form id="dialog-form">'+body+'<p class="form-error" id="dialog-error" role="alert"></p>'+formFoot(submit)+'</form></div>';modal.showModal()}
function confirm(title,msg,handler,submit='Xác nhận'){showDialog(title,note(msg,'info'),handler,submit)}
function getReceipt(id){return pick(state.invoices,id)}
function getReturn(id){return pick(state.returns,id)}
function getOb(id){return pick(state.obligations,id)}
function invLineTable(v,hide=false){return table(['SKU / sản phẩm','SL',...(hide?[]:[moneyH('Đơn giá'),moneyH('Giá trị ròng'),'Phân bổ từng vị trí'])],v.lines.map(l=>['<strong>'+e(l.name)+'</strong><span class="sub">'+e(l.sku)+'</span>',num(l.qty),...(hide?[]:[tdMoney(l.unit),tdMoney(l.a),e(l.units.map(money).join(' · '))])]))}
function invoiceRows(list,hide=role==='KHO'){return table(['Mã hóa đơn','Ngày','Loại',...(hide?[]:[moneyH('Giá trị')]),'Trạng thái','Bàn giao'],list.map(v=>({search:v.id+' '+v.lines.map(x=>x.name+' '+x.sku).join(' '),status:v.status,cells:[link(v.id,'invoice:'+v.id),date(v.at),v.kind==='doi'?'Hóa đơn đổi':'Bán hàng',...(hide?[]:[tdMoney(v.A)]),badge(v.status),v.delivery==='pending'?badge('wait','Chờ giao'):v.delivery==='done'?badge('done','Đã giao'):'—']})))}
function returnRows(list,hide=role==='KHO'){return table(['Mã yêu cầu','Hóa đơn nguồn','Loại',...(hide?[]:[moneyH('Giá trị trả'),moneyH('Tiền hoàn')]),'Trạng thái','Hàng'],list.map(r=>({search:r.id+' '+r.invoice+' '+r.items.map(x=>x.name+' '+x.sku).join(' '),status:r.status,cells:[link(r.id,'return:'+r.id),link(r.invoice,'invoice:'+r.invoice),r.type==='tra'?'Trả hàng':'Đổi hàng',...(hide?[]:[tdMoney(r.c),tdMoney(r.f)]),badge(r.status),r.returned||r.delivery==='done'?badge('done','Đã bàn giao'):r.items.every(x=>x.received===x.qty)?badge('wait','Đã kiểm / chờ xử lý'):badge('wait','Chờ kiểm')]})))}
function obligationRows(list){return table(['Mã nghĩa vụ','Nguồn',moneyH('Phải hoàn N'),moneyH('Hợp lệ P'),moneyH('Đang giữ H'),moneyH('Còn phải hoàn'),'Trạng thái'],list.map(o=>({search:o.id+' '+o.source,status:o.closedAt?'closed':BA.openAttempt(o)?'unknown':'open',cells:[link(o.id,'refund:'+o.id),link(o.source,(o.kind==='ban-huy'?'invoice:':'return:')+o.source),tdMoney(o.n),tdMoney(o.p),tdMoney(o.h),tdMoney(o.n-o.p),oBadge(o)]})))}
function task(title,sub,n,to,sym){return '<a class="task" href="#'+e(to)+'"><span class="task-icon" aria-hidden="true">'+e(sym)+'</span><span class="task-descr"><strong>'+e(title)+'</strong><small>'+e(sub)+'</small></span><b>'+num(n)+'</b><span aria-hidden="true">›</span></a>'}
function chart(){const dates=[...new Set([...state.invoices.filter(v=>v.status==='complete').map(v=>v.at.slice(0,10)),...state.returns.filter(r=>r.acceptedAt).map(r=>r.acceptedAt.slice(0,10))])].sort().slice(-6);const data=dates.map(d=>({d,...BA.report(state,d,d)}));const max=Math.max(1,...data.flatMap(x=>[x.sale,x.returned]));
 return '<div class="chart"><div class="chart-legend"><span><i class="legend-dot"></i>Doanh số</span><span><i class="legend-dot alt"></i>Giá trị trả</span></div>'+data.map(x=>'<div class="chart-row"><span>'+date(x.d).slice(0,5)+'</span><div><div class="bar-space" aria-label="Doanh số '+e(money(x.sale))+'"><div class="bar" style="width:'+x.sale/max*100+'%"></div></div><div class="bar-space" style="margin-top:4px;height:8px" aria-label="Giá trị trả '+e(money(x.returned))+'"><div class="bar alt" style="width:'+x.returned/max*100+'%"></div></div></div><strong class="money">'+e(money(x.net))+'</strong></div>').join('')+'</div><div class="card-body"><small>Giá trị cột cuối là doanh thu thuần nghiệp vụ theo ngày, không phải dòng tiền.</small></div>'}
function dashboard(){
 const r=BA.report(state),wait=state.invoices.filter(x=>x.status==='recon').length, pending=state.returns.filter(x=>x.status==='approval').length+state.invoices.filter(x=>x.status==='cancel_approval').length+state.returns.filter(x=>x.status==='cancel_approval').length+state.adjustments.filter(x=>x.status==='approval').length, due=state.obligations.filter(x=>!x.closedAt).length, q=state.returns.filter(x=>x.status==='draft').length,hand=state.invoices.filter(x=>x.kind==='ban'&&x.delivery==='pending').length+state.returns.filter(x=>x.delivery==='pending'||['cancelling','cancel_approval','cancel_refund'].includes(x.status)&&!x.returned).length;
 let cards='',actions='',body='';
 if(['QL','KT'].includes(role)){
  cards=kpi('Doanh số nghiệp vụ',money(r.sale),'Hóa đơn hoàn tất · tháng 12','▤')+kpi('Giá trị hàng trả',money(r.returned),'Đổi/trả đã chấp nhận','↔')+kpi('Doanh thu thuần',money(r.net),'Doanh số − giá trị hàng trả','∑')+kpi('Còn phải hoàn',money(r.debt),due+' nghĩa vụ đang mở','◈');
  actions=link('Xem báo cáo','reports','btn primary');
  const tasks=(role==='QL'?task('Chờ phê duyệt','Đổi/trả, hủy có thu, phiếu kho',pending,'approvals','✓'):'')+task('Thu cần đối soát','Không thu lại khi chưa xác minh',wait,'invoices','◷')+task('Nghĩa vụ hoàn mở','Kiểm tra đủ bàn giao và số dư',due,'refunds','◈')+task('Sự việc cuối ca','Theo dõi theo người phụ trách',state.issues.filter(x=>x.status==='open').length,'shift','≡');
  body='<div class="grid two">'+card('Doanh số và giá trị trả',chart(),link('Chi tiết','reports','btn small ghost'),'Theo ngày có dữ liệu tháng 12/2026')+card('Việc cần xử lý','<div class="task-list">'+tasks+'</div>')+'</div>'+card('Hóa đơn gần đây',invoiceRows(state.invoices.slice(0,5)),link('Tất cả hóa đơn','invoices','btn small ghost'));
 }else if(role==='TN'){
  cards=kpi('Hóa đơn nháp',num(state.invoices.filter(x=>x.status==='draft').length),'Chưa ghi doanh số','▤')+kpi('Chờ thanh toán',num(state.invoices.filter(x=>x.status==='wait').length),'Đã giữ tồn','◷')+kpi('Thu chưa rõ',num(wait),'Chuyển kế toán','!')+kpi('Đổi cần thu thêm',num(state.returns.filter(x=>x.status==='ready'&&x.t>x.paid).length),'Theo phương thức gốc','↔');
  actions=button('+ Lập hóa đơn','new-sale',{cls:'primary'});body='<div class="grid two">'+card('Hóa đơn tại quầy',invoiceRows(state.invoices.filter(v=>v.kind==='ban').slice(0,5)),link('Tất cả','invoices','btn small ghost'))+card('Việc cần xử lý',task('Thu thêm khi đổi','Hồ sơ đủ điều kiện, T > 0',state.returns.filter(x=>x.status==='ready'&&x.t>x.paid).length,'returns','↔')+task('Thu chưa rõ','Chờ xác minh KT',wait,'invoices','◷'))+'</div>';
 }else if(role==='DT'){
  cards=kpi('Đang kiểm tra',num(q),'Chờ kho xác nhận','▤')+kpi('Chờ duyệt',num(state.returns.filter(x=>x.status==='approval').length),'Ngoại lệ / hạn mức','✓')+kpi('Đủ điều kiện',num(state.returns.filter(x=>x.status==='ready').length),'Kiểm tra cuối trước chấp nhận','↔')+kpi('Chờ hoàn / bàn giao',num(state.returns.filter(x=>x.status==='accepted').length),'Theo dõi tiền và hàng riêng','◈');
  actions=button('+ Tiếp nhận yêu cầu','new-return',{cls:'primary'});body=card('Yêu cầu đổi trả',returnRows(state.returns.slice(0,6)),link('Tất cả','returns','btn small ghost'));
 }else if(role==='KHO'){
  cards=kpi('Tồn bán được',num(state.products.reduce((n,p)=>n+p.b,0)),'Tổng đơn vị','▥')+kpi('Giữ chỗ',num(state.products.reduce((n,p)=>n+p.r,0)),'Đã giữ, chưa xuất','▦')+kpi('Hàng khách đang giữ',num(state.products.reduce((n,p)=>n+BA.qFor(state,p.id),0)),'Không thuộc tồn cửa hàng','↔')+kpi('Chờ bàn giao',num(hand),'Xác nhận hàng thực tế','✓');actions=button('Nhập kho','receive',{cls:'primary'});
  body='<div class="grid two">'+card('Đổi trả cần kiểm / giao nhận',returnRows(state.returns.filter(x=>!['done','cancelled'].includes(x.status)),true),link('Yêu cầu','returns','btn small ghost'))+card('Việc cần xử lý',task('Hàng chờ kiểm','Kiểm loại đạt/lỗi',q,'returns','▥')+task('Bàn giao hàng','Không ghi xuất lần hai',hand,'invoices','✓')+task('Phiếu điều chỉnh đã duyệt','Thực hiện sau kiểm tra số dư',state.adjustments.filter(x=>x.status==='approved').length,'inventory','▦'))+'</div>';
 }else{
  cards=kpi('Tài khoản demo',num(state.staff.length),'6 vai trò mô phỏng','♙')+kpi('Chờ áp dụng quyền',num(state.rights.filter(x=>x.status==='approved').length),'Có căn cứ quản lý','✓')+kpi('Đã gán quyền',num(state.rights.filter(x=>x.status==='applied').length),'Lịch sử quản trị','≡')+kpi('Tài khoản hoạt động',num(state.staff.filter(x=>x.active).length),'Không phải tài khoản thật','◎');actions=link('Quản lý tài khoản','staff','btn primary');body=card('Tài khoản & quyền',staffTable());
 }
 return head('Tổng quan công việc','Cửa hàng mẫu · Ca C01 · '+date(DAY),actions)+'<div class="grid kpis">'+cards+'</div>'+body;
}
function makeSale(id){
 const v=id?getReceipt(id):null;
 sale={id:v?.id||'',lines:v?v.lines.map(l=>({sku:l.sku,qty:l.qty,promo:l.promo})):[],discount:v?.D||0,method:v?.method||'Tiền mặt',customer:v?.customer||''};
}
function cartRows(lines,mode){return table(['SKU / sản phẩm',moneyH('Giá'),'SL','Ưu đãi',moneyH('Thành tiền'),''],lines.map((l,i)=>{const p=pick(state.products,l.sku);return ['<strong>'+e(p.name)+'</strong><span class="sub">'+e(p.id)+' · Khả dụng '+(p.b-p.r)+'</span>',tdMoney(p.price),'<input class="qty-input" type="number" min="1" max="1000" aria-label="Số lượng '+e(p.name)+'" data-cart="'+mode+'" data-i="'+i+'" data-field="qty" value="'+e(l.qty)+'">',p.promo?'<label class="check"><input type="checkbox" aria-label="Áp dụng ưu đãi '+e(p.name)+'" data-cart="'+mode+'" data-i="'+i+'" data-field="promo" '+(l.promo?'checked':'')+'> '+e(money(p.promo))+'</label>':'—',tdMoney(l.qty*(p.price-(l.promo?p.promo:0))),button('Bỏ','cart-remove',{id:i,extra:mode,cls:'small ghost'})]}))}
function addCartForm(mode){return '<form data-form="cart-add" data-mode="'+mode+'" class="inline-fields">'+label('Sản phẩm',select('sku',optsProducts(),''))+label('Số lượng',input('qty',1,'number','min="1" max="1000" required'),'qty')+'<button class="btn primary" type="submit">+ Thêm</button></form>'}
function salePayload(){return {...sale}}
function salesPage(){
 if(!sale)makeSale();let calc={G:0,D:0,A:0},err='';if(sale.lines.length)try{calc=BA.priceLines(state,sale.lines,sale.discount)}catch(x){err=x.message}
 const v=sale.id&&getReceipt(sale.id);
 return head(v?'Chỉnh hóa đơn '+v.id:'Lập hóa đơn bán hàng',v?.status==='wait'?'Chưa thu · Chốt lại sẽ thay phần giữ cũ và xác nhận lại giá.':'Chọn sản phẩm và xác nhận giá trước khi ghi nhận thu.',link('Danh sách hóa đơn','invoices','btn'))+
 '<div class="stepper"><div class="step current"><i>1</i>Chọn hàng</div><div class="step"><i>2</i>Chốt & giữ tồn</div><div class="step"><i>3</i>Xác minh thu</div><div class="step"><i>4</i>Hoàn tất</div></div>'+
 '<div class="pos-grid"><div class="stacks">'+card('Sản phẩm tại quầy',inside(addCartForm('sale'))+(sale.lines.length?'<div class="cart-table">'+cartRows(sale.lines,'sale')+'</div>':empty('Chưa có sản phẩm','Thêm SKU đang bán vào hóa đơn.')))+card('Khách hàng & phương thức',inside('<div class="form-grid">'+label('Hồ sơ khách',select('saleCustomer',optsCustomers(),sale.customer,'data-sale="customer"'))+label('Phương thức thanh toán',select('saleMethod',[['Tiền mặt','Tiền mặt'],['Chuyển khoản','Chuyển khoản']],sale.method,'data-sale="method"'))+'</div>'))+'</div>'+
 '<div class="summary-sticky">'+card('Tổng thanh toán',inside(summary([['Tổng sau giảm dòng G',money(calc.G)],['Giảm giá hóa đơn D',money(sale.discount)],['Phải thu (A)',money(calc.A),'total']])+'<div style="margin:15px 0">'+label('Giảm giá hóa đơn đã cấu hình',select('discount',[[0,'Không áp dụng'],[10001,'Giảm 10.001 ₫']],sale.discount,'data-sale="discount"'))+'</div>'+(calc.lines?'<p class="muted" style="margin:12px 0;font-size:12px">Phân bổ theo giá trị dòng, lưu vị trí từng đơn vị khi chốt.</p>':'')+(err?note(err,'alert'):'')+note('Nháp không xuất kho, không ghi doanh số.')+'<div class="stacks">'+button(v?.status==='wait'?'Chốt lại & giữ tồn':'Chốt hóa đơn & giữ tồn','hold-sale',{cls:'primary block',disabled:!sale.lines.length||err?'Cần sản phẩm và tổng hợp lệ':''})+(v?.status==='wait'?'':button('Lưu hóa đơn nháp','save-sale',{cls:'block',disabled:!sale.lines.length||err?'Cần sản phẩm hợp lệ':''}))+button('Làm mới giỏ','new-sale',{cls:'block ghost'})+'</div>'))+'</div></div>';
}
function invoicesPage(){return head('Hóa đơn','Tra cứu chứng từ, trạng thái thu và bàn giao theo phạm vi.',role==='TN'?button('+ Lập hóa đơn','new-sale',{cls:'primary'}):'')+
 '<section class="card">'+filter('Tìm mã hóa đơn, SKU hoặc sản phẩm',Object.entries(statuses).filter(([v])=>['draft','wait','paid','recon','complete','cancel_approval','cancel_refund','cancelled'].includes(v)))+invoiceRows(state.invoices)+'</section>'}
function invoicePage(id){
 const v=getReceipt(id);if(!v)return head('Không tìm thấy hóa đơn','Vui lòng kiểm tra mã.')+link('Quay lại','invoices','btn');
 const hide=role==='KHO',o=state.obligations.find(x=>x.source===v.id);let acts=[],next='';
 if(role==='TN'&&v.kind==='ban'){
  if(['draft','wait'].includes(v.status))acts.push(button(v.status==='draft'?'Mở nháp':'Sửa & chốt lại','edit-sale',{id,cls:'small'}));
  if(v.status==='wait'){acts.push(button(v.A===0?'Xác nhận không cần thu':'Ghi nhận thu','sale-pay',{id,cls:'primary'}));next='Thu ngân ghi thông tin tiền và xác minh đúng khoản phải thu.'}
  if(v.status==='paid'){acts.push(button('Hoàn tất bán','finish-sale',{id,cls:'primary'}));next='Xuất tồn và ghi doanh số một lần. Bàn giao do kho xác nhận riêng.'}
  if(['draft','wait','paid'].includes(v.status)||v.status==='recon'&&v.paymentState==='mismatch')acts.push(button('Đề nghị hủy','cancel-sale',{id,cls:'danger'}))
 }
 if(role==='KT'&&v.status==='recon')acts.push(button('Đối soát thu','resolve-sale',{id,cls:'primary'}));
 if(role==='KHO'&&v.kind==='ban'&&v.delivery==='pending')acts.push(button('Xác nhận giao đủ','hand-sale',{id,cls:'primary'}));
 if(role==='DT'&&v.status==='complete'&&v.delivery==='done')acts.push(button('Tiếp nhận đổi / trả','new-return',{id,cls:'primary'}));
 if(role==='QL'&&v.status==='cancel_approval')acts.push(button('Duyệt hoàn do hủy','approve-cancel',{id,extra:'ban-huy',cls:'primary'}));
 if(v.status==='recon'&&!next)next='Thu chưa rõ hoặc lệch: không hoàn tất hay thu lặp. Kế toán xử lý theo bằng chứng.';
 return head('Hóa đơn '+v.id,'Chi tiết chứng từ · '+(v.kind==='doi'?'Hóa đơn thay thế':'Bán hàng tại quầy'),link('← Hóa đơn','invoices','btn')+acts.join(''))+
 (next?note(next,v.status==='recon'?'':'info'):'')+'<div class="grid two">'+card('Thông tin hóa đơn',inside('<div class="actions" style="margin-bottom:16px">'+badge(v.status)+(v.delivery==='pending'?badge('wait','Chưa giao'):v.delivery==='done'?badge('done','Đã giao'):'')+'</div>'+fields([['Mã hóa đơn',v.id],['Loại',v.kind==='doi'?'Hóa đơn đổi':'Bán hàng'],['Ngày',date(v.at)],...(hide?[]:[['Phương thức',v.method],['Khách hàng',v.customer?pick(state.customers,v.customer)?.name||'Khách mẫu':'Khách lẻ'],['Nguồn đổi',v.source||'—']])]))+invLineTable(v,hide))+
 (hide?card('Giao nhận',inside(fields([['Tổng số đơn vị',v.lines.reduce((n,l)=>n+l.qty,0)],['Trạng thái',v.delivery==='pending'?'Chờ giao':v.delivery==='done'?'Đã giao':'Chưa ghi giao']]))):card('Giá trị & thanh toán',inside(summary([['Tổng hàng G',money(v.G)],['Giảm hóa đơn',money(v.D)],['Tổng giá trị A',money(v.A),'total'],...(v.kind==='doi'?[['Tín dụng đổi K',money(v.credit)]]:[]),['Tiền đã xác minh',money(v.paid)],['Trạng thái',statuses[v.status]]])+(o?'<div style="margin-top:15px">'+oBadge(o)+'<p class="muted" style="margin-top:8px">Nghĩa vụ do hủy: '+(role==='QL'||role==='KT'?link(o.id,'refund:'+o.id):e(o.id))+'</p></div>':''))))+'</div>'+
 (v.status==='complete'&&!hide?card('Quyền trả còn lại',table(['SKU','Đã mua','Còn tự do',moneyH('Giá trị còn tự do')],v.lines.map(l=>{const a=BA.remaining(state,v.id,l);return [e(l.sku),num(l.qty),num(a.length),tdMoney(a.reduce((n,x)=>n+x.value,0))]}))):'');
}
function makeReturn(id){
 const valid=state.invoices.filter(v=>v.status==='complete'&&v.delivery==='done'&&v.lines.some(l=>BA.remaining(state,v.id,l).length));
 const v=valid.find(x=>x.id===id)||valid[0];
 newR={invoice:v?.id||'',type:'tra',items:{},replacement:[],discount:0,date:DAY,reason:'',missing:false,evidence:''};
}
function returnNewPage(){
 if(!newR)makeReturn();
 let v=getReceipt(newR.invoice);const available=state.invoices.filter(v=>v.status==='complete'&&v.delivery==='done'&&v.lines.some(l=>BA.remaining(state,v.id,l).length));
 if(!v)return head('Tiếp nhận đổi trả','Không còn hóa đơn có quyền trả tự do.',link('Danh sách yêu cầu','returns','btn'))+card('Hóa đơn nguồn',empty('Không có nguồn đủ điều kiện','Hãy hoàn tất bán và bàn giao trước.'));
 let C=0;v.lines.forEach(l=>{const n=Math.max(0,Math.min(Number(newR.items[l.id])||0,BA.remaining(state,v.id,l).length));C+=BA.remaining(state,v.id,l).slice(0,n).reduce((x,y)=>x+y.value,0)});
 let S=0,estimateError='';if(newR.type==='doi'){if(!newR.replacement.length)estimateError='Chọn hàng thay thế để tính chênh lệch.';else try{S=BA.priceLines(state,newR.replacement,newR.discount).A}catch(err){estimateError=err.message}}
 let K=Math.min(C,S);
 const list=v.lines.map(l=>{const avail=BA.remaining(state,v.id,l),qty=newR.items[l.id]||0;return ['<strong>'+e(l.name)+'</strong><span class="sub">'+e(l.sku)+'</span>',num(l.qty),num(avail.length),tdMoney(avail.reduce((x,y)=>x+y.value,0)),'<input class="qty-input" type="number" aria-label="Số lượng trả '+e(l.name)+'" data-ret-item="'+e(l.id)+'" value="'+e(qty)+'" min="0" max="'+avail.length+'">']});
 return head('Tiếp nhận yêu cầu đổi trả','Bắt đầu từ một hóa đơn đã hoàn tất và giao hàng.',link('← Danh sách yêu cầu','returns','btn'))+
 '<div class="stepper"><div class="step current"><i>1</i>Tiếp nhận</div><div class="step"><i>2</i>Kiểm hàng</div><div class="step"><i>3</i>Gửi & duyệt</div><div class="step"><i>4</i>Thực hiện</div><div class="step"><i>5</i>Bàn giao / hoàn</div></div>'+
 '<div class="pos-grid"><div class="stacks">'+card('Hóa đơn nguồn',inside(label('Hóa đơn đã hoàn tất',select('invoice',available.map(v=>[v.id,v.id+' · '+date(v.at)+' · '+money(v.A)]),newR.invoice,'data-ret="invoice"'))+'<div style="height:14px"></div>'+fields([['Ngày bán',date(v.at)],['Phương thức gốc',v.method],['Giá trị gốc',money(v.A)]])))+
 card('Hàng khách muốn trả',table(['Sản phẩm','Đã mua','Còn trả',moneyH('Còn giá trị'),'SL trả'],list))+
 card('Lý do & phương án',inside('<div class="form-grid">'+label('Phương án',select('type',[['tra','Trả hàng'],['doi','Đổi hàng']],newR.type,'data-ret="type"'))+label('Ngày tiếp nhận tại quầy',input('retDate',newR.date,'date','data-ret="date" max="'+DAY+'"'))+label('Lý do',textarea('reason',newR.reason,'data-ret-text="reason" placeholder="Nhập lý do khách yêu cầu" maxlength="200"'),'full')+'<div class="full"><label class="check"><input type="checkbox" data-ret="missing" '+(newR.missing?'checked':'')+'> Mất chứng từ giấy</label>'+(newR.missing?label('Căn cứ thay thế',input('evidence',newR.evidence,'text','data-ret-text="evidence" placeholder="Chứng từ mẫu" maxlength="200"')):'')+'</div></div>'))+
 (newR.type==='doi'?card('Hàng thay thế',inside(addCartForm('return'))+(newR.replacement.length?cartRows(newR.replacement,'return'):empty('Chưa chọn hàng thay thế','Chọn ít nhất một SKU đang bán để đổi.'))+inside(label('Giảm giá hóa đơn thay thế',select('returnDiscount',[[0,'Không áp dụng'],[10001,'Giảm 10.001 ₫']],newR.discount,'data-ret="discount"')))):'')+'</div>'+
 '<div class="summary-sticky">'+card('Giá trị dự kiến',inside(summary([['Giá trị trả C',money(C)],['Hàng thay thế S',estimateError?'—':money(S)],['Tín dụng đổi K',estimateError?'—':money(K)],['Thu thêm T',estimateError?'—':money(Math.max(0,S-C)),!estimateError&&S>C?'emph':''],['Tiền cần hoàn F',estimateError?'—':money(Math.max(0,C-S)),!estimateError&&C>S?'emph':'']])+'<div style="margin-top:17px">'+(estimateError?note(estimateError,'alert'):note('Đây là dự kiến. Giá trị và quyền trả được kiểm tra, giữ khi gửi yêu cầu sau bước kho.'))+'</div>'+button('Lưu tiếp nhận & chuyển kiểm hàng','create-return',{cls:'primary block',disabled:estimateError||(!Object.values(newR.items).some(x=>Number(x)>0)?'Chọn số lượng trả':'')})))+'</div></div>';
}
function returnsPage(){return head('Đổi trả hàng','Theo dõi nguồn, chênh lệch, phiên bản duyệt và bàn giao.',role==='DT'?button('+ Tiếp nhận yêu cầu','new-return',{cls:'primary'}):'')+
 '<section class="card">'+filter('Tìm mã yêu cầu, hóa đơn hoặc sản phẩm',Object.entries(statuses).filter(([v])=>['draft','approval','ready','recon','accepted','done','cancelling','cancel_approval','cancel_refund','rejected','cancelled'].includes(v)))+returnRows(state.returns)+'</section>'}
function returnPage(id){
 const r=getReturn(id);if(!r)return head('Không tìm thấy yêu cầu','Vui lòng kiểm tra mã.')+link('Quay lại','returns','btn');
 const v=getReceipt(r.invoice),o=state.obligations.find(x=>x.source===r.id),hide=role==='KHO';let a=[],next='';
 const inspected=r.items.every(x=>x.received===x.qty);
 if(r.status==='draft'){next=inspected?'Kho đã kiểm đủ. Nhân viên đổi trả kiểm tra và gửi yêu cầu.':'Kho cần nhận và phân loại đúng số lượng. Chưa tăng tồn cửa hàng.';if(role==='KHO'&&!inspected)a.push(button('Nhận & kiểm hàng','inspect',{id,cls:'primary'}));if(role==='DT'&&inspected)a.push(button('Gửi yêu cầu','send-return',{id,cls:'primary'}))}
 if(r.status==='approval'){next='Chờ quản lý độc lập duyệt theo phiên bản và căn cứ.';if(role==='QL')a.push(button('Xem quyết định duyệt','approve-return',{id,cls:'primary'}));}
 if(r.status==='ready'){
  next=r.t>r.paid?'Thu ngân cần xác minh đúng khoản thu thêm theo phương thức gốc.':'Đủ điều kiện tiền. Đổi trả kiểm tra cuối và chấp nhận.';
  if(role==='TN'&&r.t>r.paid)a.push(button('Ghi nhận thu thêm','pay-topup',{id,cls:'primary'}));
  if(role==='DT')a.push(button('Chấp nhận '+(r.type==='tra'?'trả hàng':'đổi hàng'),'accept-return',{id,cls:'primary',disabled:r.t!==r.paid?'Chưa xác minh đúng thu T':''}));
 }
 if(role==='DT'&&['approval','ready'].includes(r.status)&&r.type==='doi'&&!r.paid)a.push(button('Sửa hàng thay thế','revise-return',{id}));
 if(role==='DT'&&(['draft','approval','ready'].includes(r.status)||r.status==='recon'&&r.paymentState==='mismatch'))a.push(button('Đề nghị hủy','cancel-return',{id,cls:'danger'}));
 if(r.status==='recon'){next='Thu chênh lệch chưa rõ/lệch. Không thu lại hoặc chấp nhận trước đối soát.';if(role==='KT')a.push(button('Đối soát thu thêm','resolve-topup',{id,cls:'primary'}))}
 if(r.status==='accepted'){next=r.delivery==='pending'?'Kho xác nhận giao hàng thay thế; chưa được chi khi chưa đủ bàn giao.':'Hàng đã ghi nhận, theo dõi nghĩa vụ hoàn riêng.';if(role==='KHO'&&r.delivery==='pending')a.push(button('Xác nhận giao hàng thay thế','hand-return',{id,cls:'primary'}))}
 if(['cancelling','cancel_approval','cancel_refund','rejected'].includes(r.status)&&!r.returned){next='Cần trả hàng đang giữ cho khách. Q chỉ giảm sau xác nhận giao thực tế.';if(role==='KHO')a.push(button('Xác nhận trả hàng khách','hand-return',{id,cls:'primary'}))}
 if(role==='QL'&&r.status==='cancel_approval'){a.push(button('Duyệt hoàn do hủy','approve-cancel',{id,extra:'huy-doi',cls:'primary'}));next='Có thực thu trước chấp nhận. Cần duyệt độc lập hoàn toàn bộ thực thu.'}
 if(o&&['KT','QL'].includes(role))a.push(link('Mở nghĩa vụ hoàn','refund:'+o.id,'btn'));
 const phase=r.status==='draft'?(inspected?2:1):r.status==='approval'?2:r.status==='ready'||r.status==='recon'?3:r.status==='accepted'?4:r.status==='done'?5:4;
 const steps=['Tiếp nhận','Kiểm hàng','Gửi & duyệt','Thực hiện','Bàn giao / hoàn'];
 const amounts=summary([['Giá trị hàng trả C',money(r.c)],['Giá trị thay thế S',money(r.s)],['Tín dụng đổi K',money(r.k)],['Thu thêm T',money(r.t)],['Đã xác minh thu thêm',money(r.paid)],['Tiền cần hoàn F',money(r.f),'total']]);
 const decision=BA.reasons(state,r).concat(r.f>0&&BA.xFor(state,r)>2000000?['F > 0 và X vượt 2.000.000 ₫']:[]);
 const main=card('Thông tin yêu cầu',inside('<div class="actions" style="margin-bottom:15px">'+badge(r.status)+badge(r.approved?'approved':r.status==='approval'?'approval':'draft',r.approved?'Duyệt v'+r.approved.version:r.status==='approval'?'Chờ duyệt':'Duyệt theo điều kiện')+'</div>'+fields([['Hóa đơn nguồn',r.invoice],['Loại',r.type==='tra'?'Trả hàng':'Đổi hàng'],['Ngày tiếp nhận',date(r.date)],['Phiên bản','v'+r.version],['Lý do',r.reason],...(hide?[]:[['Phương thức gốc',v.method]])])+(decision.length&&!hide?'<div style="margin-top:14px">'+note(decision.join(' · '),'')+'</div>':'')))+card('Hàng cần trả / kiểm tra',table(['SKU / sản phẩm','SL yêu cầu','Đã nhận (lịch sử)','Đạt','Lỗi',...(hide?[]:[moneyH('Giá trị C')])],r.items.map(i=>['<strong>'+e(i.name)+'</strong><span class="sub">'+e(i.sku)+'</span>',num(i.qty),num(i.received),num(i.good),num(i.bad),...(hide?[]:[tdMoney(i.value)])])))+
 (r.type==='doi'?card('Hàng thay thế',table(['SKU / sản phẩm','SL',...(hide?[]:[moneyH('Giá trị S')])],r.replacement.map(l=>['<strong>'+e(l.name)+'</strong><span class="sub">'+e(l.sku)+'</span>',num(l.qty),...(hide?[]:[tdMoney(l.a)])]))):'');
 let side=hide?card('Trạng thái bàn giao',inside(fields([['Hàng kiểm tra',inspected?'Đủ':'Chưa đủ'],['Hàng thay thế',r.delivery==='pending'?'Chờ giao':r.delivery==='done'?'Đã giao / nhận':'Chưa thực hiện'],['Trả lại khách',r.returned?'Đã trả':'Theo tiến độ']]))):card('Giá trị & chênh lệch',inside(amounts+(!['draft','done','accepted'].includes(r.status)?'<div style="margin-top:15px">'+summary([['Lũy kế hoàn X',money(BA.xFor(state,r))]])+'</div>':'')))+
 card('Tiến độ độc lập',inside(fields([['Phê duyệt',r.approved?'Đã duyệt':r.status==='approval'?'Chờ duyệt':'Theo điều kiện'],['Thu thêm',r.t===0?'Không cần':r.paid===r.t?'Đúng':r.status==='recon'?'Đối soát':'Chưa thu'],['Hàng',r.delivery==='pending'?'Chờ giao':r.delivery==='done'?'Đã xác nhận':r.returned?'Đã trả lại':inspected?'Đã kiểm':'Chờ kiểm'],['Nghĩa vụ hoàn',o?BA.oStatus(o):'Chưa phát sinh'],['Hóa đơn đổi',r.newInvoice||'—']])+ (o?'<p style="margin-top:14px">'+oBadge(o)+'</p>':'')));
 return head('Yêu cầu '+r.id,'Theo dõi hồ sơ đổi/trả và các bước phối hợp.',link('← Đổi trả','returns','btn')+a.join(''))+
 (['cancelling','cancel_approval','cancel_refund','rejected','cancelled'].includes(r.status)?'':'<div class="stepper">'+steps.map((s,i)=>'<div class="step '+(i<phase?'done':i===phase?'current':'')+'"><i>'+(i<phase?'✓':i+1)+'</i>'+e(s)+'</div>').join('')+'</div>')+
 (next?note(next,['approval','recon','cancelling'].includes(r.status)?'':'info'):'')+'<div class="grid two"><div class="stacks">'+main+'</div><div class="stacks">'+side+'</div></div>';
}
function approvalsPage(){
 const list=[...state.returns.filter(r=>r.status==='approval').map(r=>({id:r.id,kind:'Đổi trả',source:r.invoice,value:r.f,x:BA.xFor(state,r),reason:BA.reasons(state,r).join(' · ')||'Vượt ngưỡng lũy kế',link:'return:'+r.id})),
 ...state.invoices.filter(v=>v.status==='cancel_approval').map(v=>({id:v.id,kind:'Hủy bán có thu',source:v.id,value:v.paid,reason:'Hoàn toàn bộ thực thu',link:'invoice:'+v.id})),
 ...state.returns.filter(r=>r.status==='cancel_approval').map(r=>({id:r.id,kind:'Hủy đổi có thu',source:r.invoice,value:r.paid,reason:'Hoàn thực thu thêm',link:'return:'+r.id})),
 ...state.adjustments.filter(a=>a.status==='approval').map(a=>({id:a.id,kind:'Điều chỉnh tồn',source:a.sku,reason:a.reason,adjust:true}))];
 return head('Phê duyệt','Quản lý quyết định độc lập theo nội dung và phiên bản đã gửi.')+
 '<div class="grid three">'+kpi('Tổng chờ duyệt',num(list.length),'Việc cần xem xét','✓')+kpi('Đổi/trả ngoại lệ',num(state.returns.filter(x=>x.status==='approval').length),'Theo chính sách và F/X','↔')+kpi('Phiếu điều chỉnh',num(state.adjustments.filter(x=>x.status==='approval').length),'Chưa thay số dư kho','▥')+'</div>'+
 card('Hàng đợi quyết định',filter('Tìm mã hồ sơ hoặc nguồn')+table(['Mã hồ sơ','Nghiệp vụ','Nguồn',moneyH('Tiền đề nghị'),moneyH('Lũy kế X'),'Căn cứ','Thao tác'],list.map(x=>({search:x.id+' '+x.source+' '+x.kind,cells:[x.link?link(x.id,x.link):e(x.id),e(x.kind),e(x.source),x.value!==undefined?tdMoney(x.value):'—',x.x!==undefined?tdMoney(x.x):'—',e(x.reason),x.adjust?button('Xem & duyệt','decide-adjust',{id:x.id,cls:'small'}):link('Xem hồ sơ',x.link,'btn small')]}))))+
 '<div style="margin-top:16px">'+note('Duyệt không thay thế kiểm soát cứng: không tự duyệt, không bỏ qua nguồn sai, thiếu tồn hoặc thu chưa rõ. Nếu nội dung thay đổi, quyết định trước hết hiệu lực.')+'</div>';
}
function refundsPage(){
 const r=BA.report(state);
 return head('Hoàn tiền & đối soát','Nghĩa vụ cố định, số hoàn hợp lệ và thực chi theo dõi độc lập.')+
 '<div class="grid three">'+kpi('Còn phải hoàn',money(r.debt),'Tổng N − P hợp lệ','◈')+kpi('Đang giữ H',money(state.obligations.reduce((n,o)=>n+o.h,0)),'Không tính là đã hoàn','◷')+kpi('Đang đối soát',num(state.obligations.filter(o=>BA.openAttempt(o)).length),'Không tạo chi mới','!')+'</div>'+
 '<section class="card">'+filter('Tìm mã nghĩa vụ hoặc nguồn',[['open','Chờ hoàn / một phần'],['unknown','Chờ đối soát'],['closed','Đã hoàn đủ']])+obligationRows(state.obligations)+'</section>';
}
function refundPage(id){
 const o=getOb(id);if(!o)return head('Không tìm thấy nghĩa vụ','Vui lòng kiểm tra mã.')+link('Quay lại','refunds','btn');
 const a=BA.openAttempt(o),allowed=BA.canPay(state,o),source=(o.kind==='ban-huy'?'invoice:':'return:')+o.source;
 const actions=role==='KT'? a?button(a.status==='mismatch'?'Xử lý sai lệch có căn cứ':'Ghi kết quả / đối soát','payout-result',{id,cls:'primary'}):!o.closedAt?button('Chuẩn bị lần chi','prepare-payout',{id,cls:'primary',disabled:!allowed?'Chưa đủ bàn giao':''}):'':'';
 return head('Nghĩa vụ '+o.id,'Xác minh kết quả bằng chứng từ giả lập; không chuyển tiền thật.',link('← Hoàn tiền','refunds','btn')+actions)+
 (a?note(a.status==='mismatch'?'Thực chi sai lệch được ghi riêng; không tự cấn vào P. Cần căn cứ giải quyết.':'Đang có lần chi chưa giải quyết. Không tạo lần mới dù còn số chưa giữ.',''):!allowed?note('Nguồn chưa đủ bàn giao; kho xác nhận trước khi kế toán chuẩn bị chi.',''):'')+
 '<div class="grid kpis">'+kpi('N · Phải hoàn',money(o.n),'Cố định theo nguồn','◈')+kpi('P · Đã đối chiếu hợp lệ',money(o.p),'Không cộng trùng chứng từ','✓')+kpi('H · Đang giữ',money(o.h),'Lần chi đang xử lý','◷')+kpi('Còn phải hoàn',money(o.n-o.p),'N − P','∑')+'</div>'+
 '<div class="grid two">'+card('Lịch sử lần chi',table(['Mã lần chi',moneyH('Dự kiến'),moneyH('Thực chi'),'Kết quả','Tham chiếu'],o.attempts.map(a=>[e(a.id),tdMoney(a.amount),tdMoney(a.actual),badge(a.status),e(a.ref||'—')])))+
 card('Thông tin nghĩa vụ',inside(oBadge(o)+'<div style="margin-top:14px">'+fields([['Nguồn',o.source],['Loại',o.kind==='tra-doi'?'Hoàn do đổi/trả':'Hoàn do hủy'],['Phương thức gốc',o.method],['Ngày phát sinh',date(o.at)],['Bàn giao',allowed?'Đủ điều kiện':'Chưa đủ'],['Số chưa giữ',money(o.n-o.p-o.h)]])+'</div><p style="margin-top:15px">'+link('Mở hồ sơ nguồn',source,'btn small')+'</p>'))+'</div>';
}
function inventoryPage(){
 const all=['QL','KHO'].includes(role),acts=role==='KHO'?button('Đề nghị điều chỉnh','propose-adjust')+button('+ Nhập kho','receive',{cls:'primary'}):'';
 const rows=state.products.map(p=>({search:p.id+' '+p.name,status:p.active?'active':'inactive',cells:['<strong>'+e(p.name)+'</strong><span class="sub">'+e(p.id)+'</span>',e(p.group),...(all?[num(p.b),num(p.r)]:[]),'<strong class="numeric">'+num(p.b-p.r)+'</strong>',...(all?[num(p.u),num(BA.qFor(state,p.id))]:[]),badge(p.active?'done':'draft',p.active?'Đang bán':'Ngừng bán')]}));
 return head('Kho hàng',all?'Tách tồn bán được B, giữ R, không bán được U và hàng khách đang giữ Q.':'Tra cứu tồn khả dụng theo phạm vi quầy.',acts)+
 '<div class="card">'+filter('Tìm mã SKU hoặc tên',[['active','Đang bán'],['inactive','Ngừng bán']])+table(['SKU / Sản phẩm','Nhóm',...(all?['B · Bán được','R · Giữ']:[]),'Khả dụng',...(all?['U · Không bán được','Q · Hàng khách']:[]),'Trạng thái'],rows)+'</div>'+
 (all?'<div style="margin-top:18px" class="stacks">'+card('Phiếu điều chỉnh',table(['Mã phiếu','SKU','Δ B','Δ U','Lý do','Trạng thái','Thao tác'],state.adjustments.map(a=>[e(a.id),e(a.sku),num(a.db),num(a.du),e(a.reason),badge(a.status),role==='QL'&&a.status==='approval'?button('Quyết định','decide-adjust',{id:a.id,cls:'small'}):role==='KHO'&&a.status==='approved'?button('Thực hiện','apply-adjust',{id:a.id,cls:'small primary'}):'—'])))+
 card('Sổ biến động gần đây',table(['Ngày','Nguồn','SKU','Δ B','Δ R','Δ U','B / R / U sau','Nội dung'],state.moves.slice(0,20).map(m=>[date(m.at),e(m.source),e(m.sku),num(m.db),num(m.dr),num(m.du),[m.b,m.r,m.u].join(' / '),e(m.detail)])))+'</div>':'');
}
function catalogPage(){
 return head('Sản phẩm & giá','Tra cứu giá hiệu lực, nhóm và trạng thái. Hóa đơn đã chốt giữ lịch sử.',role==='QL'?button('+ Thêm SKU','product',{cls:'primary'}):'')+
 '<section class="card">'+filter('Tìm mã SKU, tên hoặc nhóm',[['active','Đang bán'],['inactive','Ngừng bán']])+table(['SKU / Sản phẩm','Nhóm',moneyH('Giá hiệu lực'),moneyH('Giảm mỗi đơn vị'),'Khả dụng','Chính sách nhóm','Trạng thái',...(role==='QL'?['Thao tác']:[])],state.products.map(p=>({search:p.id+' '+p.name+' '+p.group,status:p.active?'active':'inactive',cells:['<strong>'+e(p.name)+'</strong><span class="sub">'+e(p.id)+' · v'+p.version+'</span>',e(p.group),tdMoney(p.price),tdMoney(p.promo),num(p.b-p.r),p.restricted?'Cần xem xét':'Thông thường',badge(p.active?'done':'draft',p.active?'Đang bán':'Ngừng bán'),...(role==='QL'?[button('Sửa','product',{id:p.id,cls:'small'})]:[])]})))+'</section>';
}
function customersPage(){return head('Khách hàng','Hồ sơ tùy chọn. Khách lẻ không cần tài khoản hoặc thông tin liên hệ.',button('+ Hồ sơ khách mẫu','customer',{cls:'primary'}))+
 note('Chỉ dùng thông tin giả lập. Không nhập dữ liệu cá nhân thật.')+'<section class="card">'+filter('Tìm tên hoặc mã khách')+table(['Mã','Tên hiển thị','Liên hệ mẫu','Giao dịch gần nhất','Trạng thái','Thao tác'],state.customers.map(c=>({search:c.id+' '+c.name,cells:[e(c.id),e(c.name),c.hidden?'Đã ẩn':e(c.contact||'—'),date(c.last),badge(c.hidden?'draft':'done',c.hidden?'Ẩn liên hệ':'Đang dùng'),c.hidden?'—':button('Sửa','customer',{id:c.id,cls:'small'})+(role==='QL'&&c.last<='2025-12-20'?' '+button('Ẩn liên hệ','hide-customer',{id:c.id,cls:'small'}):'')]})))+'</section>'}
function reportsPage(){
 const r=BA.report(state,reportRange.from,reportRange.to);
 const daily=[...new Set([...state.invoices.map(v=>v.at.slice(0,10)),...state.returns.filter(v=>v.acceptedAt).map(v=>v.acceptedAt.slice(0,10)),...state.cash.map(v=>v.at.slice(0,10))])].filter(d=>d>=reportRange.from&&d<=reportRange.to).sort();
 return head('Báo cáo vận hành','Theo thời điểm nghiệp vụ · Múi giờ Việt Nam · Dữ liệu mô phỏng.')+
 '<section class="card" style="margin-bottom:18px"><form class="toolbar" data-form="report"><div class="inline-fields">'+label('Từ ngày',input('from',reportRange.from,'date','required'))+label('Đến ngày',input('to',reportRange.to,'date','required'))+'<button class="btn primary" type="submit">Áp dụng bộ lọc</button></div></form></section>'+
 '<div class="grid kpis">'+kpi('Doanh số hóa đơn',money(r.sale),'A/S hóa đơn hoàn tất','▤')+kpi('Giá trị hàng trả',money(r.returned),'C theo ngày chấp nhận','↔')+kpi('Doanh thu thuần',money(r.net),'Doanh số − C','∑')+kpi('Nghĩa vụ còn mở',money(r.debt),'Tại ngày kết thúc · N − P','◈')+'</div>'+
 '<div class="grid equal">'+card('Dòng tiền thực đã xác minh',inside(summary([['Tiền thu',money(r.income)],['Tiền chi',money(r.out)],['Dòng tiền thuần',money(r.cashNet),'total']])+ '<p class="muted" style="font-size:12px;margin-top:15px">Không tính tín dụng đổi K; thực chi sai lệch vẫn phản ánh tiền đã chuyển.</p>'))+card('Cần đối soát',inside(fields([['Thu chưa rõ / lệch',state.invoices.filter(x=>x.status==='recon').length+state.returns.filter(x=>x.status==='recon').length],['Lần chi chưa rõ / lệch',state.obligations.filter(x=>BA.openAttempt(x)).length],['Tiền đang giữ H',money(state.obligations.reduce((n,o)=>n+o.h,0))]])+'<p style="margin-top:15px">'+link('Xem nghĩa vụ hoàn','refunds','btn small')+'</p>'))+'</div>'+
 card('Chi tiết theo ngày',table(['Ngày',moneyH('Doanh số'),moneyH('Giá trị trả'),moneyH('Thuần nghiệp vụ'),moneyH('Thu'),moneyH('Chi'),moneyH('Dòng tiền thuần')],daily.map(d=>{const k=BA.report(state,d,d);return [date(d),tdMoney(k.sale),tdMoney(k.returned),tdMoney(k.net),tdMoney(k.income),tdMoney(k.out),tdMoney(k.cashNet)]})))+
 '<div style="margin-top:18px">'+card('Nguồn tiền đã xác minh trong kỳ',table(['Ngày','Nguồn','Loại','Phương thức',moneyH('Thực tế'),'Tham chiếu'],state.cash.filter(x=>x.at.slice(0,10)>=reportRange.from&&x.at.slice(0,10)<=reportRange.to).map(x=>[date(x.at),e(x.source),x.kind==='thu'?'Thu':'Chi',e(x.method),tdMoney(x.amount),e(x.ref)])))+'</div>';
}
function shiftPage(){
 const list=state.issues.filter(x=>role==='QL'||role==='KT'&&['KT','TN','DT'].includes(x.role)||x.role===role);
 const open=[...state.invoices.filter(v=>v.status==='recon').map(v=>({id:v.id,reason:'Thu chưa rõ / lệch',to:'invoice:'+v.id,owner:'KT'})),...state.returns.filter(v=>v.status==='recon').map(v=>({id:v.id,reason:'Thu T chưa rõ / lệch',to:'return:'+v.id,owner:'KT'})),...state.returns.filter(v=>v.status==='approval'||v.status==='cancel_approval').map(v=>({id:v.id,reason:'Chờ duyệt',to:'return:'+v.id,owner:'QL'})),...state.obligations.filter(v=>BA.openAttempt(v)).map(v=>({id:v.id,reason:'Chi đang đối soát',to:'refund:'+v.id,owner:'KT'})),...state.adjustments.filter(a=>a.status==='approval'||a.status==='approved').map(a=>({id:a.id,reason:'Phiếu điều chỉnh '+statuses[a.status],to:'inventory',owner:'KHO'}))].filter(x=>canPage(pageMap[x.to.split(':')[0]]||x.to.split(':')[0]));
 return head('Đối soát cuối ca','Ca C01 → C02 · Không tự giải phóng giữ hoặc đóng sự việc khi hết ca.',button('+ Ghi sự việc bàn giao','issue',{cls:'primary'}))+
 '<div class="grid equal">'+card('Việc đang mở',table(['Nguồn','Vấn đề','Phụ trách'],open.map(x=>[link(x.id,x.to),e(x.reason),e(roles[x.owner])])))+card('Sự việc đã bàn giao',table(['Mã','Nguồn','Nội dung','Người theo dõi','Trạng thái'],list.map(x=>[e(x.id),e(x.source),e(x.reason),e(x.assignee),badge('open','Đang mở')])))+'</div>'+note('Ghi căn cứ và người theo dõi. Sự việc tiền phải quay về luồng đối soát; chênh tồn phải đi phiếu có phê duyệt.');
}
function staffTable(){return table(['Mã nhân viên','Tên hiển thị','Vai trò','Trạng thái'],state.staff.map(u=>[e(u.id),e(u.name),e(u.roles.map(r=>roles[r]).join(', ')),badge(u.active?'done':'draft',u.active?'Hoạt động':'Ngừng hoạt động')]))}
function staffPage(){return head('Tài khoản & quyền','Danh tính nội bộ và căn cứ cấp quyền. Không phải xác thực sản xuất.',role==='QL'?button('+ Xác nhận cấp quyền','right-request',{cls:'primary'}):'')+
 '<div class="stacks">'+card('Nhân viên nội bộ',staffTable())+card('Yêu cầu cấp quyền',table(['Mã','Nhân viên','Vai trò','Căn cứ','Trạng thái','Thao tác'],state.rights.map(v=>[e(v.id),e(v.person),e(roles[v.target]),e(v.reason),badge(v.status),role==='QT'&&v.status==='approved'?button('Áp dụng quyền','apply-role',{id:v.id,cls:'small primary'}):'—'])))+'</div>'}
function auditPage(){
 const events=state.audit.filter(x=>role==='QL'||role==='QT'&&['QL','QT'].includes(x.role)&&(/quyền/.test(x.action))||role==='KT'&&(/thu|chi|hoàn|đối soát/i.test(x.action)));
 return head('Nhật ký thao tác','Lịch sử mô phỏng theo phạm vi vai trò, không hỗ trợ sửa/xóa.')+
 '<section class="card">'+filter('Tìm mã nguồn hoặc hành động')+table(['Thời điểm mẫu','Nguồn','Vai trò','Hành động','Chi tiết'],events.map(a=>({search:a.source+' '+a.action+' '+a.detail,cells:[date(a.at)+' · 10:30',e(a.source),e(roles[a.role]),e(a.action),e(a.detail)]})))+'</section>';
}
function loginPage(){return '<div class="login-page"><div class="login-card"><div class="brand-icon">SR</div><h1>Bán hàng & Đổi trả</h1><p class="muted">Chọn vai trò để trải nghiệm hệ thống bằng dữ liệu mẫu. Không cần mật khẩu hay tài khoản thật.</p><div class="login-roles">'+Object.entries(roles).map(([k,v])=>'<button data-action="login-role" data-id="'+k+'" class="login-role"><i>'+k+'</i>'+e(v)+'</button>').join('')+'</div><p class="muted">Prototype BA cá nhân · Nguyễn Hữu Tú · Phase 08</p></div></div>'}
function render(){
 if(role==='out'){app.innerHTML=loginPage();return}
 const hash=location.hash.slice(1)||'home',split=hash.split(':'),page=pageMap[split[0]]||split[0],id=split[1]||'';
 if(!canPage(page)||(split[0]==='new-return'&&role!=='DT')){notify('Bạn không có quyền truy cập màn hình này ở vai trò đang chọn.',true);if(hash!=='home'){location.hash='home';return}}
 let main='';
 const views={home:dashboard,sales:salesPage,invoices:invoicesPage,invoice:()=>invoicePage(id),returns:returnsPage,return:()=>returnPage(id),'new-return':returnNewPage,approvals:approvalsPage,refunds:refundsPage,refund:()=>refundPage(id),inventory:inventoryPage,catalog:catalogPage,customers:customersPage,reports:reportsPage,shift:shiftPage,staff:staffPage,audit:auditPage};
 try{main=(views[split[0]]||dashboard)()}catch(err){main=head('Không thể hiển thị màn hình',err.message,link('Về tổng quan','home','btn'));console.error(err)}
 let group='',links='';for(const n of nav.filter(n=>n[4].includes(role))){if(n[3]!==group){group=n[3];if(group!=='TẤT CẢ')links+='<div class="nav-label">'+group+'</div>'}links+='<a href="#'+n[0]+'" class="nav-link '+(page===n[0]?'active':'')+'" '+(page===n[0]?'aria-current="page"':'')+'><span class="nav-icon" aria-hidden="true">'+n[2]+'</span>'+e(n[1])+'</a>'}
 app.innerHTML='<div class="shell"><aside class="sidebar"><a href="#home" class="brand"><span class="brand-icon">SR</span><span><strong>Bán hàng & Đổi trả</strong><small>Quản lý cửa hàng</small></span></a><nav class="nav" aria-label="Điều hướng">'+links+'</nav><div class="side-bottom"><a href="huong-dan.html" target="_blank" rel="noopener">Hướng dẫn trải nghiệm</a><a href="wireframes.html" target="_blank" rel="noopener">▦  Xem Wireframe</a><a href="https://github.com/nguyenhuutu19082020/Sales-Returns-Management-BA/tree/main/docs/08-thiet-ke-giao-dien" target="_blank" rel="noopener">Tài liệu Phase 08</a>'+button('Khôi phục dữ liệu mẫu','reset',{cls:''})+button('Đăng xuất demo','logout')+'</div></aside>'+
 '<div class="work"><header class="topbar"><div class="top-left"><strong>Cửa hàng mẫu</strong><span class="demo-pill">Dữ liệu mô phỏng</span></div><div class="top-right"><small class="top-date">Ca C01 · '+date(DAY)+'</small><div class="role-wrap"><label for="role-select">Vai trò demo</label><select id="role-select" aria-label="Chuyển vai trò demo">'+roleOpts()+'</select></div><span class="avatar">'+role+'</span><button class="btn small" data-action="logout" title="Thoát vai trò demo">Thoát</button></div></header><main id="main" class="content" tabindex="-1">'+main+'<footer class="footer"><span>Nguyễn Hữu Tú · BA Portfolio · Prototype 0.8.1</span><span>Không kết nối thanh toán thật · Dữ liệu cục bộ</span></footer></main></div></div>';
}
// Form actions. Confirmations display source and consequences before changing the model.
const amountField=(name,value=0,min=0)=>input(name,value,'number','min="'+min+'" step="1" required');
const reasonField=(value='')=>label('Lý do / căn cứ',textarea('reason',value,'required maxlength="200" placeholder="Căn cứ mô phỏng"'),'full');
const referenceField=(value='')=>label('Tham chiếu chứng từ mẫu',input('ref',value,'text','required maxlength="120"'),'full');
const defaultRef=prefix=>prefix+'-'+(state.seq+1);
const chooseDecision=()=>label('Quyết định',select('decision',[['approve','Duyệt'],['deny','Từ chối']],'approve'));
function showSalePay(id){
 const v=getReceipt(id);
 if(v.A===0){confirm('Không cần thu',v.id+' · Giá trị hóa đơn bằng 0. Không tạo sự kiện tiền thực.',()=>run('salePay',{id},'invoice:'+id));return}
 const body=note('Phải thu '+money(v.A)+' · '+v.method+'. Dùng chứng từ giả lập.')+'<div class="form-grid">'+
 label('Kết quả xác minh',select('result',[['correct','Đã xác minh số thực thu'],['unknown','Chưa rõ · chuyển đối soát']],'correct'),'full')+
 label(v.method==='Tiền mặt'?'Khách đưa':'Số thực thu',amountField('amount',v.A))+
 (v.method==='Tiền mặt'?label('Tiền thối',amountField('change',0)):'')+
 referenceField(defaultRef('THU-MAU'))+'</div>';
 showDialog('Ghi nhận thu '+id,body,f=>run('salePay',{id,...f},'invoice:'+id),'Ghi nhận thu');
}
function resolvePay(id,ret=false){
 const v=ret?getReturn(id):getReceipt(id),expected=ret?v.t:v.A;
 const mismatch=v.paymentState==='mismatch';
 const opts=mismatch?[['cancel','Không tiếp tục · đề nghị hủy']]:[['correct','Có bằng chứng thực thu'],['none','Chắc chắn chưa thu'],['unknown','Vẫn chưa rõ']];
 showDialog('Đối soát khoản thu',note('Nguồn '+id+' · Dự kiến '+money(expected)+'. Không sửa giá để hợp thức hóa sai lệch.')+
 '<div class="form-grid">'+label('Kết quả',select('result',opts,opts[0][0]),'full')+(mismatch?'':label('Thực thu xác minh',amountField('amount',expected))+referenceField(defaultRef('THU-DS')))+reasonField()+'</div>',
 f=>run(ret?'resolveTopup':'resolveSale',{id,...f},(ret?'return:':'invoice:')+id),'Lưu kết quả');
}
function showTopup(id){
 const r=getReturn(id),v=getReceipt(r.invoice);
 showDialog('Thu thêm khi đổi '+id,note('T = '+money(r.t)+' · '+v.method+' (kế thừa nguồn).')+'<div class="form-grid">'+label('Kết quả xác minh',select('result',[['correct','Đã xác minh thực thu'],['unknown','Chưa rõ · đối soát']],'correct'),'full')+label('Số thực thu thêm',amountField('amount',r.t))+referenceField(defaultRef('THU-T'))+'</div>',
 f=>run('payTopup',{id,...f},'return:'+id),'Ghi nhận thu thêm');
}
function routeBySource(id){return getReceipt(id)?'invoice:'+id:getReturn(id)?'return:'+id:'home'}
function action(name,id,extra){
 switch(name){
 case 'close-modal':modal.close();return;
 case 'reset':confirm('Khôi phục dữ liệu mẫu','Toàn bộ thay đổi demo trong trình duyệt này sẽ bị xóa. Không ảnh hưởng GitHub.',()=>{state=BA.seed();persist();sale=null;newR=null;modal.close();notify('Đã khôi phục dữ liệu mẫu.');route('home')},'Khôi phục');return;
 case 'logout':setRole('out');return;
 case 'login-role':setRole(id);return;
 case 'new-sale':makeSale();route('sales');return;
 case 'edit-sale':makeSale(id);route('sales');return;
 case 'cart-remove':(extra==='sale'?sale.lines:newR.replacement).splice(Number(id),1);render();return;
 case 'save-sale':run('saveSale',salePayload(),id=>'invoice:'+id,'Đã lưu hóa đơn nháp.');sale=null;return;
 case 'hold-sale':confirm('Chốt hóa đơn & giữ tồn','Xác nhận giá, giảm và số lượng. Chốt giữ tồn nhưng chưa xuất hàng hoặc ghi doanh số.',()=>{run('holdSale',salePayload(),id=>'invoice:'+id,'Đã chốt và giữ đủ tồn.');sale=null},'Chốt & giữ tồn');return;
 case 'sale-pay':showSalePay(id);return;
 case 'resolve-sale':resolvePay(id);return;
 case 'finish-sale':confirm('Hoàn tất bán',id+' · Ghi hóa đơn, xuất tồn và doanh số một lần; bàn giao vật lý xác nhận riêng.',()=>run('finishSale',{id},'invoice:'+id),'Hoàn tất bán');return;
 case 'cancel-sale':showDialog('Đề nghị hủy '+id,note('Nếu có thực thu đã xác minh, cần duyệt độc lập hoàn toàn bộ. Không hủy hóa đơn hoàn tất.')+reasonField(),f=>run('cancelSale',{id,...f},'invoice:'+id),'Gửi hủy');return;
 case 'hand-sale':confirm('Xác nhận giao đủ',id+' · Đã giao tất cả hàng ghi trên chứng từ cho khách. Không ghi xuất lại.',()=>run('handSale',{id},'invoice:'+id),'Xác nhận giao');return;
 case 'new-return':makeReturn(id);route('new-return');return;
 case 'create-return':{
  const p={...newR,items:Object.entries(newR.items).map(([line,qty])=>({line,qty}))};
  run('createReturn',p,id=>'return:'+id,'Đã tạo hồ sơ tiếp nhận. Chuyển vai trò Kho để kiểm hàng.');newR=null;return;
 }
 case 'inspect':{
  const r=getReturn(id);
  let body=note('Nhận đúng lượng khách giao. Lượng đạt + lỗi phải bằng lượng yêu cầu; hàng Q chưa tăng B/U.')+'<div class="stacks">'+r.items.map(i=>'<div><h3>'+e(i.sku+' · '+i.name)+' — '+i.qty+' đơn vị</h3><div class="form-grid" style="margin-top:7px">'+label('Đạt',amountField('good-'+i.line,i.qty))+label('Không đạt / lỗi',amountField('bad-'+i.line,0))+'</div></div>').join('')+'</div>';
  showDialog('Nhận & kiểm hàng '+id,body,f=>run('inspect',{id,items:r.items.map(i=>({line:i.line,good:f['good-'+i.line],bad:f['bad-'+i.line]}))},'return:'+id),'Xác nhận nhận hàng');return;
 }
 case 'send-return':confirm('Gửi yêu cầu '+id,'Hệ thống kiểm tra nguồn, quyền trả, giá trị, tồn thay thế và cấp duyệt; giữ nhất quán nếu đủ.',()=>run('sendReturn',{id},'return:'+id,'Đã gửi yêu cầu và giữ hạn mức.'),'Gửi yêu cầu');return;
 case 'approve-return':{
  const r=getReturn(id);showDialog('Quyết định đổi/trả '+id,inside(summary([['Phiên bản','v'+r.version],['Hoàn dự kiến F',money(r.f)],['Lũy kế X',money(BA.xFor(state,r))]]))+note('Người gửi: DT · Quyết định quản lý độc lập. Không bỏ qua lỗi cứng.')+'<div class="form-grid">'+chooseDecision()+reasonField()+'</div>',f=>run('approveReturn',{id,...f},'return:'+id),'Lưu quyết định');return;
 }
 case 'approve-cancel':{
  const r=extra==='ban-huy'?getReceipt(id):getReturn(id);showDialog('Duyệt hoàn do hủy '+id,note('Hoàn toàn bộ thực thu '+money(r.paid)+'. Không sử dụng giá trị C/F hoặc tín dụng K. Không ghi doanh số.')+reasonField(),f=>run('approveCancel',{id,kind:extra,...f},routeBySource(id)),'Duyệt nghĩa vụ');return;
 }
 case 'revise-return':{
  const r=getReturn(id);showDialog('Sửa phương án thay thế',note('Thay phương án bằng SKU được chọn; giữ cũ được thay nhất quán, phiên bản tăng và duyệt cũ hết hiệu lực.')+'<div class="form-grid">'+label('SKU thay thế',select('sku',optsProducts(),r.replacement[0]?.sku),'full')+label('Số lượng',amountField('qty',r.replacement[0]?.qty||1,1))+label('Giảm hóa đơn',select('discount',[[0,'Không áp dụng'],[10001,'Giảm 10.001 ₫']],0))+'</div>',f=>run('reviseReturn',{id,discount:f.discount,replacement:[{sku:f.sku,qty:f.qty}]},'return:'+id),'Xác nhận sửa');return;
 }
 case 'pay-topup':showTopup(id);return;
 case 'resolve-topup':resolvePay(id,true);return;
 case 'accept-return':{
  const r=getReturn(id);confirm('Chấp nhận '+(r.type==='tra'?'trả hàng':'đổi hàng'),id+' · Ghi C='+money(r.c)+', '+(r.type==='doi'?'tạo hóa đơn thay thế '+money(r.s)+', ':'')+'tiêu thụ quyền trả và cập nhật kho; F='+money(r.f)+'. Không đảo giao dịch khi chi hoàn thất bại.',()=>run('acceptReturn',{id},'return:'+id),'Chấp nhận');return;
 }
 case 'cancel-return':showDialog('Không tiếp tục '+id,note('Giải phóng giữ quyền và giữ tồn; kho phải trả lại hàng đang giữ. Nếu đã thu thêm, chuyển duyệt hoàn thực thu.')+reasonField(),f=>run('cancelReturn',{id,...f},'return:'+id),'Gửi hủy');return;
 case 'hand-return':confirm('Xác nhận bàn giao vật lý',id+' · Xác nhận đã giao đủ hàng theo phần việc đang chờ. Không ghi biến động tồn lần hai.',()=>run('handReturn',{id},'return:'+id),'Xác nhận giao đủ');return;
 case 'prepare-payout':{
  const o=getOb(id);showDialog('Chuẩn bị lần chi '+id,note('Phương thức gốc: '+o.method+'. Chưa giữ tối đa '+money(o.n-o.p-o.h)+'. Thao tác này chỉ giữ H, không chuyển tiền.')+label('Số tiền dự kiến chi',amountField('amount',o.n-o.p-o.h,1)),f=>run('preparePayout',{id,...f},'refund:'+id),'Tạo lần chi');return;
 }
 case 'payout-result':{
  const o=getOb(id),a=BA.openAttempt(o);
  if(a.status==='mismatch'){showDialog('Đối chiếu sai lệch có căn cứ',note('Thực chi '+money(a.actual)+' vẫn giữ trên sổ. Chỉ ghi phần đối chiếu hợp lệ sau khi đã giải quyết sai lệch bên ngoài MVP.')+'<div class="form-grid">'+label('Số hợp lệ được xác nhận',amountField('valid',Math.min(a.actual,o.n-o.p)))+reasonField()+'</div>',f=>run('resolveMismatch',{id,...f},'refund:'+id),'Xác nhận đối chiếu');return}
  showDialog('Ghi kết quả '+a.id,note('Dự kiến '+money(a.amount)+' · '+o.method+'. Dữ liệu giả lập, không phải dịch vụ thanh toán.')+'<div class="form-grid">'+label('Kết quả',select('result',[['correct','Đúng số và đúng nguồn'],['failed','Chắc chắn chưa chi'],['unknown','Chưa rõ kết quả'],['mismatch','Thực chi sai số hoặc nguồn']],'correct'),'full')+label('Số thực chi (nếu có)',amountField('actual',a.amount))+referenceField(defaultRef('CHI-MAU'))+reasonField()+'</div>',f=>run('resultPayout',{id,...f},'refund:'+id),'Lưu kết quả');return;
 }
 case 'receive':showDialog('Nhập kho mẫu','<div class="form-grid">'+label('SKU',select('sku',optsProducts(true),''),'full')+label('Số lượng',amountField('qty',1,1))+label('Phân loại',select('group',[['b','Bán được'],['u','Không bán được']],'b'))+reasonField()+'</div>',f=>run('receive',f,'inventory'),'Ghi nhập');return;
 case 'propose-adjust':showDialog('Đề nghị điều chỉnh tồn',note('Phiếu chưa duyệt không thay đổi số dư. Nhập thay đổi có dấu.')+'<div class="form-grid">'+label('SKU',select('sku',optsProducts(true),''),'full')+label('Thay đổi B',input('db',0,'number','step="1" required'))+label('Thay đổi U',input('du',0,'number','step="1" required'))+reasonField()+'</div>',f=>run('proposeAdjust',f,'inventory'),'Gửi phiếu');return;
 case 'decide-adjust':{
  const a=pick(state.adjustments,id);showDialog('Quyết định phiếu '+id,note(a.sku+' · Δ B='+a.db+' · Δ U='+a.du+' · '+a.reason+'. Duyệt không ghi biến động.')+'<div class="form-grid">'+chooseDecision()+reasonField()+'</div>',f=>run('decideAdjust',{id,...f},activePage()==='approvals'?'approvals':'inventory'),'Lưu quyết định');return;
 }
 case 'apply-adjust':confirm('Thực hiện phiếu '+id,'Kiểm tra lại số dư hiện tại, không làm B − R hoặc U âm, ghi biến động đúng một lần.',()=>run('applyAdjust',{id},'inventory'),'Ghi điều chỉnh');return;
 case 'product':{
  const p=id?pick(state.products,id):null;showDialog(p?'Cập nhật '+id:'Thêm sản phẩm',note('Giá và chính sách mới áp dụng khi chốt/gửi tiếp theo; không thay hóa đơn đã hoàn tất.')+'<div class="form-grid">'+label('Mã SKU',input('id',p?.id||'','text','required maxlength="30" '+(p?'readonly':'')))+label('Tên sản phẩm',input('name',p?.name||'','text','required maxlength="80"'))+label('Nhóm hàng',input('group',p?.group||'','text','required maxlength="50"'))+label('Giá hiệu lực',amountField('price',p?.price||0))+label('Giảm cấp đơn vị',amountField('promo',p?.promo||0))+'<div>'+check('active',p?p.active:true,'Đang bán')+check('restricted',p?.restricted,'Nhóm cần xem xét ngoại lệ')+'</div></div>',
   f=>run('productSave',{...f,edit:!!p,active:!!f.active,restricted:!!f.restricted},'catalog'),'Lưu phiên bản');return;
 }
 case 'customer':{
  const c=id?pick(state.customers,id):null;showDialog('Hồ sơ khách mẫu',note('Không nhập dữ liệu thật. Chọn khách lẻ nếu không đồng ý lưu hồ sơ.')+'<div class="form-grid">'+label('Tên hiển thị mẫu',input('name',c?.name||'','text','required maxlength="80"'),'full')+label('Liên hệ giả lập (tùy chọn)',input('contact',c?.contact||'','text','maxlength="50"'),'full')+'<div class="full">'+check('consent',false,'Khách đồng ý lưu thông tin mẫu')+'</div></div>',f=>run('saveCustomer',{id,...f,consent:!!f.consent},'customers'),'Lưu hồ sơ');return;
 }
 case 'hide-customer':confirm('Ẩn liên hệ khách mẫu',id+' · Ẩn liên hệ sau rà soát 12 tháng. Giữ mã và chứng từ lịch sử.',()=>run('hideCustomer',{id},'customers'),'Ẩn liên hệ');return;
 case 'right-request':showDialog('Xác nhận cấp quyền',note('Quản lý xác nhận căn cứ; quản trị thực hiện kỹ thuật sau. Vai trò demo được chuyển riêng.')+'<div class="form-grid">'+label('Nhân viên',select('person',state.staff.map(x=>[x.id,x.id+' · '+x.name]),''),'full')+label('Vai trò cấp',select('target',Object.entries(roles),'TN'))+reasonField()+'</div>',f=>run('roleRequest',f,'staff'),'Xác nhận căn cứ');return;
 case 'apply-role':confirm('Áp dụng quyền có căn cứ',id+' · Chỉ ghi nhận cấp vai trò được quản lý xác nhận. Không tạo quyền truy cập hệ thống thật.',()=>run('applyRole',{id},'staff'),'Áp dụng');return;
 case 'issue':{
  let source=[...state.invoices.filter(x=>x.status!=='complete'),...state.returns.filter(x=>x.status!=='done'),...(['QL','KT'].includes(role)?state.obligations.filter(x=>!x.closedAt):[]),...state.products,...state.adjustments].map(x=>[x.id,x.id]);
  showDialog('Ghi sự việc cuối ca','<div class="form-grid">'+label('Nguồn',select('source',source,''),'full')+label('Người theo dõi ca tiếp',input('assignee','KT-A','text','required maxlength="80"'))+reasonField()+'</div>',f=>run('issue',f,'shift'),'Ghi sự việc');return;
 }
 }
}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-action]');if(!b||b.disabled)return;ev.preventDefault();try{action(b.dataset.action,b.dataset.id,b.dataset.extra)}catch(err){notify(err.message,true)}});
document.addEventListener('submit',ev=>{
 const f=ev.target;if(!(f instanceof HTMLFormElement))return;ev.preventDefault();
 const values=Object.fromEntries(new FormData(f));
 try{
  if(f.id==='dialog-form'){dialogHandler(values);return}
  if(f.dataset.form==='cart-add'){
   const list=f.dataset.mode==='sale'?sale.lines:newR.replacement;
   const qty=Number(values.qty);if(!Number.isSafeInteger(qty)||qty<1||qty>1000)throw Error('Số lượng nguyên dương, tối đa 1.000.');
   const x=list.find(v=>v.sku===values.sku);if(x)x.qty+=qty;else list.push({sku:values.sku,qty,promo:false});render();
  }else if(f.dataset.form==='report'){
   if(!values.from||!values.to||values.from>values.to)throw Error('Khoảng ngày không hợp lệ.');reportRange=values;render();
  }
 }catch(err){if(f.id==='dialog-form'){document.getElementById('dialog-error').textContent=err.message}else notify(err.message,true)}
});
function filterRows(el){const card=el.closest('.card');if(!card)return;const q=(card.querySelector('[data-filter=search]')?.value||'').toLowerCase().trim(),s=card.querySelector('[data-filter=status]')?.value||'';card.querySelectorAll('tr[data-search]').forEach(r=>r.hidden=(!r.dataset.search.includes(q)||!!s&&r.dataset.status!==s))}
// Retain the number field and focus while recalculating; replacing the whole page
// on blur would remove the button the user is about to click.
function updateSummary(){const holder=document.createElement('div');holder.innerHTML=activePage()==='sales'?salesPage():returnNewPage();const current=app.querySelector('.summary-sticky'),next=holder.querySelector('.summary-sticky');if(current&&next)current.replaceWith(next)}
document.addEventListener('input',ev=>{
 const t=ev.target;if(t.dataset.filter)filterRows(t);if(t.dataset.retText&&newR)newR[t.dataset.retText]=t.value;
 if(t.dataset.cart&&t.dataset.field==='qty'){const list=t.dataset.cart==='sale'?sale.lines:newR.replacement,x=list[Number(t.dataset.i)],n=Number(t.value);if(t.value!==''&&Number.isSafeInteger(n)&&n>=1&&n<=1000){x.qty=n;const p=pick(state.products,x.sku),cell=t.closest('tr')?.cells[4];if(cell)cell.textContent=money(n*(p.price-(x.promo?p.promo:0)));updateSummary()}}
 if(t.dataset.retItem&&newR){const v=getReceipt(newR.invoice),l=pick(v.lines,t.dataset.retItem),n=Number(t.value),max=BA.remaining(state,v.id,l).length;if(t.value!==''&&Number.isSafeInteger(n)&&n>=0&&n<=max){newR.items[l.id]=n;updateSummary()}}
});
document.addEventListener('change',ev=>{
 const t=ev.target;
 if(t.id==='role-select'){setRole(t.value);return}
 if(t.dataset.filter){filterRows(t);return}
 if(t.dataset.sale&&sale){sale[t.dataset.sale]=t.dataset.sale==='discount'?Number(t.value):t.value;render();return}
 if(t.dataset.cart){const list=t.dataset.cart==='sale'?sale.lines:newR.replacement,x=list[Number(t.dataset.i)];if(t.dataset.field==='promo'){x.promo=t.checked;render()}else {let n=Number(t.value);if(t.value===''||!Number.isSafeInteger(n)||n<1||n>1000){t.value=x.qty;notify('Số lượng phải là số nguyên từ 1 đến 1.000.',true)}}return}
 if(t.dataset.ret&&newR){const k=t.dataset.ret;if(k==='invoice'){newR.invoice=t.value;newR.items={}}else if(k==='missing')newR.missing=t.checked;else newR[k]=k==='discount'?Number(t.value):t.value;render();return}
 if(t.dataset.retItem&&newR){const v=getReceipt(newR.invoice),l=pick(v.lines,t.dataset.retItem),n=Number(t.value),max=BA.remaining(state,v.id,l).length;if(t.value===''||!Number.isSafeInteger(n)||n<0||n>max){t.value=newR.items[l.id]||0;notify('Chỉ nhập số lượng từ 0 đến '+max+'.',true)}}
});
document.querySelector('.skip').addEventListener('click',ev=>{ev.preventDefault();document.getElementById('main')?.focus()});
window.addEventListener('hashchange',()=>{render();if(role!=='out')document.getElementById('main')?.focus({preventScroll:true});window.scrollTo(0,0)});
render();
