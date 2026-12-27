// Separate from player donations. Staff can review content only. Publication and
// revocation are available to a verified provider adapter, never to UI requests.
import {session16,getSid} from './accounts9.mjs';

const price=29000, days=1, duration=days*86400000, maxBody=2048;
const orders='ad23:order:', live='ad23:live:';
const rowKey=(uid,id)=>orders+uid+':'+id;
const liveKey=(ends,id)=>live+String(ends).padStart(15,'0')+':'+id;
const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}});
const error=(code,status)=>({data:{error:code},status});
const validId=id=>typeof id==='string'&&/^[A-F0-9]{12}$/.test(id);

function plain(value,max){
 if(typeof value!=='string')return null;
 const s=value.normalize('NFKC');
 if(/[\p{C}\p{Zl}\p{Zp}<>]/u.test(s))return null;
 const text=s.trim().replace(/\s+/gu,' ');
 return [...text].length<=max?text:null
}
function creative(m){
 const title=plain(m.title,32), text=plain(m.text,72), contact=plain(m.contact===undefined?'':m.contact,36);
 if(!title||!text||contact===null||!['board','spot'].includes(m.placement))return null;
 return {placement:m.placement,title,text,contact}
}
function details(row,now){
 const {id,uid,placement,title,text,contact,status,price,days,ends}=row;
 return {id,uid,placement,title,text,contact,price,days,ends,status:status==='live'&&ends<=now?'expired':status}
}

// Separate publication index. Neither private order fields nor payment references
// leave the server here. The time key excludes expired placements without a cron.
export async function publicAds23(store){
 const boards=[],spots=[];
 try{
  const now=Date.now();
  const rows=await store.list({prefix:live,start:liveKey(now+1,'')});
  for(const row of rows.values()){
   const ad=creative(row);
   if(!ad||!Number.isSafeInteger(row.ends)||row.ends<=now||row.status!=='live')continue;
   const {placement,title,text,contact}=ad;
   (placement==='board'?boards:spots).push({title,text,contact,ends:row.ends})
  }
 }catch{ return {boards:[],spots:[]} }
 return {boards,spots}
}

async function body(req){
 if(!/^application\/json(?:\s*;|$)/i.test(req.headers.get('Content-Type')||''))return null;
 if(Number(req.headers.get('Content-Length'))>maxBody||!req.body)return null;
 const reader=req.body.getReader(),buffer=new Uint8Array(maxBody);
 let n=0;
 for(;;){
  const {done,value}=await reader.read();
  if(done)break;
  if(n+value.length>maxBody){await reader.cancel();return null}
  buffer.set(value,n);n+=value.length
 }
 const m=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(buffer.subarray(0,n)));
 if(!m||typeof m!=='object'||Array.isArray(m))return null;
 const allowed=new Map([
  ['list',[]],['create',['title','text','contact','placement']],
  ['approve',['id']],['reject',['id']],['stop',['id']]
 ]).get(m.action);
 return allowed&&Object.keys(m).every(k=>k==='action'||allowed.includes(k))?m:null
}

export async function readOrder23(db,id){
 if(!validId(id))return null;
 const uid=await db.get('ad23:id:'+id);
 return uid?(await db.get(rowKey(uid,id))||null):null
}
// Caller authenticates the provider and checks amount/currency in the same
// transaction before passing a stable, provider-prefixed payment reference.
export async function publish23(db,id,tx,now=Date.now()){
 if(typeof tx!=='string'||!tx.length||tx.length>180)return false;
 const order=await readOrder23(db,id);
 if(!order||order.price!==price||order.days!==days)return false;
 const key='ad23:tx:'+tx,seen=await db.get(key);
 if(seen)return seen===id&&order.paymentRef===tx&&!order.revokedAt;
 if(order.status!=='quoted'||order.paymentRef||!creative(order))return false;
 const ends=now+duration;
 await db.put(key,id);
 await db.put(rowKey(order.uid,id),{...order,paymentRef:tx,paidAt:now,status:'live',ends});
 await db.put(liveKey(ends,id),{...creative(order),ends,status:'live'});
 return true
}
export async function revoke23(db,id,tx,now=Date.now()){
 if(typeof tx!=='string'||!tx.length||tx.length>180)return false;
 const order=await readOrder23(db,id);
 if(!order||order.paymentRef!==tx||await db.get('ad23:tx:'+tx)!==id)return false;
 if(order.revokedAt)return true;
 await db.delete(liveKey(order.ends,id));
 await db.put(rowKey(order.uid,id),{...order,revokedAt:now,status:'stopped',ends:Math.min(order.ends,now)});
 return true
}

async function perform(db,sid,env,m){
 const account=await session16(db,sid),uid=account?.u?.id;
 if(!/^[A-F0-9]{10}$/.test(uid||''))return error('login',401);
 const now=Date.now(),admin=String(env.NR_AD_ADMIN_IDS||'').split(',').some(s=>s.trim().toUpperCase()===uid);
 const key='ad23:rate:'+uid;
 let rate=await db.get(key);
 if(!rate||rate.until<=now)rate={until:now+60000,n:0};
 if(rate.n>=40)return error('rate',429);
 await db.put(key,{...rate,n:rate.n+1});
 if(m.action==='create'){
  const content=creative(m);
  if(!content)return error('invalid',400);
  const own=await db.list({prefix:orders+uid+':'});
  if([...own.values()].filter(r=>r.status==='quoted'||r.status==='pending').length>=3)return error('limit',429);
  let id;
  do{id=crypto.randomUUID().replaceAll('-','').slice(0,12).toUpperCase()}while(await db.get('ad23:id:'+id));
  await db.put('ad23:id:'+id,uid);
  await db.put(rowKey(uid,id),{id,uid,created:now,...content,status:'pending',price,days,ends:0})
 }else if(m.action!=='list'){
  if(!validId(m.id))return error('invalid',400);
  if(!admin&&m.action!=='stop')return error('forbidden',403);
  const owner=admin?await db.get('ad23:id:'+m.id):uid;
  const order=owner&&await db.get(rowKey(owner,m.id));
  if(!order)return error('missing',404);
  if(m.action==='stop'){
   if(order.status!=='live'||order.ends<=now)return error('state',409);
   await db.delete(liveKey(order.ends,order.id));
   order.status='stopped';order.ends=now
  }else{
   const quotedRejection=m.action==='reject'&&order.status==='quoted';
   if((order.status!=='pending'&&!quotedRejection)||order.price!==price||order.days!==days)return error('state',409);
   if(quotedRejection&&(await db.get('ad23:checkout:'+order.id))?.until>now)return error('state',409);
   if(m.action==='reject')order.status='rejected';
   else if(m.action==='approve'){
    if(order.uid===uid)return error('forbidden',403);
    order.status='quoted'
   }
  }
  await db.put(rowKey(owner,m.id),{...order,reviewer:uid,updated:now})
 }
 const rows=await db.list({prefix:admin?orders:orders+uid+':'});
 const list=[...rows.values()].sort((a,b)=>b.created-a.created).map(row=>details(row,now));
 const checkoutReady=env.NR_PAYME_ENABLED==='1'&&/^[a-f\d]{24}$/i.test(env.NR_PAYME_MERCHANT||'')&&
  typeof env.NR_PAYME_KEY==='string'&&env.NR_PAYME_KEY.length>=16;
 return {data:{admin,uid,checkoutReady,checkoutMerchant:checkoutReady?env.NR_PAYME_MERCHANT:'',orders:list}}
}

export async function ads23(req,store,env){
 if(req.method!=='POST')return reply({error:'invalid'},405);
 if(req.headers.get('Origin')!==new URL(req.url).origin)return reply({error:'forbidden'},403);
 const sid=getSid(req);
 if(!sid)return reply({error:'login'},401);
 const m=await body(req).catch(()=>null);
 if(!m)return reply({error:'invalid'},400);
 try{
  const result=await store.transaction(db=>perform(db,sid,env,m));
  return reply(result.data,result.status)
 }catch{return reply({error:'unavailable'},503)}
}
