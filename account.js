'use strict';
(()=>{
 const el=id=>document.getElementById(id), form=el('accountForm'), status=el('accountStatus');
 let signup=false,session=null,user=null;
 const store=s=>{session=s;try{if(s)sessionStorage.setItem('lady-customer',JSON.stringify(s));else sessionStorage.removeItem('lady-customer')}catch{}};
 function mode(v){signup=v;el('loginTab').setAttribute('aria-pressed',String(!v));el('signupTab').setAttribute('aria-pressed',String(v));el('accountNameLabel').hidden=!v;form.elements.name.required=v;form.elements.password.autocomplete=v?'new-password':'current-password';form.elements.password.minLength=v?8:6;el('accountSubmit').textContent=v?'إنشاء حساب':'تسجيل الدخول';status.textContent='';}
 function render(){el('accountGuest').hidden=!!user;el('accountProfile').hidden=!user;el('accountAdmin').hidden=user?.app_metadata?.lady_admin!==true;el('accountIdentity').textContent=user?(user.user_metadata?.name||user.email)+' — '+user.email:'';el('accountBtn').setAttribute('aria-label',user?'حسابي (متصل)':'حسابي');if(user){const name=document.querySelector('#orderForm [name=name]');if(!name.value)name.value=user.user_metadata?.name||'';}}
 async function establish(s){if(!s?.access_token)throw Error('لم يتم إنشاء جلسة تسجيل الدخول');if(s.expires_at&&s.expires_at*1000<Date.now()+30000)s=await LadyAPI.refresh(s.refresh_token);user=await LadyAPI.me(s.access_token);store(s);render();}
 el('accountBtn').addEventListener('click',()=>openDialog('accountDialog'));
 el('loginTab').addEventListener('click',()=>mode(false));el('signupTab').addEventListener('click',()=>mode(true));
 form.addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(form),b=el('accountSubmit');b.disabled=true;status.textContent='جاري الاتصال…';try{const email=String(f.get('email')).trim(),pw=String(f.get('password'));const result=signup?await LadyAPI.signup(email,pw,String(f.get('name')).trim()):await LadyAPI.login(email,pw);if(result?.access_token){await establish(result);status.textContent='تم تسجيل الدخول';form.reset();}else if(signup){mode(false);form.reset();status.textContent='تحققي من بريدك لتأكيد الحساب، ثم سجّلي الدخول.';}else throw Error('تعذر تسجيل الدخول');}catch(err){status.textContent=err.message||'تعذر الاتصال، حاولي مجددًا.';}finally{b.disabled=false;}});
 el('customerLogout').addEventListener('click',async()=>{try{if(session?.access_token)await LadyAPI.logout(session.access_token)}catch{}user=null;store(null);mode(false);render();status.textContent='تم تسجيل الخروج';});
 (async()=>{try{const saved=JSON.parse(sessionStorage.getItem('lady-customer')||'null');if(saved)await establish(saved);else render()}catch{user=null;store(null);render()}})();
})();
