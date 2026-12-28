// Server only. Times are room-clock milliseconds. Positions use the same
// runner origin and heading (sin(h), -cos(h)) as a sled pose on the wire.
const snow={range:48,cooldown:2500,duration:1300}
const rope={range:32,cooldown:4000,duration:3000}

function stations(points) {
  if(points.length<3) return []
  const distances=[0]
  for(let i=1;i<points.length;i++){
    const [x,z]=points[i-1], [x1,z1]=points[i]
    distances.push(distances[i-1]+Math.hypot(x1-x,z1-z))
  }
  const total=distances.at(-1)
  if(total<1000 || points.length<4) return [1]
  let second=2
  for(let i=3;i<points.length-1;i++)
    if(Math.abs(distances[i]-total*.55)<Math.abs(distances[second]-total*.55)) second=i
  return [1,second]
}

function gear(h,e) {
  return e.gear34 ??= {ammo:0,stations:stations(h.site.points),
    snowAt:0,ropeAt:0,slowUntil:0,slowKind:''}
}

export function state34(h,u) {
  const e=h?.entries.get(u)
  if(!e) return {ammo:0,stations:[],snowAt:0,ropeAt:0,slowUntil:0,slowKind:''}
  const g=gear(h,e)
  return {...g,stations:g.stations.slice()}
}

function status(room,h,u) {
  room.send(u,{t:'gear',...state34(h,u)})
}

function racing(h,u,e) {
  return u.heat===h && e && e.ready!==false && !e.time && !u.broken
}

function fresh(h,u,now) {
  return racing(h,u,h.entries.get(u)) && u.pose && now>=u.lastPose && now-u.lastPose<=500
}

function heatSend(room,h,m) {
  for(const [v,e] of h.entries) if(racing(h,v,e)) room.send(v,m)
}

// Room.move calls only on an accepted swept crossing, before updating pose
// and next. Consume the station itself, so the same gate cannot reload twice.
export function gate34(room,u,index,now) {
  const h=u.heat, e=h?.entries.get(u)
  if(!h || room.heats.get(h.site.id)!==h || now<h.start || now>=h.end ||
     !fresh(h,u,now) || e.next!==index) return
  const g=gear(h,e)
  if(g.stations[0]!==index) return
  g.stations.shift()
  g.ammo++
  const [x,z]=h.site.points[index]
  room.send(u,{t:'pickup',at:now,b:[x,u.pose[1],z]})
  status(room,h,u)
}

function aim(h,u,range,now) {
  const [x,y,z,yaw]=u.pose, s=Math.sin(yaw), c=Math.cos(yaw)
  const {next}=h.entries.get(u), {points}=h.site
  const [x0,z0]=points[next-1], [x1,z1]=points[next]
  let target=null, distance=Infinity
  for(const [v,e] of h.entries) {
    if(v===u || e.next<next || !fresh(h,v,now)) continue
    const dx=v.pose[0]-x, dz=v.pose[2]-z, forward=dx*s-dz*c
    // Both facing and course direction matter. Turning around cannot
    // turn a player behind into an attackable leader.
    if(forward<1 || dx*(x1-x0)+dz*(z1-z0)<=0 || Math.abs(v.pose[1]-y)>2.5 ||
       Math.abs(dx*c+dz*s)>2.25+forward*.065) continue
    const d=Math.hypot(dx,dz)
    if(d<=range && d<distance) {target=v;distance=d}
  }
  return {target,distance,s,c}
}

export function fire34(room,u,kind,now) {
  const h=u.heat, spec=kind==='snow'?snow:kind==='rope'?rope:null
  if(!spec || !h || room.heats.get(h.site.id)!==h ||
     now<h.start || now>=h.end || !fresh(h,u,now)) return
  const e=h.entries.get(u), g=gear(h,e), ready=kind+'At'
  if(now<g[ready] || (kind==='rope' && !g.ammo)) return
  const {target,distance,s,c}=aim(h,u,spec.range,now)
  // A hook is scarce. Only spend one on an actual launch at an opponent.
  if(!target && kind==='rope') {
    if(now>=(e.missAt34??0)) {
      e.missAt34=now+500
      room.send(u,{t:'miss',kind,reason:'target'})
    }
    return
  }
  g[ready]=now+spec.cooldown
  if(kind==='rope') g.ammo--
  status(room,h,u)

  const a=u.pose.slice(0,3)
  const flight=Math.max(180,Math.round((target?distance:spec.range)*12))
  let b=[a[0]+s*spec.range,a[1],a[2]-c*spec.range]
  if(target) {
    const [x,y,z,yaw]=target.pose
    const lead=Math.min(45,Math.max(0,target.pose[8]))*flight/1000
    b=[x+Math.sin(yaw)*lead,y,z-Math.cos(yaw)*lead]
    h.flights34 ??= new Set()
    h.flights34.add({u,target,kind,spec,b,s,c,due:now+flight})
  }
  heatSend(room,h,{t:'shot',kind,from:u.id,to:target?.id??null,a,b,at:now,flight})
}

function impact(room,h,{u,target,kind,spec,b,s,c,due},now) {
  if(now-due>250 || !fresh(h,u,now) || !fresh(h,target,now)) return
  const [x,y,z]=target.pose, dx=x-b[0], dz=z-b[2]
  // Fixed aim, no homing. Allow a little longitudinal uncertainty from
  // the two 10 Hz pose streams. A sidestep or a jump clears the shot.
  if(Math.abs(dx*c+dz*s)>1.75 || Math.abs(dx*s-dz*c)>7 || Math.abs(y-b[1])>2.1) return
  if(kind==='rope' && Math.hypot(x-u.pose[0],z-u.pose[2])>spec.range+5) return
  const g=gear(h,h.entries.get(target))
  if(now<g.slowUntil) return // simultaneous shots cannot stack or extend a slow
  g.slowKind=kind
  g.slowUntil=now+spec.duration
  heatSend(room,h,{t:'hit',kind,from:u.id,to:target.id,at:now,until:g.slowUntil,b:[x,y,z]})
  status(room,h,target)
}

export function tick34(room,now) {
  for(const h of room.heats.values()) {
    if(now<h.start || now>=h.end) continue
    for(const [u,e] of h.entries) {
      const g=e.gear34
      if(g?.slowUntil && now>=g.slowUntil) {
        g.slowUntil=0
        g.slowKind=''
        if(racing(h,u,e)) status(room,h,u)
      }
    }
    if(!h.flights34) continue
    for(const shot of h.flights34) if(now>=shot.due) {
      h.flights34.delete(shot)
      impact(room,h,shot,now)
    }
  }
}
