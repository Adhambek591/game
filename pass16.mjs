// Contract for a merchant's verified receipt adapter. This is not a Taps API.
// Never accept a browser redirect, a screenshot or a typed receipt as settlement.
import {signed,session16,getSid} from './accounts9.mjs';
const price=29000,trial=300000;
const result=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'private, no-store'}});
export function enabled16(env){
 if(env.NR_ACCESS_MODE!=='verified' || !env.NR_RECEIPT_SECRET || env.NR_RECEIPT_SECRET.length<32)return false;
 try{const u=new URL(env.NR_MERCHANT_CHECKOUT);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}
}
export async function license16(store,uid){
 const row=await store.get('credit16:'+uid);
 return {paid:!!row?.tx,remaining:Math.max(0,trial-(row?.elapsed||0))}
}
export async function pass16(req,store,env){
 const url=new URL(req.url),now=Date.now();
 if(!enabled16(env))return result({mode:'donate',price});
 if(req.method!=='POST')return result({},405);
 if(url.pathname.endsWith('/receipt16')){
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
 if(!auth)return result({mode:'verified',guest:true,price});
 const key='credit16:'+auth.u.id,order=crypto.randomUUID();
 const row=await store.transaction(async tx=>{
  const old=await tx.get(key);
  if(old?.tx||old?.elapsed>=trial)return old;
  const next={elapsed:Math.min(trial,(old?.elapsed||0)+Math.min(15000,Math.max(0,now-(old?.sample||now)))),sample:now,order:old?.order||order};
  if(!old)await tx.put('order16:'+order,auth.u.id);
  await tx.put(key,next);return next
 });
 const checkout=new URL(env.NR_MERCHANT_CHECKOUT);
 checkout.searchParams.set('order',row.order);
 return result({mode:'verified',price,paid:!!row.tx,remaining:trial-row.elapsed,checkout:!row.tx&&row.elapsed>=trial?checkout.href:undefined})
}
