'use strict';
const ICONS={
 home:'<path d="m3 10 9-7 9 7v11H3zM9 21v-8h6v8"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>',heart:'<path d="M20.8 8.6c0 4.3-8.8 10-8.8 10s-8.8-5.7-8.8-10a4.8 4.8 0 0 1 8.8-2.8 4.8 4.8 0 0 1 8.8 2.8Z"/>',bag:'<rect x="4" y="7" width="16" height="14" rx="2"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',arrow:'<path d="M20 12H4m6-6-6 6 6 6"/>',sparkles:'<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3ZM20 2v5m-2.5-2.5h5"/>',gift:'<rect x="4" y="10" width="16" height="11" rx="1"/><rect x="3" y="6" width="18" height="4" rx="1"/><path d="M12 6v15m0-15c-1-5-7-5-6-1 0 1 2 1 6 1Zm0 0c1-5 7-5 6-1 0 1-2 1-6 1Z"/>',quality:'<circle cx="12" cy="9" r="6"/><path d="m8 14-2 8 6-3 6 3-2-8m-7-5 2 2 4-4"/>',truck:'<path d="M2 5h13v12H2zM15 9h4l3 4v4h-7"/><circle cx="6" cy="18" r="2.5" fill="white"/><circle cx="18" cy="18" r="2.5" fill="white"/>',chat:'<path d="M21 11.5a9 9 0 0 1-9 9 9 9 0 0 1-4-.9L3 21l1.4-5a9 9 0 1 1 16.6-4.5Z"/><path d="M8 8.2c.4 4 3.5 7.1 7.3 7.8l1.2-2.3-2.6-1-1.1 1a7 7 0 0 1-2.9-2.9l1-1.1-1-2.6Z"/>',phone:'<path d="M6 3h4l1 5-3 2c1.4 3 3 4.6 6 6l2-3 5 1v4c0 2-2 3-4 2C8 18 4 14 3 6c0-2 1-3 3-3Z"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>'
};
const svg=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[n]||'')+'</svg>';
const ORIGINAL_DATA=[
 {id:'collage',name:'لوحة صور (كولاج)',cat:'صور وذكريات',box:[773,166,170,153],desc:'مجموعة صورك المفضلة في لوحة واحدة بتصميمك الخاص.'},
 {id:'tree',name:'لوحة شجرة العائلة',cat:'صور وذكريات',box:[589,165,166,153],desc:'صمّمي شجرة عائلتك بصور أفرادها لتبقى الذكريات مجتمعة.'},
 {id:'album',name:'ألبوم صور',cat:'صور وذكريات',box:[398,164,173,154],desc:'ألبوم مخصص يجمع أجمل الذكريات في مكان واحد.'},
 {id:'mini',name:'ألبوم صور ميني',cat:'صور وذكريات',box:[212,163,170,157],desc:'ألبوم صغير بحجم لطيف، مناسب للذكريات والهدايا.'},
 {id:'gradbook',name:'دفتر تخرج مخصص',cat:'التخرج',box:[18,160,173,160],desc:'دفتر بتصميم تخرج يحمل اسمك وألوانك المفضلة.'},
 {id:'surprise',name:'بوكس صور مفاجئ',cat:'هدايا وتوزيعات',box:[778,355,163,175],desc:'صندوق يفتح ليكشف عن سلسلة من الصور واللحظات الجميلة.'},
 {id:'hanging',name:'صندوق صور معلق',cat:'هدايا وتوزيعات',box:[585,346,174,183],desc:'صندوق هدية بتصميم مميز وصور معلقة في داخله.'},
 {id:'keychain',name:'ميداليات مخصصة',cat:'هدايا وتوزيعات',box:[400,347,176,182],desc:'ميداليات بأشكال وتصاميم متنوعة تناسب ذوقك.'},
 {id:'frame',name:'إطار تصوير التخرج',cat:'التخرج',box:[209,349,172,180],desc:'إطار تصوير بتفاصيل قبعة التخرج والسنة والاسم حسب رغبتك.'},
 {id:'letter',name:'حروف صور مجسمة',cat:'صور وذكريات',box:[20,349,173,179],desc:'حروف مجسمة مزينة بصورك المفضلة لتكون ذكرى مختلفة.'},
 {id:'favors',name:'توزيعات التخرج والفعاليات',cat:'التخرج',box:[677,579,265,151],desc:'توزيعات مخصصة لمناسبات التخرج والنجاح والفعاليات.'},
 {id:'stickers',name:'ستيكرات وملصقات',cat:'طباعة وتصاميم',box:[461,579,198,155],desc:'ملصقات برسومات وعبارات من اختيارك، بأحجام مناسبة لاستخدامك.'},
 {id:'prints',name:'طباعة صور فورية',cat:'طباعة وتصاميم',box:[205,579,245,155],desc:'اطبعي صورك المفضلة بتصاميم وأحجام مختلفة.'},
 {id:'news',name:'جريدة تخرج مخصصة',cat:'التخرج',box:[18,579,177,156],desc:'جريدة بتصميم تخرج خاص تحكي قصة إنجازك وصورك.'},
 {id:'school',name:'دفتر مدرسي مخصص',cat:'طباعة وتصاميم',box:[638,793,303,119],desc:'دفتر مدرسي باسم الطالب وصورته أو بتصميم يحبه.'},
 {id:'gift',name:'توزيعات مناسبات',cat:'هدايا وتوزيعات',box:[322,791,302,121],desc:'توزيعات لأعياد الميلاد والنجاح والحفلات، مصممة بطريقتك.'},
 {id:'boxes',name:'صناديق للمشاريع الخاصة',cat:'طباعة وتصاميم',box:[20,792,290,120],desc:'صناديق بتصاميم مخصصة للتخرج والبحث والعرض والمدرسة.'}
];
let DATA=ORIGINAL_DATA.slice();
const phone='972592400683', $=s=>document.querySelector(s), byId=id=>DATA.find(p=>p.id===id);
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function save(key,v){try{localStorage.setItem(key,JSON.stringify(v))}catch{}}
let cart=read('lady-cart-v1',[]), fav=read('lady-fav-v1',[]), cat='الكل', onlyFav=false, toastTimer, visibleLimit=12;
if(!Array.isArray(cart))cart=[];cart=cart.filter(x=>x&&typeof x.id==='string'&&Number.isInteger(x.qty)&&x.qty>0).map(x=>({id:x.id,qty:Math.min(x.qty,999),notes:String(x.notes||'').slice(0,500)}));
if(!Array.isArray(fav))fav=[];fav=fav.filter(id=>typeof id==='string');
const resizeObserver=new ResizeObserver(entries=>entries.forEach(e=>positionCrop(e.target)));
function positionCrop(el){
 const p=byId(el.dataset.crop)||ORIGINAL_DATA.find(x=>x.id===el.dataset.crop);if(!p)return;
 const img=el.querySelector('img');if(!img)return;
 if(p.image_url||!p.box){img.style.cssText='position:absolute;width:100%;height:100%;left:0;top:0;object-fit:cover;clip-path:none';return}const [x,y,w,h]=p.box;const W=el.clientWidth,H=el.clientHeight;if(!W||!H)return;
 const scale=Math.min(W/w,H/h);img.style.width=(960*scale)+'px';img.style.height=(1050*scale)+'px';
 img.style.left=((W-w*scale)/2-x*scale)+'px';img.style.top=((H-h*scale)/2-y*scale)+'px';
 img.style.clipPath='inset('+(y/1050*100)+'% '+((960-x-w)/960*100)+'% '+((1050-y-h)/1050*100)+'% '+(x/960*100)+'%)'
}
function decorate(root=document){
 root.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=svg(el.dataset.icon)});
 root.querySelectorAll('[data-crop]').forEach(el=>{if(el.querySelector('img'))return;const p=byId(el.dataset.crop)||ORIGINAL_DATA.find(x=>x.id===el.dataset.crop);if(!p)return;const img=document.createElement('img');img.src=p.image_url||'assets/catalog.webp';img.alt=p.name;img.draggable=false;el.append(img);resizeObserver.observe(el);positionCrop(el)});
}
function unobserve(root){root.querySelectorAll('[data-crop]').forEach(el=>resizeObserver.unobserve(el))}
const categories=()=>['الكل',...new Set(DATA.map(p=>p.cat))];
const priceLabel=p=>p.price==null?'السعر حسب الطلب':Number(p.price).toLocaleString('ar-PS')+' ₪';
function renderCategories(){
 $('#categories').innerHTML=categories().map(x=>'<button class="category" data-category="'+safe(x)+'" aria-pressed="'+(x===cat&&!onlyFav)+'">'+safe(x)+'</button>').join('');
}
function normalize(s){return s.trim().toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[\u064B-\u065F]/g,'')}
function renderProducts(reset=true){
 if(reset!==false)visibleLimit=12;
 let query=normalize($('#search').value), list=DATA.filter(p=>(cat==='الكل'||p.cat===cat)&&(!onlyFav||fav.includes(p.id))&&normalize(p.name+' '+p.cat+' '+(p.desc||'')).includes(query));
 const pf=$('#priceFilter').value,min=$('#minPrice').value,max=$('#maxPrice').value;
 if(min!==''||max!=='')list=list.filter(p=>p.price!=null&&(min===''||Number(p.price)>=Number(min))&&(max===''||Number(p.price)<=Number(max)));
 if(pf!=='all')list=list.filter(p=>pf==='priced'?p.price!=null:p.price==null);
 const sort=$('#sort').value;
 if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name,'ar'));
 if(sort==='priceAsc'||sort==='priceDesc')list.sort((a,b)=>a.price==null?(b.price==null?0:1):b.price==null?-1:(Number(a.price)-Number(b.price))*(sort==='priceAsc'?1:-1));
 $('#resultCount').textContent=onlyFav?list.length+' في المفضلة':list.length+' منتج';
 $('#clearFilters').hidden=!onlyFav&&cat==='الكل'&&!query&&pf==='all'&&!min&&!max&&sort==='featured';
 $('#empty').hidden=list.length>0;const root=$('#products');unobserve(root);
 $('#loadMoreWrap').hidden=list.length<=visibleLimit;$('#shownCount').textContent='عرض '+Math.min(visibleLimit,list.length)+' من '+list.length+' منتج';
 root.innerHTML=list.slice(0,visibleLimit).map(p=>'<article class="product"><button class="product-photo" data-detail="'+safe(p.id)+'" aria-label="عرض '+safe(p.name)+'"><div class="crop" data-crop="'+safe(p.id)+'"></div></button><button class="icon-btn favorite" data-favorite="'+safe(p.id)+'" aria-label="المفضلة: '+safe(p.name)+'" aria-pressed="'+fav.includes(p.id)+'">'+svg('heart')+'</button><div class="product-content"><span class="product-cat">'+safe(p.cat)+'</span><h3><button class="product-name" data-detail="'+safe(p.id)+'">'+safe(p.name)+'</button></h3><p class="product-desc">'+safe(p.desc)+'</p><div class="product-bottom"><span class="quote">'+priceLabel(p)+'</span><button class="add" data-add="'+safe(p.id)+'">'+svg('plus')+' أضيفي للسلة</button></div></div></article>').join('');
 decorate(root);renderCategories();updateCounts();
}
function updateCounts(){
 const f=$('#favCount'),b=$('#bagCount'),n=cart.filter(x=>byId(x.id)).reduce((sum,x)=>sum+x.qty,0);f.textContent=fav.length;f.hidden=!fav.length;b.textContent=n;b.hidden=!n;$('#mobileBagCount').textContent=n?String(n):'';$('#favBtn').setAttribute('aria-pressed',String(onlyFav));$('#favBtn').style.color=onlyFav?'var(--deep)':'';
}
function resetFilters(){cat='الكل';onlyFav=false;$('#search').value='';$('#sort').value='featured';$('#priceFilter').value='all';$('#minPrice').value='';$('#maxPrice').value='';renderProducts()}
function toast(msg){clearTimeout(toastTimer);$('#toast').textContent=msg;$('#toast').classList.add('show');toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2600)}
function openDialog(id){const d=document.getElementById(id);if(!d.open)d.showModal()}
function closeDialog(id){document.getElementById(id).close()}
function addToCart(id,qty=1,notes=''){
 if(!byId(id))return false;
 const existing=cart.find(x=>x.id===id&&x.notes===notes);
 if(existing){if(existing.qty+qty>999){toast('الحد الأقصى 999 قطعة.');return false}existing.qty+=qty}else cart.push({id,qty,notes});
 save('lady-cart-v1',cart);updateCounts();toast('تمت الإضافة إلى السلة');return true;
}
function detail(id){
 const p=byId(id);if(!p)return;const root=$('#detailBody');unobserve(root);root.innerHTML='<div class="detail-grid"><div class="crop detail-img" data-crop="'+safe(p.id)+'"></div><div class="detail-content"><span class="eyebrow">'+safe(p.cat)+'</span><h2>'+safe(p.name)+'</h2><p>'+safe(p.desc)+'</p><span class="quote">'+priceLabel(p)+'</span><form id="detailForm"><label>الكمية<input name="qty" type="number" min="1" max="999" value="1" required></label><button class="btn primary full" type="submit">'+svg('bag')+' أضيفي إلى السلة</button></form></div></div>';
 decorate(root);$('#detailForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),qty=Number(f.get('qty')),notes='';if(!Number.isInteger(qty)||qty<1||qty>999)return;
 if(addToCart(id,qty,notes))closeDialog('detailDialog')});
 openDialog('detailDialog');
}
function renderBag(){
 const root=$('#bagItems');unobserve(root);const activeCart=cart.filter(x=>byId(x.id));$('#checkout').hidden=!activeCart.length;const sum=activeCart.reduce((s,x)=>s+(byId(x.id).price==null?0:Number(byId(x.id).price)*x.qty),0),unknown=activeCart.some(x=>byId(x.id).price==null);$('#cartSummary').hidden=!activeCart.length;$('#cartSummary').textContent=unknown&&activeCart.every(x=>byId(x.id).price==null)?'الإجمالي: يحدد بعد تأكيد الطلب':'الإجمالي '+sum.toLocaleString('ar-PS')+' ₪'+(unknown?' + منتجات تسعّر حسب الطلب':'');
 if(!activeCart.length){root.innerHTML='<div class="bag-empty"><span>'+svg('bag')+'</span><h3>سلتك فارغة</h3><p>تصفّحي مجموعتنا واختاري هديتك.</p><button class="btn primary" id="continue">تابعي التسوّق</button></div>';return}
 root.innerHTML=cart.map((x,i)=>{const p=byId(x.id);if(!p)return '';return '<article class="bag-item"><div class="crop" data-crop="'+safe(p.id)+'"></div><div class="bag-info"><h3>'+safe(p.name)+'</h3><p>'+safe(priceLabel(p)+(x.notes?' • '+x.notes:''))+'</p><div class="bag-controls"><div class="qty"><button data-qty="'+i+'" data-delta="-1" aria-label="تقليل الكمية">−</button><b>'+x.qty+'</b><button data-qty="'+i+'" data-delta="1" aria-label="زيادة الكمية">+</button></div><button class="remove" data-remove="'+i+'">حذف</button></div></div></article>'}).join('');decorate(root)
}
function openBag(){renderBag();openDialog('bagDialog');prepareShareImages()}
function wa(message){window.location.assign('https://wa.me/'+phone+'?text='+encodeURIComponent(message))}
function productImage(p){return p.image_url||new URL('assets/products/'+encodeURIComponent(p.id)+'.jpg',document.baseURI).href}
function orderMessage(form,includeLinks=true){const f=new FormData(form);let msg='مرحبًا ليدي! 🌸 أرغب بطلب الخدمات التالية:\n\n'+cart.filter(x=>byId(x.id)).map((x,i)=>{const p=byId(x.id);return (i+1)+'. '+p.name+'\nالكمية: '+x.qty+(p.price!=null?'\nسعر القطعة: '+p.price+' ₪':'')+(x.notes?'\nالتخصيص: '+x.notes:'')+(includeLinks?'\nصورة المنتج: '+productImage(p):'')}).join('\n\n');
for(const [key,label] of [['name','الاسم'],['phone','الهاتف'],['city','المدينة'],['date','الموعد المطلوب'],['notes','ملاحظات']]){const v=String(f.get(key)||'').trim();if(v)msg+='\n'+label+': '+v}return msg+'\n\nأرجو تأكيد السعر وموعد التسليم. شكرًا!'}
let shareFiles=[],shareGeneration=0;const shareButton=$('#sharePhotos');
async function prepareShareImages(){const generation=++shareGeneration;shareFiles=[];if(!navigator.share||!navigator.canShare||!cart.length){shareButton.hidden=true;return}shareButton.hidden=false;shareButton.disabled=true;shareButton.textContent='جاري تجهيز الصور…';try{const products=[...new Set(cart.map(x=>x.id))].map(byId).filter(Boolean);const files=await Promise.all(products.map(async p=>{const response=await fetch(productImage(p));if(!response.ok)throw Error('Image');const blob=await response.blob();if(!blob.type.startsWith('image/'))throw Error('Image');return new File([blob],p.id+'.'+(blob.type==='image/png'?'png':blob.type==='image/webp'?'webp':'jpg'),{type:blob.type})}));if(generation!==shareGeneration)return;shareFiles=files;if(!navigator.canShare({files})){shareButton.hidden=true;return}shareButton.disabled=false;shareButton.textContent='مشاركة الصور والنص عبر واتساب'}catch{if(generation===shareGeneration)shareButton.hidden=true}}
shareButton.addEventListener('click',async()=>{if(!cart.length||!shareFiles.length)return;if(!$('#orderForm').reportValidity())return;try{await navigator.share({files:shareFiles,text:orderMessage($('#orderForm'),true),title:'طلب ليدي'})}catch(e){if(e.name!=='AbortError')toast('تعذرت مشاركة المرفقات؛ استخدمي زر الإرسال المباشر مع روابط الصور.')}});

document.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return;
 if(btn.dataset.close)closeDialog(btn.dataset.close);
 if(btn.dataset.detail)detail(btn.dataset.detail);
 if(btn.dataset.add)addToCart(btn.dataset.add);
 if(btn.dataset.mobileAction){const actions={home:()=>{resetFilters();$('#catalog').scrollIntoView()},search:()=>$('#searchBtn').click(),fav:()=>{onlyFav=true;cat='الكل';$('#search').value='';$('#priceFilter').value='all';renderProducts();$('#catalog').scrollIntoView()},bag:()=>$('#bagBtn').click(),account:()=>$('#accountBtn').click()};actions[btn.dataset.mobileAction]?.();}
 if(btn.dataset.favorite){const id=btn.dataset.favorite;if(fav.includes(id)){fav=fav.filter(x=>x!==id);toast('تمت الإزالة من المفضلة')}else{fav.push(id);toast('تمت الإضافة للمفضلة')}save('lady-fav-v1',fav);if(onlyFav)renderProducts();else{btn.setAttribute('aria-pressed',String(fav.includes(id)));updateCounts()}}
 if(btn.dataset.category){cat=btn.dataset.category;onlyFav=false;renderProducts()}
 if(btn.hasAttribute('data-qty')){const i=Number(btn.dataset.qty);if(cart[i]){const n=cart[i].qty+Number(btn.dataset.delta);if(n<1)cart.splice(i,1);else cart[i].qty=Math.min(999,n);save('lady-cart-v1',cart);renderBag();prepareShareImages();updateCounts()}}
 if(btn.hasAttribute('data-remove')){cart.splice(Number(btn.dataset.remove),1);save('lady-cart-v1',cart);renderBag();prepareShareImages();updateCounts()}
 if(btn.id==='continue'){closeDialog('bagDialog');$('#catalog').scrollIntoView()}
});
$('#filterBtn').addEventListener('click',()=>{const el=$('#filters');el.hidden=!el.hidden;$('#filterBtn').setAttribute('aria-expanded',String(!el.hidden))});$('#priceFilter').addEventListener('change',renderProducts);$('#minPrice').addEventListener('input',renderProducts);$('#maxPrice').addEventListener('input',renderProducts);$('#filterReset').addEventListener('click',resetFilters);$('#loadMore').addEventListener('click',()=>{visibleLimit+=12;renderProducts(false)});$('#search').addEventListener('input',renderProducts);$('#sort').addEventListener('change',renderProducts);$('#clearFilters').addEventListener('click',resetFilters);$('#reset').addEventListener('click',resetFilters);
$('#searchBtn').addEventListener('click',()=>{$('#catalog').scrollIntoView();$('#search').focus({preventScroll:true})});
$('#favBtn').addEventListener('click',()=>{onlyFav=!onlyFav;cat='الكل';$('#search').value='';$('#priceFilter').value='all';$('#minPrice').value='';$('#maxPrice').value='';renderProducts();$('#catalog').scrollIntoView()});
$('#bagBtn').addEventListener('click',openBag);$('#footerCart').addEventListener('click',openBag);$('#customBtn').addEventListener('click',()=>openDialog('customDialog'));
$('#orderForm').addEventListener('submit',e=>{e.preventDefault();if(!cart.some(x=>byId(x.id)))return;wa(orderMessage(e.target,true))});
$('#customForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);wa('مرحبًا ليدي! عندي فكرة تصميم خاص.\nالمناسبة: '+f.get('occasion')+'\nالتفاصيل: '+f.get('idea')+'\nأرجو تأكيد إمكانية التنفيذ والسعر. شكرًا!')});
for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
$('#year').textContent=new Date().getFullYear();decorate();renderProducts();
LadyAPI.catalog().then(rows=>{
 if(!Array.isArray(rows))throw Error('Catalog response');
 DATA=rows.map(p=>({id:p.id,name:p.name,cat:p.cat,desc:p.description,box:p.box,price:p.price,image_url:p.image_url}));
 cart=cart.filter(x=>byId(x.id));fav=fav.filter(x=>byId(x));save('lady-cart-v1',cart);save('lady-fav-v1',fav);
 document.querySelectorAll('.hero [data-crop],.custom [data-crop]').forEach(el=>{resizeObserver.unobserve(el);el.innerHTML=''});decorate();renderProducts();if($('#bagDialog').open){renderBag();prepareShareImages()}
}).catch(()=>{toast('تعذر تحديث الكتالوج، يتم عرض آخر تصميم متاح.');});

