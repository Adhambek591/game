// Private, single-studio Meta Unified Login. The game does not use social login.
const site='https://test.zagara.app',path='/nukus/mobile/api/instagram',callback=site+path;
const version='v27.0',graph='https://graph.facebook.com/'+version+'/';
const handle='nukus_city3d',pending='meta42:pending',connection='meta42:connected';
const bytes=new TextEncoder(),chars=new TextDecoder();
const hex=b=>Array.from(new Uint8Array(b),n=>n.toString(16).padStart(2,'0')).join('');
const toBytes=h=>Uint8Array.from(h.match(/../g),x=>parseInt(x,16));
const hash=async v=>hex(await crypto.subtle.digest('SHA-256',bytes.encode(v)));
const fresh=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const valid=h=>typeof h==='string'&&/^[a-f0-9]{64}$/.test(h);
const id=n=>typeof n==='string'&&/^[1-9]\d{5,23}$/.test(n);
function config(env){
 const c=JSON.parse(env.IG_UNIFIED);
 if(![c.app,c.config,c.id].every(id)||![c.key,c.setup].every(valid)||c.key===c.setup)throw Error();
 return c
}
const keyFor=c=>crypto.subtle.importKey('raw',toBytes(c.key),'AES-GCM',false,['encrypt','decrypt']);
const params=(c,iv)=>({name:'AES-GCM',iv,additionalData:bytes.encode([site,c.app,c.config,c.id,handle].join('|'))});
async function protect(c,record){
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const data=await crypto.subtle.encrypt(params(c,iv),await keyFor(c),bytes.encode(JSON.stringify(record)));
 return {iv:hex(iv),data:hex(data)}
}
export async function resolveMeta42(store,env){
 if(!env.IG_UNIFIED)return env;
 const empty={IG_SECRET:env.IG_SECRET,IG_VERIFY:env.IG_VERIFY,IG_REEL:env.IG_REEL};
 try{
  const c=config(env),stored=await store.get(connection);
  if(!stored)return empty;
  const data=await crypto.subtle.decrypt(params(c,toBytes(stored.iv)),await keyFor(c),toBytes(stored.data));
  const a=JSON.parse(chars.decode(data));
  if(a.until>Date.now()&&a.id===c.id&&a.app===c.app&&a.config===c.config&&id(a.business))
   return {...empty,IG_ID:c.id,IG_TOKEN:a.token,IG_VERSION:version}
 }catch{}
 return empty
}
const cookie=(nonce,age=600)=>'__Host-nrmeta42='+nonce+'; Max-Age='+age+'; Secure; HttpOnly; SameSite=Lax; Path=/';
const headers={'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff',
 'X-Robots-Tag':'noindex, nofollow','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self' https://www.facebook.com; base-uri 'none'; frame-ancestors 'none'"};
const page=(text,status=200,extra={})=>new Response('<!doctype html><html lang="uz"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nukus Rush · Direct</title>'+
 '<style>body{background:#101922;color:#eff5f8;font:17px/1.5 system-ui;max-width:31rem;margin:10vh auto;padding:1.3rem}b{letter-spacing:.1em}i{color:#ff6259}h1{font-size:1.55rem}input,button{box-sizing:border-box;width:100%;font:inherit;padding:.8rem;border:0;border-radius:.5rem;margin:.45rem 0}button{background:#43dfca;font-weight:650}small{color:#bcd0dd}</style><b>NUKUS <i>RUSH</i></b><h1>Instagram · @nukus_city3d</h1>'+text+'</html>',
 {status,headers:{...headers,'Content-Type':'text/html; charset=utf-8',...extra}});
const fail=(s='Ulanish tasdiqlanmadi.',status=403)=>page(s,status);
const redirect=(to,nonce)=>new Response(null,{status:303,headers:{...headers,Location:to,'Set-Cookie':cookie(nonce,nonce?600:0)}});
const start='<p>Profil va rolikni aniqlash, izohlarni olish va Direct orqali javob berish uchun uchta ruxsat kerak. Faqat studiya hisobi uchun.</p>'+
 '<form action="?setup=connect" method="post" autocomplete="off"><label>Studiyaning ulash kaliti<input type="password" required name="pair" minlength="64" maxlength="64" autocomplete="off"></label><button>Meta orqali ulash</button></form><small>Facebook parolingizni bu yerga kiritmang.</small>';
async function begin(req,c,store){
 if(req.method!=='POST'||req.headers.get('Origin')!==site||
   req.headers.get('Content-Type')?.split(';')[0]!=='application/x-www-form-urlencoded'||
   !req.body||Number(req.headers.get('Content-Length'))>180)return fail();
 const reader=req.body.getReader(),buf=new Uint8Array(180);
 let size=0;
 for(;;){
  const {value,done}=await reader.read();if(done)break;
  if(size+value.length>buf.length){await reader.cancel();return fail()}
  buf.set(value,size);size+=value.length
 }
 const pair=new URLSearchParams(chars.decode(buf.subarray(0,size))).get('pair');
 if(!valid(pair)||await hash(pair)!==c.setup)return fail();
 const nonce=fresh(),state=fresh(),binding=await hash(nonce+state+c.setup+c.config);
 await store.put(pending,{binding,until:Date.now()+600000});
 const query=new URLSearchParams({client_id:c.app,config_id:c.config,redirect_uri:callback,response_type:'code',state});
 return redirect('https://www.facebook.com/dialog/oauth?'+query,nonce)
}
async function request(api,route,token,form){
 // The published Worker uses compatibility_date 2026-11-01. Fail closed on
 // redirects without requesting the newer fetch_redirect_error feature.
 const opts={headers:token?{Authorization:'Bearer '+token}:{},redirect:'manual',signal:AbortSignal.timeout(20000),cache:'no-store'};
 if(form){opts.method='POST';opts.body=new URLSearchParams(form)}
 const res=await api(graph+route,opts);
 if(res.status>=300&&res.status<400)throw Error();
 const data=await res.json();
 if(!res.ok||!data||data.error){
  const err=new Error();
  if(Number.isSafeInteger(data?.error?.code))err.metaCode=data.error.code;
  throw err
 }
 return data
}
async function finish(req,q,c,store,env,api){
 const nonce=req.headers.get('Cookie')?.match(/(?:^|;\s*)__Host-nrmeta42=([a-f0-9]{64})(?:;|$)/)?.[1];
 if(req.method!=='GET'||!nonce||!valid(q.get('state'))||q.getAll('state').length!==1)return fail();
 const binding=await hash(nonce+q.get('state')+c.setup+c.config);
 const once=await store.transaction(async tx=>{
  const v=await tx.get(pending);
  if(!v||v.binding!==binding||v.until<=Date.now())return false;
  await tx.delete(pending);return true
 });
 if(!once)return fail();
 const code=q.get('code');
 if(q.has('error')||!code||code.length>8192||q.getAll('code').length!==1)return redirect(callback+'?setup=cancel','');
 // The documented code exchange is a server-only GET. Never log the URL,
 // follow redirects, cache responses, or copy Graph errors into the browser.
 let step='exchange';
 try{
  const args=new URLSearchParams({client_id:c.app,redirect_uri:callback,client_secret:env.IG_SECRET,code});
  const issued=await request(api,'oauth/access_token?'+args);
  const token=issued.access_token;
  if(typeof token!=='string'||!/^[!-~]{16,}$/.test(token))throw Error();
  step='account';
  const accounts=await request(api,'me/assigned_instagram_accounts?fields=id,username',token);
  if(accounts.data?.length!==1||accounts.paging?.next)throw Error();
  step='identity';
  if(accounts.data[0].id!==c.id||accounts.data[0].username?.toLowerCase()!==handle)throw Error();
  step='portfolio';
  const business=(await request(api,'me?fields=client_business_id',token)).client_business_id;
  if(!id(business))throw Error();
  step='subscribe';
  const sub=await request(api,c.id+'/subscribed_apps',token,{subscribed_fields:'comments,messages'});
  if(sub.success!==true)throw Error();
  step='save';
  const ttl=Number(issued.expires_in??5184000);
  if(!Number.isSafeInteger(ttl)||ttl<0)throw Error();
  const until=Date.now()+Math.min(5184000,ttl||5184000)*1000;
  await store.put(connection,await protect(c,{token,business,until,app:c.app,config:c.config,id:c.id}));
  return redirect(callback+'?setup=done','')
 }catch(err){
  const reason=Number.isSafeInteger(err?.metaCode)?'&reason='+err.metaCode:
   err?.name==='TimeoutError'?'&reason=timeout':'';
  return redirect(callback+'?setup='+step+reason,'')
 }
}
export async function metaLogin42(req,store,env,api=fetch){
 const u=new URL(req.url),q=u.searchParams;
 if(u.origin!==site||u.pathname!==path||!env.IG_UNIFIED)return fail();
 try{
  const c=config(env);
  if(!/^\S{16,}$/.test(env.IG_SECRET||''))return fail('Meta ilova kaliti hali ulanmagan.',503);
  if(!q.has('setup'))return await finish(req,q,c,store,env,api);
  if(q.get('setup')==='connect')return await begin(req,c,store);
  if(req.method!=='GET')return fail();
  const reason=q.get('reason')||'';
  const note=/^\d{1,9}$/.test(reason)?' Meta xatosi '+reason+'.':reason==='timeout'?' Javob vaqti tugadi.':'';
  switch(q.get('setup')){
   // A no-referrer navigation would serialize Origin as null for a form POST.
   // Keep the exact origin check in begin() and suppress cross-site referrers.
   case '1':return page(start,200,{'Referrer-Policy':'same-origin'});
   case 'done':return (await resolveMeta42(store,env)).IG_TOKEN?
    page('<p>Studiya hisobi tasdiqlandi. Izohlar va Direct ulandi.</p>'+(env.IG_REEL?'':'<p>Reel belgilanmaguncha xabar yuborilmaydi.</p>')):fail();
   case 'cancel':return fail('Kirish bekor qilindi.');
   case 'exchange':return fail('Meta token bermadi.'+note,502);
   case 'identity':return fail('Instagram hisobi studiya profiliga mos kelmadi.');
   case 'account':return fail('Bitta Instagram profili tanlanishi kerak.'+note);
   case 'portfolio':return fail('Studiya biznes portfeli tasdiqlanmadi.'+note);
   case 'subscribe':return fail('Meta xabar va izohlar obunasini tasdiqlamadi.'+note,502);
   case 'save':return fail('Ulanish saqlanmadi.',503);
   default:return fail()
  }
 }catch{return fail('Ulanish sozlamalari tayyor emas.',503)}
}
