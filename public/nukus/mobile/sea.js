function zh(i,e){if(!/^[a-f0-9]{24}$/i.test(e||"")||!/^[A-F0-9]{12}$/.test(i.id)||i.price!==29e3||i.status!=="quoted")throw Error("Checkout unavailable");let t=document.createElement("form");t.action="https://checkout.paycom.uz/",t.method="POST",t.target="_blank",t.rel="noopener noreferrer";for(let[n,s]of Object.entries({merchant:e,"account[order_id]":i.id,amount:String(i.price*100),lang:"uz"})){let r=document.createElement("input");r.type="hidden",r.name=n,r.value=s,t.append(r)}document.body.append(t);try{t.submit()}finally{t.remove()}}var Qf=`
#offer23{padding:0;max-width:calc(100vw - 18px);width:760px;max-height:92vh;max-height:92dvh;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;pointer-events:auto;
 background:#0d2029;color:#f4fbfb;border:1px solid #a1d2dc44;border-radius:22px;box-shadow:0 30px 90px #0008;text-align:left;font:500 15px/1.38 Onest,system-ui,sans-serif}
#offer23::backdrop{background:#000d14cc}
#offer23 *{box-sizing:border-box}
#offer23 header{position:sticky;top:0;z-index:1;background:#0d2029;border-bottom:1px solid #ffffff1a;display:flex;align-items:center;justify-content:space-between;padding:13px 20px}
#offer23 h2,#offer23 p,#offer23 h3{margin:0}
#offer23 h2{font-size:22px;letter-spacing:-.03em}
#offer23 h3{font-size:18px}
#offer23 button,#offer23 a{font:700 14px/1.2 Onest,system-ui,sans-serif;min-height:43px;background:#213b46;color:#ecf8fe;border:1px solid transparent;padding:9px 13px;border-radius:12px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-align:center;text-decoration:none;touch-action:manipulation}
#offer23 :is(button,a):hover{border-color:#9de7ce}
#offer23 header button{font-size:22px;width:43px;padding:0;border-radius:50%}
#offer23 button:disabled{opacity:.55;cursor:wait}
#offer23 button[aria-pressed="true"]{background:#184640;border-color:#67d5bc;color:#a8ffe8}
#offer23 .main23{background:#89f3cd;color:#09232c}
#offer23 .danger23{background:#502b36;color:#ffb7aa}
#offer23 .pad23{padding:16px 20px 21px}
#offer23 .stack23,#offer23 form,#offer23 label{display:grid;gap:12px;min-width:0;align-content:start}
#offer23 .row23{display:flex;gap:9px;align-items:center;flex-wrap:wrap}
#offer23 .duo23{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#offer23 .create23{display:grid;grid-template-columns:1fr 1fr;gap:20px}
#offer23 label{gap:5px;color:#bbd3dd;font-size:14px}
#offer23 input{width:100%;min-width:0;background:#061820;border:1px solid #ffffff26;color:#fff;user-select:text;-webkit-user-select:text;border-radius:10px;font-size:16px;padding:11px 12px}
#offer23 :focus-visible{outline:2px solid #ffcd76;outline-offset:2px}
#offer23 p,#offer23 small{color:#bcd2db;font-size:14px;overflow-wrap:anywhere}
#offer23 .card23{border-radius:15px;background:#142e3a;padding:15px;overflow-wrap:anywhere;gap:8px}
#offer23 .tag23{letter-spacing:.08em;color:#83efd1;font-size:12px;font-weight:800;text-transform:uppercase}
#offer23 .preview23{display:flex;flex-direction:column;gap:6px;justify-content:center;padding:16px;text-align:center;aspect-ratio:2;overflow-wrap:anywhere;min-width:0;background:radial-gradient(ellipse at 78% 5%,#337477,transparent 80%),#101d32;border-radius:14px;border:1px solid #ffffff36}
#offer23 .preview23.spot23{aspect-ratio:16/10;background:radial-gradient(ellipse at 75% 10%,#226b68,transparent 75%),#040d17}
#offer23 .preview23 strong{font-size:21px;line-height:1.12;letter-spacing:-.025em}
#offer23 .preview23 p{color:white;font-size:14px}
#offer23 .preview23 b{color:#ffcf7d;font-size:14px}
#offer23 .id23{color:#ffcf7d;user-select:all;-webkit-user-select:all;font-weight:750}
#offer23 .note23{padding:12px 15px;background:#193943;color:#bbeade;font-size:14px;border-radius:12px}
#offer23 .note23:empty{display:none}
#offer23 .note23.err23{background:#462934;color:#ffcabd}
@media(max-width:610px){#offer23 .create23{grid-template-columns:1fr;gap:12px}#offer23 .pad23{padding:12px}#offer23 header{padding:9px 12px}#offer23 .preview23{aspect-ratio:auto;min-height:108px;padding:12px}#offer23 .preview23.spot23{min-height:136px}#offer23 .preview23 strong{font-size:18px}#offer23 .card23{padding:12px}}
@media(max-height:430px){#offer23 header{position:static;padding:8px 14px}#offer23 .pad23{padding:10px 14px}#offer23{max-height:97vh;max-height:97dvh}}
`;function ze(i,e="",t=""){let n=document.createElement(i);return n.className=e,n.textContent=t,n}var Pn=(i,e,t="")=>{let n=ze("button",t,i);return n.type="button",n.addEventListener("click",e),n};function ac(i,e,t,n,s=!0){let r=ze("label","",e),a=ze("input");return a.name=t,a.maxLength=n,a.required=s,a.autocomplete="off",r.append(a),i.append(r),a}var Zf={pending:"K\xF3rip sh\u0131\u01F5\u0131lmaqta",quoted:"T\xF3lem k\xFAtilmekte",live:"Efirde",rejected:"Qab\u0131l etilmedi",stopped:"Toqtat\u0131ld\u0131",expired:"M\xFAddeti tamamland\u0131"},vs={language:"Atama, m\xE1tin h\xE1m baylan\u0131stan haqaretli s\xF3zlerdi al\u0131p tasla\u0144.",login:"Basta at\u0131\u0144\u0131zd\u0131 jaz\u0131p, oy\u0131nd\u0131 basla\u0144. Yamasa Menyu \u2192 Profil arqal\u0131 profil ash\u0131\u0144.",forbidden:"Bul \xE1melge ruqsat joq.",invalid:"Ma\u01F5l\u0131wmatlard\u0131 tekseri\u0144.",missing:"Buy\u0131rtpa tab\u0131lmad\u0131.",state:"Buy\u0131rtpa \xF3zgerdi. Dizimdi ja\u0144ala\u0144.",duplicate:"Bul t\xF3lem basqa buy\u0131rtpa ush\u0131n qollan\u0131l\u01F5an.",rate:"Biraz k\xFAtip qayta ur\u0131n\u0131p k\xF3ri\u0144.",limit:"Buy\u0131rtpalar shegine jetti\u0144iz.",unavailable:"Baylan\u0131s joq. Dizimdi ja\u0144alap, buy\u0131rtpan\u0131 tekseri\u0144."};function Gh(){if(document.getElementById("offer23"))return;let i=ze("dialog"),e=ze("style","",Qf),t=ze("header"),n=ze("h2","","Reklama beriw"),s=ze("div","pad23 stack23"),r=ze("div","note23"),a=ze("div","stack23");i.id="offer23",i.lang="kaa",n.id="offerTitle23",i.setAttribute("aria-labelledby",n.id),t.append(n,Pn("\xD7",()=>i.close())),t.lastChild.setAttribute("aria-label","Jab\u0131w"),r.setAttribute("role","status"),s.append(r,a),i.append(t,s),document.head.append(e),document.body.append(i);for(let m of["keydown","keyup"])i.addEventListener(m,b=>b.stopPropagation());let o=!1,c;i.addEventListener("close",()=>{c?.abort(),e.remove(),i.remove()},{once:!0}),i.showModal();let l=(m,b=!1)=>{r.textContent=m,r.classList.toggle("err23",b),i.scrollTop=0};function h(){let m=ze("div","create23"),b=ze("div","stack23"),p=ze("form"),g=ze("div","preview23"),v=ze("div","duo23"),T=ze("strong"),w=ze("p"),_=ze("b"),M=ze("p"),x=ze("div","tag23","K\xF3rinisi");g.append(T,w,_),b.append(x,g,M),p.append(v);let S=ac(p,"Atama","title",32),I=ac(p,"Reklama m\xE1tini","text",72),R=ac(p,"Baylan\u0131s \xB7 q\xE1lese\u0144iz","contact",36,!1);p.append(ze("small","","Haqaretli s\xF3zlerge ruqsat joq. H\xE1r bir reklaman\u0131 moderator tekseredi."));let L=ze("button","main23","Buy\u0131rtpa beriw \xB7 29 000 som");L.type="submit",p.append(L);function F(){T.textContent=S.value.trim()||"Sizi\u0144 atama\u0144\u0131z",w.textContent=I.value.trim()||"Reklama m\xE1tini",_.textContent=R.value.trim()}let D="board";function k(G){D=G;let Y=G==="board";v.firstChild.setAttribute("aria-pressed",String(Y)),v.lastChild.setAttribute("aria-pressed",String(!Y)),g.classList.toggle("spot23",!Y),M.textContent=Y?"Bannerde tol\u0131q m\xE1tin, asfaltta tek atama k\xF3rinedi. Q\u0131sqa atama ta\u0144la\u0144.":"H\xE1r 3 minut say\u0131n 5 sekundqa tol\u0131q ekranda k\xF3rsetiletu\u01F5\u0131n reklamalar qatar\u0131na qos\u0131lad\u0131."}return v.append(Pn("Banner + asfalt",()=>k("board")),Pn("Tol\u0131q ekran",()=>k("spot"))),b.append(ze("strong","","29 000 som \xB7 24 saat"),ze("small","","H\xE1r bir or\u0131n ush\u0131n b\xF3lek t\xF3lenedi. Reklama m\xE1tini tast\u0131y\u0131qlan\u01F5annan keyin t\xF3le\u0144. T\xF3lem avtomat t\xFArde tast\u0131y\u0131qlan\u01F5annan baslap reklama 24 saat k\xF3rsetiledi. Donat etkenler reklaman\u0131 k\xF3rmeydi. \xC1piway\u0131 donat reklaman\u0131 iske t\xFAsirmeydi.")),k("board"),F(),p.addEventListener("input",F),p.onsubmit=G=>{if(G.preventDefault(),!S.value.trim()||!I.value.trim())return l(vs.invalid,!0);d("create",{placement:D,title:S.value.trim(),text:I.value.trim(),contact:R.value.trim()})},m.append(b,p),m}function f(m,b,p,g,v){let T=ze("article","card23 stack23"),w=ze("div","row23"),_=m.id;return T.append(ze("div","tag23",(m.placement==="board"?"Banner + asfalt":"Tol\u0131q ekran")+" \xB7 "+Zf[m.status]),ze("h3","",m.title),ze("p","",m.text)),m.contact&&T.append(ze("p","",m.contact)),T.append(ze("div","id23","ID "+_)),b&&T.append(ze("small","","Profil "+m.uid)),m.price&&m.days&&T.append(ze("strong","",m.price.toLocaleString("ru-RU")+" som \xB7 "+m.days*24+" saat")),m.status==="live"&&m.ends&&T.append(ze("small","","Tamamlan\u0131w waqt\u0131 \xB7 "+new Date(m.ends).toLocaleString("ru-RU"))),p&&m.status==="quoted"&&g&&(T.append(ze("p","","T\xF3lem avtomat t\xFArde tast\u0131y\u0131qlan\u01F5annan baslap reklama 24 saat k\xF3rsetiledi. T\xF3legen bolsa\u0144\u0131z, \xABJa\u0144alaw\xBB t\xFAymesin bas\u0131\u0144. Qayta t\xF3leme\u0144.")),w.append(Pn("T\xF3lew \u2197",async M=>{let x=M.currentTarget;x.disabled=!0;try{await zh(m,v)}catch{i.open&&l("T\xF3lem beti ash\u0131lmad\u0131. Buy\u0131rtpan\u0131 ja\u0144ala\u0144.",!0)}finally{x.disabled=!1}},"main23"))),b&&!p&&["pending","quoted"].includes(m.status)&&(m.status==="pending"&&w.append(Pn("M\xE1tindi tast\u0131y\u0131qlaw",()=>{confirm(_+" \xB7 Reklama m\xE1tinin tast\u0131y\u0131qlays\u0131z ba? Reklama t\xF3lemnen keyin sh\u0131\u01F5ad\u0131.")&&d("approve",{id:_})},"main23")),w.append(Pn("Biykarlaw",()=>{confirm(_+" \xB7 Buy\u0131rtpan\u0131 biykarlays\u0131z ba?")&&d("reject",{id:_})},"danger23"))),m.status==="live"&&(b||p)&&w.append(Pn("Toqtat\u0131w",()=>{confirm(_+" \xB7 Reklaman\u0131 toqtatas\u0131z ba?")&&d("stop",{id:_})},"danger23")),w.childElementCount&&T.append(w),T}function u({admin:m,orders:b,uid:p,checkoutReady:g,checkoutMerchant:v}){let T=Pn("Ja\u0144alaw",()=>d("list")),w=ze("div","row23");if(w.append(ze("h3","",m?"Moderator \xB7 Buy\u0131rtpalar":"Buy\u0131rtpalar\u0131m"),T),a.replaceChildren(),g||a.append(ze("p","note23","T\xF3lem x\u0131zmeti ele qos\u0131lma\u01F5an. H\xE1zir buy\u0131rtpa beriwge bolad\u0131, t\xF3lewge bolmayd\u0131.")),m)a.append(w);else{let _=h();if(b.length){_.hidden=!0;let M=Pn("Ja\u0144a reklama",()=>{_.hidden=!_.hidden,M.textContent=_.hidden?"Ja\u0144a reklama":"Forman\u0131 jab\u0131w",M.setAttribute("aria-expanded",String(!_.hidden))},"main23");M.setAttribute("aria-expanded","false"),w.append(M),a.append(w,_)}else a.append(_,w)}if(m){let _=b.filter(M=>M.status==="pending"&&M.uid!==p).length;_&&a.append(ze("strong","","Tekseriw kerek \xB7 "+_)),b=[...b].sort((M,x)=>+(x.status==="pending")-+(M.status==="pending"))}b.length||a.append(ze("p","","H\xE1zir buy\u0131rtpa joq."));for(let _ of b)a.append(f(_,m,!m||p===_.uid,g===!0,v))}async function d(m,b={}){if(o||!i.open)return;o=!0,l("K\xFAti\u0144\u2026"),a.inert=!0,c=new AbortController;let p=setTimeout(()=>c.abort(),12e3);try{let g=await fetch("api/ads23",{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:m,...b}),signal:c.signal});if(!i.open)return;if(g.status===401){a.replaceChildren(ze("strong","","Banner + asfalt yamasa tol\u0131q ekran \xB7 29 000 som / 24 saat"),Pn("Ja\u0144alaw",()=>d("list"))),l(vs.login,!0);return}let v=await g.json();if(!i.open)return;if(!g.ok||v.error){l(Object.hasOwn(vs,v.error)?vs[v.error]:vs.unavailable,!0);return}if(m!=="list"&&!Array.isArray(v.orders))return o=!1,clearTimeout(p),await d("list");v.admin&&m!=="list"&&window.dispatchEvent(new Event("ads-reviewed24")),u(v),l(m==="list"?"":m==="create"?"Buy\u0131rtpa jiberildi. Moderator teksergennen keyin n\xE1tiyjesi us\u0131 jerde k\xF3rinedi.":"Buy\u0131rtpa ja\u0144aland\u0131.")}catch{i.open&&l(vs.unavailable,!0)}finally{clearTimeout(p),o=!1,a.inert=!1,i.open&&!a.childElementCount&&a.append(Pn("Ja\u0144alaw",()=>d("list")))}}d("list")}function Vh(i){let e=i.querySelector("h1"),t=i.querySelector(".caption22"),n=i.querySelector("section p"),s=document.createElement("div");s.className="contact23",n.after(s);let r=document.createElement("div"),a=document.createElement("button"),o=i.querySelector("section a"),c=!1;r.className="offerRow23",o.before(r),r.append(o,a),a.type="button",a.textContent="Reklama beriw",a.onclick=()=>{c=!c,a.textContent=c?"So\u0144\u0131nan ash\u0131lad\u0131 \u2713":"Reklama beriw"};let l=[e.cloneNode(!0),t.textContent,n.textContent],h=[],f=0,u="nr.slot23";try{f=Math.max(0,Number(sessionStorage.getItem(u))||0)}catch{}function d(){c=!1,a.textContent="Reklama beriw";let b=Date.now(),p=h.filter(v=>v.ends>=b+5e3);if(i.classList.toggle("slot23",!!p.length),!p.length){e.replaceChildren(...l[0].cloneNode(!0).childNodes),t.textContent=l[1],n.textContent=l[2],s.textContent="";return}let g=p[f%p.length];f=(f+1)%p.length;try{sessionStorage.setItem(u,String(f))}catch{}t.textContent="REKLAMA",e.textContent=g.title,n.textContent=g.text,s.textContent=g.contact||""}let m=document.createElement("style");return m.textContent=`
 #donate21 .offerRow23{display:flex;justify-content:center;align-items:stretch;gap:8px;margin:clamp(9px,3vh,26px) auto 0}
 #donate21 .offerRow23 :is(a,button){margin:0;display:flex;justify-content:center;align-items:center;padding:8px 13px;min-height:42px;font-size:clamp(12px,3.6vw,16px);line-height:1.2;flex:0 1 auto;border-radius:13px}
 #donate21 .offerRow23 button{background:#133239;color:#b4ffeb;font-weight:750;border:1px solid #80cfb5;cursor:pointer;touch-action:manipulation}
 #donate21.slot23 h1{font-size:clamp(24px,min(8vw,8vh),78px);line-height:1.04;letter-spacing:-.035em}
 #donate21.slot23 :is(h1,p,.contact23){max-width:100%;overflow-wrap:anywhere}
 #donate21.slot23 section{width:100%;min-width:0}
 #donate21.slot23 .caption22{display:block;letter-spacing:.18em}
 #donate21.slot23 .contact23{margin-bottom:1em;color:#9df0d7;font-size:clamp(15px,2.7vh,24px)}
 #donate21.slot23 p{font-size:clamp(16px,min(4vw,3.3vh),24px)}
 @media(max-height:490px){
 #donate21.slot23 .sheet22{gap:2px}
 #donate21.slot23 :is(p,.contact23,h1){margin:3px auto}
 #donate21.slot23 a{margin-top:4px;padding:6px 20px;min-height:36px}
 #donate21.slot23 small{font-size:11px}
 }`,document.head.append(m),{show:d,set:b=>{h=b},after(){c&&(c=!1,Gh())}}}function Hh(){let i=document.createElement("dialog"),e=document.createElement("style");i.id="donate21",i.lang="kaa",i.hidden=!0,i.setAttribute("aria-labelledby","supportTitle22"),i.setAttribute("aria-describedby","supportInfo22"),i.innerHTML=`<div class="sheet22">
  <header><div><img width="36" height="36" src="nr22-180.png" alt=""> N\xD3KIS RUSH</div>
    <div role="timer" class="clock22"><b>5</b> s</div></header>
  <section>
   <div class="caption22">N\xD3KIS ANIMATION</div>
   <h1 id="supportTitle22">Donat<span>.</span></h1>
   <p>Bul jerde reklama bol\u0131w\u0131 m\xFAmkin edi.</p>
   <small id="supportInfo22">Oy\u0131n biypul. Donat \u0131qt\u0131yarl\u0131.</small>
   <a href="https://taps.so/zagara-d3c" target="_blank" rel="noopener noreferrer">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21 4 13C-4 5 6 -2 12 6 18 -2 28 5 20 13Z"/></svg> Donat etiw
   </a>
  </section>
  <footer>Oy\u0131n avtomat t\xFArde dawam etedi<div><i></i></div></footer>
 </div>`,e.textContent=`
 #donate21,#donate21 *{box-sizing:border-box}
 #donate21[hidden],#donate21:not([open]){display:none!important}
 #donate21::backdrop{background:#02131ae8}
 #donate21[open]{display:block;position:fixed;inset:0!important;margin:0;border:0;outline:none;
   height:100%;width:100%;max-width:none;max-height:none;color:#f4fff9;padding:0;overflow:auto;
   background:radial-gradient(ellipse at 100% 0,#1c605eaa,transparent 65%),linear-gradient(120deg,#071b23bb,#09152799);
   font:600 16px/1.25 Onest,system-ui,sans-serif;text-align:center;overscroll-behavior:contain;
   z-index:99990;pointer-events:auto;touch-action:manipulation}
 #donate21 .sheet22{display:grid;grid-template-rows:auto 1fr auto;min-height:100%;gap:10px;
   padding:max(4vh,env(safe-area-inset-top)) max(5vw,env(safe-area-inset-right)) max(4vh,env(safe-area-inset-bottom)) max(5vw,env(safe-area-inset-left))}
 #donate21 header,#donate21 header div,#donate21 a{display:flex;align-items:center;gap:10px}
 #donate21 header{justify-content:space-between;font-size:clamp(13px,2vw,18px);letter-spacing:.07em;font-weight:900}
 #donate21 header img{border-radius:10px}
 #donate21 .clock22{border-radius:30px;border:1px solid #9be1da61;background:#03182066;min-width:70px;padding:6px 16px;justify-content:center;gap:5px;font-variant-numeric:tabular-nums}
 #donate21 section{align-self:center;justify-self:center;max-width:42rem}
 #donate21 .caption22{color:#9ef6da;font-size:clamp(11px,2vh,15px);letter-spacing:.23em}
 #donate21 h1{font:900 clamp(60px,min(19vw,16vh),138px)/1.06 Onest,system-ui,sans-serif;margin:6px 0;letter-spacing:-.06em;text-transform:none;color:white}
 #donate21 h1 span{color:#82f1c9}
 #donate21 p{font:600 clamp(16px,min(4vw,4vh),28px)/1.2 Onest,system-ui,sans-serif;margin:12px auto;color:#f1faff}
 #donate21 small{display:block;font-size:clamp(13px,2.2vh,17px);font-weight:500;color:#c2d6dd}
 #donate21 a{width:max-content;margin:clamp(12px,4vh,32px) auto 0;min-height:46px;
  background:#88f6d2;color:#041f28;border:0;border-radius:16px;text-decoration:none;padding:12px 25px;font-weight:850;cursor:pointer;touch-action:manipulation}
 #donate21 a:focus-visible{outline:3px solid #ffc562;outline-offset:4px}
 #donate21 footer{font-size:13px;color:#b9d3df}
 #donate21 footer div{margin:12px auto 0;max-width:470px;height:4px;background:#ffffff28;border-radius:8px;overflow:hidden}
 #donate21 i{display:block;height:100%;background:#89f1ce;transform-origin:left}
 @media(max-height:430px){#donate21 .sheet22{gap:4px;padding-top:max(9px,env(safe-area-inset-top));padding-bottom:max(10px,env(safe-area-inset-bottom))}
 #donate21 h1{font-size:clamp(39px,15vh,62px);margin:0}#donate21 p{margin:5px auto}#donate21 a{margin-top:10px}
 #donate21 footer div{margin-top:6px}#donate21 .caption22{display:none}}
 `,document.head.append(e),document.body.append(i);let t=Vh(i),n=i.querySelector("b"),s=i.querySelector("i");i.addEventListener("cancel",p=>p.preventDefault()),addEventListener("keydown",p=>{!i.open||document.getElementById("online21")?.open||p.ctrlKey||p.metaKey||p.altKey||(p.stopImmediatePropagation(),p.key==="Escape"&&p.preventDefault())},!0);let r=180,a="nr.support21.seconds",o=0,c=0,l=0,h=0;try{let p=Number(sessionStorage.getItem(a));p>=0&&p<300&&(o=Math.min(p,r));let g=Number(sessionStorage.getItem("nr.ad22.left"));g>0&&g<=5&&(c=g)}catch{}function f(){try{sessionStorage.setItem(a,String(o)),c>0?sessionStorage.setItem("nr.ad22.left",String(c)):sessionStorage.removeItem("nr.ad22.left")}catch{}}function u(){clearTimeout(h),o=0,c=0,l=0,h=0,i.open&&i.close(),i.hidden=!0,f()}function d(){if(!l||document.hidden||!i.open)return;let p=l-performance.now();p>0?h=setTimeout(d,Math.ceil(p)):(u(),t.after())}function m(){l&&(c=Math.max(.001,(l-performance.now())/1e3)),clearTimeout(h),h=0,l=0,f()}addEventListener("pagehide",m),document.addEventListener("visibilitychange",m);function b(p,g,v){if(document.hidden)return i.open;if(!i.open&&!g)return!1;if(c<=0){if(o+=Math.max(0,Math.min(1,p||0)),o+1e-6<r||!v)return!1;o=0,c=5,f()}if(!v)return!1;i.open||(t.show(),i.hidden=!1,i.showModal()),l||(l=performance.now()+c*1e3,h=setTimeout(d,Math.ceil(c*1e3))),c=Math.max(.001,(l-performance.now())/1e3);let T=String(Math.ceil(c));return n.textContent!==T&&(n.textContent=T),s.style.transform="scaleX("+(1-c/5)+")",!0}return{advance:b,panel:i,dismiss:u,pause:m,setSpots:t.set}}function Wh(i=()=>{}){let e=Hh(),{panel:t,dismiss:n}=e,s=0,r=0,a=!1,o=[],c=1/0;async function l(){let u=++r;s=90;try{let d=await fetch("api/pass16",{method:"POST",cache:"no-store",credentials:"same-origin",signal:AbortSignal.timeout(6e3)});if(!d.ok)throw Error();let m=await d.json();if(u!==r)return;let b=/^[A-F0-9]{10}$/.test(m.id||""),p=t.querySelector("small");p.classList.toggle("profile21",b),p.textContent=b?"Donat t\xFAsindirmesine ID jaz\u0131\u0144 \xB7 "+m.id:"Oy\u0131n biypul. Donat q\xE1legenler ush\u0131n.",h.checked=!0,i(m.pendingAds24,m.owner31===!0),Number.isInteger(m.pendingAds24)&&(s=25),h.adFree=m.adFree===!0||m.mode==="verified"&&m.paid===!0;let g=v=>h.adFree||!Array.isArray(v)?[]:v.filter(T=>typeof T?.title=="string"&&typeof T.text=="string"&&Number.isFinite(T.ends)&&T.ends>Date.now());o=g(m.boards),e.setSpots(g(m.spots)),c=Math.min(1/0,...o.map(v=>v.ends)),a=!0,h.adFree&&n()}catch{u===r&&(s=30,a=!1,h.checked=!1,i(0),o=[],e.setSpots([]),n())}}function h(u,d){if(document.getElementById("offer23")?.open)return!0;if(document.hidden)return t.open;let m=Number.isFinite(u)?Math.max(0,Math.min(u,1)):0;return(s-=m)<=0&&l(),h.adFree?!1:e.advance(m,d,a)}h.adFree=!0,h.refresh=l,addEventListener("focus",l),addEventListener("ads-reviewed24",l),addEventListener("pageshow",u=>{u.persisted&&l()});let f=!1;return h.boards=(u,d,m,b)=>{if(u){if(c<=Date.now()&&(o=o.filter(p=>p.ends>Date.now()),c=Math.min(1/0,...o.map(p=>p.ends))),u.setCampaigns(o),h.adFree||!a){if(!f){for(let p of u.batches?.values()||[])p.visible=!1;for(let p of u.posts||[])p.removeFromParent();u.posts=[],f=!0}return}f&&(u.lx=1/0,u.invalid=!0,f=!1),u.update(d),u.track(m,b)}},h}function qh(i,e){let t=!1,n=!1,s=!1,r=0,a=0,o=0,c=document.createElement("dialog");c.id="online21",c.lang="kaa",c.innerHTML='<strong>N\xD3KIS  /  ONLINE</strong><h2>Internetke qos\u0131l\u0131w</h2><p aria-live="polite"></p><button type="button">Qayta tekseriw</button>',c.style.cssText="max-width:min(330px,85vw);box-sizing:border-box;border:1px solid #4c7579;background:#09232e;color:white;font:15px/1.4 system-ui;border-radius:18px;padding:20px;text-align:left;position:fixed;inset:0;margin:auto;z-index:99999";let l=document.createElement("style");l.textContent="#online21:not([open]){display:none!important}#online21::backdrop{background:#02131ecd}#online21 strong{color:#85f5ce;font-size:12px;letter-spacing:.1em}#online21 h2{font:700 21px system-ui;margin:10px 0}#online21 button{padding:11px 15px;color:#07242c;background:#9bf4d0;border:0;font:bold 15px system-ui;border-radius:11px;touch-action:manipulation}",document.head.append(l),document.body.append(c),c.oncancel=d=>d.preventDefault();let h=(d,m)=>{d&&c.querySelector("p").textContent!==m&&(c.querySelector("p").textContent=m),d!==t&&(t=d,d?c.showModal():c.close(),e(d))};for(let d of["keydown","keyup"])addEventListener(d,m=>{t&&(m.stopImmediatePropagation(),m.code==="Escape"&&m.preventDefault())},!0);function f(){if(i||n||!navigator.onLine)return;let d=++r;n=!0;let m=new AbortController,b=setTimeout(()=>m.abort(),6500),p=new URL("./",location.href);p.searchParams.set("check21",String(Date.now())),fetch(p,{method:"HEAD",cache:"no-store",credentials:"omit",redirect:"error",signal:m.signal}).then(g=>{r===d&&(s=g.ok&&/text\/html/i.test(g.headers.get("content-type")||""))}).catch(()=>{r===d&&(s=!1)}).finally(()=>{clearTimeout(b),r===d&&(n=!1,clearTimeout(a),a=setTimeout(f,s?16e3:3200))})}function u(){i?i.w?.readyState===1?i.send({t:"ping",c:Date.now()}):i.url&&i.st==="down"&&navigator.onLine&&(clearTimeout(i.rt),i.st="off",i.connect(i.url,i.hello)):f()}return c.querySelector("button").onclick=u,addEventListener("offline",()=>{r++,s=!1,n=!1,clearTimeout(a),i&&(i.rx21=0),h(!0,"Internet baylan\u0131s\u0131 \xFAzildi. Qayta qos\u0131l\u01F5anda dawam etesiz.")}),addEventListener("online",u),document.addEventListener("visibilitychange",()=>{document.hidden||u()}),i||f(),()=>{let d=performance.now(),m=navigator.onLine;if(i){let b=i.w?.readyState===1,p=b&&i.ack21&&!!i.rx21&&d-i.rx21<16500;!p&&b&&m&&d-(i.rx21||i.open21)>19500&&d-o>1800&&(o=d,i.w.close()),s=p}return h(!s||!m,m?"Oy\u0131n serveri menen baylan\u0131s tekserilip at\u0131r\u2026":"Internet baylan\u0131s\u0131 \xFAzildi. Qayta qos\u0131l\u01F5anda dawam etesiz."),t}}var ku=0,jc=1,Bu=2;var ls=1,Ou=2,sr=3,wn=0,kt=1,ht=2,hs=0,rr=1,us=2,Xc=3,Yc=4,zu=5;var fs=100,Gu=101,Vu=102,Hu=103,Wu=104,qu=200,ju=201,Xu=202,Yu=203,Jc=204,Kc=205,Ju=206,Ku=207,Qu=208,Zu=209,$u=210,e0=211,t0=212,n0=213,i0=214,go=0,xo=1,bo=2,Os=3,vo=4,yo=5,Ao=6,_o=7,Qc=0,s0=1,r0=2,Kn=0,Zc=1,$c=2,el=3,Zr=4,tl=5,nl=6,il=7,Uc="attached",Oo="detached",sl=300,_i=301,ki=302,$r=303,ea=304,Kt=1e3,mn=1001,zs=1002,lt=1003,ar=1004;var ta=1005;var ft=1006,zo=1007;var ln=1008;var nn=1009,rl=1010,al=1011,or=1012,Go=1013,kn=1014,sn=1015,Bn=1016,Vo=1017,Ho=1018,ds=1020,ol=35902,cl=35899,ll=1021,hl=1022,Sn=1023,Wn=1026,Qn=1027,Bi=1028,Wo=1029,Oi=1030,qo=1031;var jo=1033,na=33776,ia=33777,sa=33778,ra=33779,Xo=35840,Yo=35841,Jo=35842,Ko=35843,Qo=36196,Zo=37492,$o=37496,e1=37488,t1=37489,aa=37490,n1=37491,i1=37808,s1=37809,r1=37810,a1=37811,o1=37812,c1=37813,l1=37814,h1=37815,u1=37816,f1=37817,d1=37818,p1=37819,m1=37820,g1=37821,x1=36492,b1=36494,v1=36495,y1=36283,A1=36284,oa=36285,_1=36286;var Zi=2300,$i=2301,po=2302,Nc=2303,Fc=2400,kc=2401,Bc=2402,a0=2500;var ul=0,ca=1,cr=2,o0=3200;var M1=0,c0=1,Mi="",bt="srgb",Qt="srgb-linear",Dr="linear",et="srgb";var mo=7680;var l0=519,h0=512,u0=513,f0=514,fl=515,d0=516,p0=517,dl=518,pl=519,ml=35044;var gl="300 es",_n=2e3,Gs=2001;function $f(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ed={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ed.Float16Array=Float16Array);function td(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function m0(){let i=Vs("canvas");return i.style.display="block",i}var jh={},Hs=null;function Ur(...i){let e="THREE."+i.shift();Hs?Hs("log",e,...i):console.log(e,...i)}function g0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Se(...i){i=g0(i);let e="THREE."+i.shift();if(Hs)Hs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ce(...i){i=g0(i);let e="THREE."+i.shift();if(Hs)Hs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Mn(...i){let e=i.join(" ");e in jh||(jh[e]=!0,Se(...i))}function x0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var b0={[go]:go,[bo]:Ao,[vo]:vo,[Os]:yo,[xo]:xo,[Ao]:bo,[_o]:_o,[yo]:Os},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,Pr=Math.PI/180,es=180/Math.PI;function Zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function xl(i,e){return(i%e+e)%e}function nd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function id(i,e,t){return i!==e?(t-i)/(e-i):0}function Lr(i,e,t){return(1-t)*i+t*e}function sd(i,e,t,n){return Lr(i,e,1-Math.exp(-t*n))}function rd(i,e=1){return e-Math.abs(xl(i,e*2)-e)}function ad(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function od(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function cd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ld(i,e){return i+Math.random()*(e-i)}function hd(i){return i*(.5-Math.random())}function ud(i){i!==void 0&&(Xh=i);let e=Xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fd(i){return i*Pr}function dd(i){return i*es}function pd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function md(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function la(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*h,o*l);break;default:Se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function w1(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=w1(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function vl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=w1(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var S1={DEG2RAD:Pr,RAD2DEG:es,generateUUID:Zn,clamp:je,euclideanModulo:xl,mapLinear:nd,inverseLerp:id,lerp:Lr,damp:sd,pingpong:rd,smoothstep:ad,smootherstep:od,randInt:cd,randFloat:ld,randFloatSpread:hd,seededRandom:ud,degToRad:fd,radToDeg:dd,isPowerOfTwo:pd,ceilPowerOfTwo:md,floorPowerOfTwo:la,setQuaternionFromProperEuler:gd,normalize:vl,denormalize:bl},Te=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],b=r[a+3];if(f!==b||c!==u||l!==d||h!==m){let p=c*u+l*d+h*m+f*b;p<0&&(u=-u,d=-d,m=-m,b=-b,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);g=Math.sin(g*v)/T,o=Math.sin(o*v)/T,c=c*g+u*o,l=l*g+d*o,h=h*g+m*o,f=f*g+b*o}else{c=c*g+u*o,l=l*g+d*o,h=h*g+m*o,f=f*g+b*o;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*f+c*d-l*u,e[t+1]=c*m+h*u+l*f-o*d,e[t+2]=l*m+h*d+o*u-c*f,e[t+3]=h*m-o*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f+u*d*m;break;case"YZX":this._x=u*h*f+l*d*m,this._y=l*d*f+u*h*m,this._z=l*h*m-u*d*f,this._w=l*h*f-u*d*m;break;case"XZY":this._x=u*h*f-l*d*m,this._y=l*d*f-u*h*m,this._z=l*h*m+u*d*f,this._w=l*h*f+u*d*m;break;default:Se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new N,Yh=new an,Ne=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],b=s[0],p=s[3],g=s[6],v=s[1],T=s[4],w=s[7],_=s[2],M=s[5],x=s[8];return r[0]=a*b+o*v+c*_,r[3]=a*p+o*T+c*M,r[6]=a*g+o*w+c*x,r[1]=l*b+h*v+f*_,r[4]=l*p+h*T+f*M,r[7]=l*g+h*w+f*x,r[2]=u*b+d*v+m*_,r[5]=u*p+d*T+m*M,r[8]=u*g+d*w+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,m=t*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=f*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cc.makeScale(e,t)),this}rotate(e){return Mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return Mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cc=new Ne,Jh=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xd(){let i={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===et&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===et&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qt]:{primaries:e,whitePoint:n,transfer:Dr,toXYZ:Jh,fromXYZ:Kh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:et,toXYZ:Jh,fromXYZ:Kh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var He=xd();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,Mo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ys===void 0&&(ys=Vs("canvas")),ys.width=e.width,ys.height=e.height;let s=ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hi(t[n]/255)*255):t[n]=hi(t[n]);return{data:t,width:e.width,height:e.height}}else return Se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bd=0,Ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lc(s[a].image)):r.push(lc(s[a]))}else r=lc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Se("Texture: Unable to serialize Texture."),{})}var vd=0,hc=new N,Ct=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mn,s=mn,r=ft,a=ln,o=Sn,c=nn,l=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Zn(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Se(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Se(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kt:e.x=e.x-Math.floor(e.x);break;case mn:e.x=e.x<0?0:1;break;case zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kt:e.y=e.y-Math.floor(e.y);break;case mn:e.y=e.y<0?0:1;break;case zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=sl;Ct.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],m=c[9],b=c[2],p=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,w=(d+1)/2,_=(g+1)/2,M=(h+u)/4,x=(f+b)/4,S=(m+p)/4;return T>w&&T>_?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=x/n):w>_?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=M/s,r=S/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=x/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(f-b)/v,this.z=(u-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wo=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ct({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qs=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=lt,this.minFilter=lt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=lt,this.minFilter=lt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var De=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,f,u,d,m,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,u,d,m,b,p)}set(e,t,n,s,r,a,o,c,l,h,f,u,d,m,b,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=b,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,m=o*h,b=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+m*l,t[5]=u-b*l,t[9]=-o*c,t[2]=b-u*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,m=l*h,b=l*f;t[0]=u+b*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=b+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,m=l*h,b=l*f;t[0]=u-b*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*f,m=o*h,b=o*f;t[0]=c*h,t[4]=m*l-d,t[8]=u*l+b,t[1]=c*f,t[5]=b*l+u,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=b-u*f,t[8]=m*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*f+m,t[10]=u-b*f}else if(e.order==="XZY"){let u=a*c,d=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+b,t[5]=a*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*h,t[10]=b*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yd,e,Ad)}lookAt(e,t,n){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ti.crossVectors(n,dn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ti.crossVectors(n,dn)),Ti.normalize(),Ua.crossVectors(dn,Ti),s[0]=Ti.x,s[4]=Ua.x,s[8]=dn.x,s[1]=Ti.y,s[5]=Ua.y,s[9]=dn.y,s[2]=Ti.z,s[6]=Ua.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],b=n[6],p=n[10],g=n[14],v=n[3],T=n[7],w=n[11],_=n[15],M=s[0],x=s[4],S=s[8],I=s[12],R=s[1],L=s[5],F=s[9],D=s[13],k=s[2],G=s[6],Y=s[10],H=s[14],Q=s[3],W=s[7],Z=s[11],ge=s[15];return r[0]=a*M+o*R+c*k+l*Q,r[4]=a*x+o*L+c*G+l*W,r[8]=a*S+o*F+c*Y+l*Z,r[12]=a*I+o*D+c*H+l*ge,r[1]=h*M+f*R+u*k+d*Q,r[5]=h*x+f*L+u*G+d*W,r[9]=h*S+f*F+u*Y+d*Z,r[13]=h*I+f*D+u*H+d*ge,r[2]=m*M+b*R+p*k+g*Q,r[6]=m*x+b*L+p*G+g*W,r[10]=m*S+b*F+p*Y+g*Z,r[14]=m*I+b*D+p*H+g*ge,r[3]=v*M+T*R+w*k+_*Q,r[7]=v*x+T*L+w*G+_*W,r[11]=v*S+T*F+w*Y+_*Z,r[15]=v*I+T*D+w*H+_*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],b=e[7],p=e[11],g=e[15],v=c*d-l*u,T=o*d-l*f,w=o*u-c*f,_=a*d-l*h,M=a*u-c*h,x=a*f-o*h;return t*(b*v-p*T+g*w)-n*(m*v-p*_+g*M)+s*(m*T-b*_+g*x)-r*(m*w-b*M+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],b=e[13],p=e[14],g=e[15],v=t*o-n*a,T=t*c-s*a,w=t*l-r*a,_=n*c-s*o,M=n*l-r*o,x=s*l-r*c,S=h*b-f*m,I=h*p-u*m,R=h*g-d*m,L=f*p-u*b,F=f*g-d*b,D=u*g-d*p,k=v*D-T*F+w*L+_*R-M*I+x*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return e[0]=(o*D-c*F+l*L)*G,e[1]=(s*F-n*D-r*L)*G,e[2]=(b*x-p*M+g*_)*G,e[3]=(u*M-f*x-d*_)*G,e[4]=(c*R-a*D-l*I)*G,e[5]=(t*D-s*R+r*I)*G,e[6]=(p*w-m*x-g*T)*G,e[7]=(h*x-u*w+d*T)*G,e[8]=(a*F-o*R+l*S)*G,e[9]=(n*R-t*F-r*S)*G,e[10]=(m*M-b*w+g*v)*G,e[11]=(f*w-h*M-d*v)*G,e[12]=(o*I-a*L-c*S)*G,e[13]=(t*L-n*I+s*S)*G,e[14]=(b*T-m*_-p*v)*G,e[15]=(h*_-f*T+u*v)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,m=r*f,b=a*h,p=a*f,g=o*f,v=c*l,T=c*h,w=c*f,_=n.x,M=n.y,x=n.z;return s[0]=(1-(b+g))*_,s[1]=(d+w)*_,s[2]=(m-T)*_,s[3]=0,s[4]=(d-w)*M,s[5]=(1-(u+g))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(m+T)*x,s[9]=(p-v)*x,s[10]=(1-(u+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),c=As.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let l=1/a,h=1/o,f=1/c;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=f,Ln.elements[9]*=f,Ln.elements[10]*=f,t.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=_n,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,b;if(c)m=r/(a-r),b=a*r/(a-r);else if(o===_n)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Gs)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=_n,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),m,b;if(c)m=1/(a-r),b=a/(a-r);else if(o===_n)m=-2/(a-r),b=-(a+r)/(a-r);else if(o===Gs)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},As=new N,Ln=new De,yd=new N(0,0,0),Ad=new N(1,1,1),Ti=new N,Ua=new N,dn=new N,Qh=new De,Zh=new an,ui=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Se("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_d=0,$h=new N,_s=new an,si=new De,Na=new N,br=new N,Md=new N,wd=new an,eu=new N(1,0,0),tu=new N(0,1,0),nu=new N(0,0,1),iu={type:"added"},Sd={type:"removed"},Ms={type:"childadded",child:null},uc={type:"childremoved",child:null},fc=!0,dc=!0,yt=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new ui,n=new an,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new Ne}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=fc,this.matrixWorldAutoUpdate=dc,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(eu,e)}rotateY(e){return this.rotateOnAxis(tu,e)}rotateZ(e){return this.rotateOnAxis(nu,e)}translateOnAxis(e,t){return $h.copy(e).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eu,e)}translateY(e){return this.translateOnAxis(tu,e)}translateZ(e){return this.translateOnAxis(nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Na.copy(e):Na.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(br,Na,this.up):si.lookAt(Na,br,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(si),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ce("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(iu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):Ce("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sd),uc.child=e,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(iu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,Md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,wd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dc=e}};yt.DEFAULT_UP=new N(0,1,0);var vt=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Td={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,n),g=this._getHandJoint(l,b);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Td)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},v0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=He.workingColorSpace){if(e=xl(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pc(a,r,e+1/3),this.g=pc(a,r,e),this.b=pc(a,r,e-1/3)}return He.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&Se("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Se("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Se("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=v0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Se("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return He.workingToColorSpace(Wt.copy(this),e),Math.round(je(Wt.r*255,0,255))*65536+Math.round(je(Wt.g*255,0,255))*256+Math.round(je(Wt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=bt){He.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,s=Wt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(Xi),Dn.s===0&&(Dn.h=Xi.h),Xi.s===0&&(Xi.h=Dn.h);let n=Lr(Dn.h,Xi.h,t),s=Lr(Dn.s,Xi.s,t),r=Lr(Dn.l,Xi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new _e;_e.NAMES=v0;var Fr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Xs=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new N,ri=new N,mc=new N,ai=new N,ws=new N,Ss=new N,su=new N,gc=new N,xc=new N,bc=new N,vc=new Ke,yc=new Ke,Ac=new Ke,Ys=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Un.subVectors(s,t),ri.subVectors(n,t),mc.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(ri),c=Un.dot(mc),l=ri.dot(ri),h=ri.dot(mc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ai.x),c.addScaledVector(a,ai.y),c.addScaledVector(o,ai.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return vc.setScalar(0),yc.setScalar(0),Ac.setScalar(0),vc.fromBufferAttribute(e,t),yc.fromBufferAttribute(e,n),Ac.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vc,r.x),a.addScaledVector(yc,r.y),a.addScaledVector(Ac,r.z),a}static isFrontFacing(e,t,n,s){return Un.subVectors(n,t),ri.subVectors(e,t),Un.cross(ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Un.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,n),Ss.subVectors(r,n),gc.subVectors(e,n);let c=ws.dot(gc),l=Ss.dot(gc);if(c<=0&&l<=0)return t.copy(n);xc.subVectors(e,s);let h=ws.dot(xc),f=Ss.dot(xc);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(ws,a);bc.subVectors(e,r);let d=ws.dot(bc),m=Ss.dot(bc);if(m>=0&&d<=m)return t.copy(r);let b=d*l-c*m;if(b<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Ss,o);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return su.subVectors(r,s),o=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(su,o);let g=1/(p+b+u);return a=b*g,o=u*g,t.copy(n).addScaledVector(ws,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(vr),ka.subVectors(this.max,vr),Ts.subVectors(e.a,vr),Es.subVectors(e.b,vr),Rs.subVectors(e.c,vr),!_c(Ed,Ts,Es,Rs,ka)))return!1;Ei.subVectors(Es,Ts),Ri.subVectors(Rs,Es),Yi.subVectors(Ts,Rs);let t=[0,-Ei.z,Ei.y,0,-Ri.z,Ri.y,0,-Yi.z,Yi.y,Ei.z,0,-Ei.x,Ri.z,0,-Ri.x,Yi.z,0,-Yi.x,-Ei.y,Ei.x,0,-Ri.y,Ri.x,0,-Yi.y,Yi.x,0];return _c(t,Ts,Es,Rs,ka)?(Ba.crossVectors(Ei,Ri),t=[Ba.x,Ba.y,Ba.z],_c(t,Ts,Es,Rs,ka)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new N,new N,new N,new N,new N,new N,new N,new N],Nn=new N,Fa=new gn,Ts=new N,Es=new N,Rs=new N,Ei=new N,Ri=new N,Yi=new N,vr=new N,ka=new N,Ba=new N,Ji=new N,Ed=[1,0,0,0,1,0,0,0,1];function _c(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),c=e.dot(Ji),l=t.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Rt=new N,Oa=new Te,Rd=0,Ze=class extends qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ml,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=e!==void 0?w1(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vl(e,this.array)}};var Js=class extends Ze{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ks=class extends Ze{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Ze{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cd=new gn,yr=new N,Mc=new N,on=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(Mc)),this.expandByPoint(yr.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Id=0,An=new De,wc=new yt,Cs=new N,pn=new gn,Ar=new gn,Gn=new N,za=new N,Ga=new N,it=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($f(e)?Ks:Js)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(za.addVectors(this.boundingBox.min,pn.min),Ga.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(za),this.boundingBox.expandByPoint(Ga)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(za.addVectors(pn.min,Ar.min),Ga.addVectors(pn.max,Ar.max),pn.expandByPoint(za),pn.expandByPoint(Ga)):(pn.expandByPoint(Ar.min),pn.expandByPoint(Ar.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Gn.fromBufferAttribute(o,l),c&&(Cs.fromBufferAttribute(e,l),Gn.add(Cs)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new N,c[I]=new N;let h=new N,f=new N,u=new N,d=new Te,m=new Te,b=new Te,p=new N,g=new N;function v(I,R,L){l[I]=l[R]=l[L]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,L),d.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),b.fromBufferAttribute(r,L),f.sub(h),u.sub(h),m.sub(d),b.sub(d);let F=1/(m.x*b.y-b.x*m.y);isFinite(F)&&(p.copy(f).multiplyScalar(b.y).addScaledVector(u,-m.y).multiplyScalar(F),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-b.x).multiplyScalar(F),o[I].add(p),o[R].add(p),o[L].add(p),c[I].add(g),c[R].add(g),c[L].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,R=T.length;I<R;++I){let L=T[I],F=L.start,D=L.count;for(let k=F,G=Math.min(e.count,F+D);k<G;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let w=new N,_=new N,M=new N,x=new N;function S(I){M.fromBufferAttribute(s,I),x.copy(M);let R=o[I];w.copy(R),w.sub(M.multiplyScalar(M.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),_.crossVectors(x,R);let F=_.dot(c[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,F)}for(let I=0,R=n.count;I<R;++I)l[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ze(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,f=new N;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),b=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gn.fromBufferAttribute(e,t),Gn.normalize(),e.setXYZ(t,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,m=0;for(let b=0,p=c.length;b<p;b++){o.isInterleavedBufferAttribute?d=c[b]*o.data.stride+o.offset:d=c[b]*h;for(let g=0;g<h;g++)u[m++]=l[d++]}return new Ze(u,h,f)}if(this.index===null)return Se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ml,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ru(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ru(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ru(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Zn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Jt=new N,Pi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?w1(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ze(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bl(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vl(e,this.data.array)}},Sc=new N,Pd=new N,Ld=new Ne,Fn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sc.subVectors(n,t).cross(Pd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ld.getNormalMatrix(e),s=this.coplanarPoint(Sc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Dd=0,$t=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=rr,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Kc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=l0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Se(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Se(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qs=class extends $t{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Is,_r=new N,Ps=new N,Ls=new N,Ds=new Te,Mr=new Te,y0=new De,Va=new N,wr=new N,Ha=new N,au=new Te,Tc=new Te,ou=new Te,kr=class extends yt{constructor(e=new Qs){if(super(),this.isSprite=!0,this.type="Sprite",Is===void 0){Is=new it;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ts(t,5);Is.setIndex([0,1,2,0,2,3]),Is.setAttribute("position",new Pi(n,3,0,!1)),Is.setAttribute("uv",new Pi(n,2,3,!1))}this.geometry=Is,this.material=e,this.center=new Te(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),y0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Wa(Va.set(-.5,-.5,0),Ls,a,Ps,s,r),Wa(wr.set(.5,-.5,0),Ls,a,Ps,s,r),Wa(Ha.set(.5,.5,0),Ls,a,Ps,s,r),au.set(0,0),Tc.set(1,0),ou.set(1,1);let o=e.ray.intersectTriangle(Va,wr,Ha,!1,_r);if(o===null&&(Wa(wr.set(-.5,.5,0),Ls,a,Ps,s,r),Tc.set(0,1),o=e.ray.intersectTriangle(Va,Ha,wr,!1,_r),o===null))return;let c=e.ray.origin.distanceTo(_r);c<e.near||c>e.far||t.push({distance:c,point:_r.clone(),uv:Ys.getInterpolation(_r,Va,wr,Ha,au,Tc,ou,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Wa(i,e,t,n,s,r){Ds.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Mr.x=r*Ds.x-s*Ds.y,Mr.y=s*Ds.x+r*Ds.y):Mr.copy(Ds),i.copy(e),i.x+=Mr.x,i.y+=Mr.y,i.applyMatrix4(y0)}var ci=new N,Ec=new N,qa=new N,ja=new N,ns=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ec.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),ja.copy(this.origin).sub(Ec);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qa),o=ja.dot(this.direction),c=-ja.dot(qa),l=ja.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*c-o,u=a*o-c,m=r*h,f>=0)if(u>=-m)if(u<=m){let b=1/h;f*=b,u*=b,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ec).addScaledVector(qa,u),d}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,m=t.x-a.x,b=t.y-a.y,p=t.z-a.z,g=n.x-a.x,v=n.y-a.y,T=n.z-a.z,w=Math.abs(c),_=Math.abs(l),M=Math.abs(h),x,S,I,R,L,F,D,k,G,Y,H,Q;if(w>=_&&w>=M?(I=c,F=f,G=m,Q=g,c>=0?(x=l,S=h,R=u,L=d,D=b,k=p,Y=v,H=T):(x=h,S=l,R=d,L=u,D=p,k=b,Y=T,H=v)):_>=M?(I=l,F=u,G=b,Q=v,l>=0?(x=h,S=c,R=d,L=f,D=p,k=m,Y=T,H=g):(x=c,S=h,R=f,L=d,D=m,k=p,Y=g,H=T)):(I=h,F=d,G=p,Q=T,h>=0?(x=c,S=l,R=f,L=u,D=m,k=b,Y=g,H=v):(x=l,S=c,R=u,L=f,D=b,k=m,Y=v,H=g)),I===0)return null;let W=x/I,Z=S/I,ge=1/I,xe=R-W*F,Xe=L-Z*F,J=D-W*G,de=k-Z*G,ve=Y-W*Q,Re=H-Z*Q,pe=ve*de-Re*J,Be=xe*Re-Xe*ve,Tt=J*Xe-de*xe;if(s){if(pe<0||Be<0||Tt<0)return null}else if((pe<0||Be<0||Tt<0)&&(pe>0||Be>0||Tt>0))return null;let Ie=pe+Be+Tt;if(Ie===0)return null;let nt=ge*(pe*F+Be*G+Tt*Q);return(Ie>0?nt<0:nt>0)?null:this.at(nt/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class extends $t{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cu=new De,Ki=new ns,Xa=new on,lu=new N,Ya=new N,Ja=new N,Ka=new N,hu=new N,uu=new N,fu=new N,Qa=new Te,Za=new Te,$a=new Te,Rc=new Ke,eo=new Ke,du=new N,to=new N,ot=class extends yt{constructor(e=new it,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){eo.setScalar(0);for(let l=0,h=a.length;l<h;l++){let f=c[l];f!==0&&(Rc.fromBufferAttribute(a[l],t),o?eo.addScaledVector(Rc,f):eo.addScaledVector(Rc.sub(n),f))}n.add(eo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(Xa.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Xa,lu)===null||Ki.origin.distanceToSquared(lu)>(e.far-e.near)**2))&&(cu.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(cu),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=u.length;m<b;m++){let p=u[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),T=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let w=v,_=T;w<_;w+=3){let M=o.getX(w),x=o.getX(w+1),S=o.getX(w+2);s=no(this,g,e,n,l,h,f,M,x,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let p=m,g=b;p<g;p+=3){let v=o.getX(p),T=o.getX(p+1),w=o.getX(p+2);s=no(this,a,e,n,l,h,f,v,T,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,b=u.length;m<b;m++){let p=u[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),T=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let w=v,_=T;w<_;w+=3){let M=w,x=w+1,S=w+2;s=no(this,g,e,n,l,h,f,M,x,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let p=m,g=b;p<g;p+=3){let v=p,T=p+1,w=p+2;s=no(this,a,e,n,l,h,f,v,T,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Ud(i,e,t,n,s,r,a,o){let c;if(e.side===kt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===wn,o),c===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(to);return l<t.near||l>t.far?null:{distance:l,point:to.clone(),object:i}}function no(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Ya),i.getVertexAttribute("position",c,Ja),i.getVertexAttribute("position",l,Ka);let h=Ud(i,e,t,n,Ya,Ja,Ka,du);if(h){let f=new N;Ys.getBarycoord(du,Ya,Ja,Ka,f),s&&(i.getVertexAttribute("uv",o,Qa),i.getVertexAttribute("uv",c,Za),i.getVertexAttribute("uv",l,$a),h.uv=new Te().addScaledVector(Qa,f.x).addScaledVector(Za,f.y).addScaledVector($a,f.z)),r&&(i.getVertexAttribute("uv1",o,Qa),i.getVertexAttribute("uv1",c,Za),i.getVertexAttribute("uv1",l,$a),h.uv1=new Te().addScaledVector(Qa,f.x).addScaledVector(Za,f.y).addScaledVector($a,f.z)),a&&(i.getVertexAttribute("normal",o,hu),i.getVertexAttribute("normal",c,uu),i.getVertexAttribute("normal",l,fu),h.normal=new N().addScaledVector(hu,f.x).addScaledVector(uu,f.y).addScaledVector(fu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new N,materialIndex:0};Ys.getNormal(Ya,Ja,Ka,u.normal),h.face=u,h.barycoord=f}return h}var Sr=new Ke,pu=new Ke,mu=new Ke,gu=new Ke,Tr=new Ke,io=new N,Cc=new on,xu=new De,Ic=new ns,is=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uc,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingBox.expandByPoint(io)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new on),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingSphere.expandByPoint(io)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cc.copy(this.boundingSphere),Cc.applyMatrix4(s),e.ray.intersectsSphere(Cc)!==!1&&(xu.copy(s).invert(),Ic.copy(e.ray).applyMatrix4(xu),!(this.boundingBox!==null&&Ic.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ic)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Tr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Tr),n.x=Tr.x,n.y=Tr.y,n.z=Tr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ke,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Uc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Oo?this.bindMatrixInverse.copy(this.bindMatrix).invert():Se("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;pu.fromBufferAttribute(s.attributes.skinIndex,e),mu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Sr.copy(t),t.set(0,0,0,0)):(Sr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Sr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=mu.getComponent(r);if(a!==0){let o=pu.getComponent(r);gu.copy(Sr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(gu,a)}}return t.isVector4&&(t.w=Sr.w),t.applyMatrix4(this.bindMatrixInverse)}},Li=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},jn=class extends Ct{constructor(e=null,t=1,n=1,s,r,a,o,c,l=lt,h=lt,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bu=new De,Nd=new De,ss=class i{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Se("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Nd;bu.multiplyMatrices(o,t[r]),bu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new jn(t,e,e,Sn,sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Se("Skeleton: No bone found with UUID:",r),a=new Li),this.bones.push(a),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},fi=class extends Ze{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Us=new De,vu=new De,so=[],yu=new gn,Fd=new De,Er=new ot,Rr=new on,Zs=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),yu.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(yu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new on),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),Rr.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),vu.multiplyMatrices(n,Us),Er.matrixWorld=vu,Er.raycast(e,so);for(let a=0,o=so.length;a<o;a++){let c=so[a];c.instanceId=r,c.object=this,t.push(c)}so.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jn(new Float32Array(s*this.count),s,this.count,Bi,sn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qi=new on,kd=new Te(.5,.5),ro=new N,Di=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_n,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],b=r[9],p=r[10],g=r[11],v=r[12],T=r[13],w=r[14],_=r[15];if(s[0].setComponents(l-a,d-h,g-m,_-v).normalize(),s[1].setComponents(l+a,d+h,g+m,_+v).normalize(),s[2].setComponents(l+o,d+f,g+b,_+T).normalize(),s[3].setComponents(l-o,d-f,g-b,_-T).normalize(),n)s[4].setComponents(c,u,p,w).normalize(),s[5].setComponents(l-c,d-u,g-p,_-w).normalize();else if(s[4].setComponents(l-c,d-u,g-p,_-w).normalize(),t===_n)s[5].setComponents(l+c,d+u,g+p,_+w).normalize();else if(t===Gs)s[5].setComponents(c,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);let t=kd.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ro.x=s.normal.x>0?e.max.x:e.min.x,ro.y=s.normal.y>0?e.max.y:e.min.y,ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Au=new De,To=class i{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(Au,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var $s=class extends $t{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eo=new N,Ro=new N,_u=new De,Cr=new ns,ao=new on,Pc=new N,Mu=new N,rs=class extends yt{constructor(e=new it,t=new $s){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Eo.fromBufferAttribute(t,s-1),Ro.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Eo.distanceTo(Ro);e.setAttribute("lineDistance",new tt(n,1))}else Se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;_u.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(_u);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let b=d,p=m-1;b<p;b+=l){let g=h.getX(b),v=h.getX(b+1),T=oo(this,e,Cr,c,g,v,b);T&&t.push(T)}if(this.isLineLoop){let b=h.getX(m-1),p=h.getX(d),g=oo(this,e,Cr,c,b,p,m-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let b=d,p=m-1;b<p;b+=l){let g=oo(this,e,Cr,c,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){let b=oo(this,e,Cr,c,m-1,d,m-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function oo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Eo.fromBufferAttribute(o,s),Ro.fromBufferAttribute(o,r),t.distanceSqToSegment(Eo,Ro,Pc,Mu)>n)return;Pc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Pc);if(!(l<e.near||l>e.far))return{distance:l,point:Mu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var wu=new N,Su=new N,Br=class extends rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)wu.fromBufferAttribute(t,s),Su.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wu.distanceTo(Su);e.setAttribute("lineDistance",new tt(n,1))}else Se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Or=class extends rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},di=class extends $t{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tu=new De,Oc=new ns,co=new on,lo=new N,Ui=class extends yt{constructor(e=new it,t=new di){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,e.ray.intersectsSphere(co)===!1)return;Tu.copy(s).invert(),Oc.copy(e.ray).applyMatrix4(Tu);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=u,b=d;m<b;m++){let p=l.getX(m);lo.fromBufferAttribute(f,p),Eu(lo,p,c,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,b=d;m<b;m++)lo.fromBufferAttribute(f,m),Eu(lo,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Eu(i,e,t,n,s,r,a){let o=Oc.distanceSqToPoint(i);if(o<t){let c=new N;Oc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var zr=class extends Ct{constructor(e=[],t=_i,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},as=class extends Ct{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends Ct{constructor(e,t,n=kn,s,r,a,o=lt,c=lt,l,h=Wn,f=1){if(h!==Wn&&h!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gr=class extends pi{constructor(e,t=kn,n=_i,s,r,a=lt,o=lt,c,l=Wn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vr=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xn=class i extends it{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(f,2));function m(b,p,g,v,T,w,_,M,x,S,I){let R=w/x,L=_/S,F=w/2,D=_/2,k=M/2,G=x+1,Y=S+1,H=0,Q=0,W=new N;for(let Z=0;Z<Y;Z++){let ge=Z*L-D;for(let xe=0;xe<G;xe++){let Xe=xe*R-F;W[b]=Xe*v,W[p]=ge*T,W[g]=k,l.push(W.x,W.y,W.z),W[b]=0,W[p]=0,W[g]=M>0?1:-1,h.push(W.x,W.y,W.z),f.push(xe/x),f.push(1-Z/S),H+=1}}for(let Z=0;Z<S;Z++)for(let ge=0;ge<x;ge++){let xe=u+ge+G*Z,Xe=u+ge+G*(Z+1),J=u+(ge+1)+G*(Z+1),de=u+(ge+1)+G*Z;c.push(xe,Xe,de),c.push(Xe,J,de),Q+=6}o.addGroup(d,Q,I),d+=Q,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var mi=class i extends it{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,b=[],p=n/2,g=0;v(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new tt(f,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(d,2));function v(){let w=new N,_=new N,M=0,x=(t-e)/n;for(let S=0;S<=r;S++){let I=[],R=S/r,L=R*(t-e)+e;for(let F=0;F<=s;F++){let D=F/s,k=D*c+o,G=Math.sin(k),Y=Math.cos(k);_.x=L*G,_.y=-R*n+p,_.z=L*Y,f.push(_.x,_.y,_.z),w.set(G,x,Y).normalize(),u.push(w.x,w.y,w.z),d.push(D,1-R),I.push(m++)}b.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let R=b[I][S],L=b[I+1][S],F=b[I+1][S+1],D=b[I][S+1];(e>0||I!==0)&&(h.push(R,L,D),M+=3),(t>0||I!==r-1)&&(h.push(L,F,D),M+=3)}l.addGroup(g,M,0),g+=M}function T(w){let _=m,M=new Te,x=new N,S=0,I=w===!0?e:t,R=w===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,p*R,0),u.push(0,R,0),d.push(.5,.5),m++;let L=m;for(let F=0;F<=s;F++){let k=F/s*c+o,G=Math.cos(k),Y=Math.sin(k);x.x=I*Y,x.y=p*R,x.z=I*G,f.push(x.x,x.y,x.z),u.push(0,R,0),M.x=G*.5+.5,M.y=Y*.5*R+.5,d.push(M.x,M.y),m++}for(let F=0;F<s;F++){let D=_+F,k=L+F;w===!0?h.push(k,k+1,D):h.push(k+1,k,D),S+=3}l.addGroup(g,S,w===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hr=class i extends mi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qt=class i extends it{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,d=[],m=[],b=[],p=[];for(let g=0;g<h;g++){let v=g*u-a;for(let T=0;T<l;T++){let w=T*f-r;m.push(w,-v,0),b.push(0,0,1),p.push(T/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let T=v+l*g,w=v+l*(g+1),_=v+1+l*(g+1),M=v+1+l*g;d.push(T,w,M),d.push(w,_,M)}this.setIndex(d),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var gi=class i extends it{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new N,u=new N,d=[],m=[],b=[],p=[];for(let g=0;g<=n;g++){let v=[],T=g/n,w=a+T*o,_=e*Math.cos(w),M=Math.sqrt(e*e-_*_),x=0;g===0&&a===0?x=.5/t:g===n&&c===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let I=S/t,R=s+I*r;f.x=-M*Math.cos(R),f.y=_,f.z=M*Math.sin(R),m.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),p.push(I+x,1-T),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let T=h[g][v+1],w=h[g][v],_=h[g+1][v],M=h[g+1][v+1];(g!==0||a>0)&&d.push(T,w,M),(g!==n-1||c<Math.PI)&&d.push(w,_,M)}this.setIndex(d),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wr=class i extends it{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new N,d=new N,m=new N;for(let b=0;b<=n;b++){let p=a+b/n*o;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),l.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(g/s),f.push(b/n)}}for(let b=1;b<=n;b++)for(let p=1;p<=s;p++){let g=(s+1)*b+p-1,v=(s+1)*(b-1)+p-1,T=(s+1)*(b-1)+p,w=(s+1)*b+p;c.push(g,v,w),c.push(v,T,w)}this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ru(s))s.isRenderTargetTexture?(Se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ru(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=ps(i[t]);for(let s in n)e[s]=n[s]}return e}function Ru(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}var A0={clone:ps,merge:Xt},Od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends $t{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Od,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=Bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Co=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ft=class extends $t{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=M1,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},en=class extends Ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Mn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Mn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Io=class extends $t{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=o0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Po=class extends $t{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ii(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ir(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Gd(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Cu(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Vd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Yn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kc:r=e,o=2*t-n;break;case Bc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kc:a=e,c=2*n-t;break;case Bc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),b=m*m,p=b*m,g=-u*p+2*u*b-u*m,v=(1+u)*p+(-1.5-2*u)*b+(-.5+u)*m+1,T=(-1-d)*p+(1.5+d)*b+.5*m,w=d*p-d*b;for(let _=0;_!==o;++_)r[_]=g*a[h+_]+v*a[l+_]+T*a[c+_]+w*a[f+_];return r}},Do=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Uo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},No=class extends Yn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(s-t),b=1-m;for(let p=0;p!==o;++p)r[p]=a[l+p]*b+a[c+p]*m;return r}let u=o*2,d=e-1;for(let m=0;m!==o;++m){let b=a[l+m],p=a[c+m],g=d*u+m*2,v=f[g],T=f[g+1],w=e*u+m*2,_=h[w],M=h[w+1],x=Wd(n,t,v,_,s);r[m]=_0(x,b,T,M,p)}return r}};function _0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Hd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Wd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=_0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Hd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ii(t,this.TimeBufferType),this.values=Ii(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ii(e.times,Array),values:Ii(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ir(e.settings)&&(n.settings={inTangents:Ii(e.settings.inTangents,Array),outTangents:Ii(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new No(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zi:t=this.InterpolantFactoryMethodDiscrete;break;case $i:t=this.InterpolantFactoryMethodLinear;break;case po:t=this.InterpolantFactoryMethodSmooth;break;case Nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Se("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zi;case this.InterpolantFactoryMethodLinear:return $i;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ir(this.settings)&&(Iu(this.settings.inTangents,e),Iu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ir(this.settings)&&(Pu(this.settings.inTangents,e),Pu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ce("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ce("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ce("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ce("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&td(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ce("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===po,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let b=t[f+m];if(b!==t[u+m]||b!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ir(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Iu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Pu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=$i;var xi=class extends cn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Zi;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};qr.prototype.ValueTypeName="color";var bi=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};bi.prototype.ValueTypeName="number";var Fo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)an.slerpFlat(r,0,a,l-o,a,l,c);return r}},vi=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}};vi.prototype.ValueTypeName="quaternion";vi.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends cn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Zi;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Ni.prototype.ValueTypeName="vector";var jr=class{constructor(e="",t=-1,n=[],s=a0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(jd(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(cn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Gd(c);c=Cu(c,1,h),l=Cu(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new bi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function qd(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bi;case"vector":case"vector2":case"vector3":case"vector4":return Ni;case"color":return qr;case"quaternion":return vi;case"bool":case"boolean":return xi;case"string":return yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function jd(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=qd(i.type);if(i.times===void 0){let n=[],s=[];Vd(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ir(i.settings)&&(t.settings={inTangents:Ii(i.settings.inTangents,Float32Array),outTangents:Ii(i.settings.outTangents,Float32Array)}),t}var Hn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Lu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Lu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Lu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ko=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],m=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},M0=new ko,Jn=class{constructor(e){this.manager=e!==void 0?e:M0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var li={},zc=class extends Error{constructor(e,t){super(e),this.response=t}},er=class extends Jn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Hn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(li[e]!==void 0){li[e].push({onLoad:t,onProgress:n,onError:s});return}li[e]=[],li[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Se("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=li[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,m=d!==0,b=0,p=new ReadableStream({start(g){v();function v(){f.read().then(({done:T,value:w})=>{if(T)g.close();else{b+=w.byteLength;let _=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:d});for(let M=0,x=h.length;M<x;M++){let S=h[M];S.onProgress&&S.onProgress(_)}g.enqueue(w),v()}},T=>{g.error(T)})}}});return new Response(p)}else throw new zc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Hn.add(`file:${e}`,l);let h=li[e];delete li[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=li[e];if(h===void 0)throw this.manager.itemError(e),l;delete li[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ns=new WeakMap,Xr=class extends Jn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Ns.get(a);f===void 0&&(f=[],Ns.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Vs("img");function c(){h(),t&&t(this);let f=Ns.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ns.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),Hn.remove(`image:${e}`);let u=Ns.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}Ns.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var tn=class extends Jn{constructor(e){super(e)}load(e,t,n,s){let r=new Ct,a=new Xr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},os=class extends yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},tr=class extends os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Lc=new De,Du=new N,Uu=new N,nr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Du.setFromMatrixPosition(e.matrixWorld),t.position.copy(Du),Uu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Lc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Gs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ho=new N,uo=new an,Vn=new N,Yr=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ho,uo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ho,uo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,Vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ci=new N,Nu=new Te,Fu=new Te,St=class extends Yr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Nu,Fu),t.subVectors(Fu,Nu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gc=class extends nr{constructor(){super(new St(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=es*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Jr=class extends os{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Gc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Vc=class extends nr{constructor(){super(new St(90,1,.5,500)),this.isPointLightShadow=!0}},Kr=class extends os{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cs=class extends Yr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hc=class extends nr{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fi=class extends os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Hc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ai=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Dc=new WeakMap,Qr=class extends Jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Se("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Se("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Dc.has(a)===!0?(s&&s(Dc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Hn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Dc.set(c,l),Hn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Hn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fs=-90,ks=1,ir=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new St(Fs,ks,e,t);s.layers=this.layers,this.add(s);let r=new St(Fs,ks,e,t);r.layers=this.layers,this.add(r);let a=new St(Fs,ks,e,t);a.layers=this.layers,this.add(a);let o=new St(Fs,ks,e,t);o.layers=this.layers,this.add(o);let c=new St(Fs,ks,e,t);c.layers=this.layers,this.add(c);let l=new St(Fs,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Bo=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Al="\\[\\]\\.:\\/",Xd=new RegExp("["+Al+"]","g"),_l="[^"+Al+"]",Yd="[^"+Al.replace("\\.","")+"]",Jd=/((?:WC+[\/:])*)/.source.replace("WC",_l),Kd=/(WCOD+)?/.source.replace("WCOD",Yd),Qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_l),Zd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_l),$d=new RegExp("^"+Jd+Kd+Qd+Zd+"$"),e2=["material","materials","bones","map"],fo=["__proto__","constructor","prototype"],Wc=class{constructor(e,t,n){let s=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xd,"")}static parseTrackName(e){let t=$d.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);e2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Se("PropertyBinding: No target node found for track: "+this.path+".");return}if(fo.includes(n)||fo.includes(t.objectIndex)||fo.includes(s)||fo.includes(r)){Ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ce("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=Wc;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t6=new Float32Array(1);var qc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Ml(i,e,t,n){let s=t2(n);switch(t){case ll:return i*e;case Bi:return i*e/s.components*s.byteLength;case Wo:return i*e/s.components*s.byteLength;case Oi:return i*e*2/s.components*s.byteLength;case qo:return i*e*2/s.components*s.byteLength;case hl:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case jo:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:case Ko:return Math.max(i,16)*Math.max(e,8)/4;case Xo:case Jo:return Math.max(i,8)*Math.max(e,8)/2;case Qo:case Zo:case e1:case t1:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $o:case aa:case n1:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case i1:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case s1:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case r1:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case a1:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case o1:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case c1:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case l1:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case h1:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case u1:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case f1:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case d1:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case p1:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case m1:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case g1:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case x1:case b1:case v1:return Math.ceil(i/4)*Math.ceil(e/4)*16;case y1:case A1:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oa:case _1:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t2(i){switch(i){case nn:case rl:return{byteLength:1,components:1};case or:case al:case Bn:return{byteLength:2,components:1};case Vo:case Ho:return{byteLength:2,components:4};case kn:case Go:case sn:return{byteLength:4,components:1};case ol:case cl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function j0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function o2(i){let e=new WeakMap;function t(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,f),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let b=u[d],p=u[m];p.start<=b.start+b.count+1?b.count=Math.max(b.count,p.start+p.count-b.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,b=u.length;m<b;m++){let p=u[m];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var c2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,h2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,m2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,x2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,A2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,M2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,w2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,I2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,P2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,L2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,D2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k2="gl_FragColor = linearToOutputTexel( gl_FragColor );",B2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,z2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,V2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,W2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,J2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,$2=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ap=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,op=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ip=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e3=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,t3=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,n3=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,i3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,s3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,r3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,a3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c3=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h3=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,p3=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,m3=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,g3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,x3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v3=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,y3=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,A3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_3=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M3=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S3=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,T3=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E3=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,R3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,C3=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P3=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,L3=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D3=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N3=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,F3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,k3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,z3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ve={alphahash_fragment:c2,alphahash_pars_fragment:l2,alphamap_fragment:h2,alphamap_pars_fragment:u2,alphatest_fragment:f2,alphatest_pars_fragment:d2,aomap_fragment:p2,aomap_pars_fragment:m2,batching_pars_vertex:g2,batching_vertex:x2,begin_vertex:b2,beginnormal_vertex:v2,bsdfs:y2,iridescence_fragment:A2,bumpmap_pars_fragment:_2,clipping_planes_fragment:M2,clipping_planes_pars_fragment:w2,clipping_planes_pars_vertex:S2,clipping_planes_vertex:T2,color_fragment:E2,color_pars_fragment:R2,color_pars_vertex:C2,color_vertex:I2,common:P2,defaultnormal_vertex:L2,displacementmap_pars_vertex:D2,displacementmap_vertex:U2,emissivemap_fragment:N2,emissivemap_pars_fragment:F2,colorspace_fragment:k2,colorspace_pars_fragment:B2,envmap_fragment:O2,envmap_common_pars_fragment:z2,envmap_pars_fragment:G2,envmap_pars_vertex:V2,envmap_physical_pars_fragment:$2,envmap_vertex:H2,fog_vertex:W2,fog_pars_vertex:q2,fog_fragment:j2,fog_pars_fragment:X2,gradientmap_pars_fragment:Y2,lightmap_pars_fragment:J2,lights_lambert_fragment:K2,lights_lambert_pars_fragment:Q2,lights_pars_begin:Z2,lights_toon_fragment:ep,lights_toon_pars_fragment:tp,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:ap,lights_fragment_maps:op,lights_fragment_end:cp,lightprobes_pars_fragment:lp,logdepthbuf_fragment:hp,logdepthbuf_pars_fragment:up,logdepthbuf_pars_vertex:fp,logdepthbuf_vertex:dp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:xp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:vp,morphinstance_vertex:yp,morphcolor_vertex:Ap,morphnormal_vertex:_p,morphtarget_pars_vertex:Mp,morphtarget_vertex:wp,normal_fragment_begin:Sp,normal_fragment_maps:Tp,normal_pars_fragment:Ep,normal_pars_vertex:Rp,normal_vertex:Cp,normalmap_pars_fragment:Ip,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Dp,iridescence_pars_fragment:Up,opaque_fragment:Np,packing:Fp,premultiplied_alpha_fragment:kp,project_vertex:Bp,dithering_fragment:Op,dithering_pars_fragment:zp,roughnessmap_fragment:Gp,roughnessmap_pars_fragment:Vp,shadowmap_pars_fragment:Hp,shadowmap_pars_vertex:Wp,shadowmap_vertex:qp,shadowmask_pars_fragment:jp,skinbase_vertex:Xp,skinning_pars_vertex:Yp,skinning_vertex:Jp,skinnormal_vertex:Kp,specularmap_fragment:Qp,specularmap_pars_fragment:Zp,tonemapping_fragment:$p,tonemapping_pars_fragment:e3,transmission_fragment:t3,transmission_pars_fragment:n3,uv_pars_fragment:i3,uv_pars_vertex:s3,uv_vertex:r3,worldpos_vertex:a3,background_vert:o3,background_frag:c3,backgroundCube_vert:l3,backgroundCube_frag:h3,cube_vert:u3,cube_frag:f3,depth_vert:d3,depth_frag:p3,distance_vert:m3,distance_frag:g3,equirect_vert:x3,equirect_frag:b3,linedashed_vert:v3,linedashed_frag:y3,meshbasic_vert:A3,meshbasic_frag:_3,meshlambert_vert:M3,meshlambert_frag:w3,meshmatcap_vert:S3,meshmatcap_frag:T3,meshnormal_vert:E3,meshnormal_frag:R3,meshphong_vert:C3,meshphong_frag:I3,meshphysical_vert:P3,meshphysical_frag:L3,meshtoon_vert:D3,meshtoon_frag:U3,points_vert:N3,points_frag:F3,shadow_vert:k3,shadow_frag:B3,sprite_vert:O3,sprite_frag:z3},fa=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Xn(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:hs});r.uniforms.tEquirect.value=t;let a=new ot(s,r),o=t.minFilter;return t.minFilter===ln&&(t.minFilter=ft),new ir(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},R1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ir(1,10,null),this._boxMesh=new ot(new Xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===_i||e.mapping===ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=S0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=w0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=w0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function C1(i,e,t){return new fa(i,{minFilter:ln,generateMipmaps:e,type:Bn,colorSpace:Qt,depthBuffer:t})}function hr(i,e,t){return new jt({name:i,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:kt,blending:hs,depthTest:!1,depthWrite:!1})}function w0(i){return hr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function S0(i){return hr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var G3=256,T0=256,V3=512,Tl=class{constructor(e){this._cubeMapGenerator=new R1(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(la(6/r),16),G3),o=Math.min(2*a,T0),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=C1(a,!1,!1),n.texture.minFilter=ft);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=H3());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===_i||e.mapping===ki?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(la(s),T0),V3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=C1(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function H3(){return hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var fe={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},ei={basic:{uniforms:Xt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Xt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Xt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Xt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Xt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Xt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Xt([fe.points,fe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Xt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Xt([fe.common,fe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Xt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Xt([fe.sprite,fe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Xt([fe.common,fe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Xt([fe.lights,fe.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};ei.physical={uniforms:Xt([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var T1={r:0,b:0,g:0},W3=new De,X0=new Ne;X0.set(-1,0,0,0,1,0,0,0,1);function q3(i,e,t,n,s,r){let a=new _e(0),o=s===!0?0:1,c,l,h=null,f=0,u=null,d=new WeakMap,m=null;function b(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let x=M.mapping;(x===_i||x===ki||x===$r||x===ea)&&_.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(_):M=e.get(M)}return M}function p(_){let M=_.background,x=d.get(_);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(_,x));let S=_.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Tl(i)),x.renderTarget=m.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(_){let M=!1,x=b(_);x===null?T(a,o):x&&x.isColor&&(T(x,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,M){let x=b(M);x&&x.isCubeTexture?(l===void 0&&(l=new ot(new Xn(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:ps(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(W3.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(X0),l.material.toneMapped=He.getTransfer(x.colorSpace)!==et,(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ot(new qt(2,2),new jt({name:"BackgroundMaterial",uniforms:ps(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=He.getTransfer(x.colorSpace)!==et,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function T(_,M){_.getRGB(T1,yl(i)),t.buffers.color.setClear(T1.r,T1.g,T1.b,M,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,T(a,o)},render:g,addToRenderList:v,dispose:w}}function j3(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,F,D,k,G){let Y=!1,H=f(L,k,D,F);r!==H&&(r=H,l(r.object)),Y=d(L,k,D,G),Y&&m(L,k,D,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,w(L,F,D,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,F,D,k){let G=k.wireframe===!0,Y=n[F.id];Y===void 0&&(Y={},n[F.id]=Y);let H=L.isInstancedMesh===!0?L.id:0,Q=Y[H];Q===void 0&&(Q={},Y[H]=Q);let W=Q[D.id];W===void 0&&(W={},Q[D.id]=W);let Z=W[G];return Z===void 0&&(Z=u(c()),W[G]=Z),Z}function u(L){let F=[],D=[],k=[];for(let G=0;G<t;G++)F[G]=0,D[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:k,object:L,attributes:{},index:null}}function d(L,F,D,k){let G=r.attributes,Y=F.attributes,H=0,Q=D.getAttributes();for(let W in Q)if(Q[W].location>=0){let ge=G[W],xe=Y[W];if(xe===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(xe=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(xe=L.instanceColor)),ge===void 0||ge.attribute!==xe||xe&&ge.data!==xe.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function m(L,F,D,k){let G={},Y=F.attributes,H=0,Q=D.getAttributes();for(let W in Q)if(Q[W].location>=0){let ge=Y[W];ge===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ge=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ge=L.instanceColor));let xe={};xe.attribute=ge,ge&&ge.data&&(xe.data=ge.data),G[W]=xe,H++}r.attributes=G,r.attributesNum=H,r.index=k}function b(){let L=r.newAttributes;for(let F=0,D=L.length;F<D;F++)L[F]=0}function p(L){g(L,0)}function g(L,F){let D=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;D[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),G[L]!==F&&(i.vertexAttribDivisor(L,F),G[L]=F)}function v(){let L=r.newAttributes,F=r.enabledAttributes;for(let D=0,k=F.length;D<k;D++)F[D]!==L[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function T(L,F,D,k,G,Y,H){H===!0?i.vertexAttribIPointer(L,F,D,G,Y):i.vertexAttribPointer(L,F,D,k,G,Y)}function w(L,F,D,k){b();let G=k.attributes,Y=D.getAttributes(),H=F.defaultAttributeValues;for(let Q in Y){let W=Y[Q];if(W.location>=0){let Z=G[Q];if(Z===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let ge=Z.normalized,xe=Z.itemSize,Xe=e.get(Z);if(Xe===void 0)continue;let J=Xe.buffer,de=Xe.type,ve=Xe.bytesPerElement,Re=de===i.INT||de===i.UNSIGNED_INT||Z.gpuType===Go;if(Z.isInterleavedBufferAttribute){let pe=Z.data,Be=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,Tt=Z.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ie=0;Ie<W.locationSize;Ie++)g(W.location+Ie,pe.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ie=0;Ie<W.locationSize;Ie++)p(W.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ie=0;Ie<W.locationSize;Ie++)T(W.location+Ie,xe/W.locationSize,de,ge,Be*ve,(Tt+xe/W.locationSize*Ie)*ve,Re)}else{if(Z.isInstancedBufferAttribute){for(let pe=0;pe<W.locationSize;pe++)g(W.location+pe,Z.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let pe=0;pe<W.locationSize;pe++)p(W.location+pe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let pe=0;pe<W.locationSize;pe++)T(W.location+pe,xe/W.locationSize,de,ge,xe*ve,xe/W.locationSize*pe*ve,Re)}}else if(H!==void 0){let ge=H[Q];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(W.location,ge);break;case 3:i.vertexAttrib3fv(W.location,ge);break;case 4:i.vertexAttrib4fv(W.location,ge);break;default:i.vertexAttrib1fv(W.location,ge)}}}}v()}function _(){I();for(let L in n){let F=n[L];for(let D in F){let k=F[D];for(let G in k){let Y=k[G];for(let H in Y)h(Y[H].object),delete Y[H];delete k[G]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let D in F){let k=F[D];for(let G in k){let Y=k[G];for(let H in Y)h(Y[H].object),delete Y[H];delete k[G]}}delete n[L.id]}function x(L){for(let F in n){let D=n[F];for(let k in D){let G=D[k];if(G[L.id]===void 0)continue;let Y=G[L.id];for(let H in Y)h(Y[H].object),delete Y[H];delete G[L.id]}}}function S(L){for(let F in n){let D=n[F],k=L.isInstancedMesh===!0?L.id:0,G=D[k];if(G!==void 0){for(let Y in G){let H=G[Y];for(let Q in H)h(H[Q].object),delete H[Q];delete G[Y]}delete D[k],Object.keys(D).length===0&&delete n[F]}}}function I(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:p,disableUnusedAttributes:v}}function X3(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Y3(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Sn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==nn&&x!==sn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Se("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:w,maxSamples:_,samples:M}}function J3(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Fn,o=new Ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,b=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,T=v*4,w=g.clippingState||null;c.value=w,w=h(m,u,T,d);for(let _=0;_!==T;++_)w[_]=t[_];g.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,m){let b=f!==null?f.length:0,p=null;if(b!==0){if(p=c.value,m!==!0||p===null){let g=d+b*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,w=d;T!==b;++T,w+=4)a.copy(f[T]).applyMatrix4(v,o),a.normal.toArray(p,w),p[w+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var E0=256,K3=3,Q3=20,Y0=256,J0=16,Z3=3,$3=new N,em=new _e,da=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new R1(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=$3}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(em));let p=new ir(n,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=m,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(E0,la(e))}_fromTexture(e,t){e.mapping===_i||e.mapping===ki?this._setSize(e.image.length===0?E0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=C1(e,!1,!1),n=Math.log2(e)-K3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=C1(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tm(),this._integrationMaterial=nm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/J0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Z3)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Y0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=im());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function tm(){return hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Y0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nm(){return hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:J0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function im(){return hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q3}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function sm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===$r||d===ea)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let b=new fa(m.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",l),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===$r||d===ea,b=d===_i||d===ki;if(m||b){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new da(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return m&&v&&v.height>0||b&&v&&c(v)?(n===null&&(n=new da(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===$r?u.mapping=_i:d===ea&&(u.mapping=ki),u}function c(u){let d=0,m=6;for(let b=0;b<m;b++)u[b]!==void 0&&d++;return d===m}function l(u){let d=u.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function rm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Mn("WebGLRenderer: "+n+" extension not supported."),s}}}function am(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let b=r.get(m);b&&(e.remove(b),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(m){let b=m.attributes;for(let p in b)e.update(b[p],i.ARRAY_BUFFER)}function f(m){let b=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=b!==null?b.count:p.count-1,T=p.count>=65535?Ks:Js,w=new T(Math.ceil(v/3)*6,1),_=w.array;if(b!==null){let x=b.array;g=b.version;for(let S=0,I=0;S<v;S+=3){let R=x[S+0],L=x[S+1],F=x[S+2];_[I++]=R,_[I++]=L,_[I++]=L,_[I++]=F,_[I++]=F,_[I++]=R}}else{g=p.version;for(let x=0,S=0;x<v;x+=3){let I=x+0,R=x+1,L=x+2;_[S++]=I,_[S++]=R,_[S++]=R,_[S++]=L,_[S++]=L,_[S++]=I}}w.version=g;let M=r.get(m);M&&e.remove(M),r.set(m,w)}function u(m){let b=r.get(m);if(b){let p=m.index;p!==null&&b.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let b=s[m].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function om(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let b=0;for(let p=0;p<d;p++)b+=u[p];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function cm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ce("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lm(i,e,t){let n=new WeakMap,s=new Ke;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;d===!0&&(T=1),m===!0&&(T=2),b===!0&&(T=3);let w=o.attributes.position.count*T,_=1;w>e.maxTextureSize&&(_=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let M=new Float32Array(w*_*4*f),x=new qs(M,w,_,f);x.type=sn,x.needsUpdate=!0;let S=T*4;for(let R=0;R<f;R++){let L=p[R],F=g[R],D=v[R],k=w*_*4*R;for(let G=0;G<L.count;G++){let Y=G*S;d===!0&&(s.fromBufferAttribute(L,G),M[k+Y+0]=s.x,M[k+Y+1]=s.y,M[k+Y+2]=s.z,M[k+Y+3]=0),m===!0&&(s.fromBufferAttribute(F,G),M[k+Y+4]=s.x,M[k+Y+5]=s.y,M[k+Y+6]=s.z,M[k+Y+7]=0),b===!0&&(s.fromBufferAttribute(D,G),M[k+Y+8]=s.x,M[k+Y+9]=s.y,M[k+Y+10]=s.z,M[k+Y+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Te(w,_)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function hm(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var um={[Zc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[el]:"CINEON_TONE_MAPPING",[Zr]:"ACES_FILMIC_TONE_MAPPING",[nl]:"AGX_TONE_MAPPING",[il]:"NEUTRAL_TONE_MAPPING",[tl]:"CUSTOM_TONE_MAPPING"};function fm(i,e,t,n,s,r){let a=new Zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new it;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let f=new Co({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ot(h,f),d=new cs(-1,1,1,-1,0,1),m=null,b=null,p=!1,g,v=null,T=[],w=!1,_=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),c!==null&&c.setSize(M,x);for(let S=0;S<T.length;S++){let I=T[S];I.setSize&&I.setSize(M,x)}},this.setEffects=function(M){T=M,w=T.length>0&&T[0].isRenderPass===!0;let x=a.width,S=a.height;T.length>0&&o===null&&(o=new Zt(x,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),c=new Zt(x,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new pi(x,S),r===!0&&(l.format=Qn,l.type=ds)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<T.length;R++){let L=T[R];L.setSize&&L.setSize(x,S),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(M,x){if(p||M.toneMapping===Kn&&T.length===0)return!1;if(v=x,x!==null){let S=x.width,I=x.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return w===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Kn,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=g,p=!0;let x=performance.now(),S=(x-_)/1e3;_=x;let I=a,R=o;for(let L=0;L<T.length;L++){let F=T[L];F.enabled!==!1&&(F.render(M,R,I,S),F.needsSwap!==!1&&(I=R,R=R===o?c:o))}if(m!==M.outputColorSpace||b!==M.toneMapping){m=M.outputColorSpace,b=M.toneMapping,f.defines={},He.getTransfer(m)===et&&(f.defines.SRGB_TRANSFER="");let L=um[b];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(v),M.render(u,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var K0=new Ct,Q0=new pi(1,1),Z0=new Gr(1),$0=new qs,ef=new So,tf=new zr,R0=[],C0=[],I0=new Float32Array(16),P0=new Float32Array(9),L0=new Float32Array(4);function ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=R0[s];if(r===void 0&&(r=new Float32Array(s),R0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function P1(i,e){let t=C0[e];t===void 0&&(t=new Int32Array(e),C0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function xm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;L0.set(n),i.uniformMatrix2fv(this.addr,!1,L0),Ut(t,n)}}function bm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;P0.set(n),i.uniformMatrix3fv(this.addr,!1,P0),Ut(t,n)}}function vm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;I0.set(n),i.uniformMatrix4fv(this.addr,!1,I0),Ut(t,n)}}function ym(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function Mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function L1(i){return i.version===0&&(i.compareFunction=pl,i.needsUpdate=!0),i}function Rm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=L1(Q0):r=K0,t.setTexture2D(e||r,s)}function Cm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ef,s)}function Im(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=L1(Z0):r=tf,t.setTextureCube(e||r,s)}function Pm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$0,s)}function Lm(i){switch(i){case 5126:return dm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return xm;case 35675:return bm;case 35676:return vm;case 5124:case 35670:return ym;case 35667:case 35671:return Am;case 35668:case 35672:return _m;case 35669:case 35673:return Mm;case 5125:return wm;case 36294:return Sm;case 36295:return Tm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Pm}}function Dm(i,e){i.uniform1fv(this.addr,e)}function Um(i,e){let t=ur(e,this.size,2);i.uniform2fv(this.addr,t)}function Nm(i,e){let t=ur(e,this.size,3);i.uniform3fv(this.addr,t)}function Fm(i,e){let t=ur(e,this.size,4);i.uniform4fv(this.addr,t)}function km(i,e){let t=ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bm(i,e){let t=ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Om(i,e){let t=ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zm(i,e){i.uniform1iv(this.addr,e)}function Gm(i,e){i.uniform2iv(this.addr,e)}function Vm(i,e){i.uniform3iv(this.addr,e)}function Hm(i,e){i.uniform4iv(this.addr,e)}function Wm(i,e){i.uniform1uiv(this.addr,e)}function qm(i,e){i.uniform2uiv(this.addr,e)}function jm(i,e){i.uniform3uiv(this.addr,e)}function Xm(i,e){i.uniform4uiv(this.addr,e)}function Ym(i,e,t){let n=this.cache,s=e.length,r=P1(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=L1(Q0):a=K0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Jm(i,e,t){let n=this.cache,s=e.length,r=P1(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ef,r[a])}function Km(i,e,t){let n=this.cache,s=e.length,r=P1(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=L1(Z0):a=tf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Qm(i,e,t){let n=this.cache,s=e.length,r=P1(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$0,r[a])}function Zm(i){switch(i){case 5126:return Dm;case 35664:return Um;case 35665:return Nm;case 35666:return Fm;case 35674:return km;case 35675:return Bm;case 35676:return Om;case 5124:case 35670:return zm;case 35667:case 35671:return Gm;case 35668:case 35672:return Vm;case 35669:case 35673:return Hm;case 5125:return Wm;case 36294:return qm;case 36295:return jm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Qm}}var El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lm(t.type)}},Rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zm(t.type)}},Cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},wl=/(\w+)(\])?(\[|\.)?/g;function D0(i,e){i.seq.push(e),i.map[e.id]=e}function $m(i,e,t){let n=i.name,s=n.length;for(wl.lastIndex=0;;){let r=wl.exec(n),a=wl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){D0(t,l===void 0?new El(o,i,e):new Rl(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Cl(o),D0(t,f)),t=f}}}var lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);$m(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function U0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var e4=37297,t4=0;function n4(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var N0=new Ne;function i4(i){He._getMatrix(N0,He.workingColorSpace,i);let e=`mat3( ${N0.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(i)){case Dr:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return Se("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function F0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+n4(i.getShaderSource(e),o)}else return r}function s4(i,e){let t=i4(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r4={[Zc]:"Linear",[$c]:"Reinhard",[el]:"Cineon",[Zr]:"ACESFilmic",[nl]:"AgX",[il]:"Neutral",[tl]:"Custom"};function a4(i,e){let t=r4[e];return t===void 0?(Se("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var E1=new N;function o4(){He.getLuminanceCoefficients(E1);let i=E1.x.toFixed(4),e=E1.y.toFixed(4),t=E1.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c4(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function l4(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h4(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ua(i){return i!==""}function k0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function B0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u4=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(u4,f4)}function f4(i,e){let t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Il(t)}var d4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O0(i){return i.replace(d4,p4)}function p4(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function z0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var m4={[ls]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function g4(i){return m4[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x4={[ki]:"ENVMAP_MODE_REFRACTION"};function b4(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x4[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v4={[Qc]:"ENVMAP_BLENDING_MULTIPLY",[s0]:"ENVMAP_BLENDING_MIX",[r0]:"ENVMAP_BLENDING_ADD"};function y4(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v4[i.combine]||"ENVMAP_BLENDING_NONE"}function A4(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=g4(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=b4(t),f=y4(t),u=c4(t),d=l4(r),m=s.createProgram(),b,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ua).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ua).join(`
`),p.length>0&&(p+=`
`)):(b=[z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),p=[z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Kn?a4("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,s4("linearToOutputTexel",t.outputColorSpace),o4(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),a=Il(a),a=k0(a,t),a=B0(a,t),o=Il(o),o=k0(o,t),o=B0(o,t),a=O0(a),o=O0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+b+a,T=g+p+o,w=U0(s,s.VERTEX_SHADER,v),_=U0(s,s.FRAGMENT_SHADER,T);s.attachShader(m,w),s.attachShader(m,_),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(_)||"",k=L.trim(),G=F.trim(),Y=D.trim(),H=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,_);else{let W=F0(s,w,"vertex"),Z=F0(s,_,"fragment");Ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+W+`
`+Z)}else k!==""?Se("WebGLProgram: Program Info Log:",k):(G===""||Y==="")&&(Q=!1);Q&&(R.diagnostics={runnable:H,programLog:k,vertexShader:{log:G,prefix:b},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(w),s.deleteShader(_),x=new lr(s,m),S=h4(s,m)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,e4)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t4++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=_,this}var _4=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ll(e),t.set(e,n)),n}},Ll=class{constructor(e){this.id=_4++,this.code=e,this.usedTimes=0}};function M4(i){return i===Oi||i===aa||i===oa}function w4(i,e,t,n,s,r){let a=new Nr,o=new Pl,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,S,I,R,L,F){let D=R.fog,k=L.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||G,Y),Q=u[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Se("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Z=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ge=Z!==void 0?Z.length:0,xe=0;k.morphAttributes.position!==void 0&&(xe=1),k.morphAttributes.normal!==void 0&&(xe=2),k.morphAttributes.color!==void 0&&(xe=3);let Xe,J,de,ve;if(Q){let ue=ei[Q];Xe=ue.vertexShader,J=ue.fragmentShader}else{Xe=x.vertexShader,J=x.fragmentShader;let ue=o.getVertexShaderStage(x),Ge=o.getFragmentShaderStage(x);o.update(x,ue,Ge),de=ue.id,ve=Ge.id}let Re=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Be=L.isInstancedMesh===!0,Tt=L.isBatchedMesh===!0,Ie=!!x.map,nt=!!x.matcap,pt=!!H,Ye=pt&&H.isPMREMTexture===!0,Ot=!!x.aoMap,_t=!!x.lightMap,xn=!!x.bumpMap&&x.wireframe===!1,mt=!!x.normalMap,Rn=!!x.displacementMap,zt=!!x.emissiveMap,fn=!!x.metalnessMap,bn=!!x.roughnessMap,vn=x.anisotropy>0,U=x.clearcoat>0,yn=x.diffuseRoughness>0,gt=x.dispersion>0,xt=x.retroreflectivity>0,re=x.iridescence>0,It=x.sheen>0,Pe=x.transmission>0,Fe=vn&&!!x.anisotropyMap,E=U&&!!x.clearcoatMap,y=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,$=yn&&!!x.diffuseRoughnessMap,K=re&&!!x.iridescenceMap,ie=re&&!!x.iridescenceThicknessMap,ae=It&&!!x.sheenColorMap,j=It&&!!x.sheenRoughnessMap,X=!!x.specularMap,se=!!x.specularColorMap,be=!!x.specularIntensityMap,C=Pe&&!!x.transmissionMap,q=Pe&&!!x.thicknessMap,ee=!!x.gradientMap,ne=!!x.alphaMap,le=x.alphaTest>0,he=!!x.alphaHash,Le=!!x.extensions,te=Kn;x.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(te=i.toneMapping);let Oe=Ye?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,we={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Xe,fragmentShader:J,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:ve,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Tt,batchingColor:Tt&&L._colorsTexture!==null,instancing:Be,instancingColor:Be&&L.instanceColor!==null,instancingMorph:Be&&L.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ie,matcap:nt,envMap:pt,envMapMode:pt&&H.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?Oe.length-1:null,envMapSize:Ye?Oe[0].width:null,aoMap:Ot,lightMap:_t,bumpMap:xn,normalMap:mt,displacementMap:Rn,emissiveMap:zt,normalMapObjectSpace:mt&&x.normalMapType===c0,normalMapTangentSpace:mt&&x.normalMapType===M1,packedNormalMap:mt&&x.normalMapType===M1&&M4(x.normalMap.format),metalnessMap:fn,roughnessMap:bn,anisotropy:vn,anisotropyMap:Fe,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:B,diffuseRoughness:yn,diffuseRoughnessMap:$,dispersion:gt,retroreflection:xt,iridescence:re,iridescenceMap:K,iridescenceThicknessMap:ie,sheen:It,sheenColorMap:ae,sheenRoughnessMap:j,specularMap:X,specularColorMap:se,specularIntensityMap:be,transmission:Pe,transmissionMap:C,thicknessMap:q,gradientMap:ee,opaque:x.transparent===!1&&x.blending===rr&&x.alphaToCoverage===!1,alphaMap:ne,alphaTest:le,alphaHash:he,combine:x.combine,mapUv:Ie&&d(x.map.channel),aoMapUv:Ot&&d(x.aoMap.channel),lightMapUv:_t&&d(x.lightMap.channel),bumpMapUv:xn&&d(x.bumpMap.channel),normalMapUv:mt&&d(x.normalMap.channel),displacementMapUv:Rn&&d(x.displacementMap.channel),emissiveMapUv:zt&&d(x.emissiveMap.channel),metalnessMapUv:fn&&d(x.metalnessMap.channel),roughnessMapUv:bn&&d(x.roughnessMap.channel),anisotropyMapUv:Fe&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:X&&d(x.specularMap.channel),specularColorMapUv:se&&d(x.specularColorMap.channel),specularIntensityMapUv:be&&d(x.specularIntensityMap.channel),transmissionMapUv:C&&d(x.transmissionMap.channel),thicknessMapUv:q&&d(x.thicknessMap.channel),alphaMapUv:ne&&d(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(mt||vn),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Ie||ne),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:xe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ie&&x.map.isVideoTexture===!0&&He.getTransfer(x.map.colorSpace)===et,decodeVideoTextureEmissive:zt&&x.emissiveMap.isVideoTexture===!0&&He.getTransfer(x.emissiveMap.colorSpace)===et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ht,flipSided:x.side===kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Le&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&x.extensions.multiDraw===!0||Tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function b(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=u[x.type],I;if(S){let R=ei[S];I=A0.clone(R.uniforms)}else I=x.uniforms;return I}function T(x,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new A4(i,S,x,s),l.push(I),h.set(S,I)),I}function w(x){if(--x.usedTimes===0){let S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function _(x){o.remove(x)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:_,programs:l,dispose:M}}function S4(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function T4(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function G0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function V0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,b,p,g){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:p,group:g},i[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=a(u),v.groupOrder=b,v.renderOrder=u.renderOrder,v.z=p,v.group=g),e++,v}function c(u,d,m,b,p,g,v){v.reversedDepth===!0&&(p=-p);let T=o(u,d,m,b,p,g);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):t.push(T)}function l(u,d,m,b,p,g){let v=o(u,d,m,b,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||T4),n.length>1&&n.sort(d||G0),s.length>1&&s.sort(d||G0)}function f(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function E4(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new V0,i.set(n,[a])):s>=r.length?(a=new V0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function R4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new _e};break;case"SpotLight":t={position:new N,direction:new N,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function C4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var I4=0;function P4(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L4(i){let e=new R4,t=C4(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new De,a=new De;function o(l){let h=0,f=0,u=0,d=0,m=0,b=0,p=0,g=0,v=0,T=0,w=0,_=0,M=0,x=0,S=0,I=0;l.sort(P4);for(let L=0,F=l.length;L<F;L++){let D=l[L],k=D.color,G=D.intensity,Y=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Oi?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*G,f+=k.g*G,u+=k.b*G;else if(D.isSunLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Z=t.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=Z,n.sunShadowMap[m]=H;let ge=W.getViewportCount();for(let xe=0;xe<ge;xe++)n.sunShadowMatrix[b+xe]=W.getMatrix(xe),n.sunShadowCascade[b+xe]=W._cascadeData[xe];b+=ge,m++}n.sun[d]=Q,d++}else if(D.isDirectionalLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Z=t.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=D.shadow.matrix,_++}n.directional[p]=Q,p++}else if(D.isSpotLight){let Q=e.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(k).multiplyScalar(G),Q.distance=Y,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,n.spot[v]=Q;let W=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,W.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=W.matrix,D.castShadow){let Z=t.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=H,x++}v++}else if(D.isRectAreaLight){let Q=e.get(D);Q.color.copy(k).multiplyScalar(G),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=Q,T++}else if(D.isPointLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let W=D.shadow,Z=t.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=Q,g++}else if(D.isHemisphereLight){let Q=e.get(D);Q.skyColor.copy(D.color).multiplyScalar(G),Q.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[w]=Q,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==T||R.hemiLength!==w||R.numSunShadows!==m||R.numDirectionalShadows!==_||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=T,n.point.length=g,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=p,R.pointLength=g,R.spotLength=v,R.rectAreaLength=T,R.hemiLength=w,R.numSunShadows=m,R.numDirectionalShadows=_,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=S,n.version=I4++)}function c(l,h){let f=0,u=0,d=0,m=0,b=0,p=0,g=h.matrixWorldInverse;for(let v=0,T=l.length;v<T;v++){let w=l[v];if(w.isSunLight){let _=n.sun[f];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(g),f++}else if(w.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(w.isSpotLight){let _=n.spot[m];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),m++}else if(w.isRectAreaLight){let _=n.rectArea[b];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),b++}else if(w.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let _=n.hemi[p];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:n}}function H0(i){let e=new L4(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function D4(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new H0(i),e.set(s,[o])):r>=a.length?(o=new H0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var U4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N4=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,F4=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],k4=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],W0=new De,ha=new N,Sl=new N;function B4(i,e,t){let n=new Di,s=new Te,r=new Te,a=new Ke,o=new Io,c=new Po,l={},h=t.maxTextureSize,f={[wn]:kt,[kt]:wn,[ht]:ht},u=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:U4,fragmentShader:N4}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new it;m.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ot(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let g=this.type;this.render=function(M,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Ou&&(Se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(hs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=M.length;k<G;k++){let Y=M[k],H=Y.shadow;if(H===void 0){Se("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();s.multiply(Q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===sr){if(Y.isPointLight){Se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Zt(s.x,s.y,{format:Oi,type:Bn,minFilter:ft,magFilter:ft,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new pi(s.x,s.y,sn),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=Wn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=lt,H.map.depthTexture.magFilter=lt}else Y.isPointLight?(H.map=new fa(s.x),H.map.depthTexture=new Gr(s.x,kn)):(H.map=new Zt(s.x,s.y),H.map.depthTexture=new pi(s.x,s.y,kn)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=Wn,this.type===ls?(H.map.depthTexture.compareFunction=W?dl:fl,H.map.depthTexture.minFilter=ft,H.map.depthTexture.magFilter=ft):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=lt,H.map.depthTexture.magFilter=lt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,S);let ge=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let xe=0;xe<Z;xe++){let Xe=H.getCamera(xe);if(Y.isPointLight){let J=H.camera,de=H.matrix,ve=Y.distance||J.far;ve!==J.far&&(J.far=ve,J.updateProjectionMatrix()),ha.setFromMatrixPosition(Y.matrixWorld),J.position.copy(ha),Sl.copy(J.position),Sl.add(F4[xe]),J.up.copy(k4[xe]),J.lookAt(Sl),J.updateMatrixWorld(),de.makeTranslation(-ha.x,-ha.y,-ha.z),W0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(W0,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(H.map),i.clear());let J=H.getViewport(xe);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(a)}n=H.getFrustum(xe),w(x,S,Xe,Y,ge,this.type)}H.isPointLightShadow!==!0&&this.type===sr&&v(H,S),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(I,R,L)};function v(M,x){let S=e.update(b);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Zt(s.x,s.y,{format:Oi,type:Bn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,u,b,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,d,b,null)}function T(M,x,S,I){let R=null,L=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,D=x.uuid,k=l[F];k===void 0&&(k={},l[F]=k);let G=k[D];G===void 0&&(G=R.clone(),k[D]=G,x.addEventListener("dispose",_)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,I===sr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=S}return R}function w(M,x,S,I,R,L){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===sr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let k=e.update(M),G=M.material;if(Array.isArray(G)){let Y=k.groups;for(let H=0,Q=Y.length;H<Q;H++){let W=Y[H],Z=G[W.materialIndex];if(Z&&Z.visible){let ge=T(M,Z,I,L);M.onBeforeShadow(i,M,x,S,k,ge,W),i.renderBufferDirect(S,null,k,ge,M,W),M.onAfterShadow(i,M,x,S,k,ge,W)}}}else if(G.visible){let Y=T(M,G,I,L);M.onBeforeShadow(i,M,x,S,k,Y,null),i.renderBufferDirect(S,null,k,Y,M,null),M.onAfterShadow(i,M,x,S,k,Y,null)}}let D=M.children;for(let k=0,G=D.length;k<G;k++)w(D[k],x,S,I,R,L)}function _(M){M.target.removeEventListener("dispose",_);for(let S in l){let I=l[S],R=M.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function O4(i,e){function t(){let C=!1,q=new Ke,ee=null,ne=new Ke(0,0,0,0);return{setMask:function(le){ee!==le&&!C&&(i.colorMask(le,le,le,le),ee=le)},setLocked:function(le){C=le},setClear:function(le,he,Le,te,Oe){Oe===!0&&(le*=te,he*=te,Le*=te),q.set(le,he,Le,te),ne.equals(q)===!1&&(i.clearColor(le,he,Le,te),ne.copy(q))},reset:function(){C=!1,ee=null,ne.set(-1,0,0,0)}}}function n(){let C=!1,q=!1,ee=null,ne=null,le=null;return{setReversed:function(he){if(q!==he){let Le=e.get("EXT_clip_control");he?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),q=he;let te=le;le=null,this.setClear(te)}},getReversed:function(){return q},setTest:function(he){he?pe(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(he){ee!==he&&!C&&(i.depthMask(he),ee=he)},setFunc:function(he){if(q&&(he=b0[he]),ne!==he){switch(he){case go:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case bo:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case yo:i.depthFunc(i.GEQUAL);break;case Ao:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=he}},setLocked:function(he){C=he},setClear:function(he){le!==he&&(le=he,q&&(he=1-he),i.clearDepth(he))},reset:function(){C=!1,ee=null,ne=null,le=null,q=!1}}}function s(){let C=!1,q=null,ee=null,ne=null,le=null,he=null,Le=null,te=null,Oe=null;return{setTest:function(we){C||(we?pe(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(we){q!==we&&!C&&(i.stencilMask(we),q=we)},setFunc:function(we,ue,Ge){(ee!==we||ne!==ue||le!==Ge)&&(i.stencilFunc(we,ue,Ge),ee=we,ne=ue,le=Ge)},setOp:function(we,ue,Ge){(he!==we||Le!==ue||te!==Ge)&&(i.stencilOp(we,ue,Ge),he=we,Le=ue,te=Ge)},setLocked:function(we){C=we},setClear:function(we){Oe!==we&&(i.clearStencil(we),Oe=we)},reset:function(){C=!1,q=null,ee=null,ne=null,le=null,he=null,Le=null,te=null,Oe=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],b=null,p=!1,g=null,v=null,T=null,w=null,_=null,M=null,x=null,S=new _e(0,0,0),I=0,R=!1,L=null,F=null,D=null,k=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=Q>=2);let Z=null,ge={},xe=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),J=new Ke().fromArray(xe),de=new Ke().fromArray(Xe);function ve(C,q,ee,ne){let le=new Uint8Array(4),he=i.createTexture();i.bindTexture(C,he),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<ee;Le++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(q+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return he}let Re={};Re[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(Os),mt(!1),Rn(jc),pe(i.CULL_FACE),_t(hs);function pe(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Be(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Tt(C,q){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[C]===q?!1:(i.bindFramebuffer(C,q),u[C]=q,!0)}function Ie(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function nt(C,q){let ee=m,ne=!1;if(C){ee=d.get(q),ee===void 0&&(ee=[],d.set(q,ee));let le=C.textures;if(ee.length!==le.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Le=le.length;he<Le;he++)ee[he]=i.COLOR_ATTACHMENT0+he;ee.length=le.length,ne=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ne=!0);ne&&i.drawBuffers(ee)}function pt(C){return b!==C?(i.useProgram(C),b=C,!0):!1}let Ye={[fs]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};Ye[Hu]=i.MIN,Ye[Wu]=i.MAX;let Ot={[qu]:i.ZERO,[ju]:i.ONE,[Xu]:i.SRC_COLOR,[Jc]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Yu]:i.ONE_MINUS_SRC_COLOR,[Kc]:i.ONE_MINUS_SRC_ALPHA,[Zu]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[e0]:i.CONSTANT_COLOR,[t0]:i.ONE_MINUS_CONSTANT_COLOR,[n0]:i.CONSTANT_ALPHA,[i0]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(C,q,ee,ne,le,he,Le,te,Oe,we){if(C===hs){p===!0&&(Be(i.BLEND),p=!1);return}if(p===!1&&(pe(i.BLEND),p=!0),C!==zu){if(C!==g||we!==R){if((v!==fs||_!==fs)&&(i.blendEquation(i.FUNC_ADD),v=fs,_=fs),we)switch(C){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ce("WebGLState: Invalid blending: ",C);break}else switch(C){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:Ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:Ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ce("WebGLState: Invalid blending: ",C);break}T=null,w=null,M=null,x=null,S.set(0,0,0),I=0,g=C,R=we}return}le=le||q,he=he||ee,Le=Le||ne,(q!==v||le!==_)&&(i.blendEquationSeparate(Ye[q],Ye[le]),v=q,_=le),(ee!==T||ne!==w||he!==M||Le!==x)&&(i.blendFuncSeparate(Ot[ee],Ot[ne],Ot[he],Ot[Le]),T=ee,w=ne,M=he,x=Le),(te.equals(S)===!1||Oe!==I)&&(i.blendColor(te.r,te.g,te.b,Oe),S.copy(te),I=Oe),g=C,R=!1}function xn(C,q){C.side===ht?Be(i.CULL_FACE):pe(i.CULL_FACE);let ee=C.side===kt;q&&(ee=!ee),mt(ee),C.blending===rr&&C.transparent===!1?_t(hs):_t(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ne=C.stencilWrite;o.setTest(ne),ne&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),fn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(C){L!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),L=C)}function Rn(C){C!==ku?(pe(i.CULL_FACE),C!==F&&(C===jc?i.cullFace(i.BACK):C===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),F=C}function zt(C){C!==D&&(H&&i.lineWidth(C),D=C)}function fn(C,q,ee){C?(pe(i.POLYGON_OFFSET_FILL),(k!==q||G!==ee)&&(k=q,G=ee,a.getReversed()&&(q=-q,ee=-ee),i.polygonOffset(q,ee))):Be(i.POLYGON_OFFSET_FILL)}function bn(C){C?pe(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function vn(C){C===void 0&&(C=i.TEXTURE0+Y-1),Z!==C&&(i.activeTexture(C),Z=C)}function U(C,q,ee){ee===void 0&&(Z===null?ee=i.TEXTURE0+Y-1:ee=Z);let ne=ge[ee];ne===void 0&&(ne={type:void 0,texture:void 0},ge[ee]=ne),(ne.type!==C||ne.texture!==q)&&(Z!==ee&&(i.activeTexture(ee),Z=ee),i.bindTexture(C,q||Re[C]),ne.type=C,ne.texture=q)}function yn(){let C=ge[Z];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(C){Ce("WebGLState:",C)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(C){Ce("WebGLState:",C)}}function re(){try{i.texSubImage2D(...arguments)}catch(C){Ce("WebGLState:",C)}}function It(){try{i.texSubImage3D(...arguments)}catch(C){Ce("WebGLState:",C)}}function Pe(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ce("WebGLState:",C)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ce("WebGLState:",C)}}function E(){try{i.texStorage2D(...arguments)}catch(C){Ce("WebGLState:",C)}}function y(){try{i.texStorage3D(...arguments)}catch(C){Ce("WebGLState:",C)}}function B(){try{i.texImage2D(...arguments)}catch(C){Ce("WebGLState:",C)}}function $(){try{i.texImage3D(...arguments)}catch(C){Ce("WebGLState:",C)}}function K(C){return f[C]!==void 0?f[C]:i.getParameter(C)}function ie(C,q){f[C]!==q&&(i.pixelStorei(C,q),f[C]=q)}function ae(C){J.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),J.copy(C))}function j(C){de.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),de.copy(C))}function X(C,q){let ee=l.get(q);ee===void 0&&(ee=new WeakMap,l.set(q,ee));let ne=ee.get(C);ne===void 0&&(ne=i.getUniformBlockIndex(q,C.name),i.uniformBlockBinding(q,ne,ne),ee.set(C,ne))}function se(C,q,ee){let le=l.get(q).get(C);c[le]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,ee),c[le]=ee)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,ge={},u={},c={},d=new WeakMap,m=[],b=null,p=!1,g=null,v=null,T=null,w=null,_=null,M=null,x=null,S=new _e(0,0,0),I=0,R=!1,L=null,F=null,D=null,k=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Be,bindFramebuffer:Tt,getBoundFramebuffer:Ie,drawBuffers:nt,useProgram:pt,setBlending:_t,setMaterial:xn,setFlipSided:mt,setCullFace:Rn,setLineWidth:zt,setPolygonOffset:fn,setScissorTest:bn,activeTexture:vn,bindTexture:U,unbindTexture:yn,compressedTexImage2D:gt,compressedTexImage3D:xt,texImage2D:B,texImage3D:$,pixelStorei:ie,getParameter:K,updateUBOMapping:X,uniformBlockBinding:se,texStorage2D:E,texStorage3D:y,texSubImage2D:re,texSubImage3D:It,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Fe,scissor:ae,viewport:j,reset:be}}function z4(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Te,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,b=new FinalizationRegistry(E=>m.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return p?new OffscreenCanvas(E,y):Vs("canvas")}function v(E,y,B){let $=1,K=Fe(E);if((K.width>B||K.height>B)&&($=B/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ie=Math.floor($*K.width),ae=Math.floor($*K.height);u===void 0&&(u=g(ie,ae));let j=y?g(ie,ae):u;return j.width=ie,j.height=ae,j.getContext("2d").drawImage(E,0,0,ie,ae),Se("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ie+"x"+ae+")."),j}else return"data"in E&&Se("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function T(E){return E.type===sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function w(E){i.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,y,B,$,K,ie=!1){if(E!==null){if(i[E]!==void 0)return i[E];Se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ae;$&&(ae=e.get("EXT_texture_norm16"),ae||Se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===i.RED&&(B===i.FLOAT&&(j=i.R32F),B===i.HALF_FLOAT&&(j=i.R16F),B===i.UNSIGNED_BYTE&&(j=i.R8),B===i.UNSIGNED_SHORT&&ae&&(j=ae.R16_EXT),B===i.SHORT&&ae&&(j=ae.R16_SNORM_EXT)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.R8UI),B===i.UNSIGNED_SHORT&&(j=i.R16UI),B===i.UNSIGNED_INT&&(j=i.R32UI),B===i.BYTE&&(j=i.R8I),B===i.SHORT&&(j=i.R16I),B===i.INT&&(j=i.R32I)),y===i.RG&&(B===i.FLOAT&&(j=i.RG32F),B===i.HALF_FLOAT&&(j=i.RG16F),B===i.UNSIGNED_BYTE&&(j=i.RG8),B===i.UNSIGNED_SHORT&&ae&&(j=ae.RG16_EXT),B===i.SHORT&&ae&&(j=ae.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RG8UI),B===i.UNSIGNED_SHORT&&(j=i.RG16UI),B===i.UNSIGNED_INT&&(j=i.RG32UI),B===i.BYTE&&(j=i.RG8I),B===i.SHORT&&(j=i.RG16I),B===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGB8UI),B===i.UNSIGNED_SHORT&&(j=i.RGB16UI),B===i.UNSIGNED_INT&&(j=i.RGB32UI),B===i.BYTE&&(j=i.RGB8I),B===i.SHORT&&(j=i.RGB16I),B===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),B===i.UNSIGNED_INT&&(j=i.RGBA32UI),B===i.BYTE&&(j=i.RGBA8I),B===i.SHORT&&(j=i.RGBA16I),B===i.INT&&(j=i.RGBA32I)),y===i.RGB&&(B===i.UNSIGNED_SHORT&&ae&&(j=ae.RGB16_EXT),B===i.SHORT&&ae&&(j=ae.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),y===i.RGBA){let X=ie?Dr:He.getTransfer(K);B===i.FLOAT&&(j=i.RGBA32F),B===i.HALF_FLOAT&&(j=i.RGBA16F),B===i.UNSIGNED_BYTE&&(j=X===et?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ae&&(j=ae.RGBA16_EXT),B===i.SHORT&&ae&&(j=ae.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(E,y){let B;return E?y===null||y===kn||y===ds?B=i.DEPTH24_STENCIL8:y===sn?B=i.DEPTH32F_STENCIL8:y===or&&(B=i.DEPTH24_STENCIL8,Se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===kn||y===ds?B=i.DEPTH_COMPONENT24:y===sn?B=i.DEPTH_COMPONENT32F:y===or&&(B=i.DEPTH_COMPONENT16),B}function S(E,y){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==lt&&E.minFilter!==ft?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function I(E){let y=new WeakRef(E);n.get(E).__ref=y,m.add(y),b.register(E,y,y)}function R(E){let y=n.get(E).__ref;y!==void 0&&(m.delete(y),b.unregister(y))}function L(E){D(E.target)}function F(E){k(E.target)}function D(E){E.removeEventListener("dispose",L),R(E),Y(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function k(E){E.removeEventListener("dispose",F),R(E),Q(E)}function G(){for(let E of m){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?k(y):D(y))}m.clear(),f.clear()}function Y(E){let y=n.get(E);if(y.__webglInit===void 0)return;let B=E.source,$=d.get(B);if($){let K=$[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(E),Object.keys($).length===0&&d.delete(B)}n.remove(E)}function H(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let B=E.source,$=d.get(B);delete $[y.__cacheKey],a.memory.textures--}function Q(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&D(B),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let ie=0;ie<y.__webglFramebuffer[K].length;ie++)i.deleteFramebuffer(y.__webglFramebuffer[K][ie]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let $=E.textures;for(let K=0,ie=$.length;K<ie;K++){let ae=n.get($[K]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove($[K])}n.remove(E)}let W=0;function Z(){W=0}function ge(){return W}function xe(E){W=E}function Xe(){let E=W;return E>=s.maxTextures&&Se("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,E}function J(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function de(E,y){let B=n.get(E);if(E.isVideoTexture&&It(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let $=E.image;if($===null)Se("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Se("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(B,E,y);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function ve(E,y){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){_t(B,E,y);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function Re(E,y){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){_t(B,E,y);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function pe(E,y){let B=n.get(E);if(E.version>0&&B.__version!==E.version){xn(B,E,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}let Be={[Kt]:i.REPEAT,[mn]:i.CLAMP_TO_EDGE,[zs]:i.MIRRORED_REPEAT},Tt={[lt]:i.NEAREST,[ar]:i.NEAREST_MIPMAP_NEAREST,[ta]:i.NEAREST_MIPMAP_LINEAR,[ft]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[ln]:i.LINEAR_MIPMAP_LINEAR},Ie={[h0]:i.NEVER,[pl]:i.ALWAYS,[u0]:i.LESS,[fl]:i.LEQUAL,[f0]:i.EQUAL,[dl]:i.GEQUAL,[d0]:i.GREATER,[p0]:i.NOTEQUAL};function nt(E,y){let B=y.magFilter,$=y.minFilter;if(y.type===sn&&y.format!==Wn&&y.format!==Qn&&e.has("OES_texture_float_linear")===!1&&((B!==lt||$!==lt&&$!==ar)&&Mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=lt,$=$!==lt&&$!==ft&&y.mipmaps.length>0?ar:lt),i.texParameteri(E,i.TEXTURE_WRAP_S,Be[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Be[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Be[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Tt[B]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Tt[$]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ie[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===lt||y.minFilter!==ta&&y.minFilter!==ln||y.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function pt(E,y){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",L),I(y));let $=y.source,K=d.get($);K===void 0&&(K={},d.set($,K));let ie=J(y);if(ie!==E.__cacheKey){K[ie]===void 0&&(K[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[ie].usedTimes++;let ae=K[E.__cacheKey];ae!==void 0&&(K[E.__cacheKey].usedTimes--,ae.usedTimes===0&&H(y)),E.__cacheKey=ie,E.__webglTexture=K[ie].texture}return B}function Ye(E,y,B){return Math.floor(Math.floor(E/B)/y)}function Ot(E,y,B,$){let ie=E.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,B,$,y.data);else{ie.sort((be,C)=>be.start-C.start);let ae=0;for(let be=1;be<ie.length;be++){let C=ie[ae],q=ie[be],ee=C.start+C.count,ne=Ye(q.start,y.width,4),le=Ye(C.start,y.width,4);q.start<=ee+1&&ne===le&&Ye(q.start+q.count-1,y.width,4)===ne?C.count=Math.max(C.count,q.start+q.count-C.start):(++ae,ie[ae]=q)}ie.length=ae+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),X=t.getParameter(i.UNPACK_SKIP_PIXELS),se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let be=0,C=ie.length;be<C;be++){let q=ie[be],ee=Math.floor(q.start/4),ne=Math.ceil(q.count/4),le=ee%y.width,he=Math.floor(ee/y.width),Le=ne,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,he),t.texSubImage2D(i.TEXTURE_2D,0,le,he,Le,te,B,$,y.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,se)}}function _t(E,y,B){let $=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=i.TEXTURE_3D);let K=pt(E,y),ie=y.source;t.bindTexture($,E.__webglTexture,i.TEXTURE0+B);let ae=n.get(ie);if(ie.version!==ae.__version||K===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let te=He.getPrimaries(He.workingColorSpace),Oe=y.colorSpace===Mi?null:He.getPrimaries(y.colorSpace),we=y.colorSpace===Mi||te===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let X=v(y.image,!1,s.maxTextureSize);X=Pe(y,X);let se=r.convert(y.format,y.colorSpace),be=r.convert(y.type),C=M(y.internalFormat,se,be,y.normalized,y.colorSpace,y.isVideoTexture);nt($,y);let q,ee=y.mipmaps,ne=y.isVideoTexture!==!0,le=ae.__version===void 0||K===!0,he=ie.dataReady,Le=S(y,X);if(y.isDepthTexture)C=x(y.format===Qn,y.type),le&&(ne?t.texStorage2D(i.TEXTURE_2D,1,C,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,C,X.width,X.height,0,se,be,null));else if(y.isDataTexture)if(ee.length>0){ne&&le&&t.texStorage2D(i.TEXTURE_2D,Le,C,ee[0].width,ee[0].height);for(let te=0,Oe=ee.length;te<Oe;te++)q=ee[te],ne?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,se,be,q.data):t.texImage2D(i.TEXTURE_2D,te,C,q.width,q.height,0,se,be,q.data);y.generateMipmaps=!1}else ne?(le&&t.texStorage2D(i.TEXTURE_2D,Le,C,X.width,X.height),he&&Ot(y,X,se,be)):t.texImage2D(i.TEXTURE_2D,0,C,X.width,X.height,0,se,be,X.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ne&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,C,ee[0].width,ee[0].height,X.depth);for(let te=0,Oe=ee.length;te<Oe;te++)if(q=ee[te],y.format!==Sn)if(se!==null)if(ne){if(he)if(y.layerUpdates.size>0){let we=Ml(q.width,q.height,y.format,y.type);for(let ue of y.layerUpdates){let Ge=q.data.subarray(ue*we/q.data.BYTES_PER_ELEMENT,(ue+1)*we/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ue,q.width,q.height,1,se,Ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,X.depth,se,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,C,q.width,q.height,X.depth,0,q.data,0,0);else Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,X.depth,se,be,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,C,q.width,q.height,X.depth,0,se,be,q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ne&&le&&t.texStorage2D(i.TEXTURE_2D,Le,C,ee[0].width,ee[0].height);for(let te=0,Oe=ee.length;te<Oe;te++)q=ee[te],y.format!==Sn?se!==null?ne?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,se,q.data):t.compressedTexImage2D(i.TEXTURE_2D,te,C,q.width,q.height,0,q.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,se,be,q.data):t.texImage2D(i.TEXTURE_2D,te,C,q.width,q.height,0,se,be,q.data)}else if(y.isDataArrayTexture)if(ne){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,C,X.width,X.height,X.depth),he)if(y.layerUpdates.size>0){let te=Ml(X.width,X.height,y.format,y.type);for(let Oe of y.layerUpdates){let we=X.data.subarray(Oe*te/X.data.BYTES_PER_ELEMENT,(Oe+1)*te/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,X.width,X.height,1,se,be,we)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,se,be,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,X.width,X.height,X.depth,0,se,be,X.data);else if(y.isData3DTexture)ne?(le&&t.texStorage3D(i.TEXTURE_3D,Le,C,X.width,X.height,X.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,se,be,X.data)):t.texImage3D(i.TEXTURE_3D,0,C,X.width,X.height,X.depth,0,se,be,X.data);else if(y.isFramebufferTexture){if(le)if(ne)t.texStorage2D(i.TEXTURE_2D,Le,C,X.width,X.height);else{let te=X.width,Oe=X.height;for(let we=0;we<Le;we++)t.texImage2D(i.TEXTURE_2D,we,C,te,Oe,0,se,be,null),te>>=1,Oe>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==te){te.appendChild(X),f.add(y),te.onpaint=Ge=>{let Et=Ge.changedElements;for(let Cn of f)Et.includes(Cn.image)&&(Cn.needsUpdate=!0)},te.requestPaint();return}let Oe;try{Oe=te.getElementImageDefaultSize(X)}catch(Ge){if(Ge.name!=="InvalidStateError")throw Ge;te.requestPaint();return}let we=Math.ceil(Oe.width),ue=Math.ceil(Oe.height);if(we===0||ue===0)return;(le||E.__width!==we||E.__height!==ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,we,ue,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=we,E.__height=ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,X,{width:we,height:ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ne&&le){let te=Fe(ee[0]);t.texStorage2D(i.TEXTURE_2D,Le,C,te.width,te.height)}for(let te=0,Oe=ee.length;te<Oe;te++)q=ee[te],ne?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,se,be,q):t.texImage2D(i.TEXTURE_2D,te,C,se,be,q);y.generateMipmaps=!1}else if(ne){if(le){let te=Fe(X);t.texStorage2D(i.TEXTURE_2D,Le,C,te.width,te.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,be,X)}else t.texImage2D(i.TEXTURE_2D,0,C,se,be,X);T(y)&&y.mipmapsAutoUpdate===!0&&w($),ae.__version=ie.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function xn(E,y,B){if(y.image.length!==6)return;let $=pt(E,y),K=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let ie=n.get(K);if(K.version!==ie.__version||$===!0){t.activeTexture(i.TEXTURE0+B);let ae=He.getPrimaries(He.workingColorSpace),j=y.colorSpace===Mi?null:He.getPrimaries(y.colorSpace),X=y.colorSpace===Mi||ae===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let se=y.isCompressedTexture||y.image[0].isCompressedTexture,be=y.image[0]&&y.image[0].isDataTexture,C=[];for(let ue=0;ue<6;ue++)!se&&!be?C[ue]=v(y.image[ue],!0,s.maxCubemapSize):C[ue]=be?y.image[ue].image:y.image[ue],C[ue]=Pe(y,C[ue]);let q=C[0],ee=r.convert(y.format,y.colorSpace),ne=r.convert(y.type),le=M(y.internalFormat,ee,ne,y.normalized,y.colorSpace),he=y.isVideoTexture!==!0,Le=ie.__version===void 0||$===!0,te=K.dataReady,Oe=S(y,q);nt(i.TEXTURE_CUBE_MAP,y);let we;if(y.isDepthTexture){if(le=x(y.format===Qn,y.type),Le)if(he)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,le,q.width,q.height);else for(let ue=0;ue<6;ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,q.width,q.height,0,ee,ne,null)}else if(se){he&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,le,q.width,q.height);for(let ue=0;ue<6;ue++){we=C[ue].mipmaps;for(let Ge=0;Ge<we.length;Ge++){let Et=we[Ge];y.format!==Sn?ee!==null?he?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,0,0,Et.width,Et.height,ee,Et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,le,Et.width,Et.height,0,Et.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,0,0,Et.width,Et.height,ee,ne,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,le,Et.width,Et.height,0,ee,ne,Et.data)}}}else{if(we=y.mipmaps,he&&Le){we.length>0&&Oe++;let ue=Fe(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,le,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(be){he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,C[ue].width,C[ue].height,ee,ne,C[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,C[ue].width,C[ue].height,0,ee,ne,C[ue].data);for(let Ge=0;Ge<we.length;Ge++){let Cn=we[Ge].image[ue].image;he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,0,0,Cn.width,Cn.height,ee,ne,Cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,le,Cn.width,Cn.height,0,ee,ne,Cn.data)}}else{he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ee,ne,C[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,ee,ne,C[ue]);for(let Ge=0;Ge<we.length;Ge++){let Et=we[Ge];he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,0,0,ee,ne,Et.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,le,ee,ne,Et.image[ue])}}}T(y)&&y.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ie.__version=K.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function mt(E,y,B,$,K,ie){let ae=r.convert(B.format,B.colorSpace),j=r.convert(B.type),X=M(B.internalFormat,ae,j,B.normalized,B.colorSpace),se=n.get(y),be=n.get(B);if(be.__renderTarget=y,!se.__hasExternalTextures){let C=Math.max(1,y.width>>ie),q=Math.max(1,y.height>>ie);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,ie,X,C,q,y.depth,0,ae,j,null):t.texImage2D(K,ie,X,C,q,0,ae,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,K,be.__webglTexture,0,xt(y)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,K,be.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(E,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let $=y.depthTexture,K=$&&$.isDepthTexture?$.type:null,ie=x(y.stencilBuffer,K),ae=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(y),ie,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(y),ie,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ie,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,E)}else{let $=y.textures;for(let K=0;K<$.length;K++){let ie=$[K],ae=r.convert(ie.format,ie.colorSpace),j=r.convert(ie.type),X=M(ie.internalFormat,ae,j,ie.normalized,ie.colorSpace);re(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(y),X,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(y),X,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,X,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(E,y,B){let $=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(y.depthTexture);K.__renderTarget=y;let ie=$?y.depthTexture.image[0]:y.depthTexture.image;(!K.__webglTexture||ie.width!==y.width||ie.height!==y.height)&&(ie.width=y.width,ie.height=y.height,y.depthTexture.needsUpdate=!0),$?pe(y.depthTexture,0):de(y.depthTexture,0);let ae=K.__webglTexture,j=xt(y),X=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,se=y.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Wn)re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,X,ae,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,se,X,ae,0);else if(y.depthTexture.format===Qn)re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,X,ae,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,se,X,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fn(E){let y=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){let K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=$}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let $=0;$<6;$++)zt(y.__webglFramebuffer[$],E,$);else E.texture.mipmaps.length>0?zt(y.__webglFramebuffer[0],E,0):zt(y.__webglFramebuffer,E,0);else if(B){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=i.createRenderbuffer(),Rn(y.__webglDepthbuffer[$],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ie)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Rn(y.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function bn(E,y,B){let $=n.get(E);y!==void 0&&mt($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&fn(E)}function vn(E){let y=E.texture,B=n.get(E),$=n.get(y);E.addEventListener("dispose",F),I(E);let K=E.textures,ie=E.isWebGLCubeRenderTarget===!0,ae=K.length>1;if(ae||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=y.version,a.memory.textures++),ie){B.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){B.__webglFramebuffer[j]=[];for(let X=0;X<y.mipmaps.length;X++)B.__webglFramebuffer[j][X]=i.createFramebuffer()}else B.__webglFramebuffer[j]=i.createFramebuffer()}else{if(y.mipmaps.length>0){B.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)B.__webglFramebuffer[j]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ae)for(let j=0,X=K.length;j<X;j++){let se=n.get(K[j]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&re(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let j=0;j<K.length;j++){let X=K[j];B.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[j]);let se=r.convert(X.format,X.colorSpace),be=r.convert(X.type),C=M(X.internalFormat,se,be,X.normalized,X.colorSpace,E.isXRRenderTarget===!0),q=xt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,C,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,B.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Rn(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),nt(i.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let X=0;X<y.mipmaps.length;X++)mt(B.__webglFramebuffer[j][X],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,X);else mt(B.__webglFramebuffer[j],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(y)?w(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let j=0,X=K.length;j<X;j++){let se=K[j],be=n.get(se),C=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,be.__webglTexture),nt(C,se),mt(B.__webglFramebuffer,E,se,i.COLOR_ATTACHMENT0+j,C,0),T(se)&&w(C)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,$.__webglTexture),nt(j,y),y.mipmaps.length>0)for(let X=0;X<y.mipmaps.length;X++)mt(B.__webglFramebuffer[X],E,y,i.COLOR_ATTACHMENT0,j,X);else mt(B.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,j,0);T(y)?w(j):y.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&fn(E)}function U(E){let y=E.textures;for(let B=0,$=y.length;B<$;B++){let K=y[B];if(T(K)&&K.mipmapsAutoUpdate===!0){let ie=_(E),ae=n.get(K).__webglTexture;t.bindTexture(ie,ae),w(ie),t.unbindTexture()}}}let yn=[];function gt(E){if(E.samples>0){if(re(E)===!1){let y=E.textures,B=E.width,$=E.height,K=i.COLOR_BUFFER_BIT,ie=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(E),j=y.length>1;if(j)for(let se=0;se<y.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let se=0;se<y.length;se++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let be=n.get(y[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,B,$,0,0,B,$,K,i.NEAREST),c===!0&&(yn.length=0,yn.push(i.COLOR_ATTACHMENT0+se),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&yn.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let se=0;se<y.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let be=n.get(y[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function xt(E){return Math.min(s.maxSamples,E.samples)}function re(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function It(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Pe(E,y){let B=E.colorSpace,$=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Qt&&B!==Mi&&(He.getTransfer(B)===et?($!==Sn||K!==nn)&&Se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ce("WebGLTextures: Unsupported texture color space:",B)),y}function Fe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Xe,this.resetTextureUnits=Z,this.getTextureUnits=ge,this.setTextureUnits=xe,this.setTexture2D=de,this.setTexture2DArray=ve,this.setTexture3D=Re,this.setTextureCube=pe,this.rebindTextures=bn,this.setupRenderTarget=vn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=fn,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=re,this.dispose=G}function G4(i,e){function t(n,s=Mi){let r,a=He.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===Vo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ol)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rl)return i.BYTE;if(n===al)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===ll)return i.ALPHA;if(n===hl)return i.RGB;if(n===Sn)return i.RGBA;if(n===Wn)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===Bi)return i.RED;if(n===Wo)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===jo)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(a===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===Yo||n===Jo||n===Ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qo||n===Zo||n===$o||n===e1||n===t1||n===aa||n===n1)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qo||n===Zo)return a===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===e1)return r.COMPRESSED_R11_EAC;if(n===t1)return r.COMPRESSED_SIGNED_R11_EAC;if(n===aa)return r.COMPRESSED_RG11_EAC;if(n===n1)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===i1||n===s1||n===r1||n===a1||n===o1||n===c1||n===l1||n===h1||n===u1||n===f1||n===d1||n===p1||n===m1||n===g1)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===i1)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===s1)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===r1)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===a1)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===o1)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===c1)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===l1)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===h1)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===u1)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===f1)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===d1)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===p1)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===m1)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===g1)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===x1||n===b1||n===v1)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===x1)return a===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===b1)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===v1)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===y1||n===A1||n===oa||n===_1)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===y1)return r.COMPRESSED_RED_RGTC1_EXT;if(n===A1)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_1)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var V4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H4=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:V4,fragmentShader:H4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ul=class extends qn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,m=null,b=typeof XRWebGLBinding<"u",p=new Dl,g={},v=t.getContextAttributes(),T=null,w=null,_=[],M=[],x=new Te,S=null,I=null,R=new St;R.viewport=new Ke;let L=new St;L.viewport=new Ke;let F=[R,L],D=new Bo,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=_[J];return de===void 0&&(de=new js,_[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=_[J];return de===void 0&&(de=new js,_[J]=de),de.getGripSpace()},this.getHand=function(J){let de=_[J];return de===void 0&&(de=new js,_[J]=de),de.getHandSpace()};function Y(J){let de=M.indexOf(J.inputSource);if(de===-1)return;let ve=_[de];ve!==void 0&&(ve.update(J.inputSource,J.frame,l||a),ve.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<_.length;J++){let de=M[J];de!==null&&(M[J]=null,_[J].disconnect(de))}k=null,G=null,p.reset();for(let J in g)delete g[J];if(e.setRenderTarget(T),d=null,u=null,f=null,s=null,w=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Re=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?Qn:Wn,Re=v.stencil?ds:kn);let Be={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Zt(u.textureWidth,u.textureHeight,{format:Sn,type:nn,depthTexture:new pi(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Zt(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(J){for(let de=0;de<J.removed.length;de++){let ve=J.removed[de],Re=M.indexOf(ve);Re>=0&&(M[Re]=null,_[Re].disconnect(ve))}for(let de=0;de<J.added.length;de++){let ve=J.added[de],Re=M.indexOf(ve);if(Re===-1){for(let Be=0;Be<_.length;Be++)if(Be>=M.length){M.push(ve),Re=Be;break}else if(M[Be]===null){M[Be]=ve,Re=Be;break}if(Re===-1)break}let pe=_[Re];pe&&pe.connect(ve)}}function W(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let de=J.near,ve=J.far;p.texture!==null&&(p.depthNear>0&&(de=p.depthNear),p.depthFar>0&&(ve=p.depthFar)),D.near=L.near=R.near=de,D.far=L.far=R.far=ve,(k!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,G=D.far),D.layers.mask=J.layers.mask|6,R.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Re=J.parent,pe=D.cameras;W(D,Re);for(let Be=0;Be<pe.length;Be++)W(pe[Be],Re);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),Z(J,D,Re)};function Z(J,de,ve){ve===null?J.matrix.copy(de.matrixWorld):(J.matrix.copy(ve.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=es*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(J){c=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(J){return g[J]};let ge=null;function xe(J,de){if(h=de.getViewerPose(l||a),m=de,h!==null){let ve=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let Re=!1;ve.length!==D.cameras.length&&(D.cameras.length=0,Re=!0);for(let Ie=0;Ie<ve.length;Ie++){let nt=ve[Ie],pt=null;if(d!==null)pt=d.getViewport(nt);else{let Ot=f.getViewSubImage(u,nt);pt=Ot.viewport,Ie===0&&(e.setRenderTargetTextures(w,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(w))}let Ye=F[Ie];Ye===void 0&&(Ye=new St,Ye.layers.enable(Ie),Ye.viewport=new Ke,F[Ie]=Ye),Ye.matrix.fromArray(nt.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(nt.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(pt.x,pt.y,pt.width,pt.height),Ie===0&&(D.matrix.copy(Ye.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Re===!0&&D.cameras.push(Ye)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let Ie=f.getDepthInformation(ve[0]);Ie&&Ie.isValid&&Ie.texture&&p.init(Ie,s.renderState)}if(pe&&pe.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let Ie=0;Ie<ve.length;Ie++){let nt=ve[Ie].camera;if(nt){let pt=g[nt];pt||(pt=new Vr,g[nt]=pt);let Ye=f.getCameraImage(nt);pt.sourceTexture=Ye}}}}for(let ve=0;ve<_.length;ve++){let Re=M[ve],pe=_[ve];Re!==null&&pe!==void 0&&pe.update(Re,de,l||a)}ge&&ge(J,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),m=null}let Xe=new j0;Xe.setAnimationLoop(xe),this.setAnimationLoop=function(J){ge=J},this.dispose=function(){}}},W4=new De,nf=new Ne;nf.set(-1,0,0,0,1,0,0,0,1);function q4(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,yl(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,T,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,w)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),b(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,v,T):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===kt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===kt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),T=v.envMap,w=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(W4.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(nf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,v,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=T*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===kt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function b(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j4(i,e,t,n){let s={},r={};function a(v,T){let w=T.program;n.uniformBlockBinding(v,w,s[v.id])}function o(v,T){let w=s[v.id];w===void 0&&(m(v),w=c(v),s[v.id]=w,v.addEventListener("dispose",p));let _=T.program;n.updateUBOMapping(v,_);let M=e.render.frame;r[v.id]!==M&&(l(v),r[v.id]=M)}function c(v){let T=i.createBuffer(),w=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,_),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(v){let T=s[v.id],w=v.uniforms,_=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,x=w.length;M<x;M++){let S=w[M];if(Array.isArray(S))for(let I=0,R=S.length;I<R;I++)h(S[I],M,I,_);else h(S,M,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,w,_){if(u(v,T,w,_)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){let R=x[I],L=b(R,!0);f(R,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function f(v,T,w){typeof v=="number"||typeof v=="boolean"?T[w]=v:v.isMatrix3?(T[w]=v.elements[0],T[w+1]=v.elements[1],T[w+2]=v.elements[2],T[w+3]=0,T[w+4]=v.elements[3],T[w+5]=v.elements[4],T[w+6]=v.elements[5],T[w+7]=0,T[w+8]=v.elements[6],T[w+9]=v.elements[7],T[w+10]=v.elements[8],T[w+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-w),w):v.toArray(T,w)}function u(v,T,w,_){let M=v.value,x=T+"_"+w;if(Array.isArray(M)){_[x]===void 0&&(_[x]=[]);let S=_[x],I=!1;for(let R=0;R<M.length;R++)d(M[R],S,R)===!0&&(I=!0);return I}return d(M,_,x)}function d(v,T,w){if(T[w]===void 0)return typeof v=="number"||typeof v=="boolean"?T[w]=v:ArrayBuffer.isView(v)?T[w]=v.slice():T[w]=v.clone(),!0;{let _=T[w];if(typeof v=="number"||typeof v=="boolean"){if(_!==v)return T[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(_.equals(v)===!1)return _.copy(v),!0}}return!1}function m(v){let T=v.uniforms,w=0,_=16;for(let x=0,S=T.length;x<S;x++){let I=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,L=I.length;R<L;R++){let F=I[R],D=Array.isArray(F.value)?F.value:[F.value],k=Array.isArray(T[x])||Array.isArray(F.value),G=w;for(let H=0,Q=D.length;H<Q;H++){let W=D[H],Z=b(W,k),ge=w%_,xe=ge%Z.boundary,Xe=ge+xe;w+=xe,Xe!==0&&_-Xe<Z.storage&&(w+=_-Xe),H===0&&(G=w),w+=Z.storage}let Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((w-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let M=w%_;return M>0&&(w+=_-M),v.__size=w,v.__cache={},this}function b(v,T){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Se("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(v){let T=v.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var X4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function Y4(){return $n===null&&($n=new jn(X4,16,16,Oi,Bn),$n.name="DFG_LUT",$n.minFilter=ft,$n.magFilter=ft,$n.wrapS=mn,$n.wrapT=mn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var I1=class{constructor(e={}){let{canvas:t=m0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=nn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let b=d,p=new Set([jo,qo,Wo]),g=new Set([nn,kn,or,ds,Vo,Ho]),v=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,M=null,x=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,F=null,D=null,k=null,G=null;this._outputColorSpace=bt;let Y=0,H=0,Q=null,W=-1,Z=null,ge=new Ke,xe=new Ke,Xe=null,J=new _e(0),de=0,ve=t.width,Re=t.height,pe=1,Be=null,Tt=null,Ie=new Ke(0,0,ve,Re),nt=new Ke(0,0,ve,Re),pt=!1,Ye=new Di,Ot=new To,_t=!1,xn=!1,mt=new De,Rn=new N,zt=new Ke,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bn=!1;function vn(){return Q===null?pe:1}let U=n;function yn(A,P){return t.getContext(A,P)}let gt,xt,re,It,Pe,Fe,E,y,B,$,K,ie,ae,j,X,se,be,C,q,ee,ne,le,he;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ue,!1),U===null){let P="webgl2";if(U=yn(P,A),U===null)throw yn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(A){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ce("WebGLRenderer: "+A.message),A}function Le(){gt=new rm(U),gt.init(),ne=new G4(U,gt),xt=new Y3(U,gt,e,ne),re=new O4(U,gt),xt.reversedDepthBuffer&&u&&re.buffers.depth.setReversed(!0),D=U.createFramebuffer(),k=U.createFramebuffer(),G=U.createFramebuffer(),It=new cm(U),Pe=new S4,Fe=new z4(U,gt,re,Pe,xt,ne,It),E=new sm(R),y=new o2(U),le=new j3(U,y),B=new am(U,y,It,le),$=new hm(U,B,y,le,It),C=new lm(U,xt,Fe),X=new J3(Pe),K=new w4(R,E,gt,xt,le,X),ie=new q4(R,Pe),ae=new E4,j=new D4(gt),be=new q3(R,E,re,$,m,c),se=new B4(R,$,xt),he=new j4(U,It,xt,re),q=new X3(U,gt,It),ee=new om(U,gt,It),It.programs=K.programs,R.capabilities=xt,R.extensions=gt,R.properties=Pe,R.renderLists=ae,R.shadowMap=se,R.state=re,R.info=It}b!==nn&&(I=new fm(b,t.width,t.height,o,s,r));let te=new Ul(R,U);this.xr=te,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=gt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=gt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A===void 0||A===pe||(pe=A,this.setSize(ve,Re,!1))},this.getSize=function(A){return A.set(ve,Re)},this.setSize=function(A,P,V=!0){if(te.isPresenting){Se("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=A,Re=P,t.width=Math.floor(A*pe),t.height=Math.floor(P*pe),V===!0&&(t.style.width=A+"px",t.style.height=P+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,P)},this.getDrawingBufferSize=function(A){return A.set(ve*pe,Re*pe).floor()},this.setDrawingBufferSize=function(A,P,V){ve=A,Re=P,pe=V,t.width=Math.floor(A*V),t.height=Math.floor(P*V),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,P)},this.setEffects=function(A){if(b===nn){Ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let P=0;P<A.length;P++)if(A[P].isOutputPass===!0){Se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ge)},this.getViewport=function(A){return A.copy(Ie)},this.setViewport=function(A,P,V,O){A.isVector4?Ie.set(A.x,A.y,A.z,A.w):Ie.set(A,P,V,O),re.viewport(ge.copy(Ie).multiplyScalar(vn()).round())},this.getScissor=function(A){return A.copy(nt)},this.setScissor=function(A,P,V,O){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,P,V,O),re.scissor(xe.copy(nt).multiplyScalar(vn()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(A){re.setScissorTest(pt=A)},this.setOpaqueSort=function(A){Be=A},this.setTransparentSort=function(A){Tt=A},this.getClearColor=function(A){return A.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(A=!0,P=!0,V=!0){let O=0;if(A){let z=!1;if(Q!==null){let oe=Q.texture.format;z=p.has(oe)}if(z){let oe=Q.texture.type,ye=g.has(oe),ce=be.getClearColor(),me=be.getClearAlpha(),Ee=ce.r,Ue=ce.g,Je=ce.b;ye?(v[0]=Ee,v[1]=Ue,v[2]=Je,v[3]=me,U.clearBufferuiv(U.COLOR,0,v)):(T[0]=Ee,T[1]=Ue,T[2]=Je,T[3]=me,U.clearBufferiv(U.COLOR,0,T))}else O|=U.COLOR_BUFFER_BIT}P&&(O|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&U.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),I!==null&&I.dispose(),be.dispose(),ae.dispose(),j.dispose(),Fe.dispose(),Pe.dispose(),E.dispose(),$.dispose(),B.dispose(),le.dispose(),he.dispose(),K.dispose(),te.dispose(),te.removeEventListener("sessionstart",Ih),te.removeEventListener("sessionend",Ph),Wi.stop()};function Oe(A){A.preventDefault(),Ur("WebGLRenderer: Context Lost."),L=!0}function we(){Ur("WebGLRenderer: Context Restored."),L=!1;let A=It.autoReset,P=se.enabled,V=se.autoUpdate,O=se.needsUpdate,z=se.type;Le(),It.autoReset=A,se.enabled=P,se.autoUpdate=V,se.needsUpdate=O,se.type=z}function ue(A){Ce("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ge(A){let P=A.target;P.removeEventListener("dispose",Ge),Et(P)}function Et(A){Cn(A),Pe.remove(A)}function Cn(A){let P=Pe.get(A).programs;P!==void 0&&(P.forEach(function(V){K.releaseProgram(V)}),(A.isShaderMaterial||A.isNodeMaterial)&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,P,V,O,z,oe){P===null&&(P=fn);let ye=z.isMesh&&z.matrixWorld.determinantAffine()<0,ce=Yf(A,P,V,O,z);re.setMaterial(O,ye);let me=V.index,Ee=1;if(O.wireframe===!0){if(me=B.getWireframeAttribute(V),me===void 0)return;Ee=2}let Ue=V.drawRange,Je=V.attributes.position,Me=Ue.start*Ee,qe=(Ue.start+Ue.count)*Ee;oe!==null&&(Me=Math.max(Me,oe.start*Ee),qe=Math.min(qe,(oe.start+oe.count)*Ee)),me!==null?(Me=Math.max(Me,0),qe=Math.min(qe,me.count)):Je!=null&&(Me=Math.max(Me,0),qe=Math.min(qe,Je.count));let Mt=qe-Me;if(Mt<0||Mt===1/0)return;le.setup(z,O,ce,V,me);let ct,rt=q;if(me!==null&&(ct=y.get(me),rt=ee,rt.setIndex(ct)),z.isMesh)O.wireframe===!0?(re.setLineWidth(O.wireframeLinewidth*vn()),rt.setMode(U.LINES)):rt.setMode(U.TRIANGLES);else if(z.isLine){let Gt=O.linewidth;Gt===void 0&&(Gt=1),re.setLineWidth(Gt*vn()),z.isLineSegments?rt.setMode(U.LINES):z.isLineLoop?rt.setMode(U.LINE_LOOP):rt.setMode(U.LINE_STRIP)}else z.isPoints?rt.setMode(U.POINTS):z.isSprite&&rt.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))rt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Gt=z._multiDrawStarts,Ae=z._multiDrawCounts,Yt=z._multiDrawCount,$e=me?y.get(me).bytesPerElement:1,qi=Pe.get(O).currentProgram.getUniforms();for(let Vt=0;Vt<Yt;Vt++)qi.setValue(U,"_gl_DrawID",Vt),rt.render(Gt[Vt]/$e,Ae[Vt])}else if(z.isInstancedMesh)rt.renderInstances(Me,Mt,z.count);else if(V.isInstancedBufferGeometry){let Gt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ae=Math.min(V.instanceCount,Gt);rt.renderInstances(Me,Mt,Ae)}else rt.render(Me,Mt)};function Ch(A,P,V,O){F!==null&&A.isNodeMaterial&&F.setObject(O,A),_t===!0&&X.setState(A,V,!1),A.transparent===!0&&A.side===ht&&A.forceSinglePass===!1?(A.side=kt,A.needsUpdate=!0,xr(A,P,O),A.side=wn,A.needsUpdate=!0,xr(A,P,O),A.side=ht):xr(A,P,O)}this.compile=function(A,P,V=null){V===null&&(V=A),F!==null&&F.renderStart(A,P,V),M=j.get(V),M.init(P),S.push(M),V.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),A!==V&&A.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),xn=this.localClippingEnabled,_t=X.init(this.clippingPlanes,xn),_t===!0&&X.setGlobalState(this.clippingPlanes,P),F!==null&&se.render(M.state.shadowsArray,V,P);let O=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let oe=z.material;if(oe)if(Array.isArray(oe))for(let ye=0;ye<oe.length;ye++){let ce=oe[ye];Ch(ce,V,P,z),O.add(ce)}else Ch(oe,V,P,z),O.add(oe)}),M=S.pop(),F!==null&&F.renderEnd(),O},this.compileAsync=function(A,P,V=null){let O=this.compile(A,P,V);return new Promise(z=>{function oe(){if(O.forEach(function(ye){let me=Pe.get(ye).currentProgram;(me===void 0||me.isReady())&&O.delete(ye)}),O.size===0){z(A);return}setTimeout(oe,10)}gt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let sc=null;function jf(A){sc&&sc(A)}function Ih(){Wi.stop()}function Ph(){Wi.start()}let Wi=new j0;Wi.setAnimationLoop(jf),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(A){sc=A,te.setAnimationLoop(A),A===null?Wi.stop():Wi.start()},te.addEventListener("sessionstart",Ih),te.addEventListener("sessionend",Ph),this.render=function(A,P){if(P!==void 0&&P.isCamera!==!0){Ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(A,P);let V=te.enabled===!0&&te.isPresenting===!0,O=I!==null&&(Q===null||V)&&I.begin(R,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(P),P=te.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,P,Q),M=j.get(A,S.length),M.init(P),M.state.textureUnits=Fe.getTextureUnits(),S.push(M),mt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Ot.setFromArrayCamera(P):Ye.setFromProjectionMatrix(mt,_n,P.reversedDepth),xn=this.localClippingEnabled,_t=X.init(this.clippingPlanes,xn),_=ae.get(A,x.length),_.init(),x.push(_),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let ye=R.xr.getDepthSensingMesh();ye!==null&&rc(ye,P,-1/0,R.sortObjects)}rc(A,P,0,R.sortObjects),_.finish(),F!==null&&F.updateLights(M.state.lightsArray),R.sortObjects===!0&&_.sort(Be,Tt),bn=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,bn&&be.addToRenderList(_,A),this.info.autoReset===!0&&this.info.reset(),_t===!0&&X.beginShadows();let z=M.state.shadowsArray;if(se.render(z,A,P),_t===!0&&X.endShadows(),(O&&I.hasRenderPass())===!1){let ye=_.opaque,ce=_.transmissive;if(M.setupLights(),P.isArrayCamera){let me=P.cameras;if(ce.length>0)for(let Ee=0,Ue=me.length;Ee<Ue;Ee++){let Je=me[Ee];Dh(ye,ce,A,Je)}bn&&be.render(A);for(let Ee=0,Ue=me.length;Ee<Ue;Ee++){let Je=me[Ee];Lh(_,A,Je,Je.viewport)}}else ce.length>0&&Dh(ye,ce,A,P),bn&&be.render(A),Lh(_,A,P)}Q!==null&&H===0&&(Fe.updateMultisampleRenderTarget(Q),Fe.updateRenderTargetMipmap(Q)),O&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,P),le.resetDefaultState(),W=-1,Z=null,S.pop(),S.length>0?(M=S[S.length-1],Fe.setTextureUnits(M.state.textureUnits),_t===!0&&X.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?_=x[x.length-1]:_=null,F!==null&&F.renderEnd()};function rc(A,P,V,O){if(A.visible===!1)return;if(A.layers.test(P.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(P);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let ye=P.isArrayCamera?Ot:Ye;if(!A.frustumCulled||A.intersectsFrustum(ye)){O&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(mt);let ce=$.update(A),me=A.material;me.visible&&_.push(A,ce,me,V,zt.z,null,P)}}else if(A.isMesh||A.isLine||A.isPoints){let ye=P.isArrayCamera?Ot:Ye;if(!A.frustumCulled||A.intersectsFrustum(ye)){let ce=$.update(A),me=A.material;if(O&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),zt.copy(ce.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(mt)),Array.isArray(me)){let Ee=ce.groups;for(let Ue=0,Je=Ee.length;Ue<Je;Ue++){let Me=Ee[Ue],qe=me[Me.materialIndex];qe&&qe.visible&&_.push(A,ce,qe,V,zt.z,Me,P)}}else me.visible&&_.push(A,ce,me,V,zt.z,null,P)}}}let oe=A.children;for(let ye=0,ce=oe.length;ye<ce;ye++)rc(oe[ye],P,V,O)}function Lh(A,P,V,O){let{opaque:z,transmissive:oe,transparent:ye}=A;M.setupLightsView(V),_t===!0&&X.setGlobalState(R.clippingPlanes,V),O&&re.viewport(ge.copy(O)),z.length>0&&La(z,P,V),oe.length>0&&La(oe,P,V),ye.length>0&&La(ye,P,V),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Dh(A,P,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[O.id]===void 0){let Me=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[O.id]=new Zt(1,1,{generateMipmaps:!0,type:Me?Bn:nn,minFilter:ln,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}let oe=M.state.transmissionRenderTarget[O.id],ye=O.viewport||ge;oe.setSize(ye.z*R.transmissionResolutionScale,ye.w*R.transmissionResolutionScale);let ce=R.getRenderTarget(),me=R.getActiveCubeFace(),Ee=R.getActiveMipmapLevel();R.setRenderTarget(oe),R.getClearColor(J),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),bn&&be.render(V);let Ue=R.toneMapping;R.toneMapping=Kn;let Je=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),M.setupLightsView(O),_t===!0&&X.setGlobalState(R.clippingPlanes,O),La(A,V,O),Fe.updateMultisampleRenderTarget(oe),Fe.updateRenderTargetMipmap(oe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let qe=0,Mt=P.length;qe<Mt;qe++){let ct=P[qe],{object:rt,geometry:Gt,material:Ae,group:Yt}=ct;if(Ae.side===ht&&rt.layers.test(O.layers)){let $e=Ae.side;Ae.side=kt,Ae.needsUpdate=!0,Uh(rt,V,O,Gt,Ae,Yt),Ae.side=$e,Ae.needsUpdate=!0,Me=!0}}Me===!0&&(Fe.updateMultisampleRenderTarget(oe),Fe.updateRenderTargetMipmap(oe))}R.setRenderTarget(ce,me,Ee),R.setClearColor(J,de),Je!==void 0&&(O.viewport=Je),R.toneMapping=Ue}function La(A,P,V){let O=P.isScene===!0?P.overrideMaterial:null;for(let z=0,oe=A.length;z<oe;z++){let ye=A[z],{object:ce,geometry:me,group:Ee}=ye,Ue=ye.material;Ue.allowOverride===!0&&O!==null&&(Ue=O),ce.layers.test(V.layers)&&Uh(ce,P,V,me,Ue,Ee)}}function Uh(A,P,V,O,z,oe){F!==null&&z.isNodeMaterial&&F.setObject(A,z),A.onBeforeRender(R,P,V,O,z,oe),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(R,P,V,O,A,oe),z.transparent===!0&&z.side===ht&&z.forceSinglePass===!1?(z.side=kt,z.needsUpdate=!0,R.renderBufferDirect(V,P,O,z,A,oe),z.side=wn,z.needsUpdate=!0,R.renderBufferDirect(V,P,O,z,A,oe),z.side=ht):R.renderBufferDirect(V,P,O,z,A,oe),A.onAfterRender(R,P,V,O,z,oe)}function Nh(A){let P=0;for(let V of A)V.texture!==null&&P++;return P}function xr(A,P,V){P.isScene!==!0&&(P=fn);let O=Pe.get(A),z=M.state.lights,oe=M.state.shadowsArray,ye=z.state.version,ce=K.getParameters(A,z.state,oe,P,V,M.state.lightProbeGridArray),me=K.getProgramCacheKey(ce),Ee=O.programs;O.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;let Ue=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;O.envMap=E.get(A.envMap||O.environment,Ue),O.envMapRotation=O.environment!==null&&A.envMap===null?P.environmentRotation:A.envMapRotation,Ee===void 0&&(A.addEventListener("dispose",Ge),Ee=new Map,O.programs=Ee,O.programVariants=new Map);let Je=Ee.get(me);if(Je!==void 0){if(O.currentProgram===Je&&O.lightsStateVersion===ye)return kh(A,ce),Je}else ce.uniforms=K.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,V,ce),A.onBeforeCompile(ce,R),Je=K.acquireProgram(ce,me),Ee.set(me,Je),O.uniforms=ce.uniforms;let Me=O.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Me.clippingPlanes=X.uniform),kh(A,ce),O.needsLights=Kf(A),O.lightsStateVersion=ye,O.needsLights&&(Me.ambientLightColor.value=z.state.ambient,Me.sunLights.value=z.state.sun,Me.sunLightShadows.value=z.state.sunShadow,Me.directionalLights.value=z.state.directional,Me.directionalLightShadows.value=z.state.directionalShadow,Me.spotLights.value=z.state.spot,Me.spotLightShadows.value=z.state.spotShadow,Me.rectAreaLights.value=z.state.rectArea,Me.ltc_1.value=z.state.rectAreaLTC1,Me.ltc_2.value=z.state.rectAreaLTC2,Me.pointLights.value=z.state.point,Me.pointLightShadows.value=z.state.pointShadow,Me.hemisphereLights.value=z.state.hemi,Me.sunShadowMatrix.value=z.state.sunShadowMatrix,Me.sunShadowCascade.value=z.state.sunShadowCascade,Me.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Me.spotLightMatrix.value=z.state.spotLightMatrix,Me.spotLightMap.value=z.state.spotLightMap,Me.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=Nh(M.state.lightProbeGridArray),O.currentProgram=Je,O.uniformsList=null,Je}function Xf(A,P,V,O,z){let oe=Pe.get(A),ye=oe.currentProgram.id+","+O+","+z,ce=oe.programVariants.get(ye);return ce===void 0?(ce=xr(A,P,V),oe.programVariants.set(ye,ce)):(oe.currentProgram=ce,oe.uniformsList=null,oe.outputColorSpace=O,oe.toneMapping=z),ce}function Fh(A){if(A.uniformsList===null){let P=A.currentProgram.getUniforms();A.uniformsList=lr.seqWithValue(P.seq,A.uniforms)}return A.uniformsList}function kh(A,P){let V=Pe.get(A);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function Yf(A,P,V,O,z){P.isScene!==!0&&(P=fn),Fe.resetTextureUnits();let oe=P.fog,ye=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,ce=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:He.workingColorSpace,me=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ee=E.get(O.envMap||ye,me),Ue=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Je=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Me=!!V.morphAttributes.position,qe=!!V.morphAttributes.normal,Mt=!!V.morphAttributes.color,ct=Kn;O.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ct=R.toneMapping);let rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Gt=rt!==void 0?rt.length:0,Ae=Pe.get(O),Yt=M.state.lights;if(_t===!0&&(xn===!0||A!==Z)){let ut=A===Z&&O.id===W;X.setState(O,A,ut)}let $e=!1,qi=!1;O.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Yt.state.version||z.isBatchedMesh&&Ae.batching===!1||!z.isBatchedMesh&&Ae.batching===!0||z.isBatchedMesh&&Ae.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ae.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ae.instancing===!1||!z.isInstancedMesh&&Ae.instancing===!0||z.isSkinnedMesh&&Ae.skinning===!1||!z.isSkinnedMesh&&Ae.skinning===!0||z.isInstancedMesh&&Ae.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ae.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ae.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ae.instancingMorph===!1&&z.morphTexture!==null||Ae.envMap!==Ee||O.fog===!0&&Ae.fog!==oe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==X.numPlanes||Ae.numIntersection!==X.numIntersection)||Ae.vertexAlphas!==Ue||Ae.vertexTangents!==Je||Ae.morphTargets!==Me||Ae.morphNormals!==qe||Ae.morphColors!==Mt||Ae.morphTargetsCount!==Gt||Ae.numLightProbeGrids!==Nh(M.state.lightProbeGridArray)?$e=!0:(Ae.outputColorSpace!==ce||Ae.toneMapping!==ct)&&(qi=!0):($e=!0,Ae.__version=O.version);let Vt=Ae.currentProgram;($e===!0||qi===!0)&&(Vt=qi===!0?Xf(O,P,z,ce,ct):xr(O,P,z),F&&O.isNodeMaterial&&F.onUpdateProgram(O,Vt,Ae));let Da=!1,Si=!1,ji=!1,Qe=Vt.getUniforms(),Nt=Ae.uniforms;if(re.useProgram(Vt.program)&&(Da=!0,Si=!0,ji=!0),O.id!==W&&(W=O.id,Si=!0),Da||Z!==A){re.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Qe.setValue(U,"projectionMatrix",A.projectionMatrix),Qe.setValue(U,"viewMatrix",A.matrixWorldInverse);let Pt=Qe.map.cameraPosition;Pt!==void 0&&Pt.setValue(U,Rn.setFromMatrixPosition(A.matrixWorld)),xt.logarithmicDepthBuffer&&Qe.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Qe.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,Si=!0,ji=!0)}if(Ae.needsLights&&(Yt.state.sunShadowMap.length>0&&Qe.setValue(U,"sunShadowMap",Yt.state.sunShadowMap,Fe),Yt.state.directionalShadowMap.length>0&&Qe.setValue(U,"directionalShadowMap",Yt.state.directionalShadowMap,Fe),Yt.state.spotShadowMap.length>0&&Qe.setValue(U,"spotShadowMap",Yt.state.spotShadowMap,Fe),Yt.state.pointShadowMap.length>0&&Qe.setValue(U,"pointShadowMap",Yt.state.pointShadowMap,Fe)),z.isSkinnedMesh){Qe.setOptional(U,z,"bindMatrix"),Qe.setOptional(U,z,"bindMatrixInverse");let ut=z.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),Qe.setValue(U,"boneTexture",ut.boneTexture,Fe))}z.isBatchedMesh&&(Qe.setOptional(U,z,"batchingTexture"),Qe.setValue(U,"batchingTexture",z._matricesTexture,Fe),Qe.setOptional(U,z,"batchingIdTexture"),Qe.setValue(U,"batchingIdTexture",z._indirectTexture,Fe),Qe.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&Qe.setValue(U,"batchingColorTexture",z._colorsTexture,Fe));let In=V.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&C.update(z,V,Vt),(Si||Ae.receiveShadow!==z.receiveShadow)&&(Ae.receiveShadow=z.receiveShadow,Qe.setValue(U,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(Nt.envMapIntensity.value=P.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=Y4()),Si){if(Qe.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&Jf(Nt,ji),oe&&O.fog===!0&&ie.refreshFogUniforms(Nt,oe),ie.refreshMaterialUniforms(Nt,O,pe,Re,M.state.transmissionRenderTarget[A.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let ut=w,Pt=0;for(let zn of M.state.lightProbeGridArray)zn.texture!==null&&(ut.textures[Pt]=zn.texture,ut.min[Pt]=zn.boundingBox.min,ut.max[Pt]=zn.boundingBox.max,ut.resolution[Pt]=zn.resolution,ut.intensity[Pt]=zn.intensity,Pt++);for(let zn in ut)ut[zn].length=Pt;Nt.probesSH.value=ut.textures,Nt.probesMin.value=ut.min,Nt.probesMax.value=ut.max,Nt.probesResolution.value=ut.resolution,Nt.probesIntensity.value=ut.intensity}lr.upload(U,Fh(Ae),Nt,Fe)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(lr.upload(U,Fh(Ae),Nt,Fe),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Qe.setValue(U,"center",z.center),Qe.setValue(U,"modelViewMatrix",z.modelViewMatrix),Qe.setValue(U,"normalMatrix",z.normalMatrix),Qe.setValue(U,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let ut=O.uniformsGroups;for(let Pt=0,zn=ut.length;Pt<zn;Pt++){let Oh=ut[Pt];he.update(Oh,Vt),he.bind(Oh,Vt)}}return Vt}function Jf(A,P){A.ambientLightColor.needsUpdate=P,A.sunLights.needsUpdate=P,A.sunLightShadows.needsUpdate=P,A.directionalLights.needsUpdate=P,A.directionalLightShadows.needsUpdate=P,A.pointLights.needsUpdate=P,A.pointLightShadows.needsUpdate=P,A.spotLights.needsUpdate=P,A.spotLightShadows.needsUpdate=P,A.rectAreaLights.needsUpdate=P,A.hemisphereLights.needsUpdate=P}function Kf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,P,V){let O=Pe.get(A);O.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Pe.get(A.texture).__webglTexture=P,Pe.get(A.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,P){let V=Pe.get(A);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(A,P=0,V=0){Q=A,Y=P,H=V;let O=null,z=!1,oe=!1;if(A){let ce=Pe.get(A);if(ce.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(U.FRAMEBUFFER,ce.__webglFramebuffer),ge.copy(A.viewport),xe.copy(A.scissor),Xe=A.scissorTest,re.viewport(ge),re.scissor(xe),re.setScissorTest(Xe),W=-1;return}else if(ce.__webglFramebuffer===void 0)Fe.setupRenderTarget(A);else if(ce.__hasExternalTextures)Fe.rebindTextures(A,Pe.get(A.texture).__webglTexture,Pe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ue=A.depthTexture;if(ce.__boundDepthTexture!==Ue){if(Ue!==null&&Pe.has(Ue)&&(A.width!==Ue.image.width||A.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(A)}}let me=A.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(oe=!0);let Ee=Pe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ee[P])?O=Ee[P][V]:O=Ee[P],z=!0):A.samples>0&&Fe.useMultisampledRTT(A)===!1?O=Pe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ee)?O=Ee[V]:O=Ee,ge.copy(A.viewport),xe.copy(A.scissor),Xe=A.scissorTest}else ge.copy(Ie).multiplyScalar(pe).round(),xe.copy(nt).multiplyScalar(pe).round(),Xe=pt;if(V!==0&&(O=D),re.bindFramebuffer(U.FRAMEBUFFER,O)&&re.drawBuffers(A,O),re.viewport(ge),re.scissor(xe),re.setScissorTest(Xe),z){let ce=Pe.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+P,ce.__webglTexture,V)}else if(oe){let ce=P;for(let me=0;me<A.textures.length;me++){let Ee=Pe.get(A.textures[me]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+me,Ee.__webglTexture,V,ce)}}else if(A!==null&&V!==0){let ce=Pe.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ce.__webglTexture,V)}W=-1};function Bh(A){let P=Pe.get(A);return(P.__readFormat!==A.format||P.__readType!==A.type)&&(P.__readFormat=A.format,P.__readType=A.type,P.__formatReadable=xt.textureFormatReadable(A.format),P.__typeReadable=xt.textureTypeReadable(A.type)),P}this.readRenderTargetPixels=function(A,P,V,O,z,oe,ye,ce=0){if(!(A&&A.isWebGLRenderTarget)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(me=me[ye]),Array.isArray(me)&&(me=me[0]),me){let Ee=re.getBoundFramebuffer(U.READ_FRAMEBUFFER);re.bindFramebuffer(U.READ_FRAMEBUFFER,me);try{let Ue=A.textures[ce],Je=Ue.format,Me=Ue.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ce);let qe=Bh(Ue);if(qe.__formatReadable===!1){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=A.width-O&&V>=0&&V<=A.height-z&&U.readPixels(P,V,O,z,ne.convert(Je),ne.convert(Me),oe)}finally{re.bindFramebuffer(U.READ_FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(A,P,V,O,z,oe,ye,ce=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(me=me[ye]),Array.isArray(me)&&(me=me[0]),me)if(P>=0&&P<=A.width-O&&V>=0&&V<=A.height-z){let Ee=re.getBoundFramebuffer(U.READ_FRAMEBUFFER);re.bindFramebuffer(U.READ_FRAMEBUFFER,me);let Ue=A.textures[ce],Je=Ue.format,Me=Ue.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ce);let qe=Bh(Ue);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Mt),U.bufferData(U.PIXEL_PACK_BUFFER,oe.byteLength,U.STREAM_READ),U.readPixels(P,V,O,z,ne.convert(Je),ne.convert(Me),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(U.READ_FRAMEBUFFER,Ee);let ct=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await x0(U,ct,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Mt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,oe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Mt),U.deleteSync(ct),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,P=null,V=0){let O=Math.pow(2,-V),z=Math.floor(A.image.width*O),oe=Math.floor(A.image.height*O),ye=P!==null?P.x:0,ce=P!==null?P.y:0;Fe.setTexture2D(A,0),re.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,ye,ce,z,oe),re.unbindTexture()},this.copyTextureToTexture=function(A,P,V=null,O=null,z=0,oe=0){let ye,ce,me,Ee,Ue,Je,Me,qe,Mt,ct=A.isCompressedTexture?A.mipmaps[oe]:A.image;if(V!==null)ye=V.max.x-V.min.x,ce=V.max.y-V.min.y,me=V.isBox3?V.max.z-V.min.z:1,Ee=V.min.x,Ue=V.min.y,Je=V.isBox3?V.min.z:0;else{let Qe=Math.pow(2,-z);ye=Math.floor(A.width*Qe),ce=Math.floor(A.height*Qe),A.isDataArrayTexture?me=ct.depth:A.isData3DTexture?me=Math.floor(ct.depth*Qe):me=1,Ee=0,Ue=0,Je=0}O!==null?(Me=O.x,qe=O.y,Mt=O.z):(Me=0,qe=0,Mt=0);let rt=ne.convert(P.format),Gt=ne.convert(P.type),Ae;P.isData3DTexture?(Fe.setTexture3D(P,0),Ae=U.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Fe.setTexture2DArray(P,0),Ae=U.TEXTURE_2D_ARRAY):(Fe.setTexture2D(P,0),Ae=U.TEXTURE_2D),re.activeTexture(U.TEXTURE0),re.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,P.flipY),re.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),re.pixelStorei(U.UNPACK_ALIGNMENT,P.unpackAlignment);let Yt=re.getParameter(U.UNPACK_ROW_LENGTH),$e=re.getParameter(U.UNPACK_IMAGE_HEIGHT),qi=re.getParameter(U.UNPACK_SKIP_PIXELS),Vt=re.getParameter(U.UNPACK_SKIP_ROWS),Da=re.getParameter(U.UNPACK_SKIP_IMAGES);re.pixelStorei(U.UNPACK_ROW_LENGTH,ct.width),re.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ct.height),re.pixelStorei(U.UNPACK_SKIP_PIXELS,Ee),re.pixelStorei(U.UNPACK_SKIP_ROWS,Ue),re.pixelStorei(U.UNPACK_SKIP_IMAGES,Je);let Si=A.isDataArrayTexture||A.isData3DTexture,ji=P.isDataArrayTexture||P.isData3DTexture;if(A.isDepthTexture){let Qe=Pe.get(A),Nt=Pe.get(P),In=Pe.get(Qe.__renderTarget),ut=Pe.get(Nt.__renderTarget);re.bindFramebuffer(U.READ_FRAMEBUFFER,In.__webglFramebuffer),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Pt=0;Pt<me;Pt++)Si&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(A).__webglTexture,z,Je+Pt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(P).__webglTexture,oe,Mt+Pt)),U.blitFramebuffer(Ee,Ue,Ee+ye,Ue+ce,Me,qe,Me+ye,qe+ce,U.DEPTH_BUFFER_BIT,U.NEAREST);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||A.isRenderTargetTexture||Pe.has(A)){let Qe=Pe.get(A),Nt=Pe.get(P);re.bindFramebuffer(U.READ_FRAMEBUFFER,k),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let In=0;In<me;In++)Si?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qe.__webglTexture,z,Je+In):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qe.__webglTexture,z),ji?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nt.__webglTexture,oe,Mt+In):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Nt.__webglTexture,oe),z!==0?U.blitFramebuffer(Ee,Ue,Ee+ye,Ue+ce,Me,qe,Me+ye,qe+ce,U.COLOR_BUFFER_BIT,U.NEAREST):ji?U.copyTexSubImage3D(Ae,oe,Me,qe,Mt+In,Ee,Ue,ye,ce):U.copyTexSubImage2D(Ae,oe,Me,qe,Ee,Ue,ye,ce);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ji?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ae,oe,Me,qe,Mt,ye,ce,me,rt,Gt,ct.data):P.isCompressedArrayTexture?U.compressedTexSubImage3D(Ae,oe,Me,qe,Mt,ct.width,ct.height,me,rt,ct.data):U.texSubImage3D(Ae,oe,Me,qe,Mt,ye,ce,me,rt,Gt,ct):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,oe,Me,qe,ye,ce,rt,Gt,ct.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,oe,Me,qe,ct.width,ct.height,rt,ct.data):U.texSubImage2D(U.TEXTURE_2D,oe,Me,qe,ye,ce,rt,Gt,ct);re.pixelStorei(U.UNPACK_ROW_LENGTH,Yt),re.pixelStorei(U.UNPACK_IMAGE_HEIGHT,$e),re.pixelStorei(U.UNPACK_SKIP_PIXELS,qi),re.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),re.pixelStorei(U.UNPACK_SKIP_IMAGES,Da),oe===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&U.generateMipmap(Ae),re.unbindTexture()},this.initRenderTarget=function(A){Pe.get(A).__webglFramebuffer===void 0&&Fe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Fe.setTextureCube(A,0):A.isData3DTexture?Fe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Fe.setTexture2DArray(A,0):Fe.setTexture2D(A,0),re.unbindTexture()},this.resetState=function(){Y=0,H=0,Q=null,re.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}};var J4=["h+rWPspfcj88K2C++GzXPnH0cT+Tul6+zsDWPqLXcT8ihGK+dU3XPjhscT8x82C+/ZfWPqdTcT/BnGS+5SnXPgvmcD904mK+/HjWPgTRcD/vk2a+qVnXvmNsdz+JLEO+nmDXvhNDdj9lakW+dArXvlwEdz8OKUe+szbXvkHcdT83UUm+MHXXvmQleD9qH0W+m9XWvtyddj8yGku+7iHXvqxzdT/5G02+5CvXvtXBdz/bJ0m+Iq/Wvisxdj8E7E6+5xLXvt0CdT8JulC++ejWvupedz+yKE2+Qp/Wvmq2dT/LjlK+9AfXvlaHdD/QKVS+e6PWvib0dj/5E1G+vavWviMsdT+3+lW+yTHXvogIdD9+eFe+q4XWvmxzdj8i0FS+Z4jXvrUPeD90W0++sPfWvryXdD9LLVm+zzDXvj19cz+Jk1q+OL/WvmjYdT9VPVi+Ez7Xvlaqdz88cFO++AbXvjb9cz/aPly+7xjXvh3ucj9Lgl2+YCjXvsosdT/VSlu+SxrXvj4odz/qX1e+ZwnXvjBlcz/5MF++ZurWvtFfcj9gK2C+xFXXvk+CdD/0RF6+sF3Xvp99dj8D0lq+e/HWvpjUcj+T8GG+wsDWvqfXcT88hGK+3HDXvtHfcz8JJmG+3MLWvmpOcj+OamS++ZfWvqhTcT/QnGS+k2XXvkxMcz8T6WO+UprWvojNcT+IqWa++3jWvgTRcD/vk2a+BkLXvjbIcj+deGa+x4jWvitMcT8OwWi+5lbWvh5JcD/vf2i+VyrXvuFIcj/lzWi+NWfWvjzHcD/l02q+x0bWviq0bz+nd2q+4i7XvuTFcT9v7Wq+YCXXvgtBcT/+D22+rFnXPmRsdz+OLEO+nmDXPhNDdj90akW+dArXPl0Edz8TKUe+tDbXPkHcdT8yUUm+MnXXPmQleD9qH0W+mdXWPtyddj8tGku+9SHXPqxzdT/vG02+5SvXPtXBdz/QJ0m+Kq/WPigxdj/0606+/BLXPtkCdT/luVC++ejWPupedz+nKE2+aZ/WPmO2dT+ijlK+HgjXPk+HdD+YKVS+faPWPiL0dj/lE1G+aYjXPrQPeD95W0++AazWPhgsdT95+lW+5jHXPnkIdD9BeFe+r4XWPgZzdj+y0lS+vvfWPq+XdD8TLVm+FTHXPjN9cz9Lk1q+ar/WPl7YdT8YPVi+Ez7XPlOqdz8ncFO+RhrXPjoodz/0X1e+IQfXPir9cz+sPly+QRnXPhbucj8dgl2+ZyjXPsEsdT+3Slu+oAnXPiZlcz/LMF++h+rWPspfcj88K2C+y1XXPkaCdD/QRF6+tV3XPpp9dj/00Vq+kvHWPpDUcj9v8GG+zsDWPqLXcT8ihGK+6XDXPsvfcz/qJWG+28LWPmROcj+DamS+/ZfWPqdTcT/BnGS+lWXXPkhMcz/56GO+VJrWPobNcT9+qWa+/HjWPgTRcD/vk2a+BkLXPjTIcj+YeGa+xojWPihMcT8YwWi+7FbWPh1JcD8DgGi+UyrXPt5Icj/azWi+OGfWPjrHcD/q02q+00bWPiG0bz/Gd2q+4i7XPuLFcT9q7Wq+LGPWPkIycD9B6Wy+XiXXPgpBcT8DEG2+eJXWPtqEbz9f5m6+lWrWPkoMbz/leWy+zCHXPlOtcD8DO2++m87WPmu+bj9l0HC+7KDWPnZNbj90d26+SlXXPkP5bz/LJnG+MvTWPjXqbT+YnnK+VLfWPqGAbT/+Y3C+1Q/XPg0UbT9aNXS+Ib7WPviybD9BL3K+6y/XPoNBbD8xkXW+sOjWPj3saz9q1XO+CSvXPud6az9l6Ha+Mx3XPj4waz8nb3W+Zk/XPiHFaj/BYXi+j3PXPp6Caj90Ine+ZurWvtFfcj9gK2C+4GzXvnj0cT+sul6+wsDWvqfXcT88hGK+aU3Xvj5scT9B82C++ZfWvqhTcT/QnGS+3inXvg3mcD954mK++3jWvgTRcD/vk2a+QQDXviNgcD+DpmS+5lbWvh5JcD/vf2i+RuLWvp7Wbz8OaWa+x0bWviq0bz+nd2q+ddLWvrlBbz+TO2i+iWrWvlgMbz/BeWy+c9DWvmSabj9VIWq+56DWvoNNbj9Gd26+JtLWvhTdbT9+GGy+VbfWvqeAbT/vY3C+qdvWvmYVbT8dF26+hr7WvgKzbD9VL3K+u3vXvkZ0bT8Y3Gm+9ffWvrZQbD8sDnC+iunWvlHsaz+Y1XO+LnrXvp2vbD/B5Gu+xDHXvhqVaz8Y+3G+RhvXvhMwaz/ab3W+PYXXvmjlaj9a4nO+p3LXvpCCaj9BI3e+p3LXvpCCaj9BI3e+p03Xvh/Faj9GY3i+RhvXvhMwaz/ab3W+BijXvvV6az+Y6na+iunWvlHsaz+Y1XO+EDDXvoNBbD/vkHW+hr7WvgKzbD9VL3K+ARDXvhMUbT8nNXS+VbfWvqeAbT/vY3C+LvTWvj3qbT9vnnK+56DWvoNNbj9Gd26+k87Wvna+bj9B0HC+iWrWvlgMbz/BeWy+cpXWvuaEbz9G5m6+J2PWvkgycD8s6Wy+RlXXvkr5bz+xJnG+zCHXvlitcD/5Om++QQDXPiJgcD+TpmS+7FbWPh1JcD8DgGi+SuLWPpzWbz8iaWa+00bWPiG0bz/Gd2q+MnrXPqavbD8n5Wu+1HvXPkZ0bT+D3Gm+gNLWPrBBbz+sO2i+lWrWPkoMbz/leWy+htDWPlqabj+TIWq+7KDWPnZNbj90d26+PNLWPg3dbT+8GGy+VLfWPqGAbT/+Y3C+r9vWPmgVbT9QF26+Ib7WPviybD9BL3K+pvfWPrRQbD8iDnC+sOjWPj3saz9q1XO+/DDXPgiVaz/Q+nG+Mx3XPj4waz8nb3W+5oXXPp3laj9f4nO+j3PXPp6Caj90Ine+","gYNw8/AaDpfD0AY4l4OD9TMcwZbm1Lo6QoO59iIbN5XF2vM7lIL0+IwYu34IAeoR63mf47ca9H5RAEoQ+3lG4EwWynwfHHkEHH9E+0MOdnlx3eAUOnyeHpgD0n769FcNm3id2vgUZnwAHtECxH6S8KgIu3cE1uQQqn1UGEEAx36l7gb9k3gv2WESuH7SDWP08W1GQCrzVn+d9TT4h3oK5EAYmXzUBUrjFm67Ptzt1n9gAhf6B3xA7XkZGnqlDMHbTHDKMQrcG393DTL5gXxt8+gavnetGz7cOG69IMPHzH3nFjv6anyF9S4cynTDJsXcJn0qGvn5v3y79h8bs3FqMKreGX21GOf0bH32+IsY7m5pNQHdWnwgGpnwCn6n+AsVG21hMx7VvXtwGrHszn588x0MmWqlM3/PkWgMNavMRYEJAeoRFYag47YaDIFRAEsQBYZH4EsWNoMdHHsE5IBD+0MOiYZx3d4UxoOfHpgDLoH49FQNZIef2vMUmoMAHtECPIGM8KMIQ4gJ1uIQVoJQGEEADJJBQC3zOYGk7gf9bYct2WASSIHIDV/0qoCa9Tn4eYUF5D0YZoPPBUzj6pG6Ptrtso/GMQjcKYBVAhr6+YND7XsZ5IWkDMbb5IBwDTz5gINy8+8aQYipGz7cx5G5IMPHM4LnFkX6loOG9TEcNYvCJsjc2oIqGv35QYO79iAbTI5sMK/e54K1GOj0k4L1+IoYEpFpNQLdpoMeGpjw9oGl+AoV5JJfMx7VQ4RvGrDsMoF68x4MaJWmM37PuYT7EAnib5cMNavMsIbSCCXYyYD78aMBGJhcKmzCVIiSCtfTVoC79+/7W5sBHW+2GYs/DyfONIDb/JP5LZBmEOvDd4AT+uj2H5EiFE7D1YCj8j/63onaD1jRAYMU5dIFS4Me+5bj04m00ZAQgHxs8+oa8Gi/0AU4aXyC9TAcPmnk1Lk6vny69iEbyWrG2vI7bH31+I0YJ21y3tI5Cn6l+A0VVm8Z3+U1zn568yAMSHLM388vN3/78aQBmHaf4+cmqn+69/D7BnrE6OAey3/Q/I/51Xqy6GwbiH/6+eX2XGuz2347Anm14JcbNH/P8qf6Imsa1JQ2rHRD1bke+HwS5VYG/G3lyFsj+3U70aMQ+3U90aIQoXzI+k7j+XwU5VQGJ3YLEHbRNH/S8qT6/W5mFJnDh3/7+eL23W9VEPrDy3/R/Iz56XQ3DynOqn+79+z7rHeRCtfTN3/88aABUHnTCCTYRnv8EAfipWQBHW+252dhKmzC2pJw3tI59oGk+AwVqpAY3+M1MoF58x8M4JQi1J02pZSz24A7uY3J388vyYD68aQBaYmb4+gmVoC69/L7+4XC6OUeNIDa/JX5LIW56Hkbd4AS+ur2AIfE4LEb1YCh8kH6Uosq1ZAeAYMS5dUF65HpyBIj1Imy0ZIQ","nmCNP9QoKD9iZo0/Yp8oP0OSjT/QDig/jZiNP8KFKD/nw40/uvQnP7DKjT8zbCg/jPWNP2jNJz+Cq8Y/9WZwPwxWxj8VA3A/uqDGP0zEbz+NRsY/6UdvP3P0xj+MLXA/S5PGPzUIbz8NN8Y/vYxuP1/rxj9zhW8/5IXGPzBMbj/xKcY/491tPwngxj+CyG4/LXfGP7eabT/WHMY/Ci9tP7vUxj+iC24/d2jGPy3pbD8EAcY/lGlsP2nExj95V20/SDLHPyKJbj9yTsY/Yi9sPzLlxT8vpGs/D7TGP1GjbD8kKcc/0sZtP240xj+GdWs/Ss7FPzDXaj/hm8Y/H/VrP2Uaxz/LDm0/aR7GP4yjaj9jt8U/QgpqP6mDxj/tRms/pgvHP8VWbD9sCMY/kdFpPz2ZxT+iRmk/j27GP9Zvaj996cU/Yg9pPxh7xT8Cg2g/dVnGP9CYaT+OysU/VU1oP69gxT850Gc/tDnGPzTYaD8+rsU/lZxnP0VGxT9xHWc//BnGP5gXaD/3kcU/5utmP7spxT86eGY/1/vFPwFpZz+x3cU/WrpmP35UuT/1ZnA/9Km5PxUDcD9GX7k/TMRvP3O5uT/pR28/jQu5P4wtcD+1bLk/NQhvP/PIuT+9jG4/oRS5P3OFbz8cerk/MExuPw/WuT/j3W0/9x+5P4LIbj/TiLk/ppptPyrjuT8KL20/RSu5P6ILbj+4zbg/IoluP4mXuT8t6Ww//P65P5RpbD+XO7k/eVdtP46xuT9iL2w/zhq6Py+kaz/xS7k/UaNsP9zWuD/Sxm0/m+W4P8sObT+Sy7k/hnVrP7Yxuj8w12o/H2S5Px/1az+P4bk/jKNqP51Iuj9CCmo/V3y5P+1Gaz9a9Lg/xVZsP5T3uT+R0Wk/w2a6P6JGaT9xkbk/1m9qP4MWuj9zD2k/6IS6PwKDaD+Lprk/0JhpP3I1uj9VTWg/UZ+6PznQZz9Mxrk/NNhoP8JRuj+VnGc/u7m6P3EdZz8E5rk/mBdoPwluuj/m62Y/Rda6Pzp4Zj8pBLo/AWlnP9uJuj+7R2Y/TyK6P1q6Zj+1pbo/kKNlP9Dyuj8C02U/eT26PzwXZj8ix7o/9N5kPywOuz+NDWU/m1i6Px10ZT+O6Lo/aRpkP4kpuz8XSGQ/bAe7PwBxYz9BRbs/D5xjP0omuz+Xx2I/AmG7PwfwYj8DRLs/CDpiPy9uuz9ZTmI/u2G7P2msYT9je7s/rKxhP2Kf8j/UKCg/npnyP2KfKD+9bfI/0A4oP3Nn8j/ChSg/GTzyP7r0Jz9QNfI/M2woP3QK8j9ozSc/GAbyP/lKKD/Y2PE/BaYnP+nW8T/QKSg/7Z3xP0+RJz8fnvE/ZhMoPwtj8T+JfCc/XmXxP/z8Jz/dCvE/BHAnP4QP8T9t5yc/t7LwP29jJz+qufA/3dEnPy1a8D88Zyc/KxTxP9VeKD98YfA/xcsnP6MB8D/5aic/pcDwPzpAKD9OCfA/rMUnPyWw7z+UhSc/3LrvPyTVJz+eXu8/MKAnP52ExD+srGE/RZ7EP2msYT/RkcQ/WU5iP/27xD8IOmI//p7EPwfwYj+22cQ/l8diP7+6xD8PnGM/lPjEPwBxYz931sQ/F0hkP3IXxT9pGmQ/1PHEP40NZT/eOMU/9N5kPzANxT8C02U/S1rFP5CjZT8ldsU/u0dmP2WnxT8ddGU/h8LFPzwXZj/o+Y0/+UooPygnjj8Fpic/ICmOP9ApKD8LYo4/T5EnP1s/jz86QCg/1euOP9VeKD/hYY4/ZhMoP/Wcjj+JfCc/opqOP/z8Jz8j9Y4/BHAnP3zwjj9t5yc/SU2PP29jJz9WRo8/3dEnP9Oljz88Zyc/hJ6PP8XLJz9d/o8/+WonP7L2jz+sxSc/40+QP5SFJz8kRZA/JNUnP2KhkD8woCc/","NTQ2ADU0NgA1NjQANTY0ADU2NAA1NjQANTY0AB0eDAAdHgABHR4AAR0eAAEdHgwAHR4AAR0eAAEdHgABHR4AAR0eAAEdHgABHR4AAR0eAAEdHgABHh0AAR4dAAEeHQABHR4AAR4dAAEeHQABHh0AAR4dAAEeHR8AHh0fAB4dAAEeHQABHh0fAB4dHwAeHR8AHh0AAR4dHwAeHx0AHh0fAB4fHQAeHx0AHh8dAB4fHQAeHx0AHh8dAB4fHQAeHwABHh8dAB8eAAEfHgABHx4dAB8eAAE0NSMANDUAATQ1AAE0NQABNDUjADQ1AAE0NQABNDUAATQ1AAE0NQABNDUAATQ1AAE0NQABNDUAATQ1AAE1NAABNTQAATU0AAE1NAABNTQAATU0AAE1NAABNTQAATU0NgA1NDYANTQAATU0NgA1NDYANTQ2ADU0AAE1NDYANTY0ADU0NgA1NjQANTY0ADU2NAA1NjQANTY0ADU2NAA1NjQANTYAATU2NAA2NQABNjUAATY1NAA2NQABNjUAATY1AAE2NQABNjUAATY1AAE2NQABNjUAATY1AAE2NQABNgACATYAAgE2AAIBNgACATYAAgE2AAIBNgACATYAAgEeHR8AHh0fAB4fHQAeHx0AHh8dAB4fHQAeHx0AHh8dAB4fAAEfHgABHx4AAR8eAAEfHgABHx4AAR8eAAEfHgABHx4AAR8eAAEfAAIBHx4AAR8eAAEfAAIBHx4AAR8AAgEfAAIBHwACAR8AAgEfAAIBHwACAR8AAgEfAAIBHwACAR8AAgEfAAIBHwACAR8eAAEfHgABHx4AAR8eAAEfHgABHx4AAR8eAAEfHgABHx4AATU2NAA1NgABNjUAATY1AAE2NQABNjUAATY1AAE2NQABNjUAATY1AAE2NQABNjUAATY1AAE2AAIBNjUAATYAAgE2AAIBNgACATYAAgE2AAIB","3PJbP7wovD3IgEg9AAAAANrkWT/pmOg9kYAQPQAAAADU+1M/gGgAPr+gPj0AAAAA2pZZP8BIwD3mAGY9AAAAAMNeQz/fjF4+oMCfPAAAAADC6UE/4FRfPsggyDwAAAAAq3grP6cWpj6+AL47AAAAAPZndj+fgJ48lYCUPAAAAAD/5X4/jQCNOwAAAAAAAAAA9Cd0P76APT0AAAAAAAAAAPvJej+nwKY8AAAAAAAAAADwlG8/qsApPbrguTwAAAAA3oxdP4nMCT4AAAAAAAAAAPS1cz/EoEQ9AAAAAAAAAADltGQ/2ljaPQAAAAAAAAAAwbNAP/0wfT4AAAAAAAAAAMTpQz/wWHA+AAAAAAAAAADBUEE/+7x6PgAAAAAAAAAAnVUdP8ZUxT4AAAAAAAAAAJlHGT/OcM0+AAAAAAAAAACRARE/3vzdPgAAAAAAAAAAhEMEP/d49z4AAAAAAAAAAI2gDD/nvuY+AAAAAAAAAACO5Q0/5DTkPgAAAAAAAAAAskUyP5t0mz4AAAAAAAAAAKSpIz+5rLg+AAAAAAAAAACz8DI/mh6aPgAAAAAAAAAAqOwnP7AmsD4AAAAAAAAAAIHXAD/+UP4+AAAAAAAAAADCfEE/9bh0PquAqjsAAAAA0VFRP67QLT7OgE48AAAAALz4Oz+IDog+AAAAAAAAAACiTyI/u2C7PgAAAAAAAAAA2VNZP4vQCj7+AH48AAAAANzzWz+8ILw9yIBIPQAAAADOFk4/vxw/PomACDwAAAAAvqc9P4WwhD4AAAAAAAAAAN2TXD+QkI89jNCLPQAAAADU+1M/gGgAPr+gPj0AAAAA2w5bP+YQ5j2D8AI9AAAAAMzSSz+snCw+kGAQPQAAAADDXkM/34xePqDAnzwAAAAA2fFYP8GQwD3wwG89AAAAALT0Mz+RjpA+8QBxPAAAAACreCs/pxamPr4AvjsAAAAAvmE+P+jYZz71APU8AAAAAJhnGD/N9sw+j4COOwAAAACKAwo/7PjrPgAAAAAAAAAAnWEdP756vj7ZQFg8AAAAAIi+Bz/xgvA+AAAAAAAAAACboBo/y77KPgAAAAAAAAAAhv4FP/Ku8T6VAJU7AAAAAKxiLD+nOqc+AAAAAAAAAAD2Z3Y/n4CePJWAlDwAAAAA/+V+P40AjTsAAAAAAAAAAPQndD++gD09AAAAAAAAAAD7yXo/p8CmPAAAAAAAAAAA8JRvP6rAKT264Lk8AAAAAN6MXT+JzAk+AAAAAAAAAAD0tXM/xKBEPQAAAAAAAAAA5bRkP9pY2j0AAAAAAAAAAMG0QD/9LH0+AAAAAAAAAADE60M/8FBwPgAAAAAAAAAAwVBBP/u8ej4AAAAAAAAAAJ1YHT/GTsU+AAAAAAAAAACZShk/zmrNPgAAAAAAAAAAkQMRP9743T4AAAAAAAAAALJFMj+bdJs+AAAAAAAAAACEPgQ/+IL3PgAAAAAAAAAAjaAMP+e+5j4AAAAAAAAAAI74DT/kDuQ+AAAAAAAAAACkpyM/ubC4PgAAAAAAAAAAs+wyP5ommj4AAAAAAAAAAKjpJz+wLLA+AAAAAAAAAACB1wA//lD+PgAAAAAAAAAAolAiP7teuz4AAAAAAAAAAMJ5QT/1wHQ+qwCrOwAAAADRTlE/rtwtPs+ATjwAAAAAvPY7P4gSiD4AAAAAAAAAANlTWT+L1Ao+/sB9PAAAAADc8ls/vCi8PciASD0AAAAAzhZOP78gPz6IQAg8AAAAAL6mPT+FsoQ+AAAAAAAAAADdk1w/kJiPPYzIiz0AAAAA1PtTP4BoAD6/oD49AAAAANsPWz/mEOY9g+ACPQAAAADM0ks/rJwsPpBgED0AAAAAw15DP9+MXj6gwJ88AAAAANnxWD/BkMA98MBvPQAAAAC09TM/kYyQPvEAcTwAAAAAq3grP6cWpj6+AL47AAAAAL5iPj/o1Gc+9QD1PAAAAACYZxg/zfjMPo4AjjsAAAAAigEKP+z86z4AAAAAAAAAAJ1iHT++eL4+2UBYPAAAAACIvwc/8YDwPgAAAAAAAAAAm6MaP8u4yj4AAAAAAAAAAIb+BT/yrvE+lQCVOwAAAACvtC4/o5aiPgAAAAAAAAAArGIsP6c6pz4AAAAAAAAAANAgUD+/fD8+AAAAAAAAAADIRkg/3+RePgAAAAAAAAAAzgJOP8j0Rz4AAAAAAAAAAOuTaj+rYKs9AAAAAAAAAADp5mg/uci4PQAAAAAAAAAA3kheP4fcBj4AAAAAAAAAAPrjeT/EgMM8AAAAAAAAAAD9ZX0/p4AmPAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAADc81s/vCC8PciASD0AAAAA2uNZP+mY6D2RkBA9AAAAANT7Uz+AaAA+v6A+PQAAAADalVk/wEjAPeYQZj0AAAAAw15DP9+MXj6gwJ88AAAAAMLpQT/gUF8+yEDIPAAAAACreCs/pxamPr4AvjsAAAAAmKAXP8xOzD6OAA48AAAAAIoDCj/s+Os+AAAAAAAAAACQkBA/397ePgAAAAAAAAAAm6AaP8u+yj4AAAAAAAAAAK7/LT+kAKQ+AAAAAAAAAADIREg/3+xePgAAAAAAAAAAzalMP81YTT4AAAAAAAAAAOnlaD+50Lg9AAAAAAAAAADo6Gc/wbjAPQAAAAAAAAAA/WV9P6eAJjwAAAAAAAAAAP05fT+ygDE8AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAA5GBkP9343D0AAAAAAAAAAP/Vfj+VAJU7AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAA+GF4P/TA8zwAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAP1lfT+ngCY8AAAAAAAAAAD643k/xIDDPAAAAAAAAAAA6eVoP7nQuD0AAAAAAAAAAOuSaj+raKs9AAAAAAAAAADIREg/3+xePgAAAAAAAAAA0B5QP8CEPz4AAAAAAAAAAK+zLj+jmKI+AAAAAAAAAADeR14/h+AGPgAAAAAAAAAAzgFOP8j4Rz4AAAAAAAAAAJigFz/MUMw+jsANPAAAAACKAQo/7PzrPgAAAAAAAAAAkJEQP9/c3j4AAAAAAAAAAJujGj/LuMo+AAAAAAAAAAD4YXg/9MDzPAAAAAAAAAAA5GFkP93w3D0AAAAAAAAAAK4ALj+k/qM+AAAAAAAAAADIRkg/3+RePgAAAAAAAAAAzatMP81QTT4AAAAAAAAAAOnmaD+5yLg9AAAAAAAAAADo6mc/wajAPQAAAAAAAAAA/WV9P6eAJjwAAAAAAAAAAP05fT+ygDE8AAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAA/9V+P5UAlTsAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAA","3yzeLOAs4SzfLOAs4SzgLOIs4yzhLOIs4yziLOQs5SzmLOcs6CznLOYs5yzpLOUs5yzoLOos6yzqLOgs6SznLOws6izsLOcs6izrLO0s7iztLOss7CzqLO8s7SzvLOos7SzuLPAs8SzwLO4s7yztLPIs8CzyLO0s8CzxLPMs9CzzLPEs8izwLPUs8yz1LPAs8iz2LO8s8yz0LPcs+Cz3LPQs9SzzLPks9yz5LPMs9Sz6LPIs9izyLPos9yz4LPss/Cz7LPgs+Sz3LP0s+yz9LPcs+Sz+LPUs+iz1LP4s+yz8LP8sAC3/LPws/Sz7LAEt/ywBLfss/SwCLfks/iz5LAIt/ywALQMtBC0DLQAtAS3/LAUtAy0FLf8sAy0ELQYtBy0GLQQtBS0DLQgtBi0ILQMtBi0HLQktCi0JLQctCC0GLQstCS0LLQYtCS0KLQwtDS0MLQotCy0JLQ4tDC0OLQktDC0NLQ8tEC0PLQ0tDi0MLREtDy0RLQwtES0PLRItFC0TLRUtFS0WLRQtFy0VLRMtFi0VLRgtGC0ZLRYtFS0XLRotGi0YLRUtGS0YLRstGy0cLRktGC0aLR0tHS0bLRgtHC0bLR4tHi0fLRwtGy0dLSAtIC0eLRstIS0gLR0tHy0eLSItIi0jLR8tHi0gLSQtJC0iLR4tIy0iLSUtJS0mLSMtIi0kLSctJy0lLSItKC0kLSAtIC0hLSgtKS0nLSQtJC0oLSktJi0lLSotKi0rLSYtJS0nLSwtLC0qLSUtKy0qLS0tLS0uLSstKi0sLS8tLy0tLSotMC0sLSctJy0pLTAtLi0tLTEtMS0yLS4tLS0vLTMtMy0xLS0tMi0xLTQtNC01LTItMS0zLTYtNi00LTEtNS00LTctNy04LTUtNC02LTktOS03LTQtOC03LTotOi07LTgtNy05LTwtPC06LTctOy06LT0tPS0+LTstOi08LT8tPy09LTotPi09LUAtPS0/LUEtQS1ALT0tQi0+LUAtPi1CLUMtQC1BLUQtRS1DLUItQy1FLUYtQC1HLUItRy1ALUQtSC1GLUUtRi1ILUktSi1JLUgtSS1KLUstTC1LLUotSy1MLU0tTi1NLUwtTS1OLU8tUC1PLU4tTy1QLVEtVC1SLVMtUy1VLVQtVi1ULVUtVS1XLVYtWC1WLVctVy1ZLVgtWi1YLVktWS1bLVotWy1cLVotXC1bLV0tXS1eLVwtXi1dLV8tXy1gLV4tYC1fLWEtYS1iLWAtYi1hLWMtYy1kLWItZS1jLWEtZC1jLWYtZi1nLWQtYy1lLWgtaC1mLWMtZy1mLWktaS1qLWctai1pLWstay1sLWotbi1vLW0tby1uLXAtcS1vLXAtcS1wLXItcS1yLXMtcy1yLXQtcy10LXUtdS10LXYtdi13LXUtdy12LXgteC15LXcteS14LXotei0QLXktEC16LXstDy0QLXstey0SLQ8tfC17LXotEi17LX0tey18LX0tfi3jLOQsfi3kLH8tgC1+LX8tgS2ALX8tgC2BLYQthS2ELYEthC2FLYYthy2GLYUthi2HLYgtiS2ILYctii2DLYgtiC2JLYotgy2KLYItiy2KLYktii2LLYwtjC2CLYotjS2MLYstjC2NLY4tjy2OLY0tji2PLZAtkS2QLY8t"];function sf(i){if(i.attributes.position.count!==11486||i.index?.count!==62826)return i;function e(n,s){let r=n.array,a=r.constructor,o=Uint8Array.from(atob(J4[s]),h=>h.charCodeAt(0)),c=new a(o.buffer),l=new a(r.length+c.length);return l.set(r),l.set(c,r.length),new Ze(l,n.itemSize,n.normalized)}let t=["position","normal","uv","skinIndex","skinWeight"];for(let n=0;n<t.length;n++)i.setAttribute(t[n],e(i.attributes[t[n]],n));return i.setIndex(e(i.index,5)),i}var $9=new tn;var Nl={street14:{value:null},origin14:{value:new N},reflect14:{value:0},finish14:{value:null},finishReady:{value:0}};if(!document.getElementById("again27")||!document.getElementById("sector27")||!document.getElementById("wait27")){let i=document.createElement("div");i.id="wait27",i.hidden=!0,i.style.cssText="position:fixed;inset:0;z-index:11000;background:#081a22db;color:#e9fffc;text-align:center;padding-top:43vh;font:bold 17px Onest,Arial,sans-serif";let e=document.createElement("span"),t=document.createElement("button");e.id="sector27",e.setAttribute("role","status"),t.id="again27",t.type="button",t.hidden=!0,t.textContent="Qayta j\xFAklew",i.append(e,document.createElement("br"),t),document.getElementById("wait27")?.remove(),document.body.append(i)}var a7=document.getElementById("wait27"),o7=document.getElementById("sector27"),K4=document.getElementById("again27");K4.onclick=()=>location.reload();var rf=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var v=new Uint8Array(g.length),T=0;T<g.length;++T){var w=g.charCodeAt(T);v[T]=w>96?w-97:w>64?w-39:w+4}for(var _=0,T=0;T<g.length;++T)v[_++]=v[T]<60?n[v[T]]:(v[T]-60)*64+v[++T];return v.buffer.slice(0,_)}function c(g,v,T,w,_,M,x){var S=g.exports.sbrk,I=w+3&-4,R=S(I*_),L=S(M.length),F=new Uint8Array(g.exports.memory.buffer);F.set(M,L);var D=v(R,w,_,L,M.length);if(D==0&&x&&x(R,I,_),T.set(F.subarray(R,R+w*_)),S(R-S(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(T){var w=T.data;v.pending-=w.count,v.requests[w.id][w.action](w.value),delete v.requests[w.id]},v}function m(g){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+c.toString()+p.toString(),T=new Blob([v],{type:"text/javascript"}),w=URL.createObjectURL(T),_=f.length;_<g;++_)f[_]=d(w);for(var _=g;_<f.length;++_)f[_].object.postMessage({});f.length=g,URL.revokeObjectURL(w)}function b(g,v,T,w,_){for(var M=f[0],x=1;x<f.length;++x)f[x].pending<M.pending&&(M=f[x]);return new Promise(function(S,I){var R=new Uint8Array(T),L=++u;M.pending+=g,M.requests[L]={resolve:S,reject:I},M.object.postMessage({id:L,count:g,size:v,source:R,mode:w,filter:_},[R.buffer])})}function p(g){var v=g.data;self.ready.then(function(T){if(!v.id)return self.close();try{var w=new Uint8Array(v.count*v.size);c(T,T.exports[v.mode],w,v.count,v.size,v.source,T.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:w},[w.buffer])}catch(_){self.postMessage({id:v.id,count:v.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(g){m(g)},decodeVertexBuffer:function(g,v,T,w,_){c(r,r.exports.meshopt_decodeVertexBuffer,g,v,T,w,r.exports[l[_]])},decodeIndexBuffer:function(g,v,T,w){c(r,r.exports.meshopt_decodeIndexBuffer,g,v,T,w)},decodeIndexSequence:function(g,v,T,w){c(r,r.exports.meshopt_decodeIndexSequence,g,v,T,w)},decodeGltfBuffer:function(g,v,T,w,_,M){c(r,r.exports[h[_]],g,v,T,w,r.exports[l[M]])},decodeGltfBufferAsync:function(g,v,T,w,_){return f.length>0?b(g,v,T,h[w],l[_]):a.then(function(){var M=new Uint8Array(g*v);return c(r,r.exports[h[w]],M,g,v,T,r.exports[l[_]]),M})}}})();var of=24.72;var cf=Math.atan2(9.48,46.84),m7=-141.96+of*Math.cos(cf),g7=197.39-of*Math.sin(cf);var lf=[["w1297147854",[127.807,-225.592,161.562,-186.408],[[15,25,33,187,160,112,5],[17,28,36,207,177,124,5],[15,25,32,184,157,110,5],[14,23,29,168,144,101,5],[17,27,35,201,172,121,5],[15,24,31,179,153,107,5],[14,23,30,171,147,103,5],[14,22,30,189,162,113,5],[17,30,39,208,178,125,0],[16,28,37,196,168,118,0],[17,29,38,203,173,122,0],[18,30,40,212,182,128,0],[17,28,38,201,172,120,0],[17,29,39,206,176,124,0],[17,30,40,211,181,127,0],[16,28,38,199,170,120,0],[16,27,36,191,163,115,0],[16,28,36,193,165,116,0],[18,31,41,218,186,131,0]]],["w168289084",[-703.944,645.895,-645.466,712.355],[[23,28,41,189,188,184,5],[25,31,45,208,207,202,5],[21,26,38,175,174,170,5],[24,30,44,202,201,196,5],[21,26,37,173,172,168,5],[24,29,43,198,197,192,5],[20,26,37,190,189,185,5],[25,32,48,202,201,196,0],[25,33,48,203,202,197,0],[26,33,49,207,206,201,0],[25,33,49,206,205,200,0],[24,32,47,198,197,192,0],[25,32,47,199,198,193,0],[24,31,46,194,193,188,0],[24,31,45,191,190,186,0],[24,31,47,196,195,191,0],[27,35,52,219,218,212,0],[26,34,51,213,212,207,0]]],["w300611877",[356.768,-329.122,385.882,-309.318],[[19,35,67,189,188,184,5],[21,38,74,208,207,202,5],[18,33,64,180,179,175,5],[18,32,62,175,174,170,5],[19,34,67,188,187,182,5],[18,33,65,182,181,177,5],[17,31,60,169,168,164,5],[20,37,72,202,201,196,5],[17,31,61,190,189,185,5],[24,41,79,208,207,202,0],[23,40,77,203,202,197,0],[22,39,74,196,195,190,0],[23,39,75,198,197,192,0],[24,42,81,213,212,207,0],[24,41,78,206,205,201,0],[23,39,76,200,199,194,0],[23,40,78,205,204,199,0],[23,40,76,201,200,195,0],[24,40,78,205,204,200,0],[22,38,73,193,192,187,0],[22,38,74,195,194,189,0],[22,39,75,197,197,192,0],[25,43,83,219,218,212,0]]],["w300615865",[-145.212,-1553.541,-123.309,-1516.919],[[53,80,126,201,201,198,5],[58,88,138,220,220,217,5],[51,77,121,193,193,190,5],[52,79,125,199,199,196,5],[48,73,115,183,183,180,5],[46,70,110,175,175,173,5],[50,76,119,190,190,187,5],[52,79,124,198,198,195,5],[46,72,113,201,201,199,5],[58,88,137,206,206,203,0],[60,91,142,213,213,210,0],[60,92,143,215,215,212,0],[58,89,138,207,207,205,0],[60,91,141,212,212,209,0],[61,93,145,218,218,215,0],[59,91,141,212,212,209,0],[58,88,138,207,207,204,0],[61,94,145,218,218,215,0],[59,89,139,209,209,206,0],[61,94,146,219,219,216,0],[60,92,142,214,214,211,0],[62,94,146,220,220,217,0],[61,92,144,216,216,213,0],[61,92,143,215,215,212,0],[59,90,139,209,209,206,0],[61,93,144,217,217,214,0],[59,90,140,210,210,207,0],[58,89,139,208,208,205,0],[62,95,148,222,222,219,0],[63,96,149,224,224,221,0],[59,90,141,211,211,208,0],[63,96,150,225,225,222,0],[63,97,150,226,226,222,0],[63,95,148,222,222,219,0],[65,99,154,231,231,228,0]]],["w300615868",[91.098,-1602.092,112.412,-1561.419],[[18,22,26,194,182,161,5],[19,23,27,202,191,168,5],[21,25,30,223,210,185,5],[20,24,29,214,202,178,5],[17,20,24,200,189,166,5],[17,20,25,204,192,169,5],[23,25,31,213,201,177,0],[23,26,32,219,206,181,0],[23,26,31,215,203,179,0],[24,26,32,221,208,183,0],[24,27,32,223,210,185,0],[22,25,31,211,198,175,0],[24,27,33,227,213,188,0],[25,28,34,234,221,195,0]]],["w365566188",[14.238,-1750.012,77.842,-1721.018],[[9,23,60,194,183,161,5],[10,26,69,223,210,185,5],[9,23,62,200,188,166,5],[9,24,63,204,192,169,5],[10,25,67,216,204,180,5],[10,25,66,214,201,177,5],[9,21,57,204,192,169,5],[10,27,69,210,198,175,0],[10,28,71,216,204,180,0],[10,27,71,215,203,179,0],[10,27,70,213,200,177,0],[10,28,72,219,206,182,0],[10,28,73,222,209,184,0],[10,29,73,223,210,185,0],[11,30,77,234,221,195,0]]],["w365567703",[-2622.011,576.579,-2605.199,618.571],[[20,35,48,181,155,108,5],[23,40,55,207,177,124,5],[21,36,49,185,159,111,5],[20,33,44,189,162,113,5],[23,40,56,195,167,117,0],[24,41,56,198,169,119,0],[23,41,56,197,168,118,0],[24,41,57,200,171,120,0],[25,43,59,208,178,125,0],[25,43,60,210,179,126,0],[25,44,60,211,181,127,0],[24,42,57,201,172,121,0],[24,42,58,203,174,122,0],[25,42,59,206,176,124,0],[26,45,62,218,186,131,0]]],["w365567717",[-950.782,-861.902,-899.788,-803.047],[[112,124,140,187,186,182,5],[124,138,156,208,207,202,5],[113,125,142,189,188,184,5],[108,121,136,182,181,176,5],[107,119,135,180,179,174,5],[112,124,141,188,187,182,5],[108,120,136,181,180,176,5],[112,125,141,188,187,183,5],[101,113,128,190,189,185,5],[134,148,167,210,209,204,0],[130,144,162,204,203,198,0],[130,144,163,205,204,199,0],[134,149,168,211,210,205,0],[126,140,158,199,198,193,0],[127,140,159,200,199,194,0],[135,150,169,213,212,207,0],[132,146,165,207,206,202,0],[128,142,160,201,200,196,0],[126,139,157,198,197,192,0],[128,141,160,201,200,195,0],[131,146,165,207,206,201,0],[129,143,162,203,202,197,0],[131,146,164,207,206,201,0],[130,145,163,205,204,199,0],[129,143,161,203,202,197,0],[131,145,164,206,205,200,0],[125,138,156,196,195,191,0],[125,139,157,197,196,192,0],[127,141,159,200,199,194,0],[136,150,170,214,213,207,0],[129,142,161,202,201,197,0],[132,147,166,208,207,202,0],[133,147,166,209,208,203,0],[127,141,160,201,200,195,0],[133,148,167,210,209,204,0],[128,142,161,202,201,196,0],[124,138,156,196,195,190,0],[126,139,158,198,197,192,0],[127,140,158,199,198,193,0],[131,145,163,206,205,200,0],[139,154,174,219,218,212,0]]],["w365597823",[-856.701,69.138,-824.518,128.681],[[32,54,90,179,153,107,5],[37,62,104,207,177,124,5],[32,54,91,181,155,108,5],[31,52,86,172,147,103,5],[29,49,83,165,141,99,5],[30,50,83,166,142,99,5],[33,56,94,187,160,112,5],[30,51,84,189,162,113,5],[39,64,107,201,172,121,0],[39,64,108,202,173,122,0],[40,65,110,206,176,124,0],[40,65,109,205,175,123,0],[40,66,110,207,177,124,0],[39,65,109,204,175,123,0],[38,62,105,197,168,118,0],[38,63,105,197,169,119,0],[38,63,106,199,170,119,0],[39,63,107,200,171,120,0],[39,65,108,203,174,122,0],[39,63,106,199,170,120,0],[38,62,104,195,167,117,0],[37,60,101,190,162,114,0],[37,61,102,192,164,115,0],[37,62,104,195,167,117,0],[37,61,103,193,165,116,0],[37,60,102,191,163,115,0],[41,67,113,212,181,127,0],[40,66,111,208,178,125,0],[40,66,112,209,179,126,0],[42,69,116,218,186,131,0]]],["w368465790",[1419.159,1664.689,1478.901,1717.341],[[23,39,65,154,153,148,5],[25,43,72,170,169,164,5],[23,39,66,155,155,150,5],[21,37,61,144,144,139,5],[23,40,67,158,157,152,5],[23,40,66,156,156,151,5],[20,35,59,155,154,150,5],[26,46,76,168,167,162,0],[27,46,77,170,169,164,0],[26,46,77,169,168,163,0],[26,46,75,166,165,160,0],[26,45,75,165,164,160,0],[26,45,74,164,163,158,0],[27,47,77,171,170,165,0],[25,43,72,159,158,153,0],[25,44,72,159,159,154,0],[25,45,74,163,162,158,0],[25,44,74,162,161,157,0],[25,44,73,161,160,155,0],[28,49,81,179,178,173,0]]],["w383701638",[-25.561,435.769,-6.909,460.191],[[35,51,72,182,179,158,5],[40,58,82,207,204,180,5],[36,53,74,187,185,163,5],[36,53,75,189,186,164,5],[32,46,68,189,187,165,5],[41,60,85,201,198,175,0],[40,58,83,196,193,170,0],[39,58,82,194,191,169,0],[42,61,87,206,203,179,0],[40,60,84,199,196,173,0],[40,59,84,198,195,173,0],[41,60,86,203,200,176,0],[39,58,83,195,192,170,0],[41,61,86,204,201,177,0],[40,59,83,197,194,171,0],[42,62,87,207,204,180,0],[42,62,88,208,205,181,0],[43,63,90,212,209,185,0],[40,60,85,201,198,175,0],[43,63,89,211,208,184,0],[41,61,87,205,202,178,0],[44,65,92,218,215,189,0]]],["w414550487",[-31.7,-2195.26,-10.159,-2164.16],[[6,12,23,176,165,143,5],[7,14,26,201,188,163,5],[6,12,22,171,160,138,5],[6,13,23,179,168,145,5],[6,11,21,184,172,149,5],[8,16,29,203,190,165,0],[7,16,28,197,184,160,0],[8,17,29,206,193,167,0],[8,16,28,198,186,161,0],[7,15,27,189,177,153,0],[7,16,27,192,180,156,0],[8,17,30,211,198,172,0]]],["w426782607",[-726.934,621.855,-684.625,658.645],[[8,9,12,182,181,177,5],[9,10,14,208,207,202,5],[8,9,13,190,189,184,5],[9,10,13,200,199,194,5],[7,8,11,164,163,159,5],[8,9,11,190,189,185,5],[9,10,16,202,201,197,0],[10,10,16,207,206,201,0],[9,10,15,195,194,190,0],[10,11,17,219,218,212,0]]],["w443173344",[-3960.71,1214.99,-3923.071,1252.279],[[12,18,23,201,201,198,5],[13,20,25,220,220,217,5],[11,17,22,190,190,188,5],[12,18,22,196,196,194,5],[11,17,21,186,186,183,5],[10,17,20,201,201,199,5],[13,20,26,213,213,210,0],[13,21,26,217,217,214,0],[13,20,25,209,209,206,0],[13,21,27,221,221,218,0],[12,19,25,203,203,200,0],[12,19,24,199,199,196,0],[12,20,25,207,207,204,0],[14,22,28,231,231,228,0]]],["w443348068",[-2435.952,651.749,-2428.448,663.772],[[93,97,133,199,183,175,5],[103,108,147,220,203,194,5],[86,90,122,183,169,161,5],[90,94,128,192,177,169,5],[84,89,121,201,186,177,5],[104,109,149,209,193,184,0],[105,110,150,211,194,186,0],[106,111,152,213,196,188,0],[106,112,153,214,198,189,0],[104,110,150,210,194,185,0],[106,111,151,212,196,187,0],[103,109,148,208,192,183,0],[104,110,149,209,193,185,0],[105,111,151,212,195,187,0],[107,112,153,215,198,189,0],[107,113,154,216,199,190,0],[109,114,156,219,202,193,0],[109,115,157,220,203,194,0],[110,116,158,222,204,195,0],[111,116,159,223,206,196,0],[110,116,159,222,205,196,0],[112,118,161,226,208,199,0],[112,118,160,225,208,198,0],[115,121,165,231,213,204,0]]],["w448255266",[-1024.631,-743.822,-995.448,-691.179],[[22,40,78,191,191,188,5],[25,46,90,220,220,217,5],[21,39,76,186,186,183,5],[20,38,74,201,201,199,5],[25,49,93,215,215,212,0],[25,50,94,217,217,214,0],[25,50,93,216,216,213,0],[26,50,95,220,220,217,0],[26,50,94,218,218,215,0],[24,48,90,208,208,205,0],[24,48,91,210,210,207,0],[25,49,92,213,213,210,0],[24,47,90,207,207,205,0],[24,47,89,206,206,203,0],[25,48,91,210,210,208,0],[23,44,84,194,194,191,0],[23,46,86,199,199,197,0],[24,46,87,201,201,199,0],[23,45,84,195,195,192,0],[24,47,88,204,204,201,0],[24,46,88,203,203,200,0],[23,46,87,201,201,198,0],[27,53,100,231,231,228,0],[21,38,75,183,183,181,5],[20,37,71,174,174,172,5],[23,41,81,198,198,195,5]]],["w449910744",[-2270.243,-55.593,-2237.538,-23.797],[[15,24,47,154,153,149,5],[17,26,52,170,169,164,5],[15,23,47,153,152,147,5],[15,23,46,150,149,145,5],[14,21,42,155,154,150,5],[17,28,54,165,164,159,0],[17,28,55,167,166,161,0],[17,28,56,169,168,163,0],[17,29,56,170,169,164,0],[16,27,53,161,160,155,0],[16,26,52,157,156,152,0],[16,27,54,163,162,157,0],[16,27,52,158,157,153,0],[16,26,51,155,154,150,0],[18,29,58,176,174,169,0],[18,30,59,179,178,173,0]]],["w458898096",[-179.812,655.488,-60.118,749.042],[[33,43,57,182,181,177,5],[38,49,65,208,207,202,5],[35,45,59,190,189,184,5],[32,41,55,175,174,170,5],[31,40,53,170,169,165,5],[35,45,60,192,191,186,5],[33,42,56,179,178,174,5],[34,44,58,186,185,181,5],[34,43,57,183,182,178,5],[33,43,56,180,180,175,5],[31,39,53,190,189,185,5],[40,51,68,203,202,198,0],[41,52,69,207,206,201,0],[39,50,66,198,197,192,0],[39,50,67,200,199,194,0],[40,52,69,206,205,200,0],[40,51,67,202,201,196,0],[40,52,68,205,204,199,0],[39,51,67,201,200,195,0],[38,49,65,195,194,189,0],[39,49,66,197,196,191,0],[39,49,65,195,195,190,0],[41,52,70,209,208,203,0],[41,53,70,210,209,204,0],[42,53,71,212,211,206,0],[42,54,71,214,212,207,0],[37,47,63,188,187,183,0],[37,48,63,189,188,184,0],[37,47,62,187,186,181,0],[38,49,64,193,192,187,0],[38,48,64,192,191,186,0],[36,47,62,186,185,180,0],[37,48,64,191,190,185,0],[43,55,73,219,218,212,0]]],["w459846429",[1058.862,1501.832,1083.439,1525.669],[[31,46,116,152,127,113,5],[34,51,128,168,140,125,5],[31,46,115,151,126,112,5],[30,44,111,146,121,108,5],[33,50,125,164,137,122,5],[28,41,105,154,128,114,5],[36,54,133,163,136,122,0],[36,54,134,164,137,123,0],[37,55,136,167,139,125,0],[37,55,137,168,140,125,0],[37,54,135,166,138,123,0],[36,54,135,165,138,123,0],[37,55,135,166,139,124,0],[35,53,130,160,133,119,0],[36,53,131,161,134,120,0],[36,53,133,163,136,121,0],[36,53,132,162,135,121,0],[39,58,144,177,147,132,0],[38,57,140,172,144,128,0]]],["w466937304",[-226.352,-199.461,-217.989,-192.478],[[23,32,40,134,134,130,5],[28,38,48,161,160,155,5],[23,32,41,136,135,131,5],[27,37,47,157,156,152,5],[24,33,42,140,139,135,5],[31,42,53,167,166,161,0],[30,41,52,163,162,157,0],[31,42,54,168,167,163,0],[31,43,54,170,169,164,0],[29,40,50,158,157,152,0],[30,40,51,160,159,155,0],[29,40,51,159,158,154,0],[30,41,51,161,160,156,0],[30,41,53,165,164,159,0],[29,40,51,170,169,164,5],[33,45,57,179,178,173,0]]],["w466939302",[-850.843,55.428,-833.728,64.052],[[15,26,44,200,188,166,5],[14,24,41,186,175,154,5],[15,25,42,192,181,159,5],[19,30,52,221,208,184,0]]],["w466939303",[-868.022,52.238,-834.687,67.202],[[14,24,41,186,175,154,5],[15,25,42,192,181,159,5],[15,26,44,200,188,166,5],[15,25,43,195,184,162,5]]],["w476922102",[2234.011,1671.861,2294.139,1734.829],[[63,115,216,175,150,105,5],[62,115,215,175,149,105,5],[74,136,255,207,177,124,5],[65,120,225,183,156,109,5],[65,119,223,181,155,108,5],[62,114,214,174,148,104,5],[67,123,231,187,160,112,5],[67,123,230,187,160,112,5],[64,118,222,180,154,108,5],[62,114,213,173,148,104,5],[58,106,199,180,154,107,5],[59,109,204,185,158,110,5],[76,140,235,200,172,120,0],[77,141,236,202,172,121,0],[78,144,241,206,176,124,0],[78,143,241,205,176,123,0],[78,143,240,205,175,123,0],[77,140,235,201,172,120,0],[74,136,228,195,167,117,0],[75,137,229,196,167,118,0],[77,141,237,202,173,121,0],[76,139,234,200,171,120,0],[76,139,233,199,170,119,0],[79,144,242,207,177,124,0],[76,140,234,200,171,120,0],[77,140,236,201,172,121,0],[75,137,230,196,168,118,0],[77,142,238,203,174,122,0],[79,144,241,206,176,124,0],[78,142,238,203,174,122,0],[77,142,237,203,173,122,0],[78,142,239,204,174,122,0],[78,143,239,204,175,123,0],[81,148,249,212,182,128,0],[75,138,231,197,169,118,0],[65,120,224,182,156,109,5],[60,110,206,167,143,100,5],[68,124,233,189,162,113,5],[62,114,215,174,149,104,5],[67,124,232,188,161,113,5],[68,125,235,191,163,114,5],[74,135,227,194,166,116,0],[74,136,227,194,166,116,0],[74,136,229,195,167,117,0],[71,130,218,186,159,112,0],[71,131,219,187,160,112,0],[72,131,220,188,161,113,0],[73,135,226,193,165,116,0],[73,134,226,193,165,116,0],[73,134,225,192,164,115,0]]],["w563782972",[-1073.462,-993.662,-1052.778,-964.108],[[55,101,207,192,192,189,5],[53,97,199,185,185,182,5],[63,116,237,220,220,217,5],[55,101,206,191,191,189,5],[54,99,202,188,188,185,5],[56,102,209,194,194,191,5],[51,95,194,201,201,199,5],[63,117,229,208,208,205,0],[61,113,222,201,201,199,0],[61,114,224,203,203,200,0],[63,117,230,209,209,206,0],[64,119,234,212,212,209,0],[62,116,227,206,206,203,0],[61,114,223,202,202,200,0],[62,114,224,203,203,200,0],[62,116,228,207,207,204,0],[61,113,223,202,202,199,0],[62,114,225,204,204,201,0],[65,120,236,214,214,211,0],[65,121,237,215,215,212,0],[65,121,238,216,216,213,0],[63,116,228,207,207,204,0],[66,123,241,219,219,216,0],[64,119,233,211,211,209,0],[65,120,235,213,213,210,0],[65,121,236,214,214,211,0],[66,123,240,218,218,215,0],[62,115,226,205,205,202,0],[66,122,240,218,218,215,0],[67,124,242,220,220,217,0],[60,111,218,198,198,195,0],[62,115,225,204,204,201,0],[60,112,219,199,199,196,0],[64,119,232,211,211,208,0],[60,112,220,199,199,197,0],[61,113,221,201,201,198,0],[68,126,248,225,225,222,0],[64,120,235,213,213,210,0],[68,127,249,226,226,223,0],[70,130,255,231,231,228,0]]],["w644681820",[-2535.66,174.299,-2525.649,192.611],[[19,34,49,190,190,187,5],[22,39,57,220,220,217,5],[18,32,46,201,201,199,5],[23,40,58,210,210,207,0],[23,41,59,214,214,211,0],[23,40,59,212,212,209,0],[23,41,60,216,216,213,0],[24,42,61,221,221,218,0],[24,42,60,218,218,216,0],[25,44,64,231,231,228,0]]],["w645381007",[-2458.251,206.39,-2425.91,232.28],[[22,38,49,177,165,143,5],[25,43,56,201,188,163,5],[22,37,49,175,164,142,5],[20,35,45,184,172,149,5],[25,45,58,195,182,158,0],[24,44,57,190,178,155,0],[25,46,59,198,185,161,0],[26,46,60,201,188,163,0],[25,45,57,193,180,156,0],[26,47,60,202,189,164,0],[25,44,57,191,179,155,0],[24,44,56,189,176,153,0],[27,49,63,211,198,172,0]]],["w690940797",[2388.371,1810.051,2520.328,1900.989],[[44,58,101,200,200,197,5],[48,64,111,220,220,217,5],[43,58,100,198,198,196,5],[40,54,94,186,186,183,5],[42,56,97,192,192,190,5],[41,54,94,186,186,184,5],[40,54,93,184,184,182,5],[44,59,102,202,202,199,5],[42,57,98,194,194,192,5],[41,55,95,188,188,186,5],[43,57,99,196,196,194,5],[41,55,96,190,190,187,5],[45,60,104,206,206,203,5],[45,60,103,205,205,202,5],[42,56,96,191,191,188,5],[43,57,100,198,198,195,5],[45,59,103,204,204,201,5],[42,56,98,194,194,191,5],[43,57,98,195,195,192,5],[44,59,101,201,201,198,5],[50,66,115,215,215,212,0],[51,67,117,218,218,215,0],[50,66,116,216,216,213,0],[51,66,116,216,216,213,0],[51,67,116,217,217,214,0],[52,68,120,223,223,220,0],[52,68,119,222,222,219,0],[53,69,121,226,226,223,0],[51,67,118,220,220,217,0],[50,65,114,213,213,210,0],[50,66,114,213,213,210,0],[48,63,111,206,206,204,0],[49,64,111,208,208,205,0],[49,65,114,212,212,209,0],[49,65,113,211,211,208,0],[48,63,110,205,205,202,0],[48,64,111,207,207,204,0],[49,64,113,210,210,207,0],[48,62,109,203,203,201,0],[47,62,109,203,203,200,0],[49,64,112,209,209,206,0],[48,63,109,204,204,201,0],[54,71,124,231,231,228,0],[38,52,91,201,201,199,5]]],["w709195044",[-2268.855,43.608,-2250.73,72.3],[[48,58,67,173,148,104,5],[57,70,80,207,177,124,5],[46,56,64,166,142,99,5],[52,64,73,189,162,113,5],[48,59,67,174,149,104,5],[49,61,69,179,153,107,5],[51,63,72,186,159,111,5],[46,57,66,189,162,113,5],[56,68,79,191,163,114,0],[56,69,79,191,164,115,0],[57,70,80,194,166,117,0],[57,69,80,193,165,116,0],[58,70,81,196,168,118,0],[56,68,78,189,162,114,0],[59,72,83,201,172,121,0],[60,73,84,204,174,122,0],[61,74,85,206,177,124,0],[59,71,82,199,170,119,0],[60,74,85,206,176,123,0],[61,74,86,207,177,124,0],[58,71,82,198,169,119,0],[57,70,81,195,167,117,0],[58,71,81,197,169,118,0],[64,78,90,218,186,131,0]]],["w733462672",[-1038.912,-866.683,-1021.428,-816.538],[[30,40,66,174,173,169,5],[36,48,79,208,207,202,5],[31,42,69,181,181,176,5],[31,42,68,180,179,175,5],[32,43,71,187,186,181,5],[29,38,65,190,189,185,5],[35,47,77,191,190,186,0],[36,48,78,194,193,189,0],[36,49,79,197,196,191,0],[37,50,82,203,202,197,0],[38,51,83,207,206,201,0],[37,51,82,204,203,198,0],[36,49,80,199,198,193,0],[37,50,81,202,201,196,0],[36,48,79,196,195,190,0],[37,49,81,201,200,195,0],[38,51,84,208,207,202,0],[37,49,80,199,198,193,0],[40,54,88,219,218,212,0]]],["w839385399",[1931.765,2916.685,1953.455,2938.666],[[72,70,91,180,179,174,5],[84,81,105,208,207,202,5],[76,73,94,187,186,182,5],[76,73,95,188,187,183,5],[70,67,87,173,172,168,5],[69,67,86,190,189,185,5],[88,85,110,204,203,198,0],[88,85,111,205,204,199,0],[88,86,111,206,205,200,0],[89,86,112,207,206,201,0],[87,85,110,204,203,198,0],[83,80,104,193,192,187,0],[83,81,105,194,193,189,0],[83,81,104,193,192,188,0],[84,81,106,196,195,190,0],[84,81,105,195,194,189,0],[84,82,106,196,195,191,0],[85,82,106,197,196,191,0],[94,91,118,219,218,212,0]]],["w878904121",[413.408,-1362.902,526.941,-1263.138],[[135,148,163,205,193,170,5],[146,161,177,223,210,185,5],[135,149,163,206,194,171,5],[126,139,153,193,181,160,5],[139,153,169,212,200,176,5],[135,149,164,206,194,171,5],[133,147,161,203,191,169,5],[123,136,149,188,177,156,5],[122,135,149,187,176,155,5],[134,148,163,205,193,170,5],[124,136,150,189,178,157,5],[122,134,148,186,175,154,5],[127,140,154,194,183,161,5],[122,135,148,187,176,155,5],[132,146,161,202,191,168,5],[125,138,151,191,180,158,5],[148,164,180,213,201,177,0],[149,164,180,214,201,177,0],[149,165,181,215,202,178,0],[153,169,186,220,207,183,0],[154,170,186,221,208,183,0],[149,164,181,214,202,178,0],[150,165,182,215,203,179,0],[154,170,187,221,209,184,0],[149,165,182,215,202,178,0],[155,171,188,223,210,185,0],[148,163,179,212,200,176,0],[147,163,179,212,200,176,0],[143,157,173,205,193,170,0],[143,158,174,206,194,171,0],[148,163,180,213,200,177,0],[152,168,185,219,206,182,0],[143,158,173,205,193,170,0],[144,159,174,207,195,172,0],[151,167,183,217,204,180,0],[142,157,173,205,193,170,0],[147,162,179,212,199,176,0],[144,159,175,207,195,172,0],[153,170,186,221,208,183,0],[150,166,182,216,203,179,0],[150,166,183,216,204,180,0],[151,166,183,217,204,180,0],[145,161,177,209,197,174,0],[146,161,178,210,198,174,0],[151,167,184,218,205,181,0],[146,161,177,210,198,174,0],[147,162,178,211,199,175,0],[146,162,178,211,198,175,0],[152,167,184,218,205,181,0],[152,168,184,218,206,181,0],[145,160,176,208,196,173,0],[163,180,198,234,221,195,0],[131,145,159,200,189,166,5],[121,134,147,185,174,154,5],[132,146,160,202,190,167,5],[119,132,145,204,192,169,5],[153,168,185,219,207,182,0],[154,171,188,222,209,185,0],[154,170,188,222,209,184,0],[145,160,177,209,197,173,0],[153,169,185,220,207,182,0]]],["w884289837",[-2551.512,672.649,-2444.109,725.832],[[29,35,38,174,149,104,5],[34,42,45,207,177,124,5],[30,37,39,181,155,109,5],[31,38,41,188,161,113,5],[27,34,36,166,142,99,5],[28,35,37,171,146,102,5],[30,36,39,179,153,108,5],[28,35,38,173,148,104,5],[33,41,44,202,173,121,5],[28,34,37,189,162,113,5],[36,44,48,200,171,120,0],[36,45,48,202,173,121,0],[37,45,49,205,175,123,0],[35,43,47,196,168,118,0],[37,46,49,207,177,124,0],[36,45,49,204,174,122,0],[36,44,47,199,170,119,0],[35,44,47,197,169,119,0],[37,46,50,208,178,125,0],[38,47,51,213,182,128,0],[39,48,52,218,186,131,0],[31,38,40,186,159,112,5]]],["w886382868",[1168.551,1589.68,1208.501,1628.93],[[125,131,141,198,198,195,5],[139,146,157,220,220,217,5],[126,132,142,199,199,196,5],[114,119,129,201,201,199,5],[146,152,165,216,216,213,0],[146,152,164,216,216,213,0],[146,153,165,217,217,214,0],[147,153,165,217,217,214,0],[148,154,167,219,219,216,0],[145,152,164,215,215,213,0],[148,154,166,219,219,216,0],[147,154,166,218,218,215,0],[147,153,166,218,218,215,0],[148,155,167,220,220,217,0],[145,151,163,214,214,212,0],[145,151,164,215,215,212,0],[144,151,163,214,214,211,0],[140,146,157,207,207,204,0],[140,147,158,208,208,205,0],[143,149,161,212,212,209,0],[135,141,152,200,200,197,0],[135,141,153,200,200,198,0],[136,142,154,202,202,199,0],[136,142,153,201,201,199,0],[139,145,156,206,206,203,0],[139,145,157,206,206,203,0],[138,145,156,205,205,202,0],[137,143,154,203,203,200,0],[141,147,159,209,209,206,0],[142,148,160,210,210,207,0],[143,150,162,213,213,210,0],[144,150,162,213,213,210,0],[156,163,176,231,231,228,0]]],["w901958177",[1841.619,1205.008,1858.271,1221.461],[[16,20,25,201,201,198,5],[16,20,24,197,197,194,5],[18,22,27,220,220,217,5],[18,21,26,213,213,210,5],[15,18,22,201,201,199,5],[19,23,28,213,213,211,0],[20,23,28,216,216,213,0],[20,24,28,219,219,216,0],[20,24,29,222,222,219,0],[21,25,30,231,231,228,0]]],["w966724456",[-116.142,-1340.651,-100.859,-1322.069],[[52,63,31,201,201,198,5],[57,69,34,220,220,217,5],[49,60,29,190,190,187,5],[51,62,31,198,198,195,5],[50,60,30,192,192,190,5],[46,57,28,201,201,199,5],[61,74,37,221,221,218,0],[58,69,35,208,208,205,0],[58,70,35,210,210,207,0],[62,75,38,225,225,222,0],[59,71,36,213,213,210,0],[60,72,36,216,216,213,0],[61,73,37,220,220,217,0],[60,73,37,218,218,215,0],[59,72,36,215,215,212,0],[60,72,37,217,217,214,0],[58,70,36,210,210,208,0],[59,70,36,212,212,209,0],[57,69,35,207,207,204,0],[62,74,38,223,223,220,0],[64,77,39,231,231,228,0]]],["r13991033",[-1125.481,-1686.632,-1050.528,-1599.191],[[212,141,72,235,196,145,5,"wYBB1I1IwoFCuXs/uHo/wIBBuHo+s3c9yYZEunw/qnE6rXM7xIJDw4FCz4lGtHg9snY8"],[174,115,59,215,179,132,5,"rnM7"],[237,158,81,247,206,153,0,"25JL1I1I1Y5J3JNL4JVN2ZFK4JVM2pJL041I1I5J2ZBK2pFK2pFL35VM0oxI2JBK4ZZN5plP55pP0YtH0YxI04xI1I1J3JJL1o5J3ZNL1o9J3ZRM3ZNM4JZN149K4pZN4pdN5ppP149J15BK3pRM35RMv39BwIBCzYlGzYhGzIhGzolG7Z5R"]]],["r2243350",[502.403,-359.717,622.356,-267.204],[[186,108,26,222,174,92,5,"lVcVumwaqWIYnVsWpF8XllcVqGIXo18Xol4Xm1oWqGIYnFoWnFsWl1gV"],[153,89,21,203,159,84,5,"mVkV"]]],["r7328963",[-2118.631,657.189,-2007.879,736.221],[[76,51,39,148,123,110,5,"RS4jTDMnQy0iRS8kQSwhPiogPikgQi0iPCkfQiwiQy0jQSshRC4jRi8kQSwiPyogQCsh"],[62,40,32,135,112,100,5,"Pigg"],[84,57,44,156,130,116,0,"SzMnSTEmSTImTDMoTzUpTDQoTjUpSjInUTcrTzYpTTQoUjcrSjMnUDYqUjgrTzYqTTUpTTQpSzMoUTcqUDcqVDks"]]],["r9046537",[-157.602,-215.031,-95.018,-168.246],[[51,51,48,124,123,120,5,"KyspMDAuLy8sMzMwKSknLi4sKysoLCwqKiooLS0qLCwpMjIv"],[41,40,38,113,112,109,5,"KSgm"],[58,57,54,131,130,126,0,"NDMwNTQyNjUyNTQxNzYzNDMxNTUyNjUzMzIvMjIvMzIwNDQxMzMwMjEvODc0OTg1Ojk2"]]],["w1021397885",[-389.535,-336.476,-317.824,-306.694],[[109,33,21,175,102,83,5,"WxwSaiAUXx0SYB0SXBwSZB4TVxoRYx4TXh0SYB0TaB8U"]]],["w1049362384",[843.401,2250.15,859.68,2274.121],[[21,17,14,82,75,69,5,"Eg8MFREOEw8NEg4MEQ4L"],[23,20,17,87,79,73,0,"FRMQFhMQFRIQFhMRFhQRFBEPFBIPFRIPFxQR"]]],["w1064504733",[-788.732,-.862,-759.017,11.082],[[141,118,67,196,181,140,5,"dWI4jXZDdmM4gGs9f2o8"],[115,97,55,179,166,128,5,"c2E3"],[158,132,75,206,190,147,0,"jndEinNBi3RCj3hEkXlFjXZDjXVDknpFln1HnoRLk3pGknpGk3tGlX1Hl35Ij3dEkHhEmH9IlHtGmoBJjndDlHxGmoFJjHVDhW8/iXNBinRChnBAinNC"]]],["w1086223586",[2333.906,2385.595,2355.314,2407.435],[[112,100,84,177,168,155,5,"ZVpMcGRUZVtMZltMXVNG"],[92,82,69,162,154,142,5,"XFJF"],[126,112,94,186,177,163,0,"dWhXdmlYd2pZdWhYdmhYeGpZdGhXb2NTcGNTcWRUcGRUcmZVc2ZWdGdXdGdWfnBe"]]],["w1115512974",[224.839,-1707.131,296.861,-1626.478],[[164,100,34,210,168,104,5,"klkepGQikVgehlEci1UdlFofkFgellsfmF0fj1ceilQd"],[135,82,28,192,154,95,5,"h1Ic"],[184,112,39,221,177,110,0,"p2YjqGYkqWcko2Qjo2MirWklrWolomMio2MjpGQjr2olqmgkpWUjrmolqmckq2gkpWQjpmUjqGcksGsls20momIirGkkp2Ujsm0moWIiuHAnrGgkrGklsWwlsWwm"]]],["w1123686577",[-1370.732,521.249,-1346.898,535.312],[[74,36,25,147,106,90,5,"QB8WSiQZPR4VRiIYSCMY"],[61,29,20,134,96,82,5,"PR0U"],[83,40,28,155,112,95,0,"SSMYSSMZSiQZSyQZTSUaTiUaTyYaTCUaTiYaTyYbTCQaTCQZUygcUScb"]]],["w1126944959",[-373.302,-1563.192,-359.398,-1548.348],[[168,157,139,212,206,195,5,"mI5+qJ2Ll459l419kYh4kol5"],[138,129,114,194,189,178,5,"ioFy"],[188,176,156,223,217,205,0,"qp+Nr6SRsKWSq6COraKPsqeUsqaUsKSSsaWTsaWSrKGPraKQrqOQs6eUtamWtaqWt6uYt6yYqqCNr6ORrqORr6SSqZ+NsqaTvLCc"]]],["w1128129275",[1589.269,1978.179,1640.851,2029.742],[[63,90,86,136,160,157,5,"N09LPVhUOVFNP1pWNUxINEtI"],[51,74,71,124,146,143,5,"M0pH"],[70,100,96,143,168,165,0,"PVdUPVhUPllWPllVPlhUPlhVP1lWP1pWQVxZQV1ZQl5bQl9bQV1aQ19bRGJeRmRgP1pXQFtXQFtYQFxYQV5aQl5aP1tXQVxYPVdT"]]],["w1162588706",[2131.114,1854.934,2162.326,1871.976],[[146,65,5,199,138,40,5,"ejYEkkEFjj8FhDsFejcEfzkEhTsFezcEgDkEfDcEiz4FhzwFgzsF"]]],["w1456460656",[-329.476,-1739.137,-255.383,-1686.273],[[60,43,22,133,115,85,5,"PCsWNCUTNicUNCYT"]]],["w170143304",[-314.326,-1671.407,-226.074,-1615.624],[[60,43,22,133,115,85,5,"PCsWNSYTNCYTNCUTNicUOSkVNycU"],[49,35,18,121,105,77,5,"LSARLyER"]]],["w170188431",[-923.182,-1103.992,-860.778,-1019.118],[[29,20,10,96,81,57,5,"GhIJHRQKGxIJGxMJHBQKGREJ"],[23,17,9,87,73,51,5,"FxEJ"],[32,22,11,101,86,60,0,"HBMKHRQKHhUKHBQKHhQKHxULHxUKIBYL"]]],["w191689557",[847.681,2251.68,915.029,2318.549],[[64,40,17,137,111,73,5,"OiQPQCgROCMPPicR"],[71,44,18,144,117,77,0,"QikRQyoRPicQPycQPiYQQCgQQCcQQSgRQSgQQSkRQykRPSYQRywS"]]],["w191689560",[864.973,2200.133,914.008,2248.728],[[130,74,22,189,147,84,5,"cEATgkoWdkMUf0gVcUATdUMU"],[106,61,18,173,134,76,5,"ZToRaj0SXzcQ"]]],["w191689563",[914.293,2149.232,963.798,2198.858],[[130,74,22,189,147,84,5,"d0QUgkoWdkMUf0gVdUMU"],[106,61,18,173,134,76,5,"XzcQZToRaj0S"]]],["w191693647",[1971.711,2276.431,2042.998,2350.088],[[31,23,21,100,86,83,5,"HBUTHxcVHRUT"],[35,26,25,106,91,88,0,"IBgXIRkYIRgYIRgX"]]],["w191693662",[1228.241,2650.31,1298.199,2723.419],[[125,93,49,186,163,121,5,"c1YtfV0xb1Ira08qd1gva1AqcFMselswc1Utb1Msak8qblIrclUtcVQs"],[103,77,39,170,149,110,5,"XUUjX0ckZ00nYkkl"]]],["w191693723",[1660.451,2172.021,1734.499,2241.46],[[125,93,49,186,163,121,5,"cFMsfV0xaE0paE4pelswZ00paU4pZkwoZUsoZUwoZUsnblErcVQsdFYudFYt"],[103,77,39,170,149,110,5,"XUUjZ00nYkkl"]]],["w191693725",[1932.246,2734.867,1985.243,2785.664],[[161,147,151,208,200,202,5,"kYSIoZOXh3t/iHx/koaJkoWJh3t+hnt+hXp9nY+T"],[132,121,123,190,183,185,5,"hHl7"],[180,165,169,219,210,212,0,"qJqeqJqdqZueqpygp5mdq52hppicp5mcqpyfppmctKWpp5qdo5WZopWYo5aZppibpZibpZebqZufq5ygoZSYopSY"]]],["w191695389",[1969.73,1409.73,2020.7,1458.211],[[17,10,4,72,59,33,5,"DwkEEAkEEQoE"],[14,9,3,65,53,29,5,"DgkD"],[18,11,4,76,63,35,0,"EQoEEAoEEAoDEgsE"]]],["w191695398",[2050.883,1456.363,2094.776,1497.716],[[74,40,17,147,112,74,5,"QyQPSigRPiEOQCMPQSMPSCcR"]]],["w191695415",[537.797,-1174.533,670.112,-1135.678],[[128,101,44,188,169,116,5,"dVwogGUscFkndFsodFwofWIremAq"],[105,83,36,172,154,106,5,"aVMkZlEj"],[144,113,50,198,178,122,0,"iWwwgWUtgmYtimwwjG4xhGguhGcuhWguhmkuiGsvhWkuiWswhmkvgWYtg2cthmovg2Yth2oviGovg2cuiWsvi20wfmMsfWIsgGUtgGQskHEy"]]],["w191695424",[375.423,-1503.467,428.337,-1406.043],[[156,82,50,205,154,122,5,"nFIyh0crjUotgUQpgEMpj0sukEwujEkthkYri0kt"]]],["w191695432",[1936.601,1378.111,1980.978,1424.618],[[136,112,84,193,177,155,5,"fGZMiHBUfWdNe2VMhW1S"],[112,92,69,177,162,142,5,"cFxF"],[152,126,94,203,186,163,0,"jHRXjXVXkHdZj3dZjHRWi3RWi3NWkHhZjXRXjnVYjnZYj3ZYiXFVinJViHFUhG1RhW5SiXJVhG1Sh3BUh3BTiXFUmH5e"]]],["w206118247",[621.598,383.608,660.552,434.136],[[133,112,96,191,177,165,5,"b15QhXBgdWJUdGJUcF5ReWZXdGFTbl1QcF9Rgm1e"],[109,92,79,175,162,151,5,"bVxP"],[149,126,107,201,186,174,0,"iXRjiXRiinVjinRjjXdljHdljnhmh3Jhh3Nhi3Vki3VjiHNii3Zkj3lmhnJgkXtokXpohnFghnJhiHNhiXNihXBghXFggW1dgm5dg25ehHBfhXBfgW1clX5r"]]],["w206227516",[1795.939,1246.379,1826.901,1279.252],[[17,14,20,74,66,79,5,"DwwSEQ4UDw0S"],[14,10,15,67,60,72,5,"DgoP"],[20,15,21,78,70,83,0,"Eg4TEw4UEw4TEg0TEQ0SFA8V"]]],["w206227580",[-406.548,448.071,-333.761,474.258],[[175,170,157,216,213,206,5,"r6qdoZ2Rop6SnJeMoZyQnJiMkY2Cm5eLmZWJk4+E"]]],["w206227593",[458.048,151.008,479.301,197.201],[[96,68,43,165,141,115,5,"UTokYEQrTjcjUDkkTjgjTTcjVDsmVz0nWD4nXkIq"],[79,56,35,151,129,105,5,"Tzgj"],[107,76,49,174,148,121,0,"XEEqXUIqXUIrX0QsYEQsX0MrYkYtYkUtZkgvY0YtaEowXEIqXkIrX0MsXkMrZEcuYUUsZUguY0cuYUUtYEUsY0cta0wx"]]],["w206227600",[2300.706,1614.756,2325.564,1639.244],[[173,93,4,215,163,36,5,"nVQErV0EnFQEnlUE"],[142,77,4,197,149,32,5,"jk0E"],[194,105,5,226,172,38,0,"tGEFtWIFt2MFtGIFuGMFtmIFuGQFs2EFwmkF"]]],["w206233404",[-312.219,-2073.679,-292.621,-2030.551],[[186,108,26,222,174,92,5,"ol4XumwaoV4X"],[153,89,21,203,159,84,5,"kVUUlVcUmVkV"]]],["w206233417",[-377.019,-2170.179,-316.132,-2145.931],[[186,108,26,222,174,92,5,"nFoWpWAX"]]],["w206233421",[435.289,277.859,479.021,299.362],[[41,28,9,113,95,54,5,"JhoIKRwJJRkIJBkIIRcHIxgIJBgIJRoIKBsJ"],[46,32,10,119,100,57,0,"KR0JKh0JKh4JKx4JLB4KLB8KLR8KLB4JLiAK"]]],["w206233429",[-328.657,-2153.448,-301.112,-2079.953],[[186,108,26,222,174,92,5,"ol4Xumwao14XoV4XqGIY"],[153,89,21,203,159,84,5,"kVUUlVcUmVkV"]]],["w206233433",[-352.248,-2088.638,-324.772,-2021.012],[[186,108,26,222,174,92,5,"pF8Xumwaol4X"],[153,89,21,203,159,84,5,"kVUUlVcUilATjlIT"]]],["w209966824",[-314.22,554.54,-275.01,573.59],[[139,108,108,195,174,174,5,"i2xsgGNjeV5eeF5ee19f"]]],["w210946774",[1047.573,1419.813,1115.927,1494.228],[[77,40,9,149,112,54,5,"RiQISycJQyMIPiAHSSYJPyAHPyEHQCEHQCEITSgJRSQI"],[63,33,8,136,102,49,5,"Oh8HPyEIPSAIPB8IOR4H"]]],["w210946776",[1273.788,1682.459,1309.821,1717.922],[[71,49,8,144,121,48,5,"QCwHRzEIQS0HRTAI"],[58,39,6,131,110,43,5,"OicG"],[80,55,8,152,128,51,0,"SjMHSzMHTDQISzQHSzQISTIHUDcI"]]],["w210946797",[1083.785,1508.654,1157.556,1577.227],[[77,40,9,149,112,54,5,"QyMISycJQCEHSSYJTSgJQCEIQSIIRiQIRCMIRSQI"],[63,33,8,136,102,49,5,"PB8IPyEIPSAIOh8HOR4H"]]],["w210946801",[968.932,2350.992,1016.108,2421.348],[[141,118,67,196,181,140,5,"gGs9eWU5gm0+jXZDgWw9fGg7eGQ5fWg7hnBAfWk8eGU5iXNBe2c7dmM4d2M4f2o8e2c6f2s9"],[115,97,55,179,166,128,5,"aFcybVw0c2E3"]]],["w210946802",[702.992,2358.311,773.838,2405.048],[[141,118,67,196,181,140,5,"dmM4gGs9iXNBgm0+hnBAcF41cV42cl82cV82jXZDf2s9c2A3cmA2e2c6"],[115,97,55,179,166,128,5,"c2E3"]]],["w210946804",[2120.221,2410.941,2223.37,2495.07],[[99,108,54,167,174,127,5,"Y2w2W2MxWmMxWGAwVFsuVFwuU1stVVwuU1otUlktUlotUFgsUVgsVl4vWmIx"],[81,89,43,153,159,116,5,"TVUpUVkrT1cq"],[110,121,61,176,183,134,0,"Yms2YWs2Ymw2Z3E5aXM6Xmc0Xmg0Y203X2g1ZG43W2QyXGUzX2k1YGo1YGk1ZnA4W2QzXGYzWmMyW2UzXWYzYWo2YGo2XWY0XWc0X2g0Ymw3ZW84ZG84ZnA5aHI6ZnE5aHM6Z3I5ZXA4aHI5ZG44ZG03bnk9WmQy"]]],["w270858716",[293.968,-949.792,357.772,-909.708],[[119,72,30,182,145,98,5,"bUIbd0geYDoYZT0ZaD8aZz4adEYd"],[98,59,25,166,132,89,5,"YjsZ"],[134,81,34,191,153,103,0,"d0geeEgee0ofekoffEsfeEkefkwge0sff00geEkfgE0ggk8hf0wgfEsgeUkfg08hfUsgfUwghlEi"]]],["w300424886",[1347.829,1753.03,1404.03,1810.771],[[136,97,27,193,166,93,5,"bU4WiGEbe1gZe1gYd1UYclEXcVAWdVQXelcYcVEWc1IXgVwahV8aclIXeFUYfFgZ"],[152,109,30,203,175,98,0,"jWUckGccj2cckGgdjmYciGIbiWIbi2Qci2Qbj2YciWMbimMbjGQciGEbg14ahF8ah2EbjGUcmG0elGod"]]],["w300615863",[-167.342,-1746.142,-67.618,-1639.057],[[15,15,10,70,70,57,5,"Dw8KDg4JDAwIDQ0I"],[17,17,11,74,74,60,0,"Dw8KEBAKDg4JDw8JERELEBAL"]]],["w300615871",[426.625,-408.411,441.811,-389.546],[[161,164,163,208,210,209,5,"jI+OoaSjkpSTjI6OkZSTi46NkpWUnaCfmZyb"],[132,135,133,190,192,191,5,"hIeF"],[180,184,182,219,221,220,0,"qKuqo6alpKemqKyqqq6spqmnpamnqayqq6+tp6qoo6elpKimqayrpqmoqa2rq66sp6upoqaktLi2"]]],["w300615873",[437.628,-342.042,499.862,-314.588],[[14,10,3,68,58,27,5,"DQkDDgoDDAkDDQoDCwgCDAgD"],[11,9,2,61,52,24,5,"CggCCwkC"],[17,11,3,72,61,29,0,"EAsDDwoDEQsDEAoD"]]],["w364772992",[2379.544,1580.613,2495.307,1678.477],[[52,40,4,125,112,33,5,"LCIDNCgELyQEMCUELyUEKyEDLCED"],[42,33,3,114,102,29,5,"KiED"],[59,45,4,132,118,35,0,"NikENyoEOCoENioEOCsENCgENSgEOSwEOiwENSkEOy0E"]]],["w365567701",[-2851.003,573.387,-2830.518,626.212],[[134,61,17,192,134,74,5,"ejcPhj0RdTUPdDUPgzsRfzoQ"],[110,50,14,176,122,67,5,"bjIO"],[151,68,20,202,141,78,0,"kEETiD0Shz0Sk0ITij4Siz4SjD8TjT8Tj0ATkUETiT4Siz8SjUATk0IUj0ETjkATkUITkkITjD8Sl0QU"]]],["w365567714",[-993.472,-983.432,-973.297,-944.977],[[23,20,9,86,79,53,5,"FBEIFxQJExEIEhAH"],[18,15,7,78,72,48,5,"Eg8H"],[26,21,10,91,83,56,0,"GBQJGBMJFxMJGRQJGRQKFxIJGhUK"]]],["w365567715",[-992.283,-1145.753,-962.898,-1124.138],[[173,115,23,215,179,86,5,"nGgVrXMXlmQUl2QUjF0T"],[142,94,18,197,164,78,5,"jl4S"],[194,129,26,226,188,91,0,"tHgYr3QXsHUYtXgYuHoZsncYt3oZsnYYtXkYr3UYtnkYuHsZs3cYr3UXrnQXtHcYqHAXqXEXqnEXrXMXrHIXrHMXqXAXo2wWpG0WwoEa"]]],["w365567716",[-939.152,-791.922,-880.299,-738.308],[[124,14,8,185,66,48,5,"cA0HfA4IbAwHcQ0H"],[101,10,6,169,60,43,5,"ZQoG"],[139,15,8,195,70,51,0,"hQ4IfQ4Hfg4Hhg4Ihw8IgA4HgQ4Hgg4HhA4Igw4Igg4Ifw4HiA8IfQ0Hiw8I"]]],["w365568217",[-1005.452,-665.903,-973.958,-622.648],[[61,44,20,134,117,79,5,"NSYRPSwUNygSMyUR"],[50,36,15,122,107,72,5,"MiQP"],[68,51,21,141,123,83,0,"Py8TPi8TQDAUPS4TPS0TPy8UPzAUQTAUQTEUQjIUPi4TRDMV"]]],["w365568219",[-1644.384,-1063.315,-1587.528,-978.565],[[22,20,20,85,81,80,5,"FBMTFhQUExISFRMTExERFBISFRQUEhAQ"],[25,22,22,90,86,85,0,"FxQUGBUVFxUVFhMTFhQUGRYWFRMT"]]],["w365572996",[-692.167,-2619.396,-591.6,-2533.238],[[84,68,33,155,141,102,5,"SjwdVEQhTT4eRjkcTD4eUEEfRzkcTD0eSTsdRzocTj8fUkIg"],[69,56,27,142,129,93,5,"RTgb"],[94,76,37,163,148,108,0,"V0YiVEQhVUQhWUgjVkYiWEciV0ciWEcjVUUhUkIgUkMgT0AfUEAfU0MhU0QhWkgjWkkjW0okXEokWkkkW0kkVUUiXkwl"]]],["w365573895",[-156.197,-1254.318,-136.022,-1217.673],[[138,74,10,194,147,58,5,"ekEJikoKdT8IekIJdD4IeUEJcDwIbzsIbjsIbzwIeEAJcz4I"]]],["w365583494",[1465.051,805.102,1505.558,844.259],[[76,49,5,148,121,40,5,"RS0FTDEFRCwE"],[84,55,6,156,128,43,0,"TTMGTTIGTjMGTzQGUDQGTzMG"]]],["w365593209",[-288.66,-1915.18,-257.72,-1856.871],[[206,130,33,232,189,102,5,"zoIhvHces3EdqGobpWgatHIdtXId"]]],["w365597833",[144.831,-149.959,167.258,-113.432],[[202,147,84,230,200,156,5,"t4VMxY9SsYFKqnxHypNUqHtGsIBJtoVMr4BJqntH"]]],["w365601452",[-310.086,-461.265,-278.845,-370.475],[[133,116,80,191,180,152,5,"dWZGhXRQdGVGa15BcGJDa11Aal1Ab2FDeGhIgnFO"]]],["w365845606",[929.194,2060.834,945.855,2077.036],[[163,121,49,209,183,121,5,"jWkqo3kxk20slG4s"],[133,99,39,191,167,110,5,"hWMn"],[182,135,55,220,193,128,0,"oHcwoXcxongxoXgxo3kxonkxpXoypnsyqHwzp3wzpHoyqH0zqn4zqX4zrIA0rYA0qX0zrH80qn40q380toc3"]]],["w366245293",[2123.213,2788.364,2146.846,2812.807],[[18,18,15,78,78,71,5,"EBAOEhIP"],[15,15,13,71,71,64,5,"Dw8N"],[21,21,17,82,82,75,0,"ExMQFBQQFRUR"]]],["w366245294",[2204.056,2693.007,2225.674,2714.835],[[56,56,40,129,129,111,5,"MzMkODgoMjIkNzcn"],[45,45,32,118,118,101,5,"LS0g"],[63,63,44,136,136,117,0,"OjopOzspPDwqOzsqPz8s"]]],["w366350105",[1306.604,3027.483,1327.837,3048.857],[[23,21,26,86,82,91,5,"FRMYFxUaFRMXFhQZ"],[18,17,21,78,74,83,5,"EhEV"],[26,23,29,91,87,96,0,"GBUbGRYbGRYcGBYbGhcd"]]],["w367228972",[-1775.564,-707.954,-1739.076,-662.005],[[32,23,10,101,87,58,5,"HRUJIBcK"],[26,20,9,92,79,52,5,"GhQJ"],[36,26,11,107,92,61,0,"IhgKIhkKIRgKIBcKJBoL"]]],["w367756451",[1997.989,2340.937,2091.632,2438.222],[[11,8,4,61,49,33,5,"CgcECwgECgcDCQcDCggE"],[10,6,3,55,44,29,5,"CgYD"],[13,9,4,65,52,35,0,"DAgEDAkECwgEDQkE"]]],["w367756466",[-208.444,643.256,-174.837,670.624],[[17,9,11,74,52,60,5,"DwgKDgcJEAkKEQkL"]]],["w367756490",[-79.282,400.81,-48.038,436.142],[[142,142,139,197,197,195,5,"gYF+d3d1g4OBioqIgIB+fHx6goJ/h4eEjo6L"],[159,159,156,207,207,205,0,"m5uYn5+cl5eUk5OQ"]]],["w367756510",[381.409,-683.331,407.862,-620.148],[[130,90,48,189,160,120,5,"cU4qglowck8qc08qdVEr"],[106,74,38,173,146,109,5,"akom"],[145,100,54,199,168,126,0,"hl0yh10yiV8ziV4zhlwyglkwg1oxglowhVwyhVwxgloxgVkwhVsxhFsxil8ziF0yiF4zg1sxkWQ2"]]],["w367756513",[-251.251,-545.272,-227.688,-502.409],[[29,22,8,96,85,49,5,"GhQHHRYIGRMH"],[23,18,6,87,77,44,5,"FxIG"],[32,25,9,101,90,52,0,"HhcIHRYIHRcIHhgJIBkJHhgIHxgJ"]]],["w367756515",[-23.057,389.983,16.467,415.378],[[164,166,144,210,211,198,5,"kJJ+nJ6JhIV0iox5pKaQlZeDhYZ1oKKMkJF+jpB9lJaCj5F+iYt4"]]],["w367756526",[-802.995,-2294.685,-732.135,-2191.044],[[141,95,31,196,164,99,5,"gFYcjV8fdlAaeFEaglgdg1gdglcc"],[115,78,25,179,150,90,5,"c04Z"],[158,106,35,206,173,104,0,"kmIgk2Igk2MhlWQhk2Ihl2Uhl2YimmcilmUhkWEglGMhlmQhkWIgjmAgj2AgnmojjV4fjV8fkGEgkGAglGQhjF4fmWcimGYijl8f"]]],["w367756531",[430.707,-1059.713,469.762,-1039.348],[[74,55,25,147,128,89,5,"QTAWSjcZQzIXPi4VRjQY"],[61,44,20,134,117,81,5,"PSwU"],[83,62,28,155,135,94,0,"SzgZTToaTDkaTjsaSjgZSjcZTTkaTjoaTzsbTzsaTDgaSTYZSTcZSTYYUz4cUTwb"]]],["w367758178",[-1430.782,389.468,-1343.458,424.932],[[51,45,36,124,118,106,5,"LSggMy0kKiUdLykhLScgKyYeLScfLCcf"],[41,37,29,113,108,96,5,"KSUd"],[58,52,40,131,124,112,0,"NTAlNS8lNzEmNS8kNC4kNC8kNjAlMy4jNjElOjQo"]]],["w367758191",[-325.105,438.734,-285.194,458.376],[[82,65,45,154,138,118,5,"SDknUkEtRzknSDkoUD8sTj4r"]]],["w367758217",[-196.382,497.468,-127.967,557.333],[[108,70,21,174,143,82,5,"Xj0SbEYVYj8TZ0MUZEETYT8TWzsSaUQU"],[89,57,17,159,131,74,5,"WTkR"],[121,78,23,183,151,87,0,"cEkVcEgVcUkVbUcVbUYVckoWb0gVb0cVbEYVc0oWcUkWeU4XdEsWbkcVdkwWakUUakQUa0UUbEYUbEUUckkWaEMUZ0MUZ0IUaUQUdUwW"]]],["w367763354",[249.747,1567.597,294.923,1610.723],[[125,93,49,186,163,121,5,"cVQsfV0xclUtaU4pak8pelsw"],[103,77,39,170,149,110,5,"Z00n"]]],["w367763400",[185.478,-1471.932,337.162,-1404.548],[[142,69,0,197,142,5,5,"gT8AjkUAezwAgD4AikMAfDwAcjcAdzoAdjkAh0IAfz4A"],[117,57,0,180,130,4,5,"dTkA"],[159,77,0,207,150,6,0,"mEkAj0UAkEYAmEoAm0sAkkcAlEgAlUgAlkkAk0cAl0kAkUYAlEcAmUoAjkUAkEUAkkYAn00Ai0MAjEQAjUUAjUQAmkoAlkgAmksA"]]],["w368465794",[1397.889,1575.548,1425.011,1602.641],[[133,81,13,191,153,65,5,"eEkMhVENeUoMdkgMekoM"],[109,67,10,175,140,59,5,"bUMK"],[149,91,14,201,161,69,0,"i1UNjFUNjVYNilQNilUNjlYNhVENhlINiVMNiFMNgE4MgU4MgU8MhFEMhFAMjFYNiVQNlVsO"]]],["w380991594",[-1047.226,-1292.876,-1032.564,-1276.254],[[74,40,17,147,112,74,5,"QCMPSigRQyQPQSMPRiYQRCUQ"],[61,33,14,134,102,67,5,"OB8NPSEOOh8NNx4NOyAO"]]],["w380991595",[-1026.706,-1253.416,-994.074,-1234.364],[[74,40,17,147,112,74,5,"QSMPSigRSCcRRiYQQyQPQiQPRCUQ"],[61,33,14,134,102,67,5,"Nx4NOyAOPSEOOB8NOh8N"]]],["w380991596",[-1055.953,-1335.244,-1040.067,-1317.967],[[74,40,17,147,112,74,5,"QyQPSigRQCMPRiYQRCUQ"],[61,33,14,134,102,67,5,"OB8NNx4NOyAOPSEOOh8N"]]],["w380991597",[-1065.096,-1382.925,-1001.005,-1359.874],[[74,40,17,147,112,74,5,"QSMPSigROyAOQCMPPCEOQiMPSCcRRCUQOyAN"],[61,33,14,134,102,67,5,"PSEO"]]],["w381739306",[1118.38,1846.419,1147.8,1878.751],[[6,6,7,42,41,46,5,"BgYH"],[7,6,8,45,44,49,0,"BwYHBwYIBgYHBgUH"]]],["w383078809",[-2857.221,517.759,-2843.779,550.76],[[255,130,0,255,189,4,5,"3nEA/4IA23AA"],[209,106,0,234,173,3,5,"0WoA"],[255,145,0,255,199,4,0,"84oA9IsA5YIA5oMA54MA+I0A6oUA9YsA6IQA64UA54QA7IYA7YcA8YkA7ocA+Y0A8ooA9owA94wA6YQA8IkA74gA8okA64YA8IgA6YUA7ogA/5EA"]]],["w383078842",[-2240.678,643.181,-2214.891,665.148],[[156,82,50,205,154,122,5,"iUgsnFIyiEgsgkQqg0UqfEEoiEcrfUIo"]]],["w383086174",[-5.542,-559.412,7.893,-548.058],[[55,38,18,128,109,78,5,"MCEQNyYSMiIQLiAPNCQR"],[44,31,15,117,99,71,5,"LB8P"],[62,43,21,135,115,82,0,"OSgTOigUOigTOykUOCcTOScTNiYSNiUSNyYTNyYSPisV"]]],["w383701644",[10.908,699.138,72.912,723.142],[[20,10,17,79,59,76,5,"EgkQFAoREQkPEgkP"],[15,9,14,72,53,69,5,"DwkO"],[21,11,20,83,63,80,0,"FAoTEwoSFAsTFAsUEwoTFQsU"]]],["w390005452",[380.938,408.838,424.272,432.872],[[168,125,48,212,186,120,5,"mHErqH0wkWwq"],[138,103,38,194,170,109,5,"imcm"],[188,140,54,223,196,126,0,"qn4xq38xrYEyr4IysIMzsoUzsoQzrYAyqn8xr4Myq4AxroIys4UzsIMytIY0tYc0t4g1t4k1qX4xqX4wrIAxrIAyroEysYQzqH0wvIw2"]]],["w391945073",[-168.95,-1205,-140.97,-1169.07],[[116,112,88,180,177,159,5,"amZRdHBYamdRYl9KXltHamZQXVpHbWlTaWVPZWJNYV5KaWVQYl5KYV5JaWZQY19LX1xIcW1Wa2dR"]]],["w392111137",[-32.035,-2456.035,-1.784,-2409.204],[[67,56,9,140,129,53,5,"PTMIQzgJOC8IOzEIOjEINS0HOjAIPDMINi0HQTcJ"],[55,45,7,128,118,48,5,"Ny0H"],[75,63,10,147,136,56,0,"RjsJRzwJRjoJRToJRDkJQzkJRzsJQzgJRzwKSDwKST0KRDoJSz8K"]]],["w392114489",[178.937,-1802.759,243.422,-1762.548],[[109,95,67,175,164,140,5,"ZVg+bV9DYFQ7XVE5X1M7X1M6W084XlI6Y1Y9W1A4XFA4XFA5YVQ7ZFc+WU43"],[122,106,75,184,173,147,0,"c2NGa11CbF5Cc2RHb2BEb2FEdmdJcGFFbF5Db2FFcGJFbV9Dd2dJcWJFdGVHdGRHbl9DbV5DbmBEcWJGcmNGcWNGdWZIc2RGdmZIdWVIbF1CempL"]]],["w392652978",[-429.882,-1561.782,-384.888,-1537.898],[[71,51,51,144,123,123,5,"PiwsRzMzQS4u"],[58,40,40,131,112,112,5,"Oigo"],[80,57,57,152,130,130,0,"SzU1SDMzSTQ0TDY2SjQ0SjU1SDQ0TTc3Tjc3SzY2Tjg4RjIyRzMzRzIyUDk5"]]],["w410927656",[-2.852,191.968,16.532,207.882],[[154,154,159,204,204,207,5,"gYGGmpqfh4eLhoaK"],[126,126,130,187,187,189,5,"fn6C"],[172,172,178,215,215,218,0,"mpqgn5+loKClnp6jo6OooqKoo6OplZWblpacm5ugmZmem5uhrKyympqfn5+knZ2joKCmpKSqpaWqp6etqKiunJyhoaGmoaGnnZ2inp6koqKn"]]],["w422419996",[-3919.413,1193.566,-3891.236,1219.544],[[36,30,20,106,98,79,5,"IRsSJB4UIBsS"],[29,25,15,96,89,72,5,"HRkP"],[40,34,21,112,103,83,0,"JSATJSAUJiAUJR8TKCIV"]]],["w427621073",[2018.822,2506.331,2042.899,2530.978],[[171,112,68,214,177,141,5,"lWE7q3BEmmU9m2Y+"],[141,92,56,196,162,129,5,"jVw4"],[192,126,76,225,186,148,0,"ompAp25CqW9Do2tAq3BEqG5CqG9DqG5DrXJFrnJFsXRGsHRGs3VHsnVHs3ZHtHZHtndItXdItnhIt3hJuHlJsnVGu3tKu3pKwH5M"]]],["w427850336",[-50.653,-1841.092,-6.948,-1820.128],[[149,124,63,201,185,136,5,"g203lXw/gmw3hnA5"],[122,101,51,184,169,124,5,"emUz"],[167,139,70,211,195,143,0,"ln0/moFBm4FBl30/mYBAnoNCmX9An4RDlXw/moBAnYNClXw+moBBlnw/nIJBl34/mH5AnoRCnYJCnIJCmH9Al35AnIFBk3o+lHs+knk9kXk9kno9lHw+n4VDoIVDoodEo4hEp4tG"]]],["w438437504",[66.559,-1728.211,96.231,-1651.848],[[22,18,18,85,77,77,5,"FBAQFhISFRISFRER"],[18,15,15,77,70,70,5,"Eg8P"],[25,20,20,90,81,81,0,"FxMTFxISGBMTFhISFhERGBQUGRQU"]]],["w438517191",[-282.672,-569.212,-263.157,-549.168],[[51,35,21,124,105,83,5,"LB4SMyMVLR8SLiAT"],[41,29,17,113,96,75,5,"KR0R"],[58,39,25,131,111,88,0,"NiQXNyUYNCMWNCMXNSQXNSMXNiUXNyUXOCUYOCYYOSYYOicZ"]]],["w439127211",[300.088,-506.422,319.762,-485.338],[[55,39,25,128,110,90,5,"MCIWMiMXNycZ"],[44,32,20,117,100,82,5,"LCAU"],[62,44,28,135,116,95,0,"OikaOyoaOyobOCgZOSgaOSkaPiwc"]]],["w439127212",[315.937,-465.583,335.412,-436.828],[[43,38,28,115,109,95,5,"JyIZKyYcJSEYJiEYKiUb"],[35,31,23,105,99,86,5,"Ih4WIx8X"],[49,43,32,121,115,100,0,"LykfLCcdMCofLSgdLScdLigeLikeLSgeLykeMSsg"]]],["w439975625",[1872.77,3010.88,1892.599,3034.019],[[29,7,8,97,45,50,5,"GgYHHQcIGAYH"],[25,5,7,88,40,45,5,"GQUH"],[33,7,9,102,48,53,0,"HwcIHwcJHwYIIQcJIAcJ"]]],["w439975626",[1894.408,2969.688,1928.022,2988.602],[[51,34,26,123,104,91,5,"Lh8YMyIaLB0XLB4X"],[40,28,21,112,95,83,5,"KBwV"],[57,39,29,130,110,96,0,"MyMaNSQbNCMaNCQbNiUbNCQaNSUbNiUcNyUcNyYcOCYcOScd"]]],["w443647277",[-3853.976,1270.613,-3801.903,1317.927],[[157,144,115,206,198,179,5,"joJonZBzjoNo"],[129,118,94,189,181,164,5,"gXZe"],[176,161,129,217,208,188,0,"pJZ4pZd5p5h6pph6pJZ5o5V4pZZ5o5V3p5l7ppd5p5l6n5F1oJJ1opR3opR2sKGB"]]],["w446798685",[-986.843,-949.922,-961.018,-929.138],[[45,36,3,118,106,28,5,"JR4CLSQDJx8DKSED"],[37,29,2,108,96,25,5,"JR0C"],[52,40,3,124,112,30,0,"LyQDMCUDMSUDMSYDLSMDLiMDLiQDNCgD"]]],["w447280627",[-93.372,-1034.362,-78.097,-1013.187],[[107,31,9,173,99,54,5,"YRwIax8JXhsIWhoIZh0JWRoHaB4JXRsI"],[87,25,8,158,90,49,5,"VxkI"],[119,35,10,182,104,57,0,"ciIKbyEJcyIKbCAJayAJdCIKcSEJbSAJcCEJbiAJax8JcSEKah8JZx4JaB8JaR8JdyMK"]]],["w447280628",[-89.6,-1015.642,-74.459,-992.168],[[164,128,96,210,188,165,5,"pIBgimxRkHFUkHBUjW5TiGpP"],[135,105,79,192,172,151,5,"d1xFcllDh2lPeV5HfmJKhGZNclhCc1lDel9Hd11GeF1GdFpEc1pEb1ZBblZBdVtFblVAdVtEdlxFcVhCfGBIg2ZM"]]],["w449420769",[-371.74,690.91,-354.94,707.967],[[95,81,42,164,153,114,5,"VkkmX1EqUkYk"],[78,67,34,150,140,104,5,"TkMi"],[106,91,48,173,161,120,0,"Y1UtZFYtZVYuYlQtYlUtalsw"]]],["w449631259",[-489.354,-2775.834,-456.666,-2736.636],[[97,101,92,166,169,162,5,"V1tTWFxUYWVcWFtT"],[80,83,76,152,154,148,5,"UFNM"],[109,113,103,175,178,171,0,"ZWlfZWhfZWlgZ2thZGhfZmlgaGtiZmpgbXFnZ2tiZ2phZmphY2ZdY2de"]]],["w449910748",[-1837.67,-516.07,-1807.48,-481.27],[[32,21,5,101,82,38,5,"HRMFIBUF"],[26,17,4,92,74,34,5,"GhEE"],[36,23,6,107,87,41,0,"IRUGIhUGIhYGJBcGIBUFIRUFHxQFIBQF"]]],["w454442678",[-1733.034,-984.095,-1652.206,-934.124],[[50,31,20,122,100,80,5,"LhwSMR4UKxsRMB0TLBsRKhoRLh0TLBsSMh8ULRwS"]]],["w454693283",[-1075.004,-1358.715,-1059.325,-1340.655],[[74,40,17,147,112,74,5,"QyQPSigRQSMPSCcRRCUQRiYQ"],[61,33,14,134,102,67,5,"OB8NPSEOOh8NOyAO"]]],["w455882165",[-847.362,-1171.271,-826.739,-1156.328],[[36,21,8,106,83,50,5,"HhIHJBUIIRMHHxIH"],[29,17,7,96,75,45,5,"HREH"],[40,25,9,112,88,53,0,"IxYIJBYIJhgJJRcIJBcIJhgIJxgJKBkJ"]]],["w458493525",[771.975,2388.765,786.735,2403.245],[[28,11,18,95,61,77,5,"GQoQHAsS"],[23,10,15,86,55,70,5,"FwoP"],[32,13,20,100,65,81,0,"HgwTHgwSIA0U"]]],["w459842204",[1217.443,1647.712,1257.528,1687.258],[[184,130,35,221,189,105,5,"pnYguIIjmm0doXIfm24eoXEfmWwdoHEem20dpnUg"],[207,145,39,232,199,111,0,"v4YkwIckxIklw4klxYoluYEjuoIjvoUkvYUkwYckwogkwIYkwogltH4is30itX8iuIEjt4Ejt4AjtoAitn8iuoMj"]]],["w465562760",[-136.292,-1442.342,-110.008,-1419.546],[[44,36,10,117,106,57,5,"KCAJLCQKJh8JKCEJ"],[36,29,9,107,96,51,5,"JB0J"],[51,40,11,123,112,60,0,"MSYLLiQKMScLMicLLyUKMCUKMCYKMygL"]]],["w465562763",[-146.191,-1487.261,-126.978,-1459.748],[[134,87,21,192,158,83,5,"eU8ThlcVeU4T"],[110,71,17,176,144,75,5,"bkcR"],[151,98,25,202,166,88,0,"jFsXiFgXiVkXjVsXj10Yi1oXiloXjVwXiFkXkV4Yk18YilkXjlwXk2AYiFgWl2IZ"]]],["w475493662",[-491.268,-908.088,-473.932,-891.543],[[125,93,49,186,163,121,5,"aE0pfV0xaU4pbFAqelsw"],[103,77,39,170,149,110,5,"Z00n"]]],["w475913148",[-48.052,-86.171,20.202,-58.918],[[33,18,10,102,77,56,5,"HhAJIRIKIBIKHRAJHA8IGg4I"],[37,20,10,108,81,59,0,"IRIJIhIJIBEJHxEIIxMKIhMJIxMJJBQKJRQKJBMK"]]],["w476215103",[-54.929,-1087.209,-32.781,-1037.341],[[138,74,10,194,147,58,5,"ikoKeUEJdT8IekEJdD4IbzwIcz4IeEEJeEAJ"]]],["w476215105",[176.832,-1064.278,227.078,-1041.741],[[45,22,10,118,84,55,5,"LRYKJxMJJhIIJhMIKBMJJBII"]]],["w476215106",[184.693,-1028.108,234.958,-1005.132],[[45,22,10,118,84,55,5,"LRYKJxMJJhIIJBIIJhMIKBMJ"]]],["w476215107",[192.632,-991.689,242.859,-969.422],[[25,10,1,88,58,14,5,"GQoBFwkBFgkBFAgBFQgB"],[27,11,1,93,61,15,0,"GQoBGAoBGgoB"]]],["w476467681",[195.482,-1139.058,218.248,-1089.162],[[45,22,10,118,84,55,5,"LRYKKBMJKRQJJRIIJhMIJBIIJhIIJxMJ"]]],["w476467682",[132.812,-1175.798,183.078,-1153.022],[[45,22,10,118,84,55,5,"LRYKJxMJJBIIJhIIJhMI"]]],["w476475661",[965.773,1995.652,1008.808,2038.698],[[138,74,10,194,147,58,5,"d0AJikoKcz4IeEAJdD4IdT8IeUEJekIJekEJ"]]],["w476475666",[1011.823,1949.872,1054.878,1992.918],[[138,74,10,194,147,58,5,"ikoKfkMJfUMJcz0IeEAJdD4Icz4IeEEJeUEJbzwIbzsI"]]],["w476475672",[1058.252,1903.432,1101.287,1946.468],[[138,74,10,194,147,58,5,"ikoKeUEJfUMJdD4IeEAJcz4IeEEJ"]]],["w476475677",[862.593,2096.822,905.648,2139.868],[[138,74,10,194,147,58,5,"ikoKeUEJeEAJcz4Icz0Id0AJdD4IfUMJ"]]],["w476475682",[812.152,2146.332,855.177,2189.328],[[138,74,10,194,147,58,5,"ikoKeUEJeEAJcz4IeEEJdD4I"]]],["w476475692",[1077.984,1856.954,1122.266,1898.716],[[170,99,20,213,167,79,5,"jlIRqmMUlFYRpmEUjlMRol4TlVcRm1oSj1MRmloSkFQRllgSmVkS"]]],["w476478468",[1135.411,1709.671,1177.369,1753.7],[[138,74,10,194,147,58,5,"ikoKfUMJeUEJdD4IbzsIdT8IcDwIeEEJekEJ"]]],["w476478470",[1194.783,1764.912,1237.758,1808.028],[[138,74,10,194,147,58,5,"ikoKfUMJfkMJdD4IeEEJeUEJcz4IbjsIeEAJbzsI"]]],["w476478475",[1030.691,1613.93,1072.47,1658.12],[[138,74,10,194,147,58,5,"ikoKeEAJeUEJdD4Icz4IbzsIekEJdT8IfUMJeEEJ"]]],["w476478481",[642.599,2025.109,687.851,2065.652],[[138,74,10,194,147,58,5,"ikoKekEJdT8JdT8IeUEJcDwIdD4IbjsIcz4IeEEJeEAJfUMJ"]]],["w476478484",[763.656,2169.255,807.345,2211.675],[[170,99,20,213,167,79,5,"nFsSqmMUpmEUkFQRllcSj1MRol4TlVcSj1QRilAQjlMRjlIRlFYRmlkSmVkS"]]],["w476478489",[630.267,1968.437,676.052,2008.222],[[138,74,10,194,147,58,5,"ikoKf0QJeUEJfUMJdD4IbzwIdT8IekEJdT8Jdj8JekIJ"]]],["w476478796",[541.649,1926.538,573.201,1960.401],[[138,74,10,194,147,58,5,"cz4IikoKdD4IfUMJeUEJbzsIbjsIeEEJbzwIekEJ"]]],["w476478797",[501.649,1877.369,533.42,1911.061],[[45,22,10,118,84,55,5,"KRQJLRYKJhMIJxMJJhIIJBIIKBMJ"]]],["w476478798",[583.279,1975.468,614.821,2009.332],[[138,74,10,194,147,58,5,"cz4IikoKdD4IfUMJbzsIeUEJekEJ"]]],["w476479302",[885.142,2048.982,927.699,2092.479],[[138,74,10,194,147,58,5,"fUMJikoKcz0Icz4IbzsIdD4IeUEJbzwIeEAJfkQJ"]]],["w476479303",[1096.15,1652.16,1140.68,1693.62],[[138,74,10,194,147,58,5,"fUMJeEAJikoKcz4IeEEJdD4IdT8IeUEJdT8JekEJfkMJfkQJ"]]],["w476922100",[2076.094,1763.115,2149.445,1784.826],[[118,62,38,181,135,109,5,"XzIfdj4mZzYhZDQgaDYhXjIeYDIfaDchXjEeYzQgZjYh"]]],["w476922101",[2073.214,1806.843,2146.436,1827.756],[[118,62,38,181,135,109,5,"XzIfdj4mZzYhYzQgXjIeZjYhXjEeaDchaDYhYDIf"]]],["w476926128",[2207.041,1640.04,2258.22,1694.27],[[66,49,26,139,121,91,5,"OywXQjEaOisXNScVOSsXNSgVPCwY"],[54,39,21,127,110,83,5,"NSYUMyUUMiQTNicV"],[74,55,29,146,128,96,0,"RTMbRTQbRjQbRjQcRDMbQzIaQjEaRDIbQTAaQTAZQzEaSjcd"]]],["w476926130",[2162.642,1815.601,2216.389,1867.369],[[146,65,5,199,138,40,5,"ezcEkkEFhTsFejYEiz4FdTQEfzgEgDkEfzkEdjUEgzsF"]]],["w476926131",[2071.444,1851.054,2132.116,1870.096],[[146,65,5,199,138,40,5,"fDcEjj8FgDkEij0FejYEfzkEhDsFfjgEhzwFgzsF"]]],["w476926134",[2001.79,2126.46,2052.929,2180.72],[[152,124,86,203,185,157,5,"iXBOmHxWhWxLgGhIemRFhW1Lhm1Me2RFh25MfWZGfWZHh25NfmZHjHJP"]]],["w476926135",[2050.591,2072.909,2101.61,2127.28],[[152,124,86,203,185,157,5,"inBOmHxWf2hIemRFhGxLhWxLe2RFgGhIhm1MfGVGi3FPinFO"]]],["w476926137",[1927.062,2070.212,1979.328,2123.479],[[146,65,5,199,138,40,5,"hDsFkkEFfzkEejYEiz4FgDkEdjUEhTsFdjQEejcEhjwFfTcEeDUEgToEfzgEgzsF"]]],["w476926143",[1872.602,2131.312,1925.038,2184.418],[[146,65,5,199,138,40,5,"hDsFkkEFfjgEeTYEiz4FdDQEfzkEdjQEejYEhTsFgDkEgTkEgzsF"]]],["w476926151",[1985.171,2049.181,2037.139,2102.719],[[146,65,5,199,138,40,5,"gDkEhjwFfDcEdzUEgTkEfzkEfzgEejYEezcEdjUEhTsF"]]],["w476926155",[2026.834,1988.364,2045.815,2048.916],[[146,65,5,199,138,40,5,"ejYEkkEFhDsFeTYEjj8FejcEfzkEgDkEezcEhTsFhzwFgzsF"]]],["w476926158",[1992.169,1932.909,2042.181,1988.062],[[146,65,5,199,138,40,5,"gDkEhTsFdzUEgTkEejcEfjgEeTYEfzkEjj8FfDcE"]]],["w476926159",[2030.8,1978.609,2045.811,1989.436],[[146,65,5,199,138,40,5,"ejYEgDkEjj8Fiz4FhzwF"]]],["w476926160",[2026.245,2047.844,2041.666,2059.399],[[146,65,5,199,138,40,5,"gDkEiz4FejYEhzwFgzsF"]]],["w476926161",[2100.15,2035.52,2140.97,2078.671],[[152,124,86,203,185,157,5,"e2RFmHxWhGxLemNFf2hIhW1LgGlJhWxLe2VGinFOiXBO"]]],["w476926162",[2126.264,1974.564,2144.867,2035.007],[[152,124,86,203,185,157,5,"mHxWgWlJf2hIemNFgGlJf2dIfmdHgGhIhWxLh25MlHlU"]]],["w476926164",[2080.109,1925.139,2135.621,1974.832],[[152,124,86,203,185,157,5,"mHxWi3FPhW1LgGhIe2VGe2RFhWxLhGxLeWNFemNFf2hIi3FOinFO"]]],["w476926917",[2028.045,1731.276,2047.644,1791.974],[[31,27,22,100,93,84,5,"GRYSHxsWGhcSHhoVHRkUGhcTHBkUHBgUHRoVGhYSGxgT"]]],["w476928222",[1602.268,1459.748,1655.352,1513.503],[[168,136,67,212,193,140,5,"knY6qIhDjHE4hm02jHI4mHs9h202pIVBmXw9k3c6h242"],[138,112,55,194,177,128,5,"inA3"],[188,152,75,223,203,147,0,"sI5GsY9GspBHs5BHr41Gro1Gr45GsI9Gro1FsY9HroxFrYxFvJhLt5RJ"]]],["w476928223",[1552.522,1511.151,1604.998,1564.228],[[121,88,68,183,159,141,5,"b1E+eVhEa048ZEg4Ykc3a008ak08Y0g3ak07YUc3blA+aU07"],[99,72,56,167,145,129,5,"XkQ1XEM0YUY3Y0g4"],[135,99,76,193,167,148,0,"fFtGf11IgF5Ie1pFfVtGfVxGfVxHflxHfl1HellFelpFd1dDdlZCeFhEellEh2NMdFVBdFVCeFhDd1hDf11H"]]],["w476928224",[1660.551,1398.93,1711.67,1453.2],[[125,93,49,186,163,121,5,"cVQsfV0xbVEraU4pd1gvZUsoblIrblErak8pb1MsZ00oZ00pbFAq"],[103,77,39,170,149,110,5,"XUUjYkklZ00nX0ck"]]],["w476928225",[1899.616,1347.896,1952.454,1401.884],[[62,42,23,135,114,87,5,"OScVPioXNyUUNSQUPCkWMyITNCMTOSYVNiUUOCYV"],[51,34,20,123,104,79,5,"MyIU"],[69,48,26,142,120,92,0,"PywYQS0YQi4ZQS0ZQCwYQC0YQy8ZRTAa"]]],["w476928229",[1728.457,1387.687,1776.684,1444.084],[[125,93,49,186,163,121,5,"clUtfV0xaU4pd1gvZUsoblIrelswcFMscVQsak8qZkwoc1Utb1MrZ00oc1YtdFYtbFAqaE0pdFcu"],[103,77,39,170,149,110,5,"XUUjYkklZ00nX0ckZEsm"]]],["w476929096",[1762.702,1297.602,1815.548,1350.308],[[125,93,49,186,163,121,5,"cVQsfV0xclUtblIrZUsnd1gvZUsoak8qb1MsZ00paE0pcFMselswb1Ira08qZ0woa1Aqc1YtbFEr"],[103,77,39,170,149,110,5,"XUUjZ00nYkkl"]]],["w476963216",[1689.291,1456.441,1743.429,1507.789],[[40,36,31,112,107,100,5,"Ih8aJyMeIyAbKCQfIR4ZIR0ZIx8bJCEcJCAc"],[33,30,26,102,97,91,5,"HxwYHx0ZIR4a"],[45,41,35,118,113,106,0,"KSUgKSYgKichKychKiYgKiYhKCUfKCQfLSkjLCgiJiMeJyMe"]]],["w476963823",[2301.061,1697.171,2355.049,1748.61],[[82,54,26,154,127,91,5,"SC8XUjYaQisVQiwVRS0WSzEYSDAX"],[68,43,21,141,116,83,5,"PygTQSkUQioURCsV"],[92,61,29,162,134,96,0,"VTkbVjkbVzobVzocVTgbTDIYUDUZUTYaTDMYTjQZTzQZUjYaUTYZUTUZTzUZUzcaXD0dVDgbVzkbUjcaVDgaWjsc"]]],["w476966094",[1110.847,1956.105,1154.984,1999.774],[[170,99,20,213,167,79,5,"m1oSpmEUqmMUj1MRlVcSol4TiVAQlVcRjlMRj1QRjVIRlFYRmlkSmloSilAQllcSkFQRmVkS"]]],["w476966095",[1155.756,1910.276,1199.264,1954.545],[[170,99,20,213,167,79,5,"m1oSpmEUqmMUj1MRlFYRjlMRol4TkFQRlVcSjlIRh08QiVAQlVcRmVkS"]]],["w476966096",[1035.947,2032.236,1079.873,2076.114],[[170,99,20,213,167,79,5,"llcSqmMUm1oSpmEUj1MRol4TlVcSlFYRlVYRjlMRjlIRmloSmlkSiE8QlVcRkFQRiVAQmVkS"]]],["w476973263",[1470.34,2905.48,1536.11,2962.341],[[170,99,20,213,167,79,5,"ilAQol4TkVQRqmMUlVcRpmEUkFQRlVcSlFYRlVYRiVAQnFsSjlMRj1MRiE8QmVkS"]]],["w476973264",[1537.937,2953.047,1599.984,3014.234],[[170,99,20,213,167,79,5,"kVQRol4Tl1gSqmMUm1oSj1MRi1EQllcSpmEUlVcSjlMRkFQRj1QRm1sSnFsSmVkSlFYRnVwT"]]],["w476973267",[1598.072,2997.952,1659.518,3059.708],[[133,104,35,191,171,105,5,"dVsfeV8ghWgjcFgeb1YdeF4geV4gcFcdb1cddFoeblYdgmUidFsfcFgdcVge"],[109,84,29,175,156,96,5,"alIcaFAcZU4b"],[149,116,39,201,180,111,0,"imwkimskjm4liWskjW4ljG0ljW0li2wkhWgjhmgjiWokiGokh2kji20kiGojgWUigmUihWcjhGcjkXEmhmkjgGQigWQilXQn"]]],["w476973272",[1688.325,2983.724,1768.925,3060.696],[[170,99,20,213,167,79,5,"jlIRiE8QjlMRlVcRm1oSlVcSj1MRlFYRj1QRmloSkFQRllcSmVkS"]]],["w477066847",[1912.695,2790.164,1965.295,2844.385],[[50,23,14,122,86,69,5,"LRUNMhcOKhMMLBQMKBMLMRYO"],[40,18,11,111,78,62,5,"KBIL"],[56,26,17,129,91,73,0,"NBgQNRkQNRgQMhcPMxgPMxgQMRcPNhkQNhkRNxkROBoR"]]],["w477162863",[1657.852,3050.853,1688.957,3066.928],[[170,99,20,213,167,79,5,"iVAQol4TjlMRnVwTh08QlFYRj1MRlVcRmVkS"]]],["w477168341",[-1349.142,515.828,-1324.908,533.842],[[6,17,44,43,74,117,5,"BQ8mBhEsBQ8o"],[5,14,36,38,67,107,5,"BQ4k"],[7,20,51,46,78,123,0,"BhIuBhItBhIvBxMwBxMvBhMvBxQyBxQz"]]],["w481715709",[1966.105,1795.635,2027.065,1814.426],[[31,27,22,100,93,84,5,"GhcSHhoVHRkUGRYSGxgTHRoVHBgU"]]],["w498489600",[-2590.253,457.826,-2502.946,505.264],[[118,90,73,181,160,146,5,"bFJDdlpJZEw+aFBBa1JC"],[97,74,60,166,146,133,5,"YUo8"],[132,100,82,190,168,154,0,"eVxLdllJdlpJelxMfV5NfF5NeVtLdVlJclZHcldHdVhJdlpKfV9Oel1Md1pKe11MfV9NeFtLeFtKe11Nc1dHcVZGdVhIc1dIhGRSfl9OfmBOgGFQgWJQ"]]],["w505271407",[671.548,908.757,692.393,932.262],[[164,159,147,210,207,200,5,"lJCFpJ+Tjop/j4uBioV7j4uA"],[135,130,121,192,189,183,5,"h4J5"],[184,178,165,221,218,210,0,"q6aapqGVp6KWrKebrqmcqaSYrqicqaOXrKaap6GVqKKWqaOYraebr6mdqqWZq6aZq6WZpaCUpqCVp6GWsKqesaufs62hs62gqqSYpZ+UqKOXs66hpqCUuLKl"]]],["w511118177",[142.212,-1417.608,162.798,-1381.483],[[45,22,10,118,84,55,5,"JhIILRYKJhMIJxMJJBIIKBMJ"]]],["w511118178",[131.573,-1370.017,168.047,-1349.273],[[45,22,10,118,84,55,5,"JhMILRYKKBMJJxMJJhII"]]],["w517237519",[681.816,1199.985,743.713,1307.653],[[29,30,31,97,98,99,5,"GRobHR4fFxgZGBkaGhobGBgZGxscGxwcGRkaGhscHB0e"],[25,25,25,88,89,90,5,"GRkZ"],[33,34,35,102,103,104,0,"Hx8gHyAgHyAhHh8gHR4fHR0eHR4eHh4fHh8fHB0eISIjICEi"]]],["w517237524",[683.657,933.698,725.092,1090.453],[[14,11,14,68,61,67,5,"DAoMDgsOCwkLDAkMDQoN"],[11,10,11,61,55,61,5,"CwoL"],[17,13,15,72,65,71,0,"DwwOEAwODwsNDwwNEQ0P"]]],["w517328638",[-703.087,-68.212,-680.133,-15.798],[[171,127,38,214,187,109,5,"kGsgq38mi2cflm8hlW8hj2ogiWYeimYfjmogp3wl"],[141,104,31,196,171,99,5,"jWgf"],[192,142,43,225,197,115,0,"pnslp3wlqHwmq34mqn4mtocpqH0mqX0mqn0mq38mrH8msoMorYAnroEnsIMosIIosIInsYMorH8nsoQorIAntYYproAns4Qor4EntIUotoYppnolp3slwI4r"]]],["w517328641",[-828.354,-218.455,-707.526,-144.984],[[130,72,11,189,145,60,5,"bTwJcT8KaDoJdkEKbT0JbDwJaDkJ"]]],["w525660144",[117.371,130.306,145.446,185.12],[[168,175,186,212,216,222,5,"maCqpKu1qK+6jJGbmJ6okpiikpihkZehl52njJKbk5mjoKaxmZ+phoyVjZOdjpOdnaOto6q0nqSunqSvnaSunKOtnKKtmJ+ooaiz"]]],["w525663525",[-3297.989,666.961,-3266.592,727.818],[[17,11,7,73,62,47,5,"DgkGEQsHDwoGEAoG"],[14,10,6,66,56,42,5,"DgoG"],[18,14,8,77,66,50,0,"EQ0HEQ0IEA0HEg4I"]]],["w525663526",[-3343.151,728.08,-3281.75,757.511],[[54,29,13,127,97,65,5,"LBcKNh0NLxkLMRoMLBcLLRgL"],[43,25,10,116,88,59,5,"KxkK"],[61,33,14,134,102,69,0,"OB4NNx4NNx0NOh8NOR8NOB8NPSEO"]]],["w525663527",[-3426.231,780.779,-3364.819,809.751],[[6,8,3,44,49,29,5,"BQcDBggDBgcDBQcCBQYC"],[5,6,3,39,44,26,5,"BQYD"],[7,9,4,47,52,31,0,"BggEBwgEBwkE"]]],["w537063412",[471.008,388.738,487.121,405.411],[[157,139,88,206,195,159,5,"jn5QnYtYiHhMjX1Pj35Q"],[129,114,72,189,178,145,5,"gXJI"],[176,156,99,217,205,167,0,"noxZo5FcpJFcn41aoo9bppReoY9bppNepJJcn41ZoI1ap5ReoI5apZJdopBbo5BcpJJdoY5appNdsJxj"]]],["w560455811",[1933.366,2261.886,1971.423,2299.154],[[139,121,66,195,183,139,5,"fW08i3lCfm48fm08fW07"],[114,99,54,178,167,127,5,"cmM2"],[156,135,74,205,193,146,0,"kX5Fkn5FkX1FlIBGk4BGk39GkH1FkH1Ekn9Fk39FnIdK"]]],["w560455812",[1937.766,2222.485,1955.264,2240.144],[[161,118,36,208,181,106,5,"kmshoXYkk2wh"],[132,97,29,190,166,96,5,"hGEd"],[180,132,40,219,190,112,0,"pnolp3olp3slqn0mqHslq30mqnwmtIQo"]]],["w560465596",[-687.717,-208.345,-568.195,-172.755],[[133,116,80,191,180,152,5,"b2BChXRQdGVGbmBCb2FDa11AdGVFdWZGa15BbF5BcGJEdmdHcWJEbV9BcGFDcGJDeGlIgnFO"]]],["w560465598",[-666.373,-132.327,-603.075,-90.908],[[133,116,80,191,180,152,5,"dGVGhXRQc2RFb2BDb2FDc2VFeGlIa11AalxAal1AdWZGbmBCgnFO"]]],["w560467973",[291.313,-1011.512,310.706,-992.32],[[112,92,45,177,162,118,5,"Xk0mcFwtYVAnXU0lWUkkYlAnYlEn"],[92,76,37,162,148,108,5,"XEwl"],[126,103,52,186,171,124,0,"fmc0"]]],["w560467979",[35.538,-1881.062,51.902,-1856.888],[[39,32,39,110,101,110,5,"Ix0jJyAnIRshIhwi"],[32,26,32,100,92,100,5,"IBog"],[44,36,44,116,107,116,0,"KiIqKSEpKSIpKiMqKCEoKCAoKyMrJh8mJyAnLCQs"]]],["w560472200",[-2487.245,473.719,-2438.069,537.804],[[139,111,46,195,176,119,5,"eWEoi28ueWAofWQpeGAofmUqemEof2Uq"],[114,91,38,178,161,108,5,"clsm"],[156,124,53,205,185,125,0,"jHAwjXAwj3IxjnEwkHIxlnczlngzmHk0kXQxknQylHUykHMxlHYyk3Uyj3Ewj3Exl3gzknQxkXMxjG8wnHw1lXYzlXczjG8v"]]],["w560493562",[-3925.898,1321.032,-3829.942,1417.618],[[66,34,9,139,104,53,5,"PB8IQiIJNxwINx0IOx8IOB0I"],[54,28,7,127,95,48,5,"NhwH"],[74,39,10,146,110,56,0,"RCQJRSQJRiUJQyMJRiUKRSUJQiMJSicK"]]],["w563782969",[-1045.402,-818.242,-1018.328,-789.488],[[14,7,4,69,46,34,5,"DAYDDgcEDQYE"],[17,8,5,73,49,36,0,"DwcFEAcFEAgFDwcEDgcEEQgF"]]],["w564433610",[624.08,1090.098,672.452,1211.96],[[100,82,78,168,154,150,5,"W0tHZFJOWEhEUUI/UEI/V0hEV0dEUEI+U0RBVEVBVEVCYlBM"],[82,68,64,154,141,137,5,"UkRA"],[112,92,87,177,162,158,0,"Z1VQaFVRaldSaFVQaldTYVBMYlBMYlFMZFJNZFJOY1JNaFZRaVZRY1FNZVNPZlRPZlNPZVNOZ1RQYVBLa1hTbFhUbVpVbVlVaVZScFxX"]]],["w571425912",[3.034,-2320.186,20.857,-2301.684],[[173,108,36,215,174,107,5,"nWIhrWwknmMhlV0f"],[142,89,30,197,159,97,5,"jlke"],[194,121,41,226,183,113,0,"s3AmtHAmt3Ins28msm8muHMntXEmtnEmrm0lr20luHIntnInsW4lsG4ltHEmwnkp"]]],["w622033362",[2101.103,1423.442,2121.207,1443.418],[[149,114,86,201,178,157,5,"h2dOlXJWh2hOhmdN"],[122,93,71,184,163,143,5,"el1H"],[167,127,96,211,187,165,0,"m3ZZnHdannhbn3lbnHZanHZZnXdamnVZp39g"]]],["w640336045",[-397.652,-1208.592,-363.748,-1102.518],[[40,29,29,112,97,97,5,"IxkZKB0dIhgYJRsbIRgYIBcXJBoaIhkZIxoaJxwcJhwc"],[33,25,25,102,88,88,5,"IRkZ"],[45,33,33,118,102,102,0,"KR4eKh4eKB4eKh8fKx8fKB0dLCAgJx0dJxwcLSEh"]]],["w642082405",[-1737.732,617.439,-1703.148,651.512],[[7,8,11,47,50,62,5,"BwgLBgcJ"],[8,9,14,50,53,66,0,"BwgNCAkNCAgNCAkO"]]],["w644681818",[-2606.183,300.608,-2563.408,338.753],[[88,51,6,159,123,42,5,"Ty4FWDMGUC4F"],[72,40,5,145,112,38,5,"SCgF"],[99,57,7,167,130,45,0,"XDUHXTUHXjYHXTYHXDUGYzkH"]]],["w645979026",[-1053.208,-1267.807,-1033.473,-1248.872],[[151,96,26,202,165,91,5,"l2Aag1MXhVQXiVcYglMW"],[169,107,29,212,174,96,0,"mGAanGMbnWMbmGEam2IboGUbl2AamWEan2UboWYcmmEanWQbnGIbnmQbn2Qb"]]],["w648803514",[217.978,-1046.613,230.213,-1034.838],[[43,30,17,115,98,76,5,"JxsPKx4RJhoP"],[35,25,14,105,89,69,5,"IxkO"],[49,34,20,121,103,80,0,"LB4SLB8SLR8SLSATLiATLR8TLyATMSIU"]]],["w691235404",[390.407,-1354.175,419.464,-1324.906],[[69,36,10,142,107,58,5,"PyEJRSQKPiEJ"],[57,30,9,130,97,52,5,"OR4J"],[77,41,11,150,113,61,0,"RyYKSCYKSScKTSkL"]]],["w701851848",[-313.293,789.568,-293.672,809.103],[[87,55,36,158,128,107,5,"Si4eVzckTzIhSS4eTDAfVTYj"],[71,44,30,144,117,97,5,"Rywe"],[98,62,41,166,135,113,0,"VzclWjkmWzomWDglXTsnWjklXDsnWzkmXDonXDomVTYkVjYkVzckVTYjYj4pYDwo"]]],["w705495004",[-3725.433,955.356,-3678.267,996.143],[[42,37,32,114,108,101,5,"JiEdKiUgJiIdIx8bJSEcJSAcJB8bJyId"],[34,30,26,104,98,92,5,"Ih4a"],[48,42,36,120,114,107,0,"LCchLSchLSciLSgiLigiLCYhMCok"]]],["w708461967",[1292.653,818.863,1395.247,891.038],[[21,20,25,82,79,88,5,"ExIXFRQZEhEVEhIW"],[17,15,20,74,72,80,5,"EQ8U"],[23,21,27,87,83,93,0,"FRMZFhQZFhQaFRQZFBMYFRMYFBIXExIXFBIYFxUb"]]],["w709195041",[-2284.439,49.784,-2263.543,73.039],[[44,17,1,117,75,9,5,"KA8BLBEBJQ4BIw4BJg8B"],[36,14,1,107,68,7,5,"JA4B"],[51,20,1,123,79,10,0,"LxMBMBMBLhIBLxIBLBEBLRIBMRMBMhMBMhQBLREBMxQB"]]],["w711079127",[-13.711,480.419,12.622,545.662],[[141,116,79,196,180,151,5,"emVFjXRPdmFCe2VFemVE"],[115,95,65,179,165,138,5,"c19B"],[158,130,88,206,189,159,0,"k3lSlHpSlntTlXtTj3ZQkHdQkXhRkXdRjnVPknhRlnxUlHlSj3VPkHZQnoJYknlSknhSlHpTlXpT"]]],["w711085856",[-464.009,-2797.399,-443.901,-2775.871],[[97,74,36,166,147,107,5,"V0MgYUokWEMgWEMh"],[80,61,30,152,134,97,5,"UD0e"],[109,83,41,175,155,113,0,"Zk4mZk4nZ08nZk0mZ04naE8nZU0mYkslY0slZEwmbVMp"]]],["w713322384",[-7.145,-2347.725,13.015,-2322.595],[[116,73,28,180,146,94,5,"aUIZdEkcakIZ"],[95,60,22,165,133,85,5,"XzwW"],[130,82,31,189,154,99,0,"eUwdek0deU0de04de00deEwddUocdEkcd0sceEsdfE4dglIffE4efU8eflAef1Aedkoc"]]],["w715394223",[79.318,-2001.862,102.462,-1974.007],[[103,80,58,170,152,131,5,"WkYzZ1A6U0AvXkk1WkYyXUg0VkMx"],[84,66,46,155,139,119,5,"VEIu"],[115,90,65,179,160,138,0,"Z1E6a1M8a1Q9aFE7alM8bVU9aVI8bVY+c1pBa1Q8aVM8Z1A6bFU9aVI7aFI7bFQ9bVU+"]]],["w719435180",[-946.803,-1042.363,-926.977,-1006.857],[[66,44,9,139,116,52,5,"OSYIQiwJPCgI"],[54,36,7,127,106,47,5,"NiQH"],[74,50,10,146,122,55,0,"Qy0JQy4JRC4JRS8JRi8JRS4JQi0JRjAKRzAKSDEKSjIK"]]],["w727071832",[-289.485,-344.815,-259.985,-267.765],[[133,116,80,191,180,152,5,"cGJDcWJEb2FDcGFDeWpJdGVGa11Aa15AdWZGal1AdGVFalxAa15BbF5BgnFOeWlJfm5M"]]],["w727071833",[-311.595,-270.725,-259.175,-245.065],[[133,116,80,191,180,152,5,"dGVGeWpJbF5Ba15Ba11Aal1AcWJEdWZGbF9Ba15AgnFO"]]],["w729667904",[-2689.504,465.875,-2643.595,493.124],[[161,108,28,208,174,94,5,"kmIZoWwck2Mak2IZ"],[132,89,22,190,159,85,5,"hFkW"],[180,121,31,219,183,99,0,"p3AdqHEdqXEdqnIdqnMdo20cpG4cpm8dpW8cpnAdrXQerHQer3Yeq3MdsHYep3Edo24com0coWwcoGwcqXIdtHkf"]]],["w742629670",[-3854.312,1176.247,-3842.688,1187.643],[[27,27,17,93,93,74,5,"FxcOGxsRGBgP"],[22,22,14,85,85,67,5,"FhYO"],[30,30,20,98,98,78,0,"GhoRGhoSGxsSHR0THBwTHh4U"]]],["w746381778",[-2336.03,639.93,-2252.341,654.629],[[156,82,50,205,154,122,5,"nFIyiUgsg0Uq"]]],["w746381779",[-2354.491,639.56,-2335.53,734.901],[[45,21,14,118,83,66,5,"JhIMLRUOJxIMKRMN"],[37,17,10,108,75,60,5,"JREK"],[52,25,15,124,88,70,0,"MBcOMRgOMRcOLxYNLxcOMhgOMxgPLhYNLRYNNBkP"]]],["w761702397",[-40.766,-2101.236,-17.365,-2080.444],[[15,14,17,70,68,76,5,"Dg0PDw4RDQwODQwPDAwODg0Q"]]],["w787965984",[-319.402,-1999.922,-294.018,-1983.698],[[32,23,10,101,87,55,5,"HBQJHRUJIBcK"],[26,20,8,92,79,50,5,"GhQI"],[36,26,10,107,92,58,0,"IRgJIhgJIhkJIBcJIhkKIxkKIRcJJBoK"]]],["w878240913",[1207.05,1636.669,1220.01,1651.37],[[35,22,10,105,85,56,5,"IBQJIxYKHxQJ"],[29,18,8,96,77,50,5,"HRII"],[39,25,10,111,90,59,0,"JBcJJRgJJRgKJRcJJxkK"]]],["w878904122",[470.487,-1270.114,544.292,-1226.626],[[23,22,22,87,84,84,5,"FRQUFxYWExMTFBMTExIS"],[20,18,18,79,76,76,5,"FBIS"],[26,25,25,92,89,89,0,"GBcXGRgYGBgYGhkZFxYWFxcX"]]],["w879565451",[-1035.752,-784.582,-1015.408,-747.488],[[34,29,34,104,96,104,5,"HhkeIh0iHBgcHxofHRgd"],[28,23,28,95,87,95,5,"HBcc"],[39,32,39,110,101,110,0,"JB4kJR4lIx0jJB0kJyAnJR8lJh8m"]]],["w881534914",[-44.17,1212.39,-23.49,1231.49],[[133,58,17,191,131,75,5,"eDUPhToReDQPeTUP"],[109,46,14,175,119,68,5,"bS4O"],[149,65,20,201,138,79,0,"ijwTiz0TjT0TizwTjT4Tjj4TijwSjD0TiTwSlUEU"]]],["w882743311",[1723.771,3087.681,1770.658,3137.75],[[54,37,31,127,108,99,5,"MSIcNiUfLyAbMSEc"],[43,30,25,116,98,90,5,"Kx4Z"],[61,42,35,134,114,104,0,"OCcgOighOScgOSchNiUfNSUfNyYgPSoj"]]],["w882786870",[30.098,-1859.542,54.558,-1836.268],[[133,56,17,191,129,74,5,"bi4OhTgRczEPdDEPgjcRcC8Oay0OeDMP"],[109,45,14,175,118,67,5,"bS0O"],[149,63,20,201,136,78,0,"izsTjDsThzkSiDoSjTwTiToSiDkSjjwTijoTijsThjkSjTsTgjcRgzcSgzgShTgSgjcShDgSlT8UkT0U"]]],["w883665990",[37.27,-2265.81,73.93,-2241.97],[[109,55,25,175,128,88,5,"YTEWbTcZXzAWYzIXXjAWZTMX"],[90,44,20,160,117,80,5,"WiwU"],[122,62,27,184,135,93,0,"bzgZbzkZczoZbzgYdDsacTkZcToZczsaczsZcjoZbjgYcDkZbTgYbTcYbDcYazcYej4bazYY"]]],["w883678200",[-797.243,-51.552,-785.198,-43.428],[[25,20,18,89,81,78,5,"FREPGBQSFhEQGRQSFxIQ"],[20,17,15,81,73,71,5,"FBEP"],[28,22,21,94,86,82,0,"GRMSGRMTGRQTGhQTGhUUGxUUGhQUHBYV"]]],["w884019463",[-505.069,643.83,-491.6,656.549],[[8,9,4,50,52,34,5,"BwgDCAkEBwgE"],[7,7,3,45,47,30,5,"BwcD"],[9,10,5,53,55,36,0,"CAkECAkFCQoFCQkFBwgE"]]],["w884277119",[-330.24,695.1,-252.331,761.681],[[50,31,20,122,100,80,5,"Lh0SLRwSMh8UKhoRLBsRLhwSLBsSMR4UKxoR"]]],["w884285545",[-1037.982,-1210.002,-994.348,-1129.058],[[127,81,22,187,153,84,5,"cUgUf1EWbEUTdUsUc0kUaUMSfE8Vb0cTZkESakQScEcTZ0ISa0QTakMSbkYTa0QSdEoU"],[104,67,18,171,140,76,5,"aEMS"],[142,91,25,197,161,89,0,"glMXglQXg1QXhlYYh1YYgVMXhVYXflAWflEWf1EWjlsZhVUXhFQXhFUXgFIXf1IWgFIWiFcYilgYilkYgVIX"]]],["w884285549",[-1142.77,-1747.282,-1114.257,-1687.578],[[127,115,84,187,179,155,5,"f3NUcWZKcGVKa2FHdGlNZ11EdGlMb2RJc2hMbmRJfHBSamBGc2lMZlxDbGJHcGZKdWpN"],[142,129,94,197,188,163,0,"gnZWg3dXg3dWhnpZhnlZh3tZfnNUf3NUf3RUgHRVhHhXgHRUgHVVgXVVhHhYhXlYiHxagXVWiXxbin5cin5bhXhYgXZWgndWh3taiHtain1bfnJThnlYh3pZjoFe"]]],["w884285553",[-1185.452,-1625.572,-1156.308,-1562.513],[[255,173,65,255,215,138,5,"15I3/61B4Jg53pc51ZA23ZY435c504825pw73pY5zYs06J071ZE2zIs0+ak/8qQ+"],[209,142,53,234,197,126,5,"0Y41"],[255,194,73,255,226,145,0,"67ND7LNE7LRE5q9C5K5B8bdF6rJD6bJD8LdF67JD7LND5a9C5a5C5a5B569C8rhF7bRE7rVE6LBC77ZE8bhF57BC6LFD9LpG6bFD9btG+L1H77VE7bVE+b1H87lG9LlG1KI93ag/3qlA1qM936pA46xB4qxB3Kg/3qk//8JJ"]]],["w884285565",[-1231.525,-1389.005,-1188.525,-1318.085],[[36,32,13,107,101,65,5,"HxsLJCANIBwMIx8NIR0MIBwLHhsLHxwLIR4M"],[30,26,10,97,92,59,5,"HhoK"],[41,36,14,113,107,69,0,"JSENJiENJyINJSANJSAMJiINJCAMIx4MIx8MKSQOKCMO"]]],["w884728863",[-93.572,-1238.281,-74.978,-1202.728],[[52,22,1,125,85,14,5,"LhMBNBYBLxQB"],[42,18,1,114,77,12,5,"KhIB"],[59,25,1,132,90,15,0,"NhcBNxcBOBgBNRYBNRcBNxgBORgBOhgBNBYBOxkB"]]],["w884815540",[14.895,-1975.056,45.766,-1884.525],[[15,14,17,70,68,76,5,"DQwPDw4RDg0QDAsODQwODg0P"]]],["w884815547",[-11.265,-2100.415,25.845,-1983.705],[[15,14,17,70,68,76,5,"DAwODg0QDQwPDw4RDQwODAsODg0P"]]],["w885575832",[-4392.991,1568.149,-4370.209,1589.421],[[128,74,20,188,147,80,5,"dEMSgEoU"],[105,61,17,172,134,73,5,"aT0R"],[144,83,22,198,155,85,0,"hk0Uhk0ViE8ViE4VhU0Uh04ViU8VilAVjFEVkFMW"]]],["w886390610",[94.825,-533.242,150.092,-449.952],[[72,49,23,145,121,86,5,"QSwVSDEXQi0VOicSOigTQS0VOScS"],[59,39,18,132,110,78,5,"OycS"],[81,55,26,153,128,91,0,"SzMYTDQZSTIXSTIYTDQYTTQZSjMYSDEXSTEXSjIYRzAXRzEXRjAXRC4WRjAWRS8WRi8WTjUZTzUZTDMYTzYZUTcaTTUZ"]]],["w886392312",[508.789,14.869,514.602,29.942],[[58,29,4,131,97,34,5,"NBoEOh0ENRoEMRgDMBgD"],[65,33,5,138,102,36,0,"PiAFOx4FPyAFPR8FPB4FPh8FPB8FOh4EOR0EOh0EQSEF"]]],["w886725955",[466.158,1844.917,484.453,1863.443],[[161,151,121,208,202,183,5,"jINpoZd5kYhtgXlh"],[132,123,99,190,185,167,5,"hHtj"],[180,169,135,219,212,193,0,"qJ5+qZ5+qZ9/q6CAqqCAq6GAp51+qJ1+qZ5/pJp7pZp7o5l7ppx8ppt8n5V3npV3n5Z3oJZ4oZd5oZd4npR2oJd4p5x9oph6nZR2nZN2npR3tKmH"]]],["w890908558",[-34.87,-2230.571,-19.199,-2213.279],[[25,3,3,88,30,26,5,"FgMDGQMDFQIC"],[20,3,2,80,27,23,5,"FAMC"],[27,4,3,93,32,28,0,"GQQDGAQDGgQDFwMDGAMDGwQD"]]],["w890908559",[-31.34,-2216.67,-15.91,-2200.78],[[17,17,20,76,76,81,5,"Dw8REREUDw8S"],[14,14,17,69,69,73,5,"Dg4R"],[20,20,22,80,80,86,0,"ExMUEhIUExMVEhITERETFBQW"]]],["w891424503",[1956.692,2217.002,2027.728,2271.169],[[68,49,29,141,121,97,5,"Pi0bRDEdPy0bPSwaPiwa"],[56,39,25,129,110,88,5,"NyYYOCcZ"],[76,55,33,148,128,102,0,"RjMfRzMfSDQfRjMeRTIeRjIeRzQfQS8cQzEdQzAdTDchSjYg"]]],["w964593698",[-4797.62,-1711.321,-4779.359,-1693.329],[[125,93,49,186,163,121,5,"cVQsfV0xclUtelsw"],[103,77,39,170,149,110,5,"Z00n"]]],["w966721415",[-35.593,-753.193,-19.627,-731.417],[[39,32,15,110,101,71,5,"IhwNJyAPIx0O"],[32,26,13,100,92,64,5,"IBoN"],[44,36,17,116,107,75,0,"KSEQKCAPKCEPKSIQKiIQKCEQLCQRJyAPJh8PKyMR"]]],["w966724444",[97.673,-1360.147,109.286,-1344.973],[[45,22,10,118,84,55,5,"LRYKJhIIJxMJ"]]],["w966774305",[-355.411,-932.331,-342.509,-910.009],[[101,67,17,169,140,72,5,"WDoPZUMRWz0PWzwPVDgO"],[83,55,14,154,128,65,5,"UzcO"],[113,75,18,178,147,76,0,"aUYRZkQQZ0QQakYRa0cRaEURaUURY0IQZEIQZUMQcUsS"]]],["w966800251",[-1002.218,-1663.838,-978.252,-1639.622],[[128,111,59,188,176,132,5,"c2Q1gG87b2AzdGQ1"],[105,91,48,172,161,120,5,"aVsw"],[144,124,66,198,185,139,0,"h3Q+inc/i3hAh3U+iHY/jHlAiHU/iHU+iXY/hnM9kHxChnQ+g3E8hHE8hXI9hHI9hHI8gnA8g3A8hXM9"]]],["w966821209",[-17.312,-2152.363,-.077,-2136.938],[[20,20,5,81,81,40,5,"FBQFEhIF"],[22,22,6,86,86,43,0,"FBQFExMFFBQGFRUGFhYG"]]],["w966821259",[-82.671,-2263.411,-60.139,-2238.248],[[14,14,11,66,67,61,5,"DAwKDAwJDg4LDQ0KCwsJ"],[10,11,10,60,61,55,5,"CgsK"],[15,15,13,70,71,65,0,"DQ0LDQ0MDg4MDw8N"]]],["w969460131",[-2071.465,-195.396,-2047.995,-170.865],[[147,138,93,200,194,163,5,"gHhRk4pde3ROhXxUhX1U"],[121,113,77,183,177,149,5,"eXFN"],[165,154,105,210,204,172,0,"lYtfkIdckYhcloxfmI5gk4lel41gk4ldkYdckYhdmI5hkIZcnZJkmY9impBinJJjmo9im5Bim5FjnJJkn5RlnpRloZZmmY9hnJFjpZpp"]]],["w970338557",[-2117.575,-281.655,-2068.635,-242.584],[[51,39,13,124,110,63,5,"LiMMMycNKyELMiYN"],[41,32,10,113,100,57,5,"KSAK"],[58,44,14,131,116,67,0,"NikNNyoNOiwONSkNNykNNSgNNCcNNCgNOSsO"]]],["w970338559",[-2130.615,-215.236,-2109.874,-194.854],[[151,112,53,202,177,126,5,"iGUwl3A1f14s"],[123,92,43,185,162,115,5,"e1wr"],[169,126,60,212,186,133,0,"nnY4n3c4oHc5n3c5n3Y4oXg5nXU4nnU4lG40lG41lW81l3A2l3E2lnA1l3A1lG81mXI2mnM3nHQ3m3Q3qX48"]]],["w981342011",[55.338,938.648,74.042,954.722],[[86,96,97,157,165,166,5,"SlNUVmBhS1RUTldYTVZX"],[71,79,80,143,151,152,5,"R09Q"],[96,107,109,165,174,175,0,"WWRmWWNlWmRmW2VnVmBiV2FjWGJkW2ZoV2FiWWRlWGNkWmVmWGJjYGtt"]]],["w982300786",[-308.525,-2806.345,-291.395,-2790.125],[[80,63,63,152,136,136,5,"SDk5UD8/QzU1RTc3"],[66,51,51,139,124,124,5,"QjMz"],[90,70,70,160,143,143,0,"VEJCVUJCVEFBUkBAU0FBU0BAUT8/VkNDTj09Tz09UD4+Tz4+WEREWkZG"]]]];var Fl=new Map;for(let[i,[e,t,n,s],r]of lf)for(let a=Math.floor((e-.08)/250);a<=Math.floor((n+.08)/250);a++)for(let o=Math.floor((t-.08)/250);o<=Math.floor((s+.08)/250);o++){let h=function(f,u,d,m,b,p,g){let v=g<<24|f<<16|u<<8|d;l.has(v)||l.set(v,[]),l.get(v).push({id:i,x:e-.08,z:t-.08,u:n+.08,v:s+.08,R:m,G:b,B:p})},c=a+"_"+o;Fl.has(c)||Fl.set(c,new Map);let l=Fl.get(c);for(let[f,u,d,m,b,p,g,v]of r){if(!v){h(f,u,d,m,b,p,g);continue}let T=atob(v),w=f*f+u*u+d*d;for(let _=0;_<T.length;_+=3){let M=T.charCodeAt(_),x=T.charCodeAt(_+1),S=T.charCodeAt(_+2),I=(M*f+x*u+S*d)/w,R=L=>Math.min(255,Math.round(L*I));h(M,x,S,R(m),R(b),R(p),g)}}}var zi={x:-1388.682,z:-886.925,h:Math.PI/2+167.32*Math.PI/180},hf=Math.cos(167.32*Math.PI/180),uf=Math.sin(167.32*Math.PI/180);function ff(i,e){return[zi.x+hf*i-uf*e,zi.z+uf*i+hf*e]}var T7=ff(-4.61,-6.87),E7=ff(-4.61,.3);var Q4=new Float64Array(1),I7=new Int32Array(Q4.buffer);function kl(i,e){if(e===ul)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===cr||e===ca){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===cr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function df(i){let e=new Map,t=new Map,n=i.clone();return pf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function pf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)pf(i.children[n],e.children[n],t)}var U1=class extends Jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Wl(t)}),this.register(function(t){return new ql(t)}),this.register(function(t){return new jl(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new Kl(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new Hl(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new Xl(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new Gl(t)}),this.register(function(t){return new N1(t,We.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new N1(t,We.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new sh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ai.extractUrlBase(e);a=Ai.resolveURL(l,this.path)}else a=Ai.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new er(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===vf){try{a[We.KHR_BINARY_GLTF]=new rh(e)}catch(f){s&&s(f);return}r=JSON.parse(a[We.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new fh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case We.KHR_MATERIALS_UNLIT:a[f]=new Vl;break;case We.KHR_DRACO_MESH_COMPRESSION:a[f]=new ah(r,this.dracoLoader);break;case We.KHR_TEXTURE_TRANSFORM:a[f]=new oh;break;case We.KHR_MESH_QUANTIZATION:a[f]=new ch;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Z4(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function At(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var We={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gl=class{constructor(e){this.parser=e,this.name=We.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new _e(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Qt);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Fi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Kr(h),l.distance=f;break;case"spot":l=new Jr(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ni(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Vl=class{constructor(){this.name=We.KHR_MATERIALS_UNLIT}getMaterialType(){return Lt}extendParams(e,t,n){let s=[];e.color=new _e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,bt))}return Promise.all(s)}},Hl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Wl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return At(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(r,r)}return Promise.all(s)}},ql=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return At(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},jl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_DISPERSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Xl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return At(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Yl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SHEEN}getMaterialType(e){return At(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,bt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Jl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Kl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_VOLUME}getMaterialType(e){return At(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(r[0],r[1],r[2],Qt),Promise.all(s)}},Ql=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IOR}getMaterialType(e){return At(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Zl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SPECULAR}getMaterialType(e){return At(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(r[0],r[1],r[2],Qt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,bt)),Promise.all(s)}},$l=class{constructor(e){this.parser=e,this.name=We.EXT_MATERIALS_BUMP}getMaterialType(e){return At(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},eh=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return At(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},th=class{constructor(e){this.parser=e,this.name=We.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},nh=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},ih=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},N1=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},sh=class{constructor(e){this.name=We.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Tn.TRIANGLES&&l.mode!==Tn.TRIANGLE_STRIP&&l.mode!==Tn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,d=[];for(let m of f){let b=new De,p=new N,g=new an,v=new N(1,1,1),T=new Zs(m.geometry,m.material,u);for(let _=0;_<u;_++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),T.setMatrixAt(_,b.compose(p,g,v));let w=null;for(let _ in c)if(_==="_COLOR_0"){let M=c[_];T.instanceColor=new fi(M.array,M.itemSize,M.normalized)}else if(_!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"){if(w===null){let x=T.geometry;w=new it,w.name=x.name;for(let S in x.attributes)w.setAttribute(S,x.attributes[S]);for(let S in x.morphAttributes)w.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&w.setIndex(x.index),w.morphTargetsRelative=x.morphTargetsRelative;for(let S of x.groups)w.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(w.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(w.boundingSphere=x.boundingSphere.clone()),w.drawRange.start=x.drawRange.start,w.drawRange.count=x.drawRange.count,w.userData=Object.assign({},x.userData),T.geometry=w}let M=c[_];w.setAttribute(_,new fi(M.array,M.itemSize,M.normalized))}yt.prototype.copy.call(T,m),this.parser.assignFinalMaterial(T),d.push(T)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},vf="glTF",pa=12,mf={JSON:1313821514,BIN:5130562},rh=class{constructor(e){this.name=We.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,pa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==vf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-pa,r=new DataView(e,pa),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===mf.JSON){let l=new Uint8Array(e,pa+a,o);this.content=n.decode(l)}else if(c===mf.BIN){let l=pa+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ah=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=We.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let f=hh[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=hh[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],d=fr[u.componentType];l[f]=d.name,c[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let b=d.attributes[m],p=c[m];p!==void 0&&(b.normalized=p)}f(d)},o,l,Qt,u)})})}},oh=class{constructor(){this.name=We.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ch=class{constructor(){this.name=We.KHR_MESH_QUANTIZATION}},F1=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,f=(n-t)/h,u=f*f,d=u*f,m=e*l,b=m-l,p=-2*d+3*u,g=d-u,v=1-p,T=g-u+f;for(let w=0;w!==o;w++){let _=a[b+w+o],M=a[b+w+c]*h,x=a[m+w+o],S=a[m+w]*h;r[w]=v*_+T*M+p*x+g*S}return r}},$4=new an,lh=class extends F1{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return $4.fromArray(r).normalize().toArray(r),r}},Tn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gf={9728:lt,9729:ft,9984:ar,9985:zo,9986:ta,9987:ln},xf={33071:mn,33648:zs,10497:Kt},Bl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},e5={CUBICSPLINE:void 0,LINEAR:$i,STEP:Zi},Ol={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function t5(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ft({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wn})),i.DefaultMaterial}function ms(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ni(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function n5(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let f=e[l];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],f=l[1],u=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function i5(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function s5(i){let e,t=i.extensions&&i.extensions[We.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zl(t.attributes):e=i.indices+":"+zl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+zl(i.targets[n]);return e}function zl(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function uh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function r5(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var a5=new De,fh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Z4,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new tn(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Qr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new er(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ms(r,o,s),ni(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[We.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ai.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Bl[s.type],o=fr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Ze(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Bl[s.type],l=fr[s.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,b,p;if(d&&d!==f){let g=Math.floor(u/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,T=t.cache.get(v);T||(b=new l(o,g*d,s.count*d/h),T=new ts(b,d/h),t.cache.add(v,T)),p=new Pi(T,c,u%d/h,m)}else o===null?b=new l(s.count*c):b=new l(o,u,s.count*c),p=new Ze(b,c,m);if(s.sparse!==void 0){let g=Bl.SCALAR,v=fr[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,_=new v(a[1],T,s.sparse.count*g),M=new l(a[2],w,s.sparse.count*c);o!==null&&(p=new Ze(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let x=0,S=_.length;x<S;x++){let I=_[x];if(p.setX(I,M[x*c]),c>=2&&p.setY(I,M[x*c+1]),c>=3&&p.setZ(I,M[x*c+2]),c>=4&&p.setW(I,M[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=gf[u.magFilter]||ft,h.minFilter=gf[u.minFilter]||ln,h.wrapS=xf[u.wrapS]||Kt,h.wrapT=xf[u.wrapT]||Kt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==lt&&h.minFilter!==ft,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(d,m){t.parse(u,d,m)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(u){return new Promise(function(d,m){let b=d;t.isImageBitmapLoader===!0&&(b=function(p){let g=new Ct(p);g.needsUpdate=!0,d(g)}),t.load(Ai.resolveURL(u,r.path),b,void 0,m)})})}let f=h.then(function(u){return l===!0&&o.revokeObjectURL(c),ni(u,a),u.userData.mimeType=a.mimeType||r5(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[We.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[We.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[We.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new di,$t.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new $s,$t.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ft}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[We.KHR_MATERIALS_UNLIT]){let f=s[We.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new _e(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Qt),o.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,bt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ht);let h=r.alphaMode||Ol.OPAQUE;if(h===Ol.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ol.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Lt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Te(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==Lt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Lt){let f=r.emissiveFactor;o.emissive=new _e().setRGB(f[0],f[1],f[2],Qt)}return r.emissiveTexture!==void 0&&a!==Lt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,bt)),Promise.all(l).then(function(){let f=new a(o);return r.name&&(f.name=r.name),ni(f,r),t.associations.set(f,{materials:e}),r.extensions&&ms(s,f,r),f})}createUniqueName(e){let t=at.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[We.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return bf(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=s5(l),f=s[h];if(f)a.push(f.promise);else{let u;l.extensions&&l.extensions[We.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=bf(new it,l,t),l.mode===Tn.TRIANGLE_STRIP?u=u.then(d=>kl(d,ca)):l.mode===Tn.TRIANGLE_FAN&&(u=u.then(d=>kl(d,cr))),s[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?t5(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let d=0,m=h.length;d<m;d++){let b=h[d],p=a[d],g,v=l[d];if(p.mode===Tn.TRIANGLES||p.mode===Tn.TRIANGLE_STRIP||p.mode===Tn.TRIANGLE_FAN||p.mode===void 0){let T=r.isSkinnedMesh===!0,w=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");T&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=T&&w?new is(b,v):new ot(b,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===Tn.LINES)g=new Br(b,v);else if(p.mode===Tn.LINE_STRIP)g=new rs(b,v);else if(p.mode===Tn.LINE_LOOP)g=new Or(b,v);else if(p.mode===Tn.POINTS)g=new Ui(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&i5(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ni(g,r),p.extensions&&ms(s,g,p),t.assignFinalMaterial(g),f.push(g)}for(let d=0,m=f.length;d<m;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&ms(s,f[0],r),f[0];let u=new vt;r.extensions&&ms(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,m=f.length;d<m;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new St(S1.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new cs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ni(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let f=a[l];if(f){o.push(f);let u=new De;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ss(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],m=s.samplers[d.sampler],b=d.target,p=b.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;b.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",v)),l.push(m),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],m=f[2],b=f[3],p=f[4],g=[];for(let T=0,w=u.length;T<w;T++){let _=u[T],M=d[T],x=m[T],S=b[T],I=p[T];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let R=n._createAnimationTracks(_,M,x,S,I);if(R)for(let L=0;L<R.length;L++)g.push(R[L])}let v=new jr(r,void 0,g);return ni(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,a5)});for(let d=0,m=f.length;d<m;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,m=f[0];h.pivot=new N().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Li:l.length>1?h=new vt:l.length===1?h=l[0]:h=new yt,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(r.name&&(h.userData.name=r.name,h.name=a),ni(h,r),r.extensions&&ms(n,h,r),r.matrix!==void 0){let f=new De;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new vt;n.name&&(r.name=s.createUniqueName(n.name)),ni(r,n),n.extensions&&ms(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,f=c.length;h<f;h++){let u=c[h];u.parent!==null?r.add(df(u)):r.add(u)}let l=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof $t||u instanceof Ct)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Gi[r.path]===Gi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Gi[r.path]){case Gi.weights:h=bi;break;case Gi.rotation:h=vi;break;case Gi.translation:case Gi.scale:h=Ni;break;default:n.itemSize===1?h=bi:h=Ni;break}let f=s.interpolation!==void 0?e5[s.interpolation]:$i,u=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){let b=new h(c[d]+"."+Gi[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=uh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof vi?lh:F1;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function o5(i,e,t){let n=e.attributes,s=new gn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),o.normalized){let h=uh(fr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,c=new N;for(let l=0,h=r.length;l<h;l++){let f=r[l];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,m=u.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),u.normalized){let b=uh(fr[u.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new on;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function bf(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=hh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return He.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${He.workingColorSpace}" not supported.`),ni(i,e),o5(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?n5(i,e.targets,t):i})}var{sin:V7,cos:H7,hypot:W7,min:q7,max:j7,floor:X7,abs:Y7}=Math,J7=Math.PI*2;var dh=new Map;function ph(i,e,t,n,s,r){let a=t-i,o=n-e,c=a*a+o*o||1,l={x:i,z:e,dx:a,dz:o,d:c,r:s,base:r};for(let h=Math.floor((Math.min(i,t)-s-1.5)/8);h<=Math.floor((Math.max(i,t)+s+1.5)/8);h++)for(let f=Math.floor((Math.min(e,n)-s-1.5)/8);f<=Math.floor((Math.max(e,n)+s+1.5)/8);f++){let u=h*65536+f;dh.has(u)||dh.set(u,[]),dh.get(u).push(l)}}var k1=(i,e)=>[-264.9+.18149*i+.98339*e,360+.98339*i-.18149*e];for(let[i,e,t]of[[2.25,-9.6],[9.55,-9.55],[16.3,-9.6],[-.35,-2.7,1],[24.95,-2.45,1],[24.72,5.5,1],[-14.3,-3.5],[-14.2,7.75],[-8.75,7.75]]){let n=t?0:.76,s=t?.76:0;ph(...k1(i-n,e-s),...k1(i+n,e+s),.32,.53)}for(let[i,e]of[[5.9,-9.9],[13.1,-9.9],[24.8,3.95]])ph(...k1(i,e),...k1(i,e),.26,.53);var yf=30.94/Math.hypot(30.94,6.62),Af=-6.62/Math.hypot(30.94,6.62),_f=(i,e)=>[-806.25+i*yf+e*Af,38.56+i*Af-e*yf];for(let i of[-1,1])ph(..._f(i*15.82,-9.28),..._f(i*15.82,9.28),1.53,1.15);var u5=250,B1=3*u5,f5=new Uint8Array(B1*B1),ma=new jn(f5,B1,B1,Bi);ma.minFilter=ma.magFilter=ft;ma.unpackAlignment=1;ma.needsUpdate=!0;var d5=new Te(1e6,1e6);var Tf=["Turf_D","Dust_D","Edge","Grain_D","Wear","Grain_N","Turf_N","Dust_N"],mh={roads21:{value:ma},origin21:{value:d5},hasEdge15:{value:0},earth8:{value:0}};for(let i of Tf)mh["pc"+i]={value:null};var p5=Tf.map(i=>"uniform sampler2D pc"+i+";").join(`
`)+`
uniform float earth8,hasEdge15;uniform sampler2D roads21;uniform vec2 origin21;vec2 detail371;`;var m5=new U1().setMeshoptDecoder(rf),D1={...Nl,...mh,tL:{value:null},night:{value:0},snow:{value:0},time:{value:0},sky:{value:new _e(.6,.72,.85)},tS:{value:null}};var ux=new tn;var g5=()=>{let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new as(i)},z1=g5();var Ef;async function x5(){let i=await fetch("player/aral6.nw");if(!i.ok)throw Error("Aral "+i.status);let e=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),t=new Uint32Array(e,0,1)[0],n=4+t,[s,r,a]=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),o={};await Promise.all(Object.entries(a).map(async([u,[d,m]])=>{let b=URL.createObjectURL(new Blob([new Uint8Array(e,n+d,m)],{type:"image/webp"}));try{let p=o[u]=await new tn().loadAsync(b);p.wrapS=p.wrapT=Kt,p.anisotropy=4,["head","bodytex","iris","white"].includes(u)&&(p.colorSpace=bt),u.endsWith("_n")&&p.repeat.set(8,8)}finally{URL.revokeObjectURL(b)}}));let c=(u,d)=>({color:u,roughness:.85,normalMap:d,normalScale:new Te(.32,.32)}),l={top:c(new _e(.03,.066,.125),o.knit_n),pants:c(new _e(.062,.056,.042),o.twill_n),shoes:c(13092544,o.mesh_n),face:{map:o.head,color:new _e(1.54,1.52,1.53),roughness:.82,normalMap:o.normal,normalScale:new Te(.5,-.5)},body:{map:o.bodytex,color:new _e(1.42,1.36,1.33),roughness:.72},eyes:{map:o.white,roughness:.23},teeth:{color:6305333,roughness:.57},hairbase:{color:2104087,roughness:.75},hair:{color:1644052,alphaTest:.53,alphaMap:o.density,side:ht,roughness:.64},brows:{color:5520176,alphaTest:.325,alphaMap:o.browmask,side:ht,roughness:.86}},h=s.map(([u,d,m,b,p,g,v,T,w])=>{let _=new it;for(let[x,S,I,R,L]of[["position",Float32Array,3,b],["normal",Int16Array,3,p,1],["uv",Float32Array,2,g],["skinIndex",Uint8Array,4,v],["skinWeight",Float32Array,4,T]])_.setAttribute(x,new Ze(new S(e,n+R,d*I),I,!!L));_.setIndex(new Ze(new Uint16Array(e,n+w,m),1)),u==="body"&&sf(_);let M=new Ft(l[u]);return u==="eyes"&&(M.onBeforeCompile=x=>{x.uniforms.iris={value:o.iris},x.fragmentShader=`uniform sampler2D iris;
`+x.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   vec2 q=(vMapUv-.5)*3.16;float f=length(q);
   diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(iris,q*.5+.5).rgb*2.3,1.-smoothstep(.44,.51,f));`)}),{k:u,g:_,m:M}}),f={};for(let[u,[d,m]]of Object.entries(r))f[u]={count:d,data:new Float32Array(e,n+m,d*55*12)};return{pieces:h,poses:f}}var xa=class{constructor(){this.root=new vt,this.root.name="Aral",this.time=0,this.ready=(Ef??=x5()).then(({pieces:e,poses:t})=>{if(this.dead)return;this.poses=t,this.mat=new Float32Array(660);let n=Array.from({length:55},()=>new Li);this.rig=new ss(n,n.map(()=>new De));for(let{k:r,g:a,m:o}of e){let c=new is(a,o);c.name=r,c.frustumCulled=!1,c.receiveShadow=!0,c.castShadow=!["eyes","teeth","brows"].includes(r),c.bindMode=Oo,c.bind(this.rig,new De),this.root.add(c)}let s=new ot(new qt(1.06,.88).rotateX(-Math.PI/2),new Lt({map:z1,color:0,transparent:!0,opacity:.61,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));s.position.y=.034,this.shadow=s,this.root.add(s),this.animate(0,0,0)}).catch(e=>{Ef=null,console.error("Aral",e)})}pose(e,t,n,s,r,a,o=0){this.root.position.set(e,t,n),this.root.rotation.y=-s,this.rig&&this.animate(Math.abs(r),a,o)}animate(e,t,n){let s=Math.abs(n)>.32?n>0?"takeoff":"fall":e<.18?"idle":e>3.1?"run":"walk";s!==this.clip&&(this.blend=this.clip?0:1,this.from=this.mat.slice(),this.time=0,this.clip=s),this.shadow.visible=Math.abs(n)<.34;let{count:r,data:a}=this.poses[s];this.time+=t*(s==="idle"?15:s==="run"?30*e/3.75:s==="walk"?30*e/1.65:30);let o=s==="takeoff"?Math.min(r-1,36+this.time*1.8):s==="fall"?Math.min(r-1,22+this.time):this.time%r,c=Math.floor(o),l=o-c,h=c*660,f=(c+1)%r*660;this.blend=Math.min(1,this.blend+t*7.5);let u=this.mat;for(let d=0;d<660;d++)u[d]=(1-this.blend)*this.from[d]+this.blend*(a[h+d]*(1-l)+a[f+d]*l);for(let d=0;d<55;d++){let m=d*12;this.rig.bones[d].matrixWorld.set(u[m],u[m+1],u[m+2],u[m+3],u[m+4],u[m+5],u[m+6],u[m+7],u[m+8],u[m+9],u[m+10],u[m+11],0,0,0,1)}}dispose(){this.dead=!0,this.root.removeFromParent(),this.rig?.dispose(),this.shadow?.geometry.dispose(),this.shadow?.material.dispose()}};var b5;async function Rf(i){let e=new xa,[,t]=await Promise.all([e.ready,b5??=fetch("city11/helm.bin").then(n=>n.arrayBuffer()).then(n=>new Float32Array(n))]);if(!e.rig||t.length!==660)throw Error("AralBoat");return e.poses={idle:{count:1,data:t}},e.clip=null,e.animate(0,0,0),e.shadow.visible=!1,e.root.name="AralBoat",i.add(e.root),e}var gh={gale:{n:"Gale GT",v:66,a:11.5,g:1.5,L:2.72,r:.345,d:6.3},argent:{n:"Argent",v:50,a:7.6,g:1.2,L:2.58,r:.3,d:6.2},barkhan:{n:"Barkhan",v:56,a:8.6,g:1.2,L:3.02,r:.405,d:7,off:1},sting:{n:"Sting",v:52,a:10.6,g:1.35,L:2.95,r:.44,d:6.4,off:1}};Object.assign(gh,{steppe:{n:"STEPPE",v:53,a:8.8,g:1.28,L:2.42,r:.385,d:6.2,off:1},kestra:{n:"KESTRA",v:68,a:11.75,g:1.51,L:2.62,r:.342,d:6.2,off:0},vanta:{n:"VANTA",v:68,a:11.75,g:1.51,L:2.7,r:.35,d:6.2,off:0},rampart:{n:"RAMPART",v:53,a:8.8,g:1.28,L:2.8,r:.358,d:6.4,off:1},veyra:{n:"VEYRA R9",v:68,a:11.75,g:1.51,L:2.806,r:.345,d:6.3,off:0},onyx:{n:"ONYX GT",v:68,a:11.75,g:1.51,L:2.845,r:.357,d:6.4,off:0},rift:{n:"RIFT 04",v:68,a:11.75,g:1.51,L:2.971,r:.353,d:6.8,off:0},dune:{n:"DUNE XR",v:53,a:8.8,g:1.28,L:3.478,r:.449,d:7.3,off:1},sirocco:{n:"SIROCCO RS",v:68,a:11.75,g:1.51,L:2.446,r:.329,d:6.2,off:0},halo:{n:"HALO S1",v:68,a:11.75,g:1.51,L:3.292,r:.382,d:7.1,off:0},vector:{n:"VECTOR LM",v:68,a:11.75,g:1.51,L:3.024,r:.37,d:6.7,off:0},torq:{n:"TORQ VX",v:53,a:8.8,g:1.28,L:3.478,r:.449,d:7.3,off:1},lynx:{n:"LYNX RX",v:68,a:11.75,g:1.51,L:2.483,r:.302,d:6.2,off:0},strata:{n:"STRATA T2",v:53,a:8.8,g:1.28,L:2.646,r:.3,d:6.2,off:1}});var Px=new tn;var Lx=new qt(3.8,6.8).rotateX(-Math.PI/2);var Ux=30.94/Math.hypot(30.94,6.62),Nx=-6.62/Math.hypot(30.94,6.62);var Fx=3.33/19;var S5={sayan:["Gentra","Sayan",50,7.5,2.5824,.31568],tumar:["Nexia","Tumar",48,7,2.499,.30365],shabada:["Matiz","Shabada",41,6,2.3484,.26771],karvan:["Damas","Karvan",36,5,1.8716,.2832],labo:["","Arba",35,4.9,1.872,.283]};for(let[i,[,e,t,n,s,r]]of Object.entries(S5))gh[i]={n:e,v:t,a:n,L:s,r,d:6.1,g:1.16};var G1=new Map;function T5(i){return G1.has(i)||G1.set(i,(async()=>{let e=await fetch("locals7/"+i+"9.gz");if(!e.ok)throw Error(i);let t=await e.arrayBuffer();new Uint8Array(t)[0]===31&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let n=[];for(let s=0;s<t.byteLength;){let[r,a]=new Uint32Array(t,s,2);s+=8;let o=new Int16Array(t,s,r*8),c=new Uint8Array(t,s,r*16),l=new Int8Array(t,s,r*16),h=new it,f=new Float32Array(3*r),u=new Uint8Array(r*3),d=new Int8Array(r*3);for(let m=0;m<r;m++)for(let b=0;b<3;b++)f[m*3+b]=o[m*8+b]*.001,u[m*3+b]=c[m*16+9+b],d[m*3+b]=l[m*16+6+b];h.setAttribute("position",new Ze(f,3)),h.setAttribute("normal",new Ze(d,3,!0)),h.setAttribute("color",new Ze(u,3,!0)),s+=r*16,h.setIndex(new Ze(new Uint32Array(t,s,a),1)),s+=4*a,n.push(h)}return n})().catch(e=>{throw G1.delete(i),e})),G1.get(i)}var xb=new Xn;var Cf=(i=!1)=>new Ft({vertexColors:!0,roughness:i?.13:.51,side:ht,transparent:i,opacity:i?.57:1});var If=i=>-5.1+14e-5*i,E5=i=>-1211+.225*i,V1=class{constructor(e,t=!1){this.root=new vt,e.add(this.root),this.h=zi.h,this.z=zi.z-Math.cos(this.h)*.7561,this.x=zi.x+Math.sin(this.h)*.7561,this.v=0,this.y=If(this.z),this.time=0,this.skin=Cf(),this.glass=Cf(!0),this.pose(this),this.loaded=T5("cruiser").then(n=>{if(!this.dead)for(let s=0;s<n.length;s++){let r=new ot(n[s],s===3?this.glass:this.skin);s>=7&&r.position.set(.5625,1.12,-.025),this.root.add(r)}}),t||(this.loaded=Promise.all([this.loaded,Rf(this.root).then(n=>{this.dead?n.dispose():this.driver=n})]))}ride(e,t){this.time+=e,this.v+=(t.gas*6-t.brake*4-this.v*(t.hand?2:.27+Math.abs(this.v)*.009))*e,this.v=Math.max(-5,Math.min(19,this.v)),this.h+=e*t.steer*(.48+.4*Math.min(1,Math.abs(this.v)*.25))*(this.v<-.2?-1:1);let n=this.z-Math.cos(this.h)*e*this.v,s=this.x+Math.sin(this.h)*e*this.v;n>-2020&&n<300&&(Math.abs(s-E5(n))<20||Math.hypot(s-zi.x,n-zi.z)<7)?(this.x=s,this.z=n):this.v*=-.2,this.y=If(this.z)+Math.sin(this.time*2.4)*.043,this.pose(this),this.root.rotation.x=.027*Math.sin(this.time*2)+Math.abs(this.v)*.003,this.root.rotation.z=-.012*this.v*t.steer+.02*Math.cos(this.time*1.4)}pose(e){this.root.position.set(e.x,e.y,e.z),this.root.rotation.set(0,-e.h,0,"YXZ")}dispose(){this.dead=!0,this.driver?.dispose(),this.root.removeFromParent(),this.skin.dispose(),this.glass.dispose()}},bb=30.94/Math.hypot(30.94,6.62),vb=-6.62/Math.hypot(30.94,6.62);var H1=[[0,0],[0,-210],[112,-373],[328,-418],[521,-318],[581,-133],[494,7],[342,97],[315,268],[185,425],[-48,485],[-257,420],[-328,268],[-243,127],[-71,101]],Bt=H1.length,xh=3,R5=Bt*xh,dr=(i,e,t)=>Math.max(e,Math.min(t,i)),bh=i=>Math.atan2(Math.sin(i),Math.cos(i)),On=H1.map(([i,e],t)=>{let n=H1[(t+Bt-1)%Bt],s=H1[(t+1)%Bt],r=t?Math.atan2(s[0]-n[0],n[1]-s[1]):0;return{x:i,z:e,h:r,w:t?29:34}}),ii=(i,e)=>Math.hypot(e.x-i.x,e.z-i.z),Vi=(i,e)=>bh(Math.atan2(e.x-i.x,i.z-e.z)-i.h),C5=["boost","shot","guard","mine"],I5=[11,7,13,10],ba=class{constructor(e=()=>{}){this.fx=e,this.t=-3,this.mines=[],this.shots=[],this.winner=0,this.crew=[0,-1,1,-2,2,3].map((t,n)=>({id:n,x:t*7,z:n?18+n%2*9:35,v:0,h:0,turn:0,next:0,time:0,rank:0,stun:0,shield:0,turbo:0,cd:[0,0,0,0],last:0,ai:2+n*.9,hit:0,lean:0})),this.me=this.crew[0]}use(e,t){if(this.t<0||e.time||e.cd[t]>0||e.stun>.1)return!1;if(t===0&&(e.turbo=2.6),t===1){let n=this.crew.filter(s=>e!==s&&!s.time&&ii(e,s)<170&&Math.abs(Vi(e,s))<.65).sort((s,r)=>ii(e,s)-ii(e,r)+50*(Math.abs(Vi(e,s))-Math.abs(Vi(e,r))));this.shots.push({x:e.x+4*Math.sin(e.h),z:e.z-4*Math.cos(e.h),h:e.h,a:e,target:n[0],life:2.2})}return t===2&&(e.shield=3.9),t===3&&this.mines.push({x:e.x-6*Math.sin(e.h),z:e.z+6*Math.cos(e.h),a:e,life:19}),e.cd[t]=I5[t],this.fx(C5[t],e),!0}strike(e,t){if(t.life=0,e.shield>0){this.fx("block",e);return}e.v*=.56,e.stun=.85,e.hit=.42,this.fx("hit",e)}auto(e){let t=On[e.next%Bt],n=Math.sin(e.id*5+e.next*2.1)*(e.id?11:0),s=ii(e,t),r=Vi(e,{x:t.x+n*Math.cos(t.h),z:t.z+n*Math.sin(t.h)});return e.ai<this.t&&e.id&&(e.ai=this.t+1.5+.3*e.id,this.shots.some(a=>a.target===e)?this.use(e,2):this.crew.some(a=>a!==e&&ii(e,a)<100&&Math.abs(Vi(e,a))<.44)?this.use(e,1):(e.next+e.id)%3===0?this.use(e,3):s>100&&Math.abs(r)<.25&&this.use(e,0)),{gas:Math.abs(r)<1.1?1:0,brake:Math.abs(r)>1.15&&e.v>13?1:0,steer:dr(r*2.7,-1,1)}}reset(e){let t=On[(e.next+Bt-1)%Bt],n=On[e.next%Bt];Object.assign(e,{x:e.next?t.x:0,z:e.next?t.z:35,h:e.next?Math.atan2(n.x-t.x,t.z-n.z):0,v:0,turn:0,lean:0,turbo:0}),this.fx("reset",e)}step(e,t){if(this.t+=e,!(this.t<0||this.me.time)){for(let n of this.crew){if(n.time)continue;for(let l of["stun","turbo","shield","hit"])n[l]=Math.max(0,n[l]-e);for(let l=0;l<4;l++)n.cd[l]=Math.max(0,n.cd[l]-e);let s=n.id||!t?this.auto(n):t,r=(n.id?31.8+n.id*.52:36)+(n.turbo?14:0);n.turn+=(s.steer-n.turn)*(1-Math.exp(-e*6)),n.h+=n.turn*e*(.75+.51*Math.min(1,n.v/10))*(n.stun?.6:1),n.lean+=(n.turn*dr(n.v/20,0,1)-n.lean)*e*5;let a=n.stun?0:s.gas*(n.turbo?21:11.7);n.v=dr(n.v+(a-s.brake*17-.065*n.v-.006*n.v*Math.abs(n.v)-Math.abs(n.turn)*n.v*.115)*e,-5,Math.max(r,n.v-10*e)),n.x+=Math.sin(n.h)*n.v*e,n.z-=Math.cos(n.h)*n.v*e;for(let[l,h]of[[-145,-225],[224,235]]){let f=n.x-l,u=n.z-h,d=Math.hypot(f,u);d<27&&(n.x=l+f*27/(d||1),n.z=h+u*27/(d||1),n.v*=-.24,n.hit||this.fx("bump",n),n.hit=.4)}let o=On[n.next%Bt],c=ii(n,o);c<o.w?(n.next++,n.last=this.t,this.fx("gate",n),n.next>R5&&(n.time=this.t,n.rank=++this.winner,this.fx("finish",n))):(c>445||n.id&&this.t-n.last>24)&&(this.reset(n),n.last=this.t)}for(let n of this.crew)for(let s of this.crew){if(n.id>=s.id||n.time||s.time)continue;let r=ii(n,s);if(r>4.6)continue;let a=Math.atan2(s.x-n.x,s.z-n.z),o=Math.sin(a),c=Math.cos(a),l=(4.6-r)*.51;n.x-=o*l,n.z-=c*l,s.x+=o*l,s.z+=c*l,Math.max(0,(n.v*Math.sin(n.h)-s.v*Math.sin(s.h))*o-(n.v*Math.cos(n.h)-s.v*Math.cos(s.h))*c)>4&&(n.v*=.84,s.v*=.84,!n.hit&&!s.hit&&this.fx("bump",n.id?s:n),n.hit=s.hit=.18)}for(let n of this.shots)n.target&&!n.target.time&&(n.h+=dr(Vi(n,n.target),-3*e,3*e)),n.x+=Math.sin(n.h)*e*103,n.z-=Math.cos(n.h)*e*103;for(let n of[...this.shots,...this.mines]){n.life-=e;for(let s of this.crew)if(s!==n.a&&!s.time&&ii(s,n)<4.5){this.strike(s,n);break}}this.shots=this.shots.filter(n=>n.life>0),this.mines=this.mines.filter(n=>n.life>0)}}get pos(){let e=this.me;return e.rank||1+this.crew.filter(t=>t.next>e.next||t.next===e.next&&ii(t,On[t.next%Bt])<ii(e,On[e.next%Bt])).length}};var va=(i,e,t)=>(.46+.14*Math.sin(.031*i+.053*e-.47*t))*Math.sin(.116*i+.234*e-1.6*t)+.24*Math.sin(.324*i-.218*e-1.96*t)+.12*Math.sin(.44*i+.55*e-2.63*t)+.052*Math.sin(-.97*i+.72*e-3.45*t);function Pf(i,e){let t=Math.sin(i.h),n=Math.cos(i.h),s=(l,h)=>va(i.x+t*l+n*h,i.z-n*l+t*h,e),r=s(2.45,0),a=s(-2.45,0),o=s(0,-1.08),c=s(0,1.08);return{y:(r+a+o+c+2*s(0,0))/6-.067,pitch:Math.atan2(r-a,4.9),bank:Math.atan2(c-o,2.16)}}var P5=`
uniform float t;
uniform sampler2D grain,mirror;uniform mat4 proj;
varying vec3 wp;
const vec3 sun=vec3(-.443,.365,-.818);
float n(vec2 p){return texture2D(grain,p).r;}
vec3 dome(vec3 r){
 float h=max(.0,r.y),s=max(0.,dot(r,sun));
 vec3 c=mix(vec3(.54,.79,1.01),vec3(.005,.134,.49),pow(clamp(h*1.22,0.,1.),.33));
 c+=vec3(1.,.64,.32)*(.52*pow(s,9.)+2.3*pow(s,175.)+10.*smoothstep(.99987,.99998,s));
 return c;
}
`;function Lf(i){let e=new Uint8Array(65536),t=994,n=()=>(t=t*16807%2147483647)/2147483647;for(let _=0;_<e.length;_++)e[_]=n()*256;let s=new jn(e,256,256,Bi);s.wrapS=s.wrapT=Kt,s.magFilter=ft,s.minFilter=ln,s.generateMipmaps=!0,s.needsUpdate=!0;let r=new St,a=new De,o=new Zt(640,320),c={value:0},l={t:c,grain:{value:s},mirror:{value:o.texture},proj:{value:a}},h=(_,M,x,S=wn)=>{let I=new ot(_,new jt({side:S,uniforms:l,vertexShader:"uniform float t;varying vec3 wp;void main(){vec3 a=position;"+M+"wp=(modelMatrix*vec4(a,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:P5+"void main(){"+x+`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return i.add(I),I},f=h(new gi(4100,32,16),"",`vec3 r=normalize(wp-cameraPosition);vec3 c=dome(r);
 vec2 p=r.xz/max(.01,r.y+.045)*vec2(.012,.022)+t*.0001;
 float f=n(p)*.54+n(p*2.17)*.26+n(p*4.32)*.13+n(p*9.23)*.07;
 c=mix(c,vec3(1.28,1.18,1.09),smoothstep(.54,.82,f)*smoothstep(.04,.22,r.y)*.82);
 gl_FragColor=vec4(c,1.);`,kt),u=new qt(2,2,216,216);u.rotateX(-Math.PI/2);let d=u.attributes.position;for(let _=0;_<d.count;_++){let M=d.getX(_),x=d.getZ(_),S=Math.max(Math.abs(M),Math.abs(x)),I=49+2150*S**8;d.setXYZ(_,M*I,0,x*I)}let m=h(u,`vec2 p=a.xz+modelMatrix[3].xz;
 a.y=(.46+.14*sin(dot(p,vec2(.031,.053))-.47*t))*sin(dot(p,vec2(.116,.234))-1.60*t)+.24*sin(dot(p,vec2(.324,-.218))-1.96*t)+.12*sin(dot(p,vec2(.44,.55))-2.63*t)+.052*sin(dot(p,vec2(-.97,.72))-3.45*t);`,`
 vec2 p=wp.xz;vec3 d=wp-cameraPosition;float l=length(d);vec3 r=d/l;
 vec2 q=p*.0026+vec2(.0008,-.0014)*t;
 vec2 rip=vec2(n(q),n(q.yx+.56))-.5;
 rip+=(vec2(n(q*3.65+.003*t),n(q*4.25-.006*t))-.5)*.49;
 rip+=(vec2(n(p*.067+.011*t),n(p*.051-.015*t))-.5)*.25;
 float groupPhase=dot(p,vec2(.031,.053))-.47*t;
 float swell=dot(p,vec2(.116,.234))-1.6*t;
 vec2 dn=(.46+.14*sin(groupPhase))*vec2(.116,.234)*cos(swell)+.14*cos(groupPhase)*sin(swell)*vec2(.031,.053)+.24*vec2(.324,-.218)*cos(dot(p,vec2(.324,-.218))-1.96*t)+.12*vec2(.44,.55)*cos(dot(p,vec2(.44,.55))-2.63*t)+.052*vec2(-.97,.72)*cos(dot(p,vec2(-.97,.72))-3.45*t);
 vec3 b=normalize(vec3(-dn.x,1.,-dn.y)+vec3(rip.x,.0,rip.y)*.38);
 vec3 refl=reflect(r,b);float fr=.018+.72*pow(1.-max(0.,dot(-r,b)),5.);
 vec3 col=mix(vec3(.003,.048,.092),vec3(.005,.224,.211),clamp(.41+wp.y*.46+rip.x*.26+n(p*.00014)*.28,0.,1.));
 vec4 loc=proj*vec4(wp.x,0.,wp.z,1.);
 vec2 uv=loc.xy/loc.w*.5+.5+vec2(b.x,b.z)*vec2(.075,.14);
 vec4 ref=texture2D(mirror,clamp(uv,.002,.998));
 vec3 back=mix(dome(refl),ref.rgb,ref.a*.96);
 col=mix(col,back,fr+ref.a*.18)+vec3(1.,.84,.54)*pow(max(0.,dot(refl,sun)),460.)*4.;
 col+=vec3(.75,.91,.95)*smoothstep(.64,.99,wp.y+rip.y*.32)*smoothstep(.18,.58,n(q*4.3+t*.004));
 col=mix(col,vec3(.73,.84,.9),smoothstep(80.,1650.,l)*.86);
 gl_FragColor=vec4(col,1.);`,ht);m.frustumCulled=!1;let b=new it,p=[],g=[],v=[];for(let _=0;_<=1e3;_++){let I=function(L){return Math.pow(.5+.5*Math.sin(L*6+.8*Math.cos(11*L)),2)*(.6+.4*Math.sin(L*3+1))},M=_*Math.PI/500,x=I(M),S=829+91*Math.sin(M*5)+29*Math.cos(M*21)+n()*3,R=22+x*148+6*Math.sin(M*37)+n()*3;for(let L=0;L<13;L++){let F=S+[0,14,34,65,92,120,145,154,150,154,152,230,320][L]+n()*7,D=L===0?-12:L===12?-20:R*[0,.01,.036,.1,.19,.31,.49,.59,.67,.89,1,1,0][L]+n()*2;p.push(95+Math.sin(M)*F,D,Math.cos(M)*F);let k=new _e([13937267,16768173,14337706,12161129,15652271,15654586,15917254,12222545,14528121,14859152,9457709,12226141,7955792][L]).multiplyScalar(.69+n()*.36);if(v.push(k.r,k.g,k.b),_&&L){let G=_*13+L;g.push(G-14,G-13,G,G-14,G,G-1)}}}b.setAttribute("position",new tt(p,3)),b.setAttribute("color",new tt(v,3)),b.setIndex(g),b.computeVertexNormals();let T=new Ft({vertexColors:!0,side:ht});T.onBeforeCompile=_=>{_.uniforms.grain={value:s},_.vertexShader=`varying vec3 land;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
land=position;`),_.fragmentShader=`varying vec3 land;uniform sampler2D grain;
`+_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 q=vec2(land.x*.7+land.z*.5,land.y*2.)*.001;
 float a=texture2D(grain,q).r+.5*texture2D(grain,q*5.).r;
 diffuseColor.rgb*=.58+.46*a+.13*sin(land.y*1.16+sin(land.x*.09)+a);`)},i.add(new ot(b,T));let w=(_,M)=>{c.value=M,f.position.copy(_.position),m.position.set(_.position.x,0,_.position.z)};return w.reflect=(_,M,x,S)=>{if(S<.69){l.mirror.value=null;return}l.mirror.value=o.texture,r.copy(x),r.position.y*=-1;let I=x.getWorldDirection(new N);I.y*=-1,r.up.set(0,-1,0),r.lookAt(I.add(r.position)),r.updateMatrixWorld(),a.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),m.visible=f.visible=!1,_.shadowMap.autoUpdate=!1,_.setClearColor(0,0),_.setRenderTarget(o),_.render(M,r),_.setRenderTarget(null),m.visible=f.visible=!0,_.shadowMap.autoUpdate=!0},w}function Df(){let i,e=0,t;function n(){if(i){try{i.close()}catch{}i=null}e=0}document.addEventListener("visibilitychange",()=>{document.hidden&&n()}),addEventListener("pagehide",n);function s(){i?.readyState===1&&i.send(t)}return r=>{if(!r||document.hidden||!navigator.onLine){i&&n();return}let a=Date.now();if(!(a<e)){if(e=a+12e3,i?.readyState===1){s();return}if(i?.readyState!==0){if(!t){try{t=localStorage.nrVisitor31}catch{}if(!/^[a-f0-9]{32}$/.test(t||"")){t=Array.from(crypto.getRandomValues(new Uint8Array(16)),o=>o.toString(16).padStart(2,"0")).join("");try{localStorage.nrVisitor31=t}catch{}}}try{let o=new URL("api/visitor31",document.baseURI);o.protocol=o.protocol==="https:"?"wss:":"ws:";let c=i=new WebSocket(o);c.onopen=()=>{i===c&&(e=Date.now()+12e3,s())},c.onclose=()=>{i===c&&(i=null)}}catch{}}}}}var ke=i=>document.getElementById(i),L5=ke("view"),En=new Xs,hn=new St(60,1,.18,4800),Hi=new I1({canvas:L5,antialias:!0,powerPreference:"high-performance"});Hi.toneMapping=Zr;Hi.toneMappingExposure=1.14;En.fog=new Fr(15457994,85e-5);var wi=new Fi(16769974,3.5);En.add(wi,wi.target,new tr(13100287,8033166,1.75));wi.castShadow=!0;wi.shadow.mapSize.set(1024,1024);wi.shadow.normalBias=.016;Object.assign(wi.shadow.camera,{left:-7,right:7,bottom:-7,top:7,near:1,far:65});wi.shadow.camera.updateProjectionMatrix();Hi.shadowMap.enabled=!0;Hi.shadowMap.type=ls;var gs=1;function J1(){hn.aspect=innerWidth/innerHeight,hn.updateProjectionMatrix(),Hi.setPixelRatio(Math.max(.65,Math.min(2,devicePixelRatio,Math.sqrt(26e5/(innerWidth*innerHeight)))*gs)),Hi.setSize(innerWidth,innerHeight,!1)}addEventListener("resize",J1);J1();var Uf=Lf(En),gr=new Set,ec=[],Bf=[],j1=[],D5=[16734504,1528779,714656,16755224,11354623,16523586],mr,_a,dt=new ba(Vf),wt="intro",Ta=0,X1=0,K1=0,Sh=0,st,Ma,xs,bs=!1;function un(i,e,t,n=0,s=0,r=0){let a=new ot(e,t);return i.add(a),a.position.set(n,s,r),a}var tc=i=>new Ft({color:i,roughness:.46}),nc=i=>new Lt({color:i,toneMapped:!1}),Th=new Wr(1,.05,6,48),Nf=new gi(1,24,14),Q1=document.createElement("canvas");Q1.width=Q1.height=128;var Eh=Q1.getContext("2d"),ic=Eh.createRadialGradient(64,64,3,64,64,64);ic.addColorStop(0,"#ffffffff");ic.addColorStop(.5,"#ffffffaa");ic.addColorStop(1,"#ffffff00");Eh.fillStyle=ic;Eh.fillRect(0,0,128,128);var Rh=new as(Q1),U5=(i,e)=>new Lt({map:Rh,transparent:!0,opacity:e,color:i,depthWrite:!1}),vh=tc(16250338),Ea=tc(1647921),Ra=tc(16732951),wa=nc(5505003),yh=nc(16757539);function Of(i,e,t){let n=new vt;n.position.set(i,0,e),En.add(n);let s=(a,o,c,l,h)=>un(n,new mi(a,o,c,24),h,0,l,0);s(18,29,10,0,Ea),s(6,9,6,7,vh);for(let a=0;a<5;a++)s(5.7-a*.43,6.13-a*.43,6,13+6*a,a%2?Ra:vh);s(5,5,1,40,Ea),s(3,3,5,43,yh),s(.4,5,4,47,Ra);let r=new kr(new Qs({map:Rh,color:16768386,transparent:!0,blending:us}));n.add(r),r.scale.setScalar(9),r.position.y=43}Of(-145,-225);Of(224,235);for(let[i,e]of On.entries()){let t=new vt;t.position.set(e.x,0,e.z),t.rotation.y=-e.h,En.add(t);let n=[];for(let r of[-1,1]){let a=new vt;t.add(a),a.position.x=r*(e.w+1);for(let[l,h,f,u,d]of[[.2,1.46,1.65,1.05,Ea],[1,1,1.42,.88,Ra],[1.7,.74,.98,.56,vh],[2.7,.41,.74,1.5,Ra],[3.57,.42,.42,.26,Ea]])un(a,new mi(h,f,u,12),d,0,l,0);let o=un(a,new mi(.16,.16,7,8),wa,0,7,0),c=un(a,new qt(2.4,5.6),new Lt({color:847306,side:ht}),r*1.32,7);n.push({p:a,pole:o,fin:c})}let s=new vt;t.add(s);for(let r of[-1,1]){let a=un(s,new Xn(5.8,1.26,.46),wa,r*2.32,0);a.rotation.z=r*.48}Bf.push({group:t,pairs:n,arrow:s})}function N5(){let i=new it,e=60,t=new Ze(new Float32Array(e*3*3),3),n=[],s=[];for(let c=0;c<e;c++)for(let l=0;l<3;l++){n.push(l/2,c/(e-1));let h=c*3+l;c&&l&&s.push(h-4,h-3,h,h-4,h,h-1)}i.setIndex(s),i.setAttribute("position",t),i.setAttribute("uv",new tt(n,2));let r=un(En,i,new jt({transparent:!0,depthWrite:!1,side:ht,uniforms:{t:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec2 q;uniform float t;
 float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float noise(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);}
 void main(){vec2 a=q*vec2(24,74)-vec2(0,t*7.);float f=noise(a)*.45+noise(a*3.)*.29+noise(a*.28)*.26;
 float d=abs(q.x*2.-1.);float v=exp(-abs(d-.72+.15*(f-.5))*10.)+.8*exp(-d*6.)+.21;
 gl_FragColor=vec4(.84,.97,1.,(1.-smoothstep(.6,1.,d))*(1.-q.y)*smoothstep(.16,.72,f)*v);}`}));r.frustumCulled=!1;let a=-1,o=[];return(c,l)=>{if(!c){o=[],a=-1,r.visible=!1;return}if(r.visible=c.v>1.5,!r.visible){o=[],a=-1;return}let h=[c.x-2.65*Math.sin(c.h),c.z+2.65*Math.cos(c.h),c.h];l-a>.034&&(o.unshift(h),a=l,o.length>e&&o.pop());for(let f=0;f<e;f++){let[u,d,m]=f?o[Math.min(f,o.length-1)]:h,b=1.3+f*.0058*c.v;for(let p=-1;p<=1;p++){let g=u+Math.cos(m)*b*p,v=d+Math.sin(m)*b*p;t.setXYZ(f*3+p+1,g,va(g,v,l)+.1+.13*Math.abs(p),v)}}r.material.uniforms.t.value=l,t.needsUpdate=!0}}var zf=1750,Gf=new it,Ah=new Ze(new Float32Array(zf*3),3);Gf.setAttribute("position",Ah);var Z1=new Ui(Gf,new di({size:.19,color:15597567,map:Rh,opacity:.55,transparent:!0,depthWrite:!1}));En.add(Z1);Z1.frustumCulled=!1;function F5(i,e){if(Z1.visible=i.v>3,!Z1.visible)return;let t=Math.min(1,i.v/28),n=Math.sin(i.h),s=Math.cos(i.h);for(let r=0;r<zf;r++){let a=(e*(1.4+r%7*.1)+Math.sin(r*233.1)*.46+1)%1,o=r%2?1:-1,c=o*(1.09+a*(1.1+r%11*.155)),l=-.45+a*i.v*(.21+.005*(r%13));Ah.setXYZ(r,i.x+c*s-l*n,va(i.x+c*s-l*n,i.z+c*n+l*s,e)+.075+Math.sin(a*Math.PI)*(.15+r%17*.06)*t*(1-o*i.lean*.56),i.z+c*n+l*s)}Ah.needsUpdate=!0}async function k5(i){let e=new V1(En);e.root.visible=!1,await e.loaded;let t=e.root.children.filter(a=>a.isMesh);for(let a=0;a<t.length;a++){let o=t[a];if(o.castShadow=o.receiveShadow=!i,(a===0||a===1)&&(o.material=tc(a===0?D5[i]:1386549),o.material.metalness=.32,o.material.roughness=.21,a||(o.material.onBeforeCompile=c=>{c.vertexShader=`varying vec3 localHull;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localHull=position;`),c.fragmentShader=`varying vec3 localHull;
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float line=localHull.y+.046*localHull.z;
   if(line<.10||localHull.z>3.2)diffuseColor.rgb=vec3(.012,.019,.028);
   else if(line<.15||abs(line-.57)<.018)diffuseColor.rgb=vec3(.85,.83,.77);`)})),i&&a>=7&&(o.visible=!1),!a){let c=o.material;c.color.multiplyScalar(.79);let l=c.onBeforeCompile;c.onBeforeCompile=h=>{l(h),h.fragmentShader=h.fragmentShader.replace("if(line<.10","if(localHull.y>.88 && abs(localHull.x)<.99 && localHull.z<-.7)diffuseColor.rgb=vec3(.49,.46,.4);else if(line<.10").replace("#include <opaque_fragment>",`
     vec3 ws=inverseTransformDirection(normal,viewMatrix);
     vec3 ray=reflect(normalize(localHull-vec3(0,3,9)),ws);
     float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
     vec3 bounce=mix(vec3(.023,.175,.18),vec3(.59,.75,.91),smoothstep(-.07,.07,ray.y));
     outgoingLight+=bounce*(.08+.45*edge);
     #include <opaque_fragment>`)}}}let n=un(e.root,new qt(4.8,9).rotateX(-Math.PI/2),U5(5927,.92),0,.13,0),s=un(e.root,new gi(1,46,26),new jt({uniforms:{t:{value:0},life:{value:0}},transparent:!0,depthWrite:!1,blending:us,vertexShader:`
 varying vec3 v,n,p;
 void main(){vec4 eye=modelViewMatrix*vec4(position,1.);v=-eye.xyz;n=normalMatrix*normal;p=position;gl_Position=projectionMatrix*eye;}`,fragmentShader:`uniform float t,life; varying vec3 v,n,p;
 void main(){
 float f=pow(1.-abs(dot(normalize(v),normalize(n))),2.4);
 float band=exp(-32.*abs(p.y-.55*sin(t*3.+p.x*.3)));
 float ripple=.5+.5*sin(34.*p.y+3.*sin(p.x*8.+p.z*6.-t*8.)-t*11.);
 vec3 c=mix(vec3(.02,.48,1.),vec3(.41,1.,.97),band+.28*ripple);
 gl_FragColor=vec4(c,min(1.,.035+f*(.67+.46*ripple)+band*.4)*smoothstep(0.,.33,life));}`}),0,.8);s.scale.set(2.13,2.1,4.25);let r=un(e.root,Th,nc(3145718),0,.4,3.4);r.scale.set(.98,.3,.3),ec[i]={b:e,shadow:n,shield:s,glow:r,trail:N5()},e.root.visible=!0}function B5(){if(st){st.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;st=new i,Ma=st.createOscillator(),Ma.type="sawtooth",xs=st.createGain(),xs.gain.value=0;let e=st.createBiquadFilter();e.frequency.value=290,Ma.connect(e).connect(xs).connect(st.destination),Ma.start(),_a=st.createOscillator(),_a.type="triangle",_a.connect(xs),_a.start();let t=st.createBuffer(1,st.sampleRate*3,st.sampleRate),n=t.getChannelData(0),s=0;for(let a=0;a<n.length;a++){let o=Math.random()*2-1;s=s*.82+.18*o,n[a]=(s+.24*o)*(.65+.23*Math.sin(a/st.sampleRate*Math.PI*4)+.12*Math.sin(a/st.sampleRate*Math.PI*16/3))}mr=st.createGain(),mr.gain.value=0;let r=st.createBufferSource();r.buffer=t,r.loop=!0,r.connect(mr).connect(st.destination),r.start()}function Ff(i,e,t){if(!st||bs)return;let n=st.createOscillator(),s=st.createGain(),r=st.currentTime;n.frequency.value=i,n.frequency.exponentialRampToValueAtTime(e,r+t),s.gain.value=.071,s.gain.exponentialRampToValueAtTime(1e-4,r+t),n.connect(s).connect(st.destination),n.start(),n.stop(r+t)}function kf(i){ke("call").textContent=i,Sh=Ta+1.35}function Vf(i,e){if(i==="reset"&&ec[e.id]?.trail(null),["hit","block","bump","shot","boost"].includes(i)){let n=un(En,Th,nc(i==="block"?65535:16744756),e.x,.6,e.z);n.rotation.x=-Math.PI/2,j1.push({o:n,t:Ta})}if(e.id)return;let t={hit:"S\xD3QQ\xCD",block:"QALQAN!",bump:"SOQL\xCD\u01F4\xCDS",shot:"IMPULS",boost:"TURBO",guard:"QALQAN",mine:"DUZAQ",reset:"QAYTAR\xCDLD\xCD"}[i];t&&(kf(t),Ff(i==="hit"?150:450,i==="hit"?40:760,.27)),i==="gate"&&(Ff(540,890,.12),e.next>1&&e.next%Bt===1&&e.next<=Bt*xh&&kf(Math.floor(e.next/Bt)+1+" / 3")),i==="finish"&&z5()}var ya=new Map;function Hf(i,e){let t=dt.me,n=wt==="intro";for(let h of dt.crew){let f=ec[h.id];if(!f)continue;let{root:u}=f.b;u.visible=!h.time||h===t;let d=h.x,m=h.z,b=Pf(h,i);h.y=b.y,f.b.pose(h),u.rotation.x=.009+h.v*.0019+b.pitch,u.rotation.z=.28*h.lean+b.bank,f.shield.visible=!!h.shield,f.shield.material.uniforms.t.value=i,f.shield.material.uniforms.life.value=h.shield,f.glow.visible=!!h.turbo,f.trail(u.visible?h:null,i)}let s=[...dt.shots,...dt.mines];for(let[h,f]of ya)s.includes(h)||(f.removeFromParent(),ya.delete(h));for(let h of s){let f="h"in h;if(!ya.has(h)){let d=new vt;ya.set(h,d),En.add(d),un(d,Nf,f?wa:Ea).scale.set(.58,.53,f?2.9:.61),f?un(d,new Hr(.46,8,8),wa,0,0,4).rotation.x=1.57:(un(d,Th,Ra).rotation.x=1.57,un(d,Nf,yh,0,.66).scale.setScalar(.28))}let u=ya.get(h);u.position.set(h.x,va(h.x,h.z,i)+(f?1.32:.2),h.z),u.rotation.y=f?-h.h:i}for(let h=j1.length-1;h>=0;h--){let f=j1[h],u=i-f.t;f.o.scale.setScalar(1+u*14),u>.49&&(f.o.removeFromParent(),f.o.material.dispose(),j1.splice(h,1))}for(let[h,f]of Bf.entries()){let u=h===t.next%Bt;f.arrow.visible=u&&!n,f.arrow.rotation.y=On[h].h-t.h,f.arrow.position.y=8+Math.sin(i*3)*.7,f.arrow.scale.setScalar(dr(Math.hypot(f.group.position.x-t.x,f.group.position.z-t.z)/85,1,2.9));for(let{p:d,pole:m,fin:b}of f.pairs)d.position.y=Math.sin(i*2+h)*.21,m.visible=b.visible=u,b.material.color.set(h?844490:16756522),m.material=h?wa:yh}F5(t,i),X1+=bh(t.h-X1)*(1-Math.exp(-7*e));let r=K1===2&&!n,a=K1===1&&!n,o=n?2.03+.37*Math.sin(i*.27):X1,c=n?11.5:r?24:a?7.4:12.2+t.v*.082,l=n?44:r?54:57+t.v*.47;hn.fov=l+(hn.aspect<1?17:0),hn.updateProjectionMatrix(),hn.position.set(t.x-Math.sin(o)*c,t.y*.29+(n?2.65:r?23:a?2.68:5.05),t.z+Math.cos(o)*c),hn.lookAt(t.x+Math.sin(o)*(n?0:7),n?.8:r?0:a?1.43:1.22,t.z-Math.cos(o)*(n?0:7)),n&&hn.aspect>1.14?hn.translateX(-2.9):n&&(hn.translateZ(8),hn.translateY(-4)),wi.position.set(t.x-13,11,t.z-24),wi.target.position.set(t.x,0,t.z),Uf(hn,i),Uf.reflect(Hi,En,hn,gs),Hi.render(En,hn)}function _h(i){return String(Math.floor(i/60)).padStart(2,"0")+":"+(i%60).toFixed(1).padStart(4,"0")}var rn=ke("rad").getContext("2d");function O5(){let i=dt.me,e=On[i.next%Bt],t=dt.t;ke("pos").textContent=dt.pos+"/6",ke("lap").textContent=Math.min(3,1+Math.floor(Math.max(0,i.next-1)/Bt))+"/3",ke("clock").textContent=_h(Math.max(0,t)),ke("turn").style.transform="rotate("+Vi(i,e)+"rad)",ke("dist").textContent=Math.round(Math.hypot(i.x-e.x,i.z-e.z))+" m",ke("speed").firstElementChild.textContent=Math.round(Math.abs(i.v*3.6)),t<0?ke("call").textContent=Math.ceil(-t):t<.72?ke("call").textContent="BASLA!":Ta>Sh&&(ke("call").textContent="");for(let n=0;n<Mh.length;n++){let s=ke("abilities").children[n],r=i.cd[n];s.disabled=r>0||t<0||i.stun>.1,s.lastChild.textContent=r?Math.ceil(r)+" s":Mh[n]}rn.clearRect(0,0,300,300),rn.save(),rn.translate(128,142),rn.scale(.267,.267),rn.beginPath();for(let n of On)rn.lineTo(n.x,n.z);rn.closePath(),rn.strokeStyle="#add9e4aa",rn.lineWidth=17,rn.stroke();for(let n of[e,...dt.crew.slice(1),i])rn.fillStyle=n===e?"#18ffe2":n===i?"#ffb129":"white",rn.beginPath(),rn.arc(n.x,n.z,n===i?43:n===e?36:22,0,Math.PI*2),rn.fill();rn.restore()}function Sa(i=!1){if(!(ke("play").disabled||wt==="run"||ke("online21")?.open)){if(i&&(wt="intro"),ke("again21").hidden=!0,Pa(),B5(),wt!=="paused"){dt=new ba(Vf),X1=0,Sh=0;for(let e of ec)e.trail(null)}wt="run",gr.clear(),ke("hud").hidden=!1,ke("cover").hidden=!0}}function Ia(){wt==="run"&&(wt="paused",Pa(),ke("again21").hidden=!1,document.querySelectorAll(".on").forEach(i=>i.classList.remove("on")),ke("cover").hidden=!1,ke("hud").hidden=!0,ke("kicker").textContent="PAUZA",ke("play").textContent="Dawam etiw")}function z5(){wt="done",Pa(),ke("cover").hidden=!1,ke("hud").hidden=!0,ke("play").textContent="Qayta baslaw",ke("kicker").textContent="M\xC1RE   /   "+dt.me.rank+"-OR\xCDN";let i=Math.min(dt.me.time,Number(localStorage.sea2035)||1/0);localStorage.sea2035=i,ke("msg").textContent="Waq\u0131t "+_h(dt.me.time)+"   \u2022   Rekord "+_h(i)}ke("play").onclick=()=>Sa();ke("again21").onclick=()=>Sa(!0);ke("reset").onclick=()=>{dt.t>=0&&dt.reset(dt.me)};ke("camera").onclick=()=>K1=(K1+1)%3;ke("pause").onclick=Ia;ke("mute").onclick=()=>{bs=!bs,ke("mute").textContent=bs?"\xD7":"\u266B",ke("mute").setAttribute("aria-pressed",String(bs))};var Mh=["Turbo","Impuls","Qalqan","Duzaq"],G5=["M5 14l11-12-2 8h6L9 22l2-8z","M2 12h10M5 6l8 6-8 6M13 4l9 8-9 8","M12 2l9 4v5q0 6-9 11-9-5-9-11V6z","M12 2v5m0 10v5M2 12h5m10 0h5M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0"];Mh.forEach((i,e)=>{let t=document.createElement("button");t.style.setProperty("--col",["#ffd650","#83fff5","#67baff","#ff7158"][e]),t.title=e+1+" \xB7 "+i,t.setAttribute("aria-label",t.title),t.innerHTML="<kbd>"+(e+1)+'</kbd><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="'+G5[e]+'"/></svg><span>'+i+"</span>",t.onclick=()=>{wt==="run"&&dt.use(dt.me,e)},ke("abilities").appendChild(t)});var Wf={gas:["KeyW","ArrowUp"],brake:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"]},$1=new Map,wh=new Set;function Ca(){for(let[i,[e,t]]of Object.entries(Wf)){let n=gr.has(e)||gr.has(t)||[...$1.values()].includes(i);n?wh.add(e):wh.delete(e),ke(i).classList.toggle("on",n)}}function Pa(){gr.clear(),$1.clear(),Ca()}for(let i of Object.keys(Wf)){let e=ke(i);e.onpointerdown=t=>{wt!=="run"||t.button!==0||(t.preventDefault(),e.setPointerCapture(t.pointerId),$1.set(t.pointerId,i),Ca())},e.onlostpointercapture=e.onpointercancel=e.onpointerup=t=>{$1.delete(t.pointerId)&&Ca()}}var W1=i=>+wh.has(i);function qf(i){if(i.code&&i.code!=="Unidentified")return i.code;let e=i.key?.toLowerCase(),t="\u0446\u0444\u044B\u0432\u043A\u0441\u0437\u044C\u0442".indexOf(e);return t>=0?"Key"+"WASDRCPMN"[t]:/^[a-z]$/.test(e)?"Key"+e.toUpperCase():/^[1-4]$/.test(e)?"Digit"+e:e===" "?"Space":i.key}addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey||i.isComposing||i.target.closest?.("input,textarea,select"))return;let e=qf(i);if(e==="Enter"||e==="NumpadEnter"){if(i.target.closest?.("button,a[href]"))return;i.preventDefault(),i.repeat||Sa();return}if(e==="Escape"||e==="KeyP"){i.preventDefault(),i.repeat||(wt==="paused"?Sa():Ia());return}if(wt==="paused"&&e==="KeyN"){i.preventDefault(),i.repeat||Sa(!0);return}if(wt==="run"&&/^(Arrow(Left|Right|Up|Down)|Key[WASDMRC]|(Digit|Numpad)[1-4]|Shift(Left|Right)?|Space)$/.test(e)&&(i.preventDefault(),!i.repeat)){if(e==="Space"||e.startsWith("Shift"))return dt.use(dt.me,0);if(/^(Digit|Numpad)[1-4]$/.test(e))return dt.use(dt.me,+e.at(-1)-1);if(e==="KeyM")return ke("mute").click();if(e==="KeyR")return ke("reset").click();if(e==="KeyC")return ke("camera").click();gr.add(e),Ca()}});addEventListener("keyup",i=>{gr.delete(qf(i))&&Ca()});addEventListener("blur",Ia);document.onvisibilitychange=()=>{document.hidden&&Ia()};var V5=Df(),H5=qh(null,i=>{i&&(Ia(),Pa(),st&&(xs.gain.value=0,mr.gain.value=0))}),pr=performance.now(),q1=0,Aa=0,W5=Wh();function Y1(i){let e=H5();if(V5(!e&&wt!=="intro"),e){pr=i,requestAnimationFrame(Y1);return}if(W5((i-pr)/1e3,wt==="run")){Pa(),pr=i,st&&(xs.gain.value=0,mr.gain.value=0),requestAnimationFrame(Y1);return}let t=Math.min(.09,(i-pr)/1e3);if(pr=i,(wt==="run"||wt==="intro")&&(Ta+=t),wt==="run"){let n={gas:W1("KeyW","ArrowUp"),brake:W1("KeyS","ArrowDown"),steer:W1("KeyD","ArrowRight")-W1("KeyA","ArrowLeft")},s=Math.ceil(t*90);for(let r=0;r<s;r++)dt.step(t/s,n);O5()}if(st){let n=Math.abs(dt.me.v);_a.frequency.setTargetAtTime(35+n*1.33,st.currentTime,.12),mr.gain.setTargetAtTime(wt==="run"&&!bs?.02+n*.003:0,st.currentTime,.1),xs.gain.setTargetAtTime(wt==="run"&&!bs?.028:0,st.currentTime,.07),Ma.frequency.setTargetAtTime(42+Math.abs(dt.me.v)*2.7,st.currentTime,.09)}wt!=="paused"&&wt!=="done"&&Hf(Ta,t),q1++,Aa+=t,Aa>2&&(q1/Aa<28&&gs>.65?(gs*=.83,J1()):q1/Aa>54&&gs<1&&(gs=Math.min(1,gs*1.08),J1()),q1=Aa=0),requestAnimationFrame(Y1)}Promise.all(dt.crew.map(i=>k5(i.id))).then(()=>{Hf(0,.01),ke("play").textContent="B\xE1ygini baslaw",ke("play").disabled=!1,pr=performance.now(),requestAnimationFrame(Y1)}).catch(i=>{console.error(i),ke("msg").textContent="Kater j\xFAklenbedi. Betti ja\u0144ala\u0144."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
