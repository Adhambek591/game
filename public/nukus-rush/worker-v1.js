// A worker decompresses geometry and sorts it into 100 m cells before upload.
const palette=['414a56','faf9ed','c4bbab','29313c','b4a892','789350','598595','405970','7d7e83','fff8e9','a35c47','e8be80','67a545','558bbb','ffeec8','575866','b7ac9c','c5b198','966f4a','efdec9','e4be90','ded8ce','bba693','d5bda9','c3b4ab','e1dbc1','a69b97','d3c5b9','c8aa98','975c4d'].map(s=>[0,2,4].map(i=>Math.round(255*Math.pow(parseInt(s.slice(i,i+2),16)/255,2.2))));
onmessage=async({data:{i,j,url,id}})=>{
 try{
 const response=await fetch(url);
 if(!response.ok)throw Error(response.status);
 const raw=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const [n,count]=new Uint32Array(raw,0,2),a=new Int16Array(raw,8);
 if(n*10+5*count!==a.length)throw Error('tile size');
 const tx=-i*500-250,tz=-j*500-250;
 const lists=new Map(),roads=[];
 for(let k=0;k<n;k++){
  const x=tx-a[k]*.02,z=tz+a[k+n]*.02;
  const key=Math.floor(x/100)*10000+Math.floor(z/100);
  if(!lists.has(key))lists.set(key,[]);
  lists.get(key).push(k);
  if(a[k+9*n]===0)roads.push(k);
 }
 const chunks=[],buffers=[];
 const surface=new Float32Array(roads.length*9);
 const trees=new Float32Array(4*count);
 for(let k=0;k<count;k++){
  let h=10*n+k*5;trees.set([tx-a[h]*.02,a[h+2]*.01,tz+a[h+1]*.02,a[h+3]*.01],k*4);
 }
 buffers.push(surface.buffer,trees.buffer);
 let v=0;
 for(const k of roads)for(let t=k;t<k+9*n;t+=3*n){
  surface[v++]=tx-a[t]*.02;surface[v++]=a[t+2*n]*.01;surface[v++]=tz+a[t+n]*.02;
 }
 for(const ids of lists.values()){
  const pos=new Float32Array(ids.length*9),col=new Uint8Array(ids.length*9);
  let f=0;
  for(const k of ids){
   let h=f,tag=a[k+9*n]%32;
   for(let t=k;t<k+9*n;t+=3*n){
    pos[f++]=tx-a[t]*.02;pos[f++]=a[t+2*n]*.01;pos[f++]=tz+a[t+n]*.02;
   }
   const ax=pos[h+3]-pos[h],ay=pos[h+4]-pos[h+1],az=pos[h+5]-pos[h+2],bx=pos[h+6]-pos[h],by=pos[h+7]-pos[h+1],bz=pos[h+8]-pos[h+2];
   const x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx;
   const b=.56+.48*Math.abs((x*.55+y*.8+z*.22)/(Math.sqrt(x*x+y*y+z*z)||1));
   const c=palette[tag]||palette[2];
   for(let l=0;l<9;l++)col[h+l]=Math.min(255,c[l%3]*b);
   if(tag===14||tag===7&&Math.floor((pos[h]+pos[h+3]+pos[h+6])/9+Math.floor(pos[h+1]/3)*5)%4===0){
    for(let l=0;l<3;l++)col.set([247,201,114],h+3*l)
   }
  }
  chunks.push({pos,col});buffers.push(pos.buffer,col.buffer);
 }
 postMessage({id,chunks,surface,trees},buffers);
 }catch(e){postMessage({id,error:String(e)})}
};