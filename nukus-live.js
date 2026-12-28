import {openSled33} from './sled33/room33.mjs';
import {admin31,openVisitor31,visitorPulse31} from './admin31.mjs';
import {pass16,enabled16,license16} from './pass16.mjs';
import {ads23} from './ads23.mjs';
import {payme23} from './payme23.mjs';
import {open16,offline16,packet16,admit16,assemble16,changed16,relay16,voicePair16,abortRoom16} from './social16.mjs';
import {profile,session16,getSid} from './accounts9.mjs';
import {duel,chat,same} from './duels.mjs';
import {clean} from './nukus-mobile-filter.js';
import { DurableObject } from 'cloudflare:workers';
export default {
 async fetch(req,env){
  const u=new URL(req.url);
  if(u.pathname==='/nukus/mobile/api/sled33')return env.NUKUS_PLAZA.get(env.NUKUS_PLAZA.idFromName('nukus-sled-v1')).fetch(req);
  if(req.method==='GET'||req.method==='HEAD'){
   if(u.pathname==='/'){
    u.pathname='/nukus/mobile/';
    return new Response(null,{status:302,headers:{Location:u.href,'Cache-Control':'no-store'}});
   }
   if(u.pathname==='/qirq-qiz/') {
    u.pathname='/qirq-qiz';return Response.redirect(u,302);
   }
   if(u.pathname==='/qirq-qiz'){
    u.pathname='/';return env.ASSETS.fetch(new Request(u,req));
   }
  }
  if(['/nukus/mobile/api/admin31','/nukus/mobile/api/visitor31','/nukus/mobile/api/profile','/nukus/mobile/api/friends','/nukus/mobile/api/instagram','/nukus/mobile/api/pass16','/nukus/mobile/api/receipt16','/nukus/mobile/api/ads23','/nukus/mobile/api/payme23'].includes(u.pathname))return env.NUKUS_PLAZA.get(env.NUKUS_PLAZA.idFromName('profiles9')).fetch(req);
  const mobile=u.pathname==='/nukus/mobile/ws';if(!mobile&&u.pathname!=='/nukus/live')return env.ASSETS.fetch(req);
  if(req.headers.get('Origin')!==u.origin)return new Response('Origin',{status:403});
  if(req.method!=='GET'||req.headers.get('Upgrade')?.toLowerCase()!=='websocket')return new Response('WebSocket only',{status:426});
  const code=u.searchParams.get('room')||'',page=u.searchParams.get('page')||'0';
  if(!/^(random|[A-F0-9]{12})?$/.test(code)||!/^\d{1,6}$/.test(page))return new Response(null,{status:400});
  if(mobile&&code==='random')return new Response(null,{status:403});
  const name=!mobile?'berdaq-v1':code?'race16-'+code:page==='0'?'nukus-mobile-v1':'town9-'+page;
  const room=env.NUKUS_PLAZA.get(env.NUKUS_PLAZA.idFromName(name));
  if(!mobile)return room.fetch(req);
  const headers=new Headers(req.headers);headers.delete('X-NR16');
  const sid=getSid(req),who=sid&&await env.NUKUS_PLAZA.get(env.NUKUS_PLAZA.idFromName('profiles9')).member16(sid,code);
  if(code&&!who)return new Response(null,{status:403});
  if(who)headers.set('X-NR16',JSON.stringify(who));
  return room.fetch(new Request(req,{headers}));
 }
};
export class NukusPlaza extends DurableObject {
 async member16(sid,key){
  const login=await session16(this.ctx.storage,sid);
  if(!login)return null;
  if(enabled16(this.env)){
   const state=await license16(this.ctx.storage,login.u.id);
   if(!state.paid&&state.remaining===0)return null
  }
  return key?admit16(this,login.u,key):{uid:login.u.id}
 }
 async voice16(a,b,key){return voicePair16(this,a,b,key)}
 async abort16(key,msg){abortRoom16(this,key,msg)}
 async fetch(req){
  const url=new URL(req.url),mobile=url.pathname==='/nukus/mobile/ws',group=mobile&&url.searchParams.get('room');
  if(url.pathname==='/nukus/mobile/api/sled33')return openSled33(req,this);
  if(['/nukus/mobile/api/pass16','/nukus/mobile/api/receipt16'].includes(url.pathname))return pass16(req,this.ctx.storage,this.env);
  if(url.pathname==='/nukus/mobile/api/admin31')return admin31(req,this.ctx,this.env);
  if(url.pathname==='/nukus/mobile/api/visitor31')return openVisitor31(req,this.ctx);
  if(url.pathname==='/nukus/mobile/api/ads23')return ads23(req,this.ctx.storage,this.env);
  if(url.pathname==='/nukus/mobile/api/payme23')return payme23(req,this.ctx.storage,this.env);
  if(url.pathname==='/nukus/mobile/api/friends'){
   if(req.method!=='GET'||req.headers.get('Origin')!==url.origin||req.headers.get('Upgrade')?.toLowerCase()!=='websocket')return new Response(null,{status:403});
   const login=await session16(this.ctx.storage,getSid(req));
   if(!login)return new Response(null,{status:403});
   const [client,socket]=Object.values(new WebSocketPair());
   open16(this,socket,login.u,login.until);
   return new Response(null,{status:101,webSocket:client})
  }
  if(url.pathname.startsWith('/nukus/mobile/api/'))return profile(req,this.ctx.storage,this.env,clean,(ids,revoke)=>changed16(this,ids,revoke));
  const who=mobile&&JSON.parse(req.headers.get('X-NR16')||'null');
  if(group&&(who?.key!==group||who.until<=Date.now()||!who.roster.includes(who.uid)))return new Response(null,{status:403});
  const sockets=this.ctx.getWebSockets();
  const pair=new WebSocketPair(),[client,socket]=Object.values(pair);
  if(sockets.length>=(mobile?(group?8:24):12)||group&&sockets.some(s=>s.deserializeAttachment()?.game||s.deserializeAttachment()?.pid===who.uid)){socket.accept();if(mobile)socket.send(JSON.stringify({t:'full'}));socket.close(4001,'Full')}
  else{
   let id=1;const peers=sockets.map(s=>s.deserializeAttachment());
   while(peers.some(p=>p.id===id))id++;
   this.ctx.acceptWebSocket(socket);
   socket.serializeAttachment({id,t:0,v:null,mobile,pid:who?.uid,ticket:group?who:null});if(!mobile)
   socket.send(JSON.stringify(['join',id,peers.filter(p=>p.v).map(p=>[p.id,...p.v])]));
  }
  return new Response(null,{status:101,webSocket:client})
 }
 send(source,value,scope=null){
  const msg=JSON.stringify(value);
  for(const s of this.ctx.getWebSockets())if(s!==source&&s.readyState===1&&(!scope||same(scope,s.deserializeAttachment()))){try{s.send(msg)}catch{}}
 }
 webSocketMessage(s,raw){
  const a=s.deserializeAttachment(),now=Date.now();
  if(a?.visitor31)return visitorPulse31(s,a,raw,now);
  if(a?.social16)return packet16(this,s,a,raw,now);
  if(a?.mobile)return mobilePacket(this,s,a,raw);
  if(!a||typeof raw!=='string'||raw.length>150)return s.close(1008,'Invalid');
  if(now-a.t<75)return;
  let v;try{v=JSON.parse(raw)}catch{return s.close(1008,'Format')}
  if(!Array.isArray(v)||v.length!==7||!v.every(Number.isSafeInteger)||
    Math.abs(v[0])>32000||Math.abs(v[1])>32000||Math.abs(v[2])>3150||
    v[3]<0||v[3]>2||v[4]<0||v[4]>3||v[5]<0||v[5]>1||v[6]<0||v[6]>3)return s.close(1008,'Value');
  s.serializeAttachment({id:a.id,t:now,v});this.send(s,[a.id,...v])
 }
 webSocketClose(s,code){
  const a=s.deserializeAttachment();if(a?.visitor31){try{s.close(1000,'Bye')}catch{}return}if(a?.social16){offline16(this,s,a);try{s.close(1000,'Bye')}catch{}return}
  if(a?.ticket&&!a.assembled)abortRoom16(this,a.ticket.key,'Dosıńız baylanıstan shıqtı');
  if(a?.mobile&&a.game)match(this,s,a,{t:'duel',op:'leave',key:a.game.key});
  if(a)this.send(s,a.mobile?{t:'out',id:a.id}:['left',a.id]);
  try{s.close(1000,'Bye')}catch{}
 }
 webSocketError(s){this.webSocketClose(s)}
}
const list=new Set(['sayan','tumar','shabada','karvan','labo','gale','sting','argent','barkhan','steppe','kestra','vanta','rampart','veyra','onyx','rift','dune','sirocco','halo','vector','torq','lynx','strata']);
const number=(x,a,b)=>Number.isFinite(x)&&x>=a&&x<=b;
const cleanText=(s,n)=>clean(String(s||'').normalize('NFKC').replace(/[\p{C}<>]/gu,' ').replace(/\s+/g,' ').trim().slice(0,n));
function mobilePacket(room,s,a,raw){
 if(typeof raw!=='string'||raw.length>16384)return s.close(1008,'Invalid');
 const now=Date.now(),send=m=>s.send(JSON.stringify(m));let m;
 try{m=JSON.parse(raw)}catch{return s.close(1008,'Invalid')}
 if(!m||typeof m.t!=='string')return;
 if(m.t!=='voice16'&&raw.length>720)return s.close(1008,'Invalid');
 if(a.ticket&&!a.game&&a.ticket.until<=now)return s.close(4003,'Expired');
 if(now-(a.bin||0)>1000){a.bin=now;a.count=0}
 if(++a.count>32)return s.close(1008,'Rate');
 const save=()=>s.serializeAttachment(a);
 if(m.t==='hi'&&!a.public){
  const others=room.ctx.getWebSockets().map(k=>k.deserializeAttachment()?.public).filter(Boolean);
  let n=cleanText(m.n,16)||'Oyınshı '+a.id;
  if(others.some(p=>p.n===n))n+=' #'+a.id;
  a.v8=m.v8===true;a.public={bike21:m.bike21===true,id:a.id,pid:a.pid,n,car:list.has(m.car)?m.car:'gale',col:number(m.col,0,16777215)?m.col|0:0xffffff};
  send({t:'me',id:a.id,n,cfg:{qish:false,vaqt:'oyinchi',bannerlar:[]},s:now});
  for(const p of others)send({t:'in',p});
  room.send(s,{t:'in',p:a.public});save();if(a.ticket)assemble16(room);return;
 }else if(m.t==='ping'&&Number.isFinite(m.c)){send({t:'pong',c:m.c,s:now})}
 else if(!a.public)return;
 else if(m.t==='voice16'){save();return relay16(room,s,a,m,now)}
 else if(m.t==='duel'||a.game?.until<=now){
  match(room,s,a,m);if(m.t==='duel'){save();return}
 }
 if(m.t==='p'&&now-a.t>=80&&number(m.x,-7750,8250)&&number(m.z,-7000,12250)&&number(m.v,-120,120)&&number(m.h,-1e6,1e6)&&number(m.y,-100,400)&&[0,1,2,3].includes(m.m)){
  a.solo=m.solo===true;a.t=now;room.send(s,{t:'w',p:[[a.id,+m.x.toFixed(2),+m.z.toFixed(2),+(m.h%6.283185).toFixed(3),+m.v.toFixed(1),m.m,+m.y.toFixed(2)]]},a);
  }else if(m.t==='say'){
   chat(a,m,clean,send,msg=>room.send(null,msg,a),now);delete a.hist;
 }else if(m.t==='rep'&&Number.isSafeInteger(m.id)&&m.id!==a.id){
  for(const sock of room.ctx.getWebSockets()){
    const other=sock.deserializeAttachment();
    if(other?.id!==m.id)continue;
    other.reports=[...new Set([...(other.reports||[]),a.id])];
    if(other.reports.length>=3){other.mute=now+600000;other.reports=[]}
    sock.serializeAttachment(other);send({t:'note',m:'Shaǵım qabıl etildi.'});break;
  }
 }else if(m.t==='car'&&list.has(m.car)&&number(m.col,0,16777215)){
   a.public.bike21=m.bike21===true;a.public.car=m.car;a.public.col=m.col|0;room.send(s,{t:'car',...a.public})
 }
 save();
}

function match(room,s,a,m){
 const sockets=new Map([[a.id,s]]);
 function list(){
   const out=[];
   for(const w of room.ctx.getWebSockets()){
     if(w===s||w.readyState!==1)continue;
     const p=w.deserializeAttachment();
     if(p?.public){sockets.set(p.id,w);out.push(p)}
   }return out
 }
 duel(a,m,list,(p,msg)=>{const w=sockets.get(p.id);if(w?.readyState===1)w.send(JSON.stringify(msg))},
   p=>{const w=sockets.get(p.id);if(w?.readyState===1)w.serializeAttachment(p)})
}
