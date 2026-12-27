import {session16,getSid} from './accounts9.mjs';
import {reviewer25} from './ads23.mjs';
import {paymeReady23} from './payme23.mjs';

// Ad moderators may be delegated. Private figures stay with the site owner.
export async function owner31(uid,env){
  return !!uid && await reviewer25(uid,env) &&
    await reviewer25(uid,{NR_AD_REVIEWER_SHA256:env.NR_AD_REVIEWER_SHA256});
}
const fresh=35000, day=86400000, offset=5*3600000;
const dayNo=ms=>Math.floor((ms+offset)/day);
const profileId=id=>typeof id==='string'&&/^[A-F0-9]{10}$/.test(id);
const visitorId=id=>typeof id==='string'&&/^[a-f0-9]{32}$/.test(id);

// City and race profiles share one social connection. Guest and boat sessions
// use a separate, untagged socket, never a friend channel or a seat in a race.
export function online31(sockets,now){
  const profiles=new Set(),guests=new Set();
  for(const socket of sockets){
    if(socket.readyState!==1)continue;
    const a=socket.deserializeAttachment();
    if(a?.social16 && a.until>now && a.bin>=now-fresh && a.visible31!==false && profileId(a.uid))
      profiles.add(a.uid);
    if(a?.visitor31 && a.at>=now-fresh && a.until>now){
      if(profileId(a.uid))profiles.add(a.uid);
      else if(visitorId(a.guest))guests.add(a.guest);
    }
  }
  return {profiles:profiles.size,guests:guests.size,total:profiles.size+guests.size};
}
export async function openVisitor31(req,ctx){
  if(req.method!=='GET'||req.headers.get('Origin')!==new URL(req.url).origin||
     req.headers.get('Upgrade')?.toLowerCase()!=='websocket')return new Response(null,{status:403});
  const login=await session16(ctx.storage,getSid(req));
  const [client,socket]=Object.values(new WebSocketPair());
  ctx.acceptWebSocket(socket);
  socket.serializeAttachment({visitor31:true,uid:login?.u?.id||null,until:login?.until||Date.now()+4*3600000,at:0});
  return new Response(null,{status:101,webSocket:client});
}
export function visitorPulse31(socket,a,raw,now){
  if(a.until<=now||!visitorId(raw)||a.guest&&a.guest!==raw)return socket.close(1008,'Expired');
  if(a.at>now-4000)return;
  socket.serializeAttachment({...a,at:now,guest:raw});
}

// UTC+5 calendar boundaries. All periods use the verified settlement date.
// Ending an ad early does not automatically refund the advertiser.
export function adsSummary31(rows,now){
  const periods=Array.from({length:3},()=>({people:new Set(),orders:0,amount:0,board:0,spot:0}));
  const queue={pending:0,quoted:0,live:0};
  const today=dayNo(now),week=Array(7).fill(0);
  for(const r of rows){
    if(r.revokedAt)continue;
    if(r.status==='pending'||r.status==='quoted'){queue[r.status]++;continue}
    if(!['live','stopped','expired'].includes(r.status)||!profileId(r.uid)||
       !['board','spot'].includes(r.placement)||typeof r.paymentRef!=='string'||!r.paymentRef.trim()||
       !Number.isSafeInteger(r.paidAt)||r.paidAt<=0||r.paidAt>now||
       !Number.isSafeInteger(r.price)||r.price<=0)continue;
    if(r.status==='live'&&r.ends>now)queue.live++;
    const ago=today-dayNo(r.paidAt);
    if(ago<7)week[6-ago]++;
    for(let i=ago===0?0:ago<7?1:2;i<3;i++){
      const p=periods[i];
      p.people.add(r.uid);p.orders++;p.amount+=r.price;p[r.placement]++;
    }
  }
  return {queue,week,periods:periods.map(({people,...p})=>({...p,payers:people.size}))};
}
const result=(o,status=200)=>Response.json(o,{status,headers:{
  'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Vary':'Cookie, Origin'
}});
export async function admin31(req,ctx,env){
  if(req.method!=='POST')return result({},405);
  if(req.headers.get('Origin')!==new URL(req.url).origin)return result({},403);
  try{
    const session=await session16(ctx.storage,getSid(req));
    if(!session)return result({},401);
    if(!await owner31(session.u.id,env))return result({},403);
    const rows=await ctx.storage.list({prefix:'ad23:order:'});
    const now=Date.now();
    return result({now,online:online31(ctx.getWebSockets(),now),...adsSummary31(rows.values(),now),
      payments:paymeReady23(env)});
  }catch{return result({},503)}
}
