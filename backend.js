'use strict';
const LADY_API = "https://tqxgwjtmoazosnmwqmhc.supabase.co";
const LADY_KEY = "sb_publishable_IaPlHzNIzulPHpbDnW-w6Q_-FWtD_Js";
async function api(path,options={},token) {
  const headers={apikey:LADY_KEY,...options.headers};
  if(token) headers.Authorization='Bearer '+token;
  if(options.body && !(options.body instanceof Blob)) headers['Content-Type']='application/json';
  const r=await fetch(LADY_API+path,{...options,headers});
  const raw=await r.text(); let data=null;try{data=raw?JSON.parse(raw):null}catch{data=raw}
  if(!r.ok) throw new Error(data?.message||data?.msg||data?.error_description||data?.error||'تعذر الاتصال ('+r.status+')');
  return data;
}
const LadyAPI={
 catalog:()=>api('/rest/v1/lady_products?select=*&active=eq.true&order=sort_order.asc,name.asc'),
 order:body=>api('/rest/v1/lady_orders',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(body)}),
 login:(email,password)=>api('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email,password})}),
 refresh:refresh_token=>api('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token})}),
 me:t=>api('/auth/v1/user',{},t),
 logout:t=>api('/auth/v1/logout',{method:'POST'},t),
 products:t=>api('/rest/v1/lady_products?select=*&order=sort_order.asc,name.asc',{},t),
 saveProduct:(p,t)=>api('/rest/v1/lady_products?on_conflict=id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=representation'},body:JSON.stringify(p)},t),
 orders:t=>api('/rest/v1/lady_orders?select=*&order=created_at.desc&limit=250',{},t),
 status:(id,status,t)=>api('/rest/v1/lady_orders?id=eq.'+encodeURIComponent(id),{method:'PATCH',headers:{Prefer:'return=representation'},body:JSON.stringify({status})},t),
 upload:async(file,t)=>{if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5242880)throw Error('اختاري صورة JPG أو PNG أو WebP حتى 5 MB');const ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[file.type],name=crypto.randomUUID()+'.'+ext;await api('/storage/v1/object/lady-images/'+name,{method:'POST',headers:{'Content-Type':file.type},body:file},t);return LADY_API+'/storage/v1/object/public/lady-images/'+name;}
};

