// Shared by the isolated sled Durable Object and the local WebSocket server.
import { races33 } from './raceSites33.js'
import {fire34,gate34,tick34,state34} from './actions34.mjs'

const COUNTDOWN = 15_000, RESULTS = 15_000, LIMIT = 10 * 60_000
const INVITE=20_000,LOAD_GRACE=60_000,FINAL=5_000
function grid(site,slot) {
  const [[x,z],[x2,z2]]=site.points, a=Math.atan2(x2-x,z-z2)
  const side=slot%2?1.06:-1.06, back=Math.floor((slot%16)/2)*2.28
  return [x+side*Math.cos(a)-back*Math.sin(a),z+side*Math.sin(a)+back*Math.cos(a),a]
}
const distance = (p,[x,z]) => Math.hypot(p[0]-x,p[2]-z)
const key = name => name.toLowerCase()
const wirePose = u => [u.id,...u.pose]
const validPose = p => Array.isArray(p) && p.length===10 && p.every(Number.isFinite) &&
  Math.abs(p[0])<=16384 && Math.abs(p[1])<=1000 && Math.abs(p[2])<=16384 &&
  Math.abs(p[3])<=1e6 && Math.abs(p[4])<=Math.PI && Math.abs(p[5])<=Math.PI &&
  (p[6]===0 || p[6]===1) && Math.abs(p[7])<=1.1 && Math.abs(p[8])<=180 &&
  (p[9]===0 || p[9]===1)

function nickname(input,id,names) {
  let n = typeof input==='string' ? input.normalize('NFKC') : ''
  if(/href|https?|www\.|[<@>:/]/i.test(n)) n=''
  n = n.replace(/[^\p{Script=Latin}\p{Script=Cyrillic}0-9'ʻʼ‘’_-]+/gu,' ').trim().slice(0,20).trim()
  if(!/[\p{L}0-9]/u.test(n)) n='Oyınshı '+id
  // '#' is reserved for a server-created suffix and ids are never reused.
  return names.has(key(n)) ? n+' #'+id : n
}

// Distance to the whole segment prevents skipping a gate between 10 Hz samples.
function crossed(a,b,[x,z],radius) {
  const dx=b[0]-a[0], dz=b[2]-a[2], len2=dx*dx+dz*dz
  const k = len2 ? Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[2])*dz)/len2)) : 0
  return Math.hypot(a[0]+dx*k-x,a[2]+dz*k-z)<=radius
}

export function openSled33(req,owner) {
  if(req.headers.get('Origin')!==new URL(req.url).origin) return new Response('Origin',{status:403})
  if(req.method!=='GET'||req.headers.get('Upgrade')?.toLowerCase()!=='websocket')
    return new Response('WebSocket only',{status:426})
  const [client,socket] = Object.values(new WebSocketPair())
  socket.accept()
  owner.ice33 ??= new Room33()
  owner.ice33.add(socket)
  return new Response(null,{status:101,webSocket:client})
}

export class Room33 {
  constructor({now=Date.now,sites=races33}={}) {
    this.now=now
    this.sites=new Map(sites.map(r=>[r.id,r]))
    this.users=new Set()
    this.names=new Set()
    this.slots=new Set()
    this.freeSlot=0
    this.changed=new Set()
    this.heats=new Map()
    this.serial=0
    this.sequence=0
    this.lastRaces=0
    this.dirty=false
    this.timer=null
  }
  add(socket) {
    const now=this.now()
    const u={socket,id:String(++this.serial),name:'',seen:now,pose:null,heat:null,
      bucket:now,count:0,lastHi:-Infinity,lastJoin:-Infinity}
    this.users.add(u)
    socket.addEventListener('message',e=>this.message(u,e.data))
    socket.addEventListener('close',()=>this.drop(u))
    socket.addEventListener('error',()=>this.drop(u,1011))
    this.timer ??= setInterval(()=>this.tick(),100)
    return u.id
  }
  write(u,json) {
    try {
      if(u.socket.readyState===1 && !(u.socket.bufferedAmount>1048576)) {
        u.socket.send(json)
        return
      }
    } catch {}
    // Defer removal until tick so broadcasting a departure never recurses.
    u.broken=true
  }
  send(u,m) { this.write(u,JSON.stringify(m)) }
  broadcast(m,except=null) {
    const json=JSON.stringify(m)
    for(const u of this.users) if(u.name && u!==except && !u.broken) this.write(u,json)
  }
  drop(u,code=0) {
    if(!this.users.delete(u)) return
    this.changed.delete(u)
    this.leave(u)
    if(u.name) {
      this.names.delete(key(u.name))
      this.slots.delete(u.slot)
      this.freeSlot=Math.min(this.freeSlot,u.slot)
      this.broadcast({t:'out',id:u.id})
    }
    if(code) try {u.socket.close(code)} catch {}
    if(!this.users.size) {
      clearInterval(this.timer)
      this.timer=null
      this.dirty=false
    }
  }
  hello(u,input,now) {
    if(now-u.lastHi<500) return
    const old=u.name
    if(old) {
      u.lastHi=now
      this.names.delete(key(old))
    }
    u.name=nickname(input,u.id,this.names)
    this.names.add(key(u.name))
    if(old===u.name) return
    if(!old) {
      u.slot=this.freeSlot
      this.slots.add(u.slot)
      while(this.slots.has(this.freeSlot)) this.freeSlot++
      const users=[],p=[]
      for(const v of this.users) if(v.name) {
        users.push([v.id,v.name])
        if(v.pose) p.push(wirePose(v))
      }
      this.send(u,{t:'me',id:u.id,name:u.name,slot:u.slot,s:now,users})
      if(p.length) this.send(u,{t:'w',p})
      this.send(u,this.races())
    }
    this.broadcast({t:'in',id:u.id,name:u.name},old?null:u)
    if(u.heat) this.dirty=true
  }
  message(u,raw) {
    if(!this.users.has(u)) return
    const now=this.now()
    if(now-u.bucket>=1000) {u.bucket=now;u.count=0}
    if(++u.count>35 || typeof raw!=='string' || raw.length>512) return this.drop(u,1008)
    let m
    try {m=JSON.parse(raw)} catch {return this.drop(u,1008)}
    if(m?.t==='hi') {
      u.seen=now
      return this.hello(u,m.name,now)
    }
    if(!u.name) return
    if(m?.t==='ping' && Number.isFinite(m.c)) {
      u.seen=now
      this.send(u,{t:'pong',c:m.c,s:now})
    } else if(m?.t==='p' && validPose(m.p)) {
      u.seen=u.lastPose=now
      if(u.heat&&u.heat.entries.get(u)?.ready) this.move(u,m.p,now)
      if(!u.pose || u.pose.some((v,i)=>v!==m.p[i])) {
        u.pose=m.p
        this.changed.add(u)
      }
    } else if(m?.t==='reserve') {
      this.join(u,m.race,now,true,m.token)
    } else if(m?.t==='ready') {
      const h=u.heat,e=h?.entries.get(u)
      if(!e||e.ready||m.token!==h.token)return
      if(!u.pose||now-u.lastPose>5000||distance(u.pose,e.grid)>1.7){
        this.leave(u);return this.error(u,'position')
      }
      e.ready=true;this.dirty=true
      this.send(u,{t:'gear',...state34(h,u)})
      this.schedule(h,now,true)
    } else if(m?.t==='fire'){
      if(u.heat?.entries.get(u)?.ready&&(m.kind==='snow'||m.kind==='rope'))fire34(this,u,m.kind,now)
    } else if(m?.t==='join') {
      this.join(u,m.race,now)
    } else if(m?.t==='leave') this.leave(u)
  }
  error(u,reason) {this.send(u,{t:'error',reason})}
  schedule(h,now,becameReady=false) {
    if(!h.invite||h.launched)return
    const waiting=Array.from(h.entries.values()).some(e=>!e.ready)
    const allJoined=!waiting&&h.entries.size>1&&h.entries.size===this.names.size
    if(allJoined) h.invite=Math.min(h.invite,now+FINAL)
    const start=waiting||becameReady?Math.max(h.invite,now+FINAL):h.start
    if(h.start!==start){
      h.start=start;h.end=start+LIMIT
      for(const e of h.entries.values())e.at=start
    }
    if(!waiting&&now>=h.start)h.launched=true
  }
  join(u,id,now,reserve=false,token=null) {
    const site=this.sites.get(id)
    if(!site) return this.error(u,'invalid')
    let h=this.heats.get(id)
    if(u.heat===h && h) return
    if(token!=null && token!==h?.token)return this.error(u,'expired')
    if(u.heat || (h && now>=(h.invite||h.start)) || now-u.lastJoin<500) return this.error(u,'busy')
    if(!reserve&&(!u.pose || now-u.lastPose>5000 || distance(u.pose,site.points[0])>9))
      return this.error(u,'position')
    if(!h) {
      const start=now+(reserve?INVITE:COUNTDOWN)
      h={site,start,invite:reserve?start:0,token:now+'-'+(++this.sequence),entries:new Map(),results:[],active:0,end:start+LIMIT}
      this.heats.set(id,h)
    }
    if(reserve&&!h.invite)h.invite=h.start
    u.lastJoin=now
    u.heat=h
    h.active++
    let slot=0
    const used=new Set(Array.from(h.entries.values(),e=>e.slot))
    while(used.has(slot))slot++
    const e={next:1,time:0,at:h.start,credit:5,ready:!reserve,slot,grid:grid(site,slot),until:now+LOAD_GRACE}
    h.entries.set(u,e)
    if(reserve)this.send(u,{t:'reserved',race:id,token:h.token,grid:e.grid})
    this.dirty=true
  }
  leave(u) {
    const h=u.heat
    if(!h) return
    u.heat=null
    if(!h.entries.get(u).time) h.active--
    h.entries.delete(u)
    if(!h.entries.size) this.heats.delete(h.site.id)
    else if(!h.active) h.end=Math.min(h.end,this.now()+RESULTS)
    this.dirty=true
  }
  move(u,p,now) {
    const h=u.heat, entry=h.entries.get(u), {points,width}=h.site
    if(entry.time || now>=h.end) return
    const disqualify=()=>{this.leave(u);this.error(u,'position')}
    if(now<h.start) {
      if(distance(p,h.invite?entry.grid:points[0])>(h.invite?2:10)) disqualify()
      return
    }
    // Keep up to 0.8 s of server time for packets delivered in a burst.
    // Start with 5 m only, and still reject a teleport in a single sample.
    const step=Math.hypot(p[0]-u.pose[0],p[2]-u.pose[2])
    const left=entry.credit+Math.max(0,now-entry.at)*.052-step
    if(step>25 || left<0) return disqualify()
    entry.credit=Math.min(41.6,left)
    entry.at=now
    if(!crossed(u.pose,p,points[entry.next],width)) return
    gate34(this,u,entry.next,now)
    entry.next++
    if(entry.next===points.length) {
      entry.time=Math.max(1,now-h.start)
      // A result is a value snapshot. A departing winner keeps their place
      // without retaining their socket, even if two times tie to the ms.
      h.results.push([u.id,u.name,entry.next,entry.time])
      if(--h.active===0) h.end=now+RESULTS
    }
    this.dirty=true
  }
  races() {
    const races=[]
    for(const h of this.heats.values()) {
      const ranked=[]
      for(const [u,e] of h.entries) if(!e.time) ranked.push({
        row:[u.id,u.name,e.next,e.time],
        next:e.next,dist:e.ready?distance(u.pose,h.site.points[e.next]):Infinity
      })
      ranked.sort((a,b)=>b.next-a.next || a.dist-b.dist)
      const pending=Array.from(h.entries,([u,e])=>e.ready?null:u.id).filter(Boolean)
      races.push({id:h.site.id,start:h.start,invite:h.invite||h.start,token:h.token,
        host:h.entries.keys().next().value?.name,pending,rows:h.results.concat(ranked.map(r=>r.row))})
    }
    return {t:'races',races}
  }
  tick() {
    const now=this.now()
    for(const u of this.users) {
      if(u.broken || u.socket.readyState!==1 || now-u.seen>(u.name?25000:8000)) this.drop(u,1001)
      const e=u.heat?.entries.get(u)
      if(e&&!e.ready&&now>=e.until){this.leave(u);this.error(u,'loading')}
    }
    for(const h of this.heats.values())this.schedule(h,now)
    tick34(this,now)
    for(const [id,h] of this.heats) if(now>=h.end) {
      for(const u of h.entries.keys()) u.heat=null
      this.heats.delete(id)
      this.dirty=true
    }
    if(this.changed.size) {
      this.broadcast({t:'w',p:Array.from(this.changed,wirePose)})
      this.changed.clear()
    }
    if(this.dirty || (this.heats.size && now-this.lastRaces>=500)) {
      this.broadcast(this.races())
      this.lastRaces=now
      this.dirty=false
    }
  }
}
