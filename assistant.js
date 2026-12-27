'use strict';
(()=>{const panel=document.getElementById('assistantPanel'),toggle=document.getElementById('assistantToggle'),messages=document.getElementById('assistantMessages'),input=document.getElementById('assistantInput');let started=false;
const say=(text,user=false)=>{const div=document.createElement('div');div.className='assistant-bubble'+(user?' user':'');div.textContent=text;messages.append(div);messages.scrollTop=messages.scrollHeight;return div};
function open(value){panel.hidden=!value;toggle.setAttribute('aria-expanded',String(value));if(value){if(!started){say('أهلًا وسهلًا! 🌸 أنا مساعد ليدي. احكيلي عن مناسبتك أو الهدية اللي بتدوري عليها، وبساعدك تختاري من خدماتنا.');started=true}input.focus()}}
toggle.addEventListener('click',()=>open(panel.hidden));document.getElementById('assistantClose').addEventListener('click',()=>open(false));
const norm=s=>String(s).toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[\u064b-\u065f]/g,'').trim();
function suggest(rows,title){say(title);if(!rows.length)return;let div=document.createElement('div');div.className='assistant-products';for(const p of rows.slice(0,4)){let b=document.createElement('button');b.type='button';b.textContent=p.name+(p.price==null?' — حسب الطلب':' — '+p.price+' ₪');b.addEventListener('click',()=>{open(false);detail(p.id)});div.append(b)}messages.append(div);messages.scrollTop=messages.scrollHeight}
function answer(text){say(text,true);const q=norm(text);const list=DATA;const has=(...terms)=>terms.some(t=>q.includes(norm(t)));
if(has('واتساب','تواصل','رقم','اتصال','موظف','بشر')){say('بتقدري تتواصلي مع ليدي مباشرة على واتساب لتأكيد الأسعار والتفاصيل.');const a=document.createElement('a');a.className='assistant-whatsapp';a.href='https://wa.me/'+phone;a.target='_blank';a.rel='noopener';a.textContent='افتحي واتساب ليدي';messages.append(a);messages.scrollTop=messages.scrollHeight;return}
if(has('كيف اطلب','طريقة الطلب','كيف أطلب','سلة','السله','حقيبه','اطلب','شراء','اشتري')){say('اختاري المنتج واضغطي أضيفي للسلة، ثم افتحي السلة لتعديل الكمية واضغطي إرسال الطلب على واتساب. رح تنفتح رسالة جاهزة بالكتابة وروابط الصور.');const b=document.createElement('button');b.textContent='فتح السلة';b.className='assistant-action';b.addEventListener('click',()=>{open(false);openBag()});messages.append(b);return}
if(has('توصيل','شحن','تسليم','موعد','وقت')){say('مواعيد التنفيذ والتسليم بتختلف حسب الخدمة والكمية. ابعتي طلبك على واتساب لحتى نأكدلك الموعد.');return}
let matches=list.filter(p=>{const name=norm(p.name);return name&&q.includes(name)});
if(has('تخرج','جامعه','نجاح','خريج'))matches=list.filter(p=>p.cat==='التخرج');
else if(has('عيد ميلاد','مناسبه','توزيع','بوكس','هدية','هدايا')&&!matches.length)matches=list.filter(p=>p.cat==='هدايا وتوزيعات');
else if(has('صور','ذكري','البوم','صوره','عائله')&&!matches.length)matches=list.filter(p=>p.cat==='صور وذكريات');
else if(has('طباعه','مدرسه','ملصق','ستيكر','دفتر')&&!matches.length)matches=list.filter(p=>p.cat==='طباعة وتصاميم');
if(!matches.length){const words=q.split(/\s+/).filter(w=>w.length>2&&!['بدي','اريد','عندكم','شو','كيف','كم','سعر','الاسعار','خدمه','الخدمات'].includes(w));if(words.length)matches=list.filter(p=>words.some(w=>norm(p.name+' '+p.cat+' '+p.desc).includes(w)))}
if(matches.length){suggest(matches,'هاي بعض الخدمات اللي بتناسب طلبك، اضغطي على أي وحدة لعرض تفاصيلها:');return}
if(has('سعر','اسعار','كم','تكلفه')){say('السعر حسب الخدمة والكمية والتخصيص. إذا بدك اسم خدمة معيّنة بقدر أعرضلك سعرها إن كان محدد بالمتجر.');return}
if(has('سلام','مرحبا','اهلا','هاي','هلا')){say('يا هلا فيكِ! 🌸 شو المناسبة أو نوع الهدية اللي بتدوري عليها؟');return}
say('بقدر أساعدك بخدمات ليدي، اقتراح هدايا، الأسعار وطريقة الطلب. جرّبي مثلًا: هدية تخرج أو ألبوم صور، أو تواصلي مع ليدي على واتساب.') }
document.getElementById('assistantForm').addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(q){input.value='';answer(q)}});document.querySelectorAll('[data-assist]').forEach(b=>b.addEventListener('click',()=>answer(b.dataset.assist)));})();
