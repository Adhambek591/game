// Contract for a merchant's verified receipt adapter. This is not a Taps API.
// Never accept a browser redirect, a screenshot or a typed receipt as settlement.
import {signed,session16,getSid} from './accounts9.mjs';
import {owner31} from './admin31.mjs';
import {publicAds23,reviewer25} from './ads23.mjs';
const price=29000; // Only for outstanding legacy orders.
const result=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'private, no-store'}});
// Compatibility with the shared worker. Joining a room never requires payment.
export function enabled16(){return false}
function legacyReceipts(env){
 if(env.NR_ACCESS_MODE!=='verified' || !env.NR_RECEIPT_SECRET || env.NR_RECEIPT_SECRET.length<32)return false;
 try{const u=new URL(env.NR_MERCHANT_CHECKOUT);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}
}
export async function license16(store,uid){
 const row=await store.get('credit16:'+uid);
 return {paid:!!row?.tx}
}
export async function pass16(req,store,env){
 const url=new URL(req.url),now=Date.now();
 if(req.method!=='POST')return result({},405);
 if(url.pathname.endsWith('/receipt16')){
  if(!legacyReceipts(env))return result({},404);
  if(!/^sha256=[0-9a-f]{64}$/.test(req.headers.get('X-NR-Signature')||''))return result({},403);
  if(Number(req.headers.get('content-length'))>2048)return result({},413);
  const raw=await req.text();
  if(raw.length>2048||!await signed(raw,req.headers.get('X-NR-Signature'),env.NR_RECEIPT_SECRET))return result({},403);
  let m;try{m=JSON.parse(raw)}catch{return result({},400)}
  if(m?.state!=='settled'||m.currency!=='UZS'||m.amount!==price||!Number.isSafeInteger(m.sentMs)||Math.abs(m.sentMs-now)>300000||
    typeof m.tx!=='string'||!/^[\w.-]{6,110}$/.test(m.tx)||typeof m.order!=='string'||!/^[0-9a-f-]{36}$/.test(m.order))return result({},400);
  const status=await store.transaction(async tx=>{
   const uid=await tx.get('order16:'+m.order);if(!uid)return 404;
   const key='credit16:'+uid,row=await tx.get(key);
   if(!row||row.order!==m.order)return 409;
   const seen=await tx.get('txn16:'+m.tx);
   if(seen||row.tx)return seen===m.order&&row.tx===m.tx?200:409;
   await tx.put('txn16:'+m.tx,m.order);
   await tx.put(key,{...row,tx:m.tx,paidAt:now});
   return 200
  });
  return result({accepted:status===200},status)
 }
 if(req.headers.get('Origin')!==url.origin)return result({},403);
 const auth=await session16(store,getSid(req));
 const id=auth?.u?.id;
 if(!/^[A-F0-9]{10}$/.test(id||''))return result({mode:'donate',guest:true,adFree:false,...await publicAds23(store)});
 // Taps link donations have no callback. Staff may add public profile IDs to
 // this server-side list after checking completed donations. Never trust a
 // submitted profile ID, screenshot, link click or return URL as payment.
 const approved=String(env.NR_ADFREE_IDS||'').split(',').some(s=>s.trim().toUpperCase()===id);
 const adFree=approved||(await license16(store,id)).paid;
 // Review counts are private, including for ad-free moderators.
 const admin24=await reviewer25(id,env);
 const review24={};
 if(admin24){
  if(await owner31(id,env))review24.owner31=true;
  const orders=await store.list({prefix:'ad23:order:'});
  review24.pendingAds24=0;
  for(const item of orders.values())if(item.status==='pending'&&item.uid!==id)review24.pendingAds24++
 }
 return result({mode:'donate',id,adFree,...review24,...(adFree?{boards:[],spots:[]}:await publicAds23(store))})
}
