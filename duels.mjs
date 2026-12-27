// Per-socket state, persisted by the Cloudflare adapter. No timer required on the worker.
import {tracks} from './gates.mjs';
export function duel(a,m,list,send,save,now=Date.now()){
 const is=m.t==='duel',x=a.game;
 if(!is&&(!x||x.until>now))return false;
 const emit=(p,op,opt={})=>send(p,{t:'duel',op,...opt});
 const note=msg=>{emit(a,'note',{msg});return true};
 const close=(p,msg)=>{const key=p.game.key;delete p.game;save(p);emit(p,'end',{key,msg})};
 if(is&&m.op==='invite')return note('Báygige tek doslardı shaqırıń');
 if(!x||is&&m.key!==x.key)return is;
 const key=x.key;
 let players=[a,...list().filter(p=>p.id!==a.id&&p.game?.key===key)];
 const stop=msg=>players.forEach(p=>close(p,msg));
 const broadcast=(op,opt)=>players.forEach(p=>emit(p,op,{key,...opt}));
 const ranks=()=>players.map(p=>[p.id,p.game.i,p.game.cp,p.game.time||0]);
 function settle(){
   if(players.length&&players.every(p=>p.game.time)){
     const scores=ranks();for(const p of players){delete p.game;save(p);emit(p,'finish',{key,scores})}
   }
 }
 function start(){
  if(players.length<2||players.length!==a.ticket?.roster.length)return stop('Qarsılas shıqtı');
  if(!players.every(p=>p.game.ready))return;
  const at=now+4300,until=now+1800000;
  for(const p of players){Object.assign(p.game,{at,until,phase:2});save(p)}
  broadcast('start',{at,phase:2,until,ids:players.slice().sort((p,q)=>p.game.seat-q.game.seat).map(p=>p.id)})
 }
 if(is&&m.op==='leave'){
   if(x.phase!==2||now<x.at){stop('Báygi biykar etildi');return true}
   close(a,'Báygiden shıqtıńız');players.shift();
   if(players.length<2&&!players[0]?.game.time)stop('Qarsılas shıqtı');
   else {broadcast('left',{id:a.id});settle()}
   return true
 }
 if(x.until<=now){stop('Waqıt tamamlandı');return is}
 if(!is)return false;
 if(x.phase===1&&m.op==='ready'){
  x.ready=true;save(a);start()
 }else if(m.op==='progress'&&x.phase===2&&now>=x.at&&!x.time){
   const r=tracks[x.route],gate=r.g[x.cp];
   if(!Number.isInteger(m.i)||m.i<0||m.i>r.n+5||!gate)return true;
   if(m.cp===x.cp+1&&Math.abs(m.i-gate[0])<=14&&Number.isFinite(m.x)&&Number.isFinite(m.z)&&Math.hypot(m.x-gate[1],m.z-gate[2])<70&&now-(x.cross||x.at)>450){
     x.cross=now;x.cp++;
     if(x.cp===r.g.length)x.time=(now-x.at)/1000;
   }
   x.i=Math.min(m.i,gate[0]+13);save(a);
   for(const p of players)if(p!==a)emit(p,'rank',{key,id:a.id,i:x.i,cp:x.cp,time:x.time});
   if(x.time||m.cp!==x.cp||m.check)emit(a,'ack',{key,time:x.time,cp:x.cp});
   if(x.time)settle()
 }
 return true
}

export const channel=p=>p?.game?.phase?p.game.key:p?.solo?'solo_'+p.id:'town';
export const same=(a,b)=>channel(a)===channel(b);

export function chat(a,m,clean,reply,publish,now){
 const error=msg=>reply({t:'reject',key:m.key,msg});
 if(typeof m.m!=='string')return error('Xabardı tekseriń');
 if(a.mute>now)return error('Sáwbet waqtınsha jabıq');
 a.chatTimes=(a.chatTimes||[]).filter(n=>now-n<10000);
 if(a.chatTimes.length>=5)return error('Biraz kútip qayta jiberiń');
 const msg=clean(m.m.normalize('NFKC').replace(/[\p{C}<>]/gu,' ').replace(/\s+/g,' ').trim().slice(0,140));
 if(!msg)return error('Xabardı tekseriń');
 a.chatTimes.push(now);
 const n=a.public?.n||a.name;
 publish({t:'say',id:a.id,n,m:msg,s:now,key:Number.isSafeInteger(m.key)?m.key:0});
 (a.hist??=[]).push(msg);if(a.hist.length>10)a.hist.shift()
}