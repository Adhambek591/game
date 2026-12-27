// Optional browser profiles. Instagram distributes the public link only.
import {resolveMeta42,metaLogin42} from './meta42.mjs';
const rand=()=>crypto.randomUUID().replaceAll('-','');
const enc=new TextEncoder();
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const hash=async v=>hex(await crypto.subtle.digest('SHA-256',enc.encode(v)));
const err=msg=>({error:msg});
const day=86400000;
const safeName=v=>String(v||'').normalize('NFKC').replace(/[^\p{L}\p{N}_ .-]/gu,'').trim().slice(0,16);
const cookie=(sid,age=2592000)=>'__Secure-nukus9='+sid+'; Path=/nukus/mobile/; Secure; HttpOnly; SameSite=Lax; Max-Age='+age;
export const getSid=r=>(r.headers.get('Cookie')||'').match(/(?:^|; *)__Secure-nukus9=([a-f0-9]{32})(?:;|$)/)?.[1];
export async function signed(raw,header,secret){
 if(!secret||!/^sha256=[a-f0-9]{64}$/.test(header||''))return false;
 const key=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['verify']);
 return crypto.subtle.verify('HMAC',key,Uint8Array.from(header.slice(7).match(/../g),v=>parseInt(v,16)),typeof raw==='string'?enc.encode(raw):raw)
}
// Unified Login. A signed webhook can confirm delivery before the Reel goes live.
// Sending requires one specific numeric media ID.
const igId=id=>typeof id==='string'&&/^[1-9]\d{0,23}$/.test(id);
const verifyReady=env=>typeof env.IG_VERIFY==='string'&&/^\S{16,256}$/.test(env.IG_VERIFY);
const credential31=s=>typeof s==='string'&&/^\S{16,4096}$/.test(s);
const connected31=env=>verifyReady(env)&&credential31(env.IG_SECRET)&&typeof env.IG_TOKEN==='string'&&/^[!-~]{16,}$/.test(env.IG_TOKEN)&&
 igId(env.IG_ID)&&/^v\d{2,3}\.0$/.test(env.IG_VERSION||'');
export const metaReady31=env=>connected31(env)&&igId(env.IG_REEL)&&env.IG_ID!==env.IG_REEL;
const toMs=t=>Number.isSafeInteger(t)?(t<1e11?t*1000:t):0;
const recent=(t,now,limit)=>t>now-limit&&t<=now+60000;
const many=v=>Array.isArray(v)?v:[];
// One or more plus signs, including a mobile keyboard's full-width sign.
const plus51=text=>typeof text==='string'&&/^[+＋]+$/.test(text.replace(/\s/g,''));
const notice51='Directti tekseriń';
// Meta documents both a single object and an array of Instagram envelopes.
const entries31=data=>(Array.isArray(data)?data:[data]).flatMap(
 d=>d?.object==='instagram'?many(d.entry):[]);
function field31(entries){
 for(const e of entries){
  for(const c of many(e?.changes)){
   if(c?.field==='comments'||c?.field==='messages')return c.field;
  }
  if(many(e?.messaging).length)return 'messages';
 }
 return 'other'
}
const expiry31=(key,until)=>'ig31:x:'+String(until).padStart(15,'0')+':'+key;
// One short-lived state per Reel/commenter, no raw IDs or DM text. Expiry
// is enforced on every lookup. Sweep old pairs gradually on signed deliveries.
async function sweep31(store,now){
 await store.transaction(async db=>{
  const old=await db.list({prefix:'ig31:x:',end:expiry31('',now+1),limit:32});
  for(const [k,key] of old){
   if(!k.startsWith('ig31:x:')||typeof key!=='string'||!key.startsWith('ig31:u:'))continue;
   if((await db.get(key))?.until<=now)await db.delete(key);
   await db.delete(k)
  }
 })
}
export async function acceptMeta(data,store,env,api=fetch){
 if(!metaReady31(env))return;
 const entries=entries31(data);
 if(!entries.length)return;
 const base='https://graph.facebook.com/'+env.IG_VERSION+'/';
 const call=async (path,body)=>{
  const r=await api(base+path,{headers:{Authorization:'Bearer '+env.IG_TOKEN,'Content-Type':'application/json'},
   redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(5000),...(body?{method:'POST',body:JSON.stringify(body)}:{})});
  const result=await r.json();
  if(!r.ok||!result||result.error){
   const error=new Error('Instagram request declined');
   error.declined=r.status>=400&&r.status<500&&Number.isInteger(result?.error?.code);
   throw error
  }
  return result
 };
 const say=(recipient,text)=>call(env.IG_ID+'/messages',{recipient,message:{text}});
 const keyFor=async uid=>'ig31:u:'+await hash(env.IG_ID+':'+env.IG_REEL+':'+uid);
 // Reserve per comment before posting. Never publish a link or echo the visitor.
 const acknowledge=async (key,commentId)=>{
  const marker='ig31:u:notice:'+await hash(key+':'+commentId);
  const reserved=await store.transaction(async db=>{
   const row=await db.get(key);
   if(!row?.invited||row.until<=Date.now()||await db.get(marker))return false;
   await db.put(marker,{until:row.until});
   await db.put(expiry31(marker,row.until),marker);
   return true
  });
  if(!reserved)return;
  try{await call(commentId+'/replies',{message:notice51})}
  catch(error){
   // A rejected public reply must not prevent the private conversation.
   if(error.declined)await store.delete(marker);
   await store.put('meta42:lastReply',{at:Date.now(),field:'reply-failed'})
  }
 };
 await sweep31(store,Date.now());
 for(const e of entries){
  if(e?.id!==env.IG_ID)continue;
  for(const c of many(e.changes)){
   const v=c?.value,uid=v?.from?.id,now=Date.now(),at=toMs(e.time);
   const commentId=v?.comment_id??v?.id;
   if(c?.field!=='comments'||!igId(commentId)||
      (v.id!==undefined&&v.id!==commentId)||(v.comment_id!==undefined&&v.comment_id!==commentId)||
      !igId(uid)||uid===env.IG_ID||v.media?.id!==env.IG_REEL||
      v.parent_id!=null||v.hidden||!plus51(v.text)||!recent(at,now,7*day))continue;
   const key=await keyFor(uid),until=at+7*day;
   // Reserve before posting. A retried transaction must never perform network I/O.
   const first=await store.transaction(async db=>{
    if((await db.get(key))?.until>now)return false;
    await db.put(key,{until,since:now,state:'opening'});
    await db.put(expiry31(key,until),key);
    return true
   });
   if(!first){await acknowledge(key,commentId);continue}
   let sent;
   try{
    sent=await say({comment_id:commentId},'Sálem! Nókis Rush oyınına silteme alıw ushın @nukus_city3d betine jazıl hám usı xabarǵa «Baslaw» dep juwap ber.')
   }catch(error){
    if(!error.declined)throw error;
    await store.transaction(async db=>{
     const row=await db.get(key);
     if(row?.state==='opening'&&row.until===until){await db.delete(key);await db.delete(expiry31(key,until))}
    });
    continue
   }
   if(sent.recipient_id!==uid||!sent.message_id)continue;
   await store.transaction(async db=>{
    const row=await db.get(key);
    if(row?.state==='opening'&&row.until===until)await db.put(key,{...row,state:'ready',invited:true,seen:[]})
   });
   await acknowledge(key,commentId)
  }
  for(const m of many(e.messaging)){
   const uid=m?.sender?.id,msg=m?.message,ts=toMs(m?.timestamp),now=Date.now();
   if(!igId(uid)||uid===env.IG_ID||m.recipient?.id!==env.IG_ID||msg?.is_echo||msg?.is_deleted||
      typeof msg?.mid!=='string'||!msg.mid||msg.mid.length>1024||typeof msg.text!=='string'||
      !/^baslaw$/i.test(msg.text.trim())||!recent(ts,now,day))continue;
   const key=await keyFor(uid),event=await hash(msg.mid);
   // An invitation can also be sent by the studio during rollout. Recover
   // only an actual recent + on this Reel, never an unrelated incoming DM.
   if(!await store.get(key)){
    const page=await call(env.IG_REEL+'/comments?fields=id,from,text,timestamp,hidden,parent_id&limit=50');
    const source=many(page.data).find(v=>v?.from?.id===uid&&igId(v.id)&&!v.hidden&&v.parent_id==null&&
     plus51(v.text)&&recent(Date.parse(v.timestamp),now,7*day)&&Date.parse(v.timestamp)<=ts);
    if(!source)continue;
    const since=Date.parse(source.timestamp),until=since+7*day;
    await store.transaction(async db=>{
     if(await db.get(key))return;
     await db.put(key,{since,until,state:'ready',seen:[]});
     await db.put(expiry31(key,until),key)
    })
   }
   const held=await store.transaction(async db=>{
    const row=await db.get(key);
    if(!row||row.until<=now||ts<row.since||row.state!=='ready'||row.seen.includes(event)||
      row.seen.length>=16||row.busy>now)return false;
    await db.put(key,{...row,busy:now+20000,claim:event,seen:[...row.seen,event]});return true
   });
   if(!held)continue;
   try{
    const status=await call(uid+'?fields=id,is_user_follow_business');
    if(status.id!==uid||typeof status.is_user_follow_business!=='boolean')continue;
    const follows=status.is_user_follow_business===true;
    const send=await store.transaction(async db=>{
     const row=await db.get(key),n=Date.now();
     if(row?.state!=='ready'||row.claim!==event||row.busy<=n||row.until<=n||!recent(ts,n,day))return false;
     // Mark before delivery for at-most-once link attempts, even after network timeouts.
     if(follows)await db.put(key,{...row,state:'sending'});
     return true
    });
    if(send){
     let declined=false;
     try{
      await say({id:uid},follows?
       'Jazılǵanıń ushın raxmet! 🏁 Nókis Rush oyının ashıw https://test.zagara.app/':
       'Aldın @nukus_city3d betine jazıl. Keyin «Baslaw» dep qayta jaz.')
     }catch(error){
      declined=error.declined===true;
      if(!declined)throw error
     }finally{
      if(follows)await store.transaction(async db=>{
       const row=await db.get(key);
       if(row?.state==='sending'&&row.claim===event)
        await db.put(key,declined?{...row,state:'ready'}:{until:row.until,state:'closed',invited:true})
      })
     }
    }
   }finally{
    await store.transaction(async db=>{
     const row=await db.get(key);
     if(row?.claim===event)await db.put(key,{...row,claim:null,busy:0})
    })
   }
  }
 }
}
async function instagram31(req,store,env,u){
 const answer=(status,text=null)=>new Response(text,{status,headers:{'Cache-Control':'private, no-store','Content-Type':'text/plain; charset=utf-8'}});
 if(!verifyReady(env))return answer(503);
 if(req.method==='GET'){
  const p=u.searchParams,challenge=p.get('hub.challenge');
  return p.get('hub.mode')==='subscribe'&&p.get('hub.verify_token')===env.IG_VERIFY&&challenge&&challenge.length<=256?
   answer(200,challenge):answer(403)
 }
 if(req.method!=='POST')return answer(405);
 if(!credential31(env.IG_SECRET))return answer(503);
 const limit=262144;
 if(Number(req.headers.get('Content-Length'))>limit)return answer(413);
 if(!req.body)return answer(400);
 const reader=req.body.getReader(),bytes=new Uint8Array(limit);
 let n=0,data;
 try{
  for(;;){
   const {value,done}=await reader.read();if(done)break;
   if(n+value.byteLength>limit){await reader.cancel();return answer(413)}
   bytes.set(value,n);n+=value.byteLength
  }
  const raw=bytes.subarray(0,n);
  if(!await signed(raw,req.headers.get('X-Hub-Signature-256'),env.IG_SECRET))return answer(403);
  data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw))
 }catch{return answer(400)}
 try{
  env=await resolveMeta42(store,env);
  if(!connected31(env))return answer(503);
  const dry=env.IG_REEL==null||env.IG_REEL==='';
  if(!dry&&!metaReady31(env))return answer(503);
  const entries=entries31(data);
  if(entries.length)await store.put('meta42:last',{at:Date.now(),field:field31(entries)});
  if(!dry)await acceptMeta(data,store,env);
  return answer(200,'OK')
 }
 catch{return answer(503)}
}
export async function profile(req,store,env,clean,notify){
 const u=new URL(req.url),now=Date.now();
 const json=(v,c)=>Response.json(v,{headers:{'Cache-Control':'no-store',...(c?{'Set-Cookie':c}:{})}});
 if(u.pathname.endsWith('/instagram')){
  if(['setup','code','error','state'].some(k=>u.searchParams.has(k)))return metaLogin42(req,store,env);
  return instagram31(req,store,env,u)
 }
 if(req.method!=='POST'||req.headers.get('Origin')!==u.origin||!req.headers.get('Content-Type')?.startsWith('application/json'))return new Response(null,{status:403});
 const raw=await req.text();if(raw.length>750)return new Response(null,{status:413});
 let m;try{m=JSON.parse(raw)}catch{}if(!m||typeof m.op!=='string')return new Response(null,{status:400});
 const sid=getSid(req),sk=sid?'sid:'+await hash(sid):null;
 const id=m.id,valid=typeof id==='string'&&/^[A-F0-9]{10}$/.test(id);
 const ip=await hash((req.headers.get('CF-Connecting-IP')||'')+':'+Math.floor(now/day));
 const create=m.op==='create';
 const newSid=rand(),fresh='sid:'+await hash(newSid);
 let changed,revoke;
 const res=await store.transaction(async db=>{
  changed=null;revoke=null;
  if(m.op!=='me'){
   const k='rate:'+ip,v=await db.get(k)||{t:0,n:0};
   if(v.t+60000<now){v.t=now;v.n=0}
   if(++v.n>30)return json(err('Biraz kútiń'));await db.put(k,v)
  }
  let session=sk&&await db.get(sk),uid=session?.until>now?session.uid:null;
  if(create&&!uid){
   const name=clean(safeName(m.name));if(!name||name.length<2)return json(err('Atıńızdı jazıń'));
   do{uid=rand().slice(0,10).toUpperCase()}while(await db.get('user:'+uid));
   await db.put('user:'+uid,{id:uid,name,friends:[],pending:[]});
   await db.put(fresh,{uid,until:now+365*day});
  }
  if(!uid)return json({guest:true,enabled:metaReady31(env)});
  const a=await db.get('user:'+uid);
  if(!a)return json({guest:true});
  if(['add','accept','remove','deny'].includes(m.op)){
   if(!valid||uid===id)return json(err('ID nadurıs'));
   const b=await db.get('user:'+id);if(!b)return json(err('Oyınshı tabılmadı'));
   const prior=[a.pending.length,a.friends.length,b.pending.length,b.friends.length].join();
   if(m.op==='add'&&!b.pending.includes(uid)&&!a.friends.includes(id)){
    if(b.pending.length>=30)return json(err('Dizim tolı'));b.pending.push(uid)
   }
   if(m.op==='deny')a.pending=a.pending.filter(p=>p!==id);
   if(m.op==='accept'&&a.pending.includes(id)){
    if(a.friends.length>=50||b.friends.length>=50)return json(err('Dizim tolı'));
    a.pending=a.pending.filter(p=>p!==id);b.pending=b.pending.filter(p=>p!==uid);
    a.friends.push(id);b.friends.push(uid)
   }
   if(m.op==='remove'){a.friends=a.friends.filter(p=>p!==id);b.friends=b.friends.filter(p=>p!==uid);if(a.invite?.by===id)delete a.invite;if(b.invite?.by===uid)delete b.invite}
   if([a.pending.length,a.friends.length,b.pending.length,b.friends.length].join()!==prior){
    if(m.op==='remove'&&a.race16&&a.race16.key===b.race16?.key){
     if(a.race16.until+1900000>now)revoke=a.race16;
     delete a.race16;delete b.race16
    }
    await db.put('user:'+id,b);await db.put('user:'+uid,a);
    changed=[uid,id];
   }
  }
  const names=async ids=>Promise.all(ids.map(async id=>({id,name:(await db.get('user:'+id))?.name||id})));
  return json({id:uid,name:a.name,friends:await names(a.friends),pending:await names(a.pending)},create&&!(session?.until>now)?cookie(newSid,31536000):null)
 })

 if(changed&&notify)await notify(changed,revoke);
 return res;
}
export async function session16(store,sid){
 if(!/^[a-f0-9]{32}$/.test(sid||''))return null;
 const session=await store.get('sid:'+await hash(sid));
 if(!(session?.until>Date.now()))return null;
 const u=await store.get('user:'+session.uid);
 return u?{u,until:session.until}:null
}
