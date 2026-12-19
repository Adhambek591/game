// Only /nukus/live is opted into the Worker. Static traffic stays on ASSETS.
import { DurableObject } from 'cloudflare:workers';
export default {
 async fetch(req,env){
  const u=new URL(req.url);
  if(u.pathname!=='/nukus/live')return env.ASSETS.fetch(req);
  if(req.headers.get('Origin')!==u.origin)return new Response('Origin',{status:403});
  if(req.method!=='GET'||req.headers.get('Upgrade')?.toLowerCase()!=='websocket')return new Response('WebSocket only',{status:426});
  return env.NUKUS_PLAZA.get(env.NUKUS_PLAZA.idFromName('berdaq-v1')).fetch(req);
 }
};
export class NukusPlaza extends DurableObject {
 fetch(){
  const sockets=this.ctx.getWebSockets();
  const pair=new WebSocketPair(),[client,socket]=Object.values(pair);
  if(sockets.length>=12){socket.accept();socket.close(4001,'Full')}
  else{
   let id=1;const peers=sockets.map(s=>s.deserializeAttachment());
   while(peers.some(p=>p.id===id))id++;
   this.ctx.acceptWebSocket(socket);
   socket.serializeAttachment({id,t:0,v:null});
   socket.send(JSON.stringify(['join',id,peers.filter(p=>p.v).map(p=>[p.id,...p.v])]));
  }
  return new Response(null,{status:101,webSocket:client})
 }
 send(source,value){
  const msg=JSON.stringify(value);
  for(const s of this.ctx.getWebSockets())if(s!==source&&s.readyState===1){try{s.send(msg)}catch{}}
 }
 webSocketMessage(s,raw){
  const a=s.deserializeAttachment(),now=Date.now();
  if(!a||typeof raw!=='string'||raw.length>150)return s.close(1008,'Invalid');
  if(now-a.t<75)return;
  let v;try{v=JSON.parse(raw)}catch{return s.close(1008,'Format')}
  if(!Array.isArray(v)||v.length!==7||!v.every(Number.isSafeInteger)||
    Math.abs(v[0])>32000||Math.abs(v[1])>32000||Math.abs(v[2])>3150||
    v[3]<0||v[3]>2||v[4]<0||v[4]>3||v[5]<0||v[5]>1||v[6]<0||v[6]>3)return s.close(1008,'Value');
  s.serializeAttachment({id:a.id,t:now,v});this.send(s,[a.id,...v])
 }
 webSocketClose(s,code){
  const a=s.deserializeAttachment();if(a)this.send(s,['left',a.id]);
  try{s.close(1000,'Bye')}catch{}
 }
 webSocketError(s){this.webSocketClose(s)}
}
