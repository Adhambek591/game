// Optional browser profiles. Instagram distributes the public link only.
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
 return crypto.subtle.verify('HMAC',key,Uint8Array.from(header.slice(7).match(/../g),v=>parseInt(v,16)),enc.encode(raw))
}
export async function acceptMeta(data,db,env,api=fetch){
 const base='https://graph.instagram.com/'+env.IG_VERSION+'/';
 const call=async (path,body)=>{
  const r=await api(base+path,{headers:{Authorization:'Bearer '+env.IG_TOKEN,'Content-Type':'application/json'},...(body?{method:'POST',body:JSON.stringify(body)}:{})});
  if(!r.ok)throw Error('Instagram '+r.status);return r.json()
 };
 const say=(recipient,text)=>call(env.IG_ID+'/messages',{recipient,message:{text}});
 for(const e of data.entry||[]){
  if(String(e.id)!==env.IG_ID)continue;
  for(const c of e.changes||[]){
   const v=c.value;
   if(c.field!=='comments'||!v?.id||String(v.media?.id)!==env.IG_REEL||!v.from?.id||v.from.id===env.IG_ID||! /^(?:\+|nukus\s+city)$/i.test(v.text?.trim()))continue;
   const key='comment:'+await hash(v.id);
   if(await db.get(key))continue;
   const user=await hash(String(v.from.id));
   await db.put('asked:'+user,Date.now()+7*day);
   await say({comment_id:v.id},'Nókis Rush oyınına kiriw ushın bizge jazılıń. Keyin usı xabarǵa «Baslaw» dep juwap beriń.');
   await db.put(key,Date.now()+7*day);
  }
  for(const m of e.messaging||[]){
   const id=m.sender?.id;
   if(!id||!/^\d+$/.test(id)||m.message?.is_echo||!m.message?.mid||! /^(?:baslaw|start|tekseriw)$/i.test(m.message.text?.trim())||!(Math.abs(Date.now()-Number(m.timestamp))<day))continue;
   const user=await hash(String(id)),mid='dm:'+await hash(m.message.mid);
   if(!((await db.get('asked:'+user))>Date.now())||await db.get(mid))continue;
   const f=await call(id+'?fields=is_user_follow_business');
   if(f.is_user_follow_business!==true){
    await say({id},'Dáslep bizge jazılıń, keyin «Baslaw» dep qayta jazıń.');
   }else{
    await say({id},'Nókis Rush · Oyındı ashıw https://test.zagara.app/nukus/mobile/?v=kk9');
   }
   await db.put(mid,Date.now()+day)
  }
 }
}
export async function profile(req,store,env,clean,notify){
 const u=new URL(req.url),now=Date.now();
 const json=(v,c)=>Response.json(v,{headers:{'Cache-Control':'no-store',...(c?{'Set-Cookie':c}:{})}});
 if(u.pathname.endsWith('/instagram')){
  if(!env.IG_VERIFY||!env.IG_SECRET||!env.IG_REEL||!env.IG_ID||!env.IG_TOKEN||!env.IG_VERSION)return new Response('Disabled',{status:503});
  if(req.method==='GET')return u.searchParams.get('hub.mode')==='subscribe'&&u.searchParams.get('hub.verify_token')===env.IG_VERIFY?new Response(u.searchParams.get('hub.challenge')):new Response(null,{status:403});
  if(req.method!=='POST'||Number(req.headers.get('Content-Length'))>262144)return new Response(null,{status:400});
  const raw=await req.text();if(!await signed(raw,req.headers.get('X-Hub-Signature-256'),env.IG_SECRET))return new Response(null,{status:403});
  await acceptMeta(JSON.parse(raw),store,env);return new Response('OK')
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
  if(!uid)return json({guest:true,enabled:!!env.IG_REEL});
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
