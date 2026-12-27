// Payme Business Merchant API. Bind only to the dedicated HTTPS callback.
// The customer browser never calls this API to activate an order.
// https://developer.help.paycom.uz/protokol-merchant-api/skhema-vzaimodeystviya/
// https://developer.help.paycom.uz/metody-merchant-api/
import {readOrder23,publish23,revoke23} from './ads23.mjs';

const amount=2900000, ttl=43200000; // tiyin, provider deadline in ms
const lock=id=>'ad23:checkout:'+id;
const record=id=>'pay23:tx:'+id;
const index=t=>'pay23:date:'+t+':';
const ref=tx=>'payme:'+tx.id;
const validTime=t=>Number.isSafeInteger(t)&&t>=1e12&&t<1e13;
const txId=id=>typeof id==='string'&&/^[a-f0-9]{24}$/i.test(id)?id.toLowerCase():null;

export function paymeReady23(env){
 return env?.NR_PAYME_ENABLED==='1'&&typeof env.NR_PAYME_MERCHANT==='string'
  &&/^[a-f0-9]{24}$/i.test(env.NR_PAYME_MERCHANT)
  &&typeof env.NR_PAYME_KEY==='string'&&env.NR_PAYME_KEY.length>=16;
}

async function authorized(req,env){
 const token=/^Basic +([A-Za-z0-9+/]+=*)$/i.exec(req.headers.get('Authorization')||'')?.[1];
 if(!token||token.length>1024)return false;
 const expected=btoa((env.NR_PAYME_LOGIN||'Paycom')+':'+env.NR_PAYME_KEY);
 const bytes=new TextEncoder(),a=bytes.encode(expected),b=bytes.encode(token);
 const subtle=crypto.subtle;
 if(subtle.timingSafeEqual)return a.length===b.length&&subtle.timingSafeEqual(a,b);
 // Standards-based fallback for Web Crypto implementations without the Workers extension.
 const k=await subtle.generateKey({name:'HMAC',hash:'SHA-256'},false,['sign','verify']);
 return subtle.verify('HMAC',k,await subtle.sign('HMAC',k,a),b)
}

async function parse(req){
 const limit=8192;
 if(!req.body||Number(req.headers.get('Content-Length'))>limit)throw Error();
 const reader=req.body.getReader(),buffer=new Uint8Array(limit);
 let n=0;
 for(;;){
  const {value,done}=await reader.read();
  if(done)break;
  if(n+value.byteLength>limit){await reader.cancel();throw Error()}
  buffer.set(value,n);n+=value.byteLength
 }
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(buffer.subarray(0,n)))
}

const errors={
 31001:['Summa xato','Неверная сумма','Wrong amount'],
 31003:['Tranzaksiya topilmadi','Транзакция не найдена','Transaction not found'],
 31007:['Bekor qilib bo‘lmaydi','Невозможно отменить','Cannot cancel'],
 31008:['Amalni bajarib bo‘lmaydi','Операция недоступна','Operation unavailable'],
 31050:['Buyurtma topilmadi','Заказ не найден','Order unavailable'],
 31051:['Buyurtma band','Заказ уже зарезервирован','Order reserved'],
 32300:['POST talab qilinadi','Требуется POST','POST required'],
 32400:['Server xatosi','Ошибка сервера','Server error'],
 32504:['Ruxsat yo‘q','Доступ запрещён','Access denied'],
 32600:['So‘rov xato','Неверный запрос','Invalid request'],
 32601:['Usul topilmadi','Метод не найден','Unknown method'],
 32700:['JSON xato','Неверный JSON','Invalid JSON']
};
function fail(code,data){
 const [uz,ru,en]=errors[-code];
 return {error:{code,message:{uz,ru,en},data}}
}
const response=(id,result)=>Response.json({id,...result},{headers:{'Cache-Control':'private, no-store'}});
const status=({create_time,perform_time,cancel_time,transaction,state,reason})=>
 ({create_time,perform_time,cancel_time,transaction,state,reason});
const ack=({transaction,state},key,value)=>({result:{transaction,state,[key]:value}});
const quoted=(order,id)=>order?.id===id&&order.status==='quoted'&&!order.paymentRef
 &&order.price===29000&&order.days===1&&!!order.uid;

async function save(db,tx){
 await db.put(record(tx.id),tx);
 await db.put(index(tx.time)+tx.id,tx)
}
async function release(db,tx){
 const key=lock(tx.account.order_id);
 if((await db.get(key))?.ref===ref(tx))await db.delete(key);
}
async function expire(db,tx,now){
 if(tx?.state===1&&now>=tx.time+ttl){
  tx.state=-1;tx.reason=4;tx.cancel_time=tx.time+ttl;
  await save(db,tx);await release(db,tx)
 }
}

async function dispatch(db,method,p,now){
 if(method==='GetStatement'){
  if(!validTime(p.from)||!validTime(p.to)||p.from>p.to)return fail(-32600);
  // 13-digit provider timestamps sort lexically. ';' follows ':' at the upper bound.
  const rows=await db.list({start:index(p.from),end:'pay23:date:'+p.to+';'});
  const transactions=[];
  for(const tx of rows.values()){
   await expire(db,tx,now);
   const {id,time,amount,account}=tx;
   transactions.push({id,time,amount,account,...status(tx)})
  }
  return {result:{transactions}}
 }

 const id=txId(p.id);
 if(method==='CreateTransaction'||method==='CheckPerformTransaction'){
  const account=p.account?.order_id;
  if(typeof account!=='string'||!/^[A-F0-9]{12}$/.test(account))return fail(-31050,'order_id');
  if(p.amount!==amount)return fail(-31001);
  const create=method==='CreateTransaction';
  if(create){
   if(!id||!validTime(p.time))return fail(-32600);
   const tx=await db.get(record(id));
   if(tx){
    await expire(db,tx,now);
    if(tx.state!==1||tx.time!==p.time||tx.account.order_id!==account||tx.amount!==p.amount)return fail(-31008);
    return ack(tx,'create_time',tx.create_time)
   }
   if(now>=p.time+ttl||p.time>now+300000)return fail(-31008)
  }
  const order=await readOrder23(db,account);
  if(!quoted(order,account))return fail(-31050,'order_id');
  if((await db.get(lock(account)))?.until>now)return fail(-31051,'order_id');
  if(!create)return {result:{allow:true}};
  const tx={id,time:p.time,amount,account:{order_id:account},uid:order.uid,transaction:'NR-'+id,
   create_time:now,perform_time:0,cancel_time:0,state:1,reason:null};
  await db.put(lock(account),{ref:ref(tx),until:tx.time+ttl});
  await save(db,tx);
  return ack(tx,'create_time',tx.create_time)
 }

 if(!['CheckTransaction','PerformTransaction','CancelTransaction'].includes(method))return fail(-32601,method);
 if(!id)return fail(-31003);
 const tx=await db.get(record(id));
 if(!tx)return fail(-31003);
 await expire(db,tx,now);
 if(method==='CheckTransaction')return {result:status(tx)};
 const account=tx.account.order_id;
 if(method==='PerformTransaction'){
  if(tx.state===2)return ack(tx,'perform_time',tx.perform_time);
  if(tx.state!==1||tx.amount!==amount)return fail(-31008);
  const held=await db.get(lock(account)), order=await readOrder23(db,account);
  if(held?.ref!==ref(tx)||held.until<=now||!quoted(order,account)||order.uid!==tx.uid)return fail(-31008);
  if(!await publish23(db,account,ref(tx),now))return fail(-31008);
  tx.state=2;tx.perform_time=now;
  await save(db,tx);await release(db,tx);
  return ack(tx,'perform_time',tx.perform_time)
 }
 if(![1,2,3,4,5,10].includes(p.reason))return fail(-32600);
 if(tx.state>0){
  if(tx.state===2&&!await revoke23(db,account,ref(tx),now))return fail(-31007);
  tx.state=-tx.state;tx.reason=p.reason;tx.cancel_time=now;
  await save(db,tx);await release(db,tx)
 }
 return ack(tx,'cancel_time',tx.cancel_time)
}

export async function payme23(req,store,env){
 if(!paymeReady23(env))return new Response(null,{status:404,headers:{'Cache-Control':'no-store'}});
 if(req.method!=='POST')return response(null,fail(-32300));
 let rpc;
 try{rpc=await parse(req)}catch{return response(null,fail(-32700))}
 const id=Number.isSafeInteger(rpc?.id)?rpc.id:null;
 try{
  if(!await authorized(req,env))return response(id,fail(-32504));
  if(id===null||typeof rpc.method!=='string'||!rpc.method||rpc.method.length>80
   ||!rpc.params||typeof rpc.params!=='object'||Array.isArray(rpc.params))return response(id,fail(-32600));
  const result=await store.transaction(db=>dispatch(db,rpc.method,rpc.params,Date.now()));
  return response(id,result)
 }catch{return response(id,fail(-32400))}
}
