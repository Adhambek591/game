import {tracks} from './gates.mjs';
// One presence socket per signed-in profile. Its durable object is independent of the
// city shard. The actual race always runs in a dedicated socket room, never in town.
const send=(s,m)=>{if(s?.readyState===1)try{s.send(JSON.stringify(m))}catch{}};
const read=s=>s?.deserializeAttachment();
const put=(s,a)=>s.serializeAttachment(a);
const active=(d,id)=>d.ctx.getWebSockets(id).find(w=>w.readyState===1);
const db=d=>d.ctx.storage;
const profile=(d,id)=>db(d).get('user:'+id);
const rnd=()=>crypto.randomUUID().replaceAll('-','').slice(0,12).toUpperCase();
const attached=(d,s,a)=>a?.social16&&active(d,a.uid)===s;
function presence(d,a,on){
 for(const id of a.friends)send(active(d,id),{op:'status',uid:a.uid,on,busy:!!(a.offer||a.busy)})
}
function available(d,a){
 const list=[];
 for(const id of a.friends){
  const s=active(d,id),p=read(s);
  if(s?.readyState===1&&p?.friends?.includes(a.uid))list.push({uid:id,busy:!!(p.offer||p.busy)})
 }
 return list
}
function refresh(d,s,a){
 send(s,{op:'online',list:available(d,a)});
 presence(d,a,true);
}
function closeOffer(d,a,text){
 const key=a.offer?.key;if(!key)return;
 for(const uid of a.offer.roster){
  const s=active(d,uid),p=read(s);if(p?.offer?.key!==key)continue;
  delete p.offer;put(s,p);presence(d,p,true);send(s,{op:'end',key,msg:text});
 }
}
export async function changed16(d,ids,revoke){
 if(revoke){
  const service=d.env.NUKUS_PLAZA;
  const msg='Doslar dizimi ózgerdi';
  for(const uid of revoke.roster)send(active(d,uid),{op:'end',key:revoke.key,msg});
  await service.get(service.idFromName('race16-'+revoke.key)).abort16(revoke.key,msg);
 }
 for(const uid of ids){
  const s=active(d,uid),u=await profile(d,uid),a=read(s);
  if(!u||!attached(d,s,a))continue;
  if(a.offer&&a.friends.some(id=>a.offer.roster.includes(id)&&!u.friends.includes(id)))closeOffer(d,a,'Doslar dizimi ózgerdi');
  const fresh=read(s);if(!fresh)continue;
  for(const id of a.friends)if(!u.friends.includes(id))send(active(d,id),{op:'status',uid,on:false});
  fresh.friends=u.friends;put(s,fresh);refresh(d,s,fresh);send(s,{op:'refresh'});
 }
}
export function open16(d,s,u,until){
 const existing=active(d,u.id);
 if(existing){
  const a=read(existing);if(a?.offer)closeOffer(d,a,'Baylanıs jańalandı');
  existing.close(4009,'Another tab');
 }
 d.ctx.acceptWebSocket(s,[u.id]);
 const a={social16:true,uid:u.id,until,friends:u.friends,name:u.name};
 put(s,a);refresh(d,s,a);
}
export function offline16(d,s,a){
 if(a.offer)closeOffer(d,a,'Dosıńız baylanıstan shıqtı');
 const other=d.ctx.getWebSockets(a.uid).some(w=>w!==s&&w.readyState===1);
 if(!other)presence(d,a,false);
}
export async function packet16(d,s,a,raw,now=Date.now()){
 if(!attached(d,s,a))return;
 if(now>=a.until)return s.close(4003,'Expired');
 if(typeof raw!=='string'||raw.length>480)return s.close(1008,'Invalid');
 let m;try{m=JSON.parse(raw)}catch{return}
 if(!m||typeof m.op!=='string')return;
 if((a.bin||0)+1000<now){a.bin=now;a.n=0}
 if(++a.n>12)return s.close(1008,'Rate');
 put(s,a);
 const note=msg=>send(s,{op:'note',msg});
 if(a.offer&&now>=a.offer.until)return closeOffer(d,a,'Shaqırıw waqtı tawsıldı');
 if(m.op==='idle'){
  if(a.visible31!==(m.visible31!==false)){a.visible31=m.visible31!==false;put(s,a)}
  if(!a.offer&&a.busy!==(m.busy===true)){a.busy=m.busy===true;put(s,a);presence(d,a,true)}
  return
 }
 if(m.op==='invite'){
  if(a.offer||a.busy||!Number.isInteger(m.route)||!tracks[m.route])return note('Báygi tańlań');
  if((a.last||0)+5000>now)return note('Biraz kútiń');
  const free=available(d,a).filter(p=>!p.busy).map(p=>p.uid);
  const ids=Array.isArray(m.ids)?Array.from(new Set(m.ids)):free;
  if(!ids.length)return note('Bos dos joq');
  if(ids.length>7)return note('7 dosqa shekem tańlań');
  if(ids.some(id=>!free.includes(id)))return note('Tek bos onlayn doslardı shaqırıń');
  const key=rnd(),roster=[a.uid,...ids],until=now+30000;
  const current=roster.map(id=>active(d,id));
  if(current.some(w=>w?.readyState!==1||read(w).offer||read(w).busy||read(w).until<=now))return note('Dosıńız bánt');
  if(current.some(w=>{const p=read(w);return roster.some(id=>id!==p.uid&&!p.friends.includes(id))}))
   return send(s,{op:'choose',msg:'Hámme qatnasıwshılar óz ara dos bolıwı kerek. Doslarıńızdı tańlań.'});
  for(const [seat,w] of current.entries()){
   const p=read(w);p.offer={key,roster,route:m.route,until,joined:seat===0};
   if(!seat)p.last=now;put(w,p);presence(d,p,true);
   send(w,{op:'offer',key,host:a.name,seat,route:m.route,ttl:until-now,target:roster.length,joined:!seat,count:1})
  }
  return
 }
 const o=a.offer;if(!o||o.key!==m.key)return;
 if(m.op==='leave')return closeOffer(d,a,o.roster[0]===a.uid?'Báygi biykar etildi':'Dosıńız shaqırıwdı qabıl etpedi');
 if(m.op!=='accept'||o.joined)return;
 o.joined=true;put(s,a);
 const group=o.roster.map(id=>active(d,id));
 if(group.some(w=>w?.readyState!==1||read(w)?.offer?.key!==o.key))return closeOffer(d,a,'Dosıńız shıqtı');
 const count=group.filter(w=>read(w).offer.joined).length;
 if(count<group.length){for(const w of group)send(w,{op:'joined',key:o.key,count});return}
 // Re-read both halves of each friendship before issuing short-lived room tickets.
 const ok=await db(d).transaction(async t=>{
  const users=await Promise.all(o.roster.map(id=>t.get('user:'+id)));
  if(users.some(p=>!p||o.roster.some(id=>id!==p.id&&!p.friends.includes(id))))return false;
  for(const p of users){
   p.race16={key:o.key,roster:o.roster,route:o.route,until:now+60000};
   await t.put('user:'+p.id,p)
  }
  return true
 });
 if(!ok||group.some(w=>w?.readyState!==1||read(w)?.offer?.key!==o.key))return closeOffer(d,a,'Doslar dizimi ózgerdi');
 for(const w of group){
  const p=read(w);delete p.offer;p.busy=true;put(w,p);presence(d,p,true);send(w,{op:'join',key:o.key})
 }
}
export async function admit16(d,u,key,now=Date.now()){
 if(!u||!key)return null;
 return db(d).transaction(async tx=>{
  const fresh=await tx.get('user:'+u.id),q=fresh?.race16;
  if(!q||q.claimed||q.until<=now||q.key!==key||!q.roster.includes(u.id))return null;
  const users=await Promise.all(q.roster.map(id=>tx.get('user:'+id)));
  if(users.some(p=>!p||p.race16?.key!==key||q.roster.some(id=>id!==p.id&&!p.friends.includes(id))))return null;
  q.claimed=true;await tx.put('user:'+u.id,fresh);
  return {...q,uid:u.id,friends:q.roster.filter(id=>fresh.friends.includes(id))};
 })
}
export async function voicePair16(d,a,b,key){
 const [p,q]=await Promise.all([profile(d,a),profile(d,b)]);
 return !!(key&&p?.race16?.claimed&&q?.race16?.claimed&&p.race16.key===key&&q.race16.key===key&&p.friends.includes(b)&&q.friends.includes(a))
}
export function assemble16(d){
 const sockets=d.ctx.getWebSockets().filter(s=>s.readyState===1);
 const all=sockets.map(s=>[s,read(s)]),t=all[0]?.[1]?.ticket;
 if(!t||all.length!==t.roster.length||!all.every(([,p])=>p?.public&&p.ticket?.key===t.key&&!p.game))return;
 const order=t.roster.map(uid=>all.find(([,p])=>p.ticket.uid===uid));
 if(order.some(v=>!v))return;
 const ids=order.map(([,p])=>p.id),until=Date.now()+80000;
 for(const [seat,[w,p]] of order.entries()){
  p.assembled=true;p.game={phase:1,host:ids[0],key:t.key,seat,route:t.route,joined:true,cp:0,i:1,until};
  const voice=order.filter(([,other])=>p.ticket.friends.includes(other.ticket.uid)&&other.ticket.friends.includes(p.ticket.uid)).map(([,v])=>v.id);
  put(w,p);send(w,{t:'duel',op:'load',...p.game,ids,voice});
 }
}
export function abortRoom16(d,key,msg){
 for(const w of d.ctx.getWebSockets()){
  const p=read(w);
  if(w.readyState!==1||!p?.ticket||p.ticket.key!==key)continue;
  delete p.game;p.assembled=true;put(w,p);send(w,{t:'duel',op:'end',key,msg});
  try{w.close(4004,'Race cancelled')}catch{}
 }
}
export async function relay16(d,s,a,m,now=Date.now()){
 if(!a.ticket||!a.game?.phase||a.game.key!==m.key||!Number.isInteger(m.to)||a.id===m.to||!m.data||typeof m.data!=='object')return;
 if((a.voiceAt||0)+1000<=now){a.voiceAt=now;a.voiceN=0}
 if(++a.voiceN>18)return;
 put(s,a);
 const w=d.ctx.getWebSockets().find(x=>read(x)?.id===m.to),b=read(w);
 if(!b?.ticket||b.game?.key!==m.key||!a.ticket.friends.includes(b.ticket.uid)||!b.ticket.friends.includes(a.ticket.uid))return;
 const svc=d.env.NUKUS_PLAZA.get(d.env.NUKUS_PLAZA.idFromName('profiles9'));
 if(!await svc.voice16(a.ticket.uid,b.ticket.uid,m.key))return;
 if(read(s)?.game?.key!==m.key||read(w)?.game?.key!==m.key)return;
 send(w,{t:'voice16',id:a.id,key:m.key,data:m.data})
}
