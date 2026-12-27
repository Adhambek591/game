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
// Heuristic rejection only. Passing this filter never approves a creative.
// Match whole words or small groups split by punctuation, spaces or fields.
// Do not match innocent substrings in e.g. Qumshiq, Nukus or Klassik.
const letters24={а:'a',б:'b',в:'v',г:'g',ғ:'g',д:'d',е:'e',ж:'j',з:'z',и:'i',й:'y',к:'k',қ:'q',л:'l',м:'m',н:'n',ң:'n',о:'o',ө:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ү:'u',ф:'f',х:'x',ҳ:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sh',ы:'i',э:'e',ю:'yu',я:'ya',ь:'',ъ:'',ә:'a',і:'i',ı:'i'};
const looks24={...letters24,р:'p',с:'c',у:'y',в:'b',н:'h',к:'k',м:'m',е:'e',т:'t',з:'3'};
const digits24={'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','8':'b','@':'a','$':'s','!':'i'};
const bad24=[
 /^(?:a[hx]m[ao][qk]|tent[ae]k|j[ai]la[bp]|f[ao][hx]isha|d[ao]lb[ae]y?[aoe]b|[xh]ar[ao]mi|[qk]anch[iy][qk]|[qk]anji[qk]|aqma[qk]|[b6]etpa[qk])(?:san|sen|lar|man|siz|ler|larin?g?)?$/,
 /^(?:suk[aiy]|[xh]u[iy](?:nya|na|lo|nyu)?|[xh]u(?:ya|yu|e[mv]?)|na[xh]u[iy]|pizd[a-z]*|[b6]l(?:ya|ia)d?(?:ina)?|[ye]bat|[ey]bali?|[ey]banyu?[iy]|mudak|debil|pid[ao]r(?:as)?|idiot|gandon|g[ao]vno)(?:i|a|ov|ka|san|sen)?$/,
 /^(?:s[iy]k(?:aman|em[eiy]n|ay|ish|ti[mn]?|tir|il|dim|gan|eyin|ey|ib|adi|sin|in|eymen|ayman)?|[ao]na(?:ng|ni|sini)?(?:ni)?s[iy]k[a-z]*|[kq]ot[ao][kgq](?:ing|in|im|ti|san|bas)?)$/,
 /^(?:mother)?fuc?k(?:er|ing|ed|ers|of|you|s)?$|^(?:sh[i1]t|bulshit|bitch|ashole|bastard|cunt|dick(?:head)?|jerkof|nig(?:a|er)|idiot|fagot|whore)(?:es|s)?$/,
 /^(?:gondon|pider|[ye]ban(?:iy|i|a|iyu)?|yoban(?:iy)?|yeb(?:at|u)|zaeb(?:al|ali|is)?|uebok|shlyu[xh]a|shalava|po[xh]u[iy]|sikim|skaman|aminga)$/,
 /(?:fuck|pizd|xuy|qotaq|jalab|pidor)/
];
function abusive24(ad){
 const raw=[ad.title,ad.text,ad.contact].join(' ').toLowerCase().replace(/([хx])y(?=й)/gu,'$1u').replace(/й/gu,'y')
  .normalize('NFKD').replace(/\p{M}/gu,'').replace(/(.)\1+/gu,'$1');
 for(const map of [letters24,looks24]){
  const s=raw.replace(/[\p{L}]/gu,ch=>map[ch]??ch);
  for(const v of new Set([s,s.replace(/[0134578@$!]/g,ch=>digits24[ch])])){
   const words=v.match(/[a-z0-9]+/g)||[];
   for(let i=0;i<words.length;i++){
    let joined='';
    for(let j=i;j<words.length&&joined.length<24;j++){
     joined+=words[j].replace(/(.)\1+/g,'$1');
     const token=joined.replace(/(.)\1+/g,'$1');
     if(token.length>=3&&bad24.some(pattern=>pattern.test(token)))return true;
    }
   }
  }
 }
 return false
}
// Bind approval to the exact text, contact and placement. Prior immutable
// kk23a orders already carry the reviewer's ID but predate this snapshot.
function reviewed24(row){
 const ad=creative(row);
 return ad&&!abusive24(ad)&&/^[A-F0-9]{10}$/.test(row.reviewer||'')&&row.reviewer!==row.uid&&
  (row.reviewContent24===undefined||row.reviewContent24===JSON.stringify(ad))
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
   if(!ad||!Number.isSafeInteger(row.ends)||row.ends<=now||row.status!=='live'||abusive24(ad))continue;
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
 const row=uid?(await db.get(rowKey(uid,id))||null):null;
 if(row?.status==='quoted'&&!reviewed24(row))return null;
 return row
}
// Caller authenticates the provider and checks amount/currency in the same
// transaction before passing a stable, provider-prefixed payment reference.
export async function publish23(db,id,tx,now=Date.now()){
 if(typeof tx!=='string'||!tx.length||tx.length>180)return false;
 const order=await readOrder23(db,id);
 if(!order||order.price!==price||order.days!==days)return false;
 const key='ad23:tx:'+tx,seen=await db.get(key);
 if(seen)return seen===id&&order.paymentRef===tx&&!order.revokedAt;
 if(order.status!=='quoted'||order.paymentRef||!reviewed24(order))return false;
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

// Only a server session can supply the account ID. The public friend
// code is not a credential. An explicit staff list overrides the site setting.
export async function reviewer25(uid,env){
 if(!/^[A-F0-9]{10}$/.test(uid||''))return false;
 if(env.NR_AD_ADMIN_IDS!==undefined)
  return String(env.NR_AD_ADMIN_IDS).split(',').some(s=>s.trim().toUpperCase()===uid);
 if(!/^[a-f0-9]{64}$/.test(env.NR_AD_REVIEWER_SHA256||''))return false;
 const bytes=new TextEncoder().encode('nr:ads:review:v1:'+uid);
 const data=await crypto.subtle.digest('SHA-256',bytes);
 return Array.from(new Uint8Array(data),b=>b.toString(16).padStart(2,'0')).join('')===env.NR_AD_REVIEWER_SHA256
}
async function perform(db,sid,env,m){
 const account=await session16(db,sid),uid=account?.u?.id;
 if(!/^[A-F0-9]{10}$/.test(uid||''))return error('login',401);
 const now=Date.now(),admin=await reviewer25(uid,env);
 const key='ad23:rate:'+uid;
 let rate=await db.get(key);
 if(!rate||rate.until<=now)rate={until:now+60000,n:0};
 if(rate.n>=40)return error('rate',429);
 await db.put(key,{...rate,n:rate.n+1});
 if(m.action==='create'){
  const content=creative(m);
  if(!content)return error('invalid',400);
  if(abusive24(content))return error('language',400);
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
    const content=creative(order);
    if(!content)return error('invalid',400);
    if(abusive24(content))return error('language',400);
    order.reviewContent24=JSON.stringify(content);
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
