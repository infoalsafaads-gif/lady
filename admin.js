'use strict';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let session=null,products=[];
const statusNames={new:'جديد',confirmed:'مؤكد',in_progress:'قيد التنفيذ',completed:'مكتمل',cancelled:'ملغى'};
function setSession(s){session=s;if(s)sessionStorage.setItem('lady-manager',JSON.stringify(s));else sessionStorage.removeItem('lady-manager')}
function showLogin(message=''){setSession(null);$('#login').hidden=false;$('#dashboard').hidden=true;$('#logout').hidden=true;$('#login-error').textContent=message}
async function token(){if(!session)throw Error('سجّلي الدخول مجددًا');if(session.expires_at*1000-Date.now()<30000){setSession(await LadyAPI.refresh(session.refresh_token))}return session.access_token}
async function establish(s){setSession(s);const user=await LadyAPI.me(await token());if(user.app_metadata?.lady_admin!==true)throw Error('هذا الحساب غير مخوّل بإدارة ليدي');$('#login').hidden=true;$('#dashboard').hidden=false;$('#logout').hidden=false;await loadData()}
function state(message='',error=false){$('#status').textContent=message;$('#status').className=error?'error':''}
async function loadData(){state('جاري تحميل البيانات...');try{const t=await token();products=await LadyAPI.products(t);render();state('تم تحديث البيانات')}catch(e){state(e.message,true)}}
function render(){$('#product-count').textContent=products.length;$('#active-count').textContent=products.filter(p=>p.active).length;
$('#product-rows').innerHTML=products.length?products.map(p=>'<tr><td><strong>'+esc(p.name)+'</strong></td><td>'+esc(p.cat)+'</td><td>'+(p.price==null?'حسب الطلب':esc(p.price)+' ₪')+'</td><td><span class="pill '+(p.active?'':'off')+'">'+(p.active?'منشورة':'مخفية')+'</span></td><td><button data-edit="'+esc(p.id)+'">تعديل</button></td></tr>').join(''):'<tr><td colspan="5">لا توجد خدمات.</td></tr>';
$('#cats').innerHTML=[...new Set(products.map(p=>p.cat))].map(x=>'<option value="'+esc(x)+'"></option>').join('');
}
$('#login-form').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.target),b=e.target.querySelector('button');b.disabled=true;$('#login-error').textContent='جاري تسجيل الدخول...';try{await establish(await LadyAPI.login(f.get('email'),f.get('password')));e.target.reset()}catch(err){showLogin(err.message)}finally{b.disabled=false}});
$('#logout').addEventListener('click',async()=>{try{await LadyAPI.logout(await token())}catch{}showLogin()});
$('#reload').addEventListener('click',loadData);
function edit(p){const f=$('#product-form');f.reset();$('#editor-title').textContent=p?'تعديل الخدمة':'إضافة خدمة جديدة';$('#editor-error').textContent='';for(const n of ['id','name','cat','description','price','image_url','sort_order'])f.elements[n].value=p?.[n]??(n==='sort_order'?products.length+1:'');f.elements.active.checked=p?.active??true;$('#editor').showModal()}
$('#new-product').addEventListener('click',()=>edit());$('#close-editor').addEventListener('click',()=>$('#editor').close());
$('#product-rows').addEventListener('click',e=>{const b=e.target.closest('[data-edit]');if(b)edit(products.find(p=>p.id===b.dataset.edit))});
$('#product-form').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.target),b=e.target.querySelector('button[type=submit]');b.disabled=true;$('#editor-error').textContent='';try{const t=await token(),old=products.find(p=>p.id===f.get('id')),file=f.get('file');let image_url=String(f.get('image_url')).trim()||null;if(file?.size)image_url=await LadyAPI.upload(file,t);if(!old&&!image_url)throw Error('أضيفي صورة للخدمة الجديدة');const row={id:old?.id||crypto.randomUUID(),name:String(f.get('name')).trim(),cat:String(f.get('cat')).trim(),description:String(f.get('description')).trim(),price:f.get('price')===''?null:Number(f.get('price')),sort_order:Number(f.get('sort_order')||0),active:f.get('active')==='on',image_url,box:old?.box||[0,0,960,1050]};await LadyAPI.saveProduct(row,t);$('#editor').close();await loadData()}catch(err){$('#editor-error').textContent=err.message}finally{b.disabled=false}});
(async()=>{try{const saved=JSON.parse(sessionStorage.getItem('lady-manager')||'null');if(saved)await establish(saved)}catch{showLogin('انتهت الجلسة. سجّلي الدخول مرة أخرى.')}})();
