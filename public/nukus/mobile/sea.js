function zh(i,e){if(!/^[a-f0-9]{24}$/i.test(e||"")||!/^[A-F0-9]{12}$/.test(i.id)||i.price!==29e3||i.status!=="quoted")throw Error("Checkout unavailable");let t=document.createElement("form");t.action="https://checkout.paycom.uz/",t.method="POST",t.target="_blank",t.rel="noopener noreferrer";for(let[n,s]of Object.entries({merchant:e,"account[order_id]":i.id,amount:String(i.price*100),lang:"uz"})){let r=document.createElement("input");r.type="hidden",r.name=n,r.value=s,t.append(r)}document.body.append(t);try{t.submit()}finally{t.remove()}}var Jf=`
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
`;function Ve(i,e="",t=""){let n=document.createElement(i);return n.className=e,n.textContent=t,n}var Pn=(i,e,t="")=>{let n=Ve("button",t,i);return n.type="button",n.addEventListener("click",e),n};function ac(i,e,t,n,s=!0){let r=Ve("label","",e),a=Ve("input");return a.name=t,a.maxLength=n,a.required=s,a.autocomplete="off",r.append(a),i.append(r),a}var Kf={pending:"K\xF3rip sh\u0131\u01F5\u0131lmaqta",quoted:"T\xF3lem k\xFAtilmekte",live:"Efirde",rejected:"Qab\u0131l etilmedi",stopped:"Toqtat\u0131ld\u0131",expired:"M\xFAddeti tamamland\u0131"},vs={login:"Oy\u0131nd\u0131 basla\u0144. Menyu \u2192 Profil \u2192 Profil ash\u0131w arqal\u0131 profil ash\u0131\u0144. So\u0144 \xABReklama beriw\xBB t\xFAymesin bas\u0131\u0144.",forbidden:"Bul \xE1melge ruqsat joq.",invalid:"Ma\u01F5l\u0131wmatlard\u0131 tekseri\u0144.",missing:"Buy\u0131rtpa tab\u0131lmad\u0131.",state:"Buy\u0131rtpa \xF3zgerdi. Dizimdi ja\u0144ala\u0144.",duplicate:"Bul t\xF3lem basqa buy\u0131rtpa ush\u0131n qollan\u0131l\u01F5an.",rate:"Biraz k\xFAtip qayta ur\u0131n\u0131p k\xF3ri\u0144.",limit:"Buy\u0131rtpalar shegine jetti\u0144iz.",unavailable:"Baylan\u0131s joq. Dizimdi ja\u0144alap, buy\u0131rtpan\u0131 tekseri\u0144."};function Gh(){if(document.getElementById("offer23"))return;let i=Ve("dialog"),e=Ve("style","",Jf),t=Ve("header"),n=Ve("h2","","Reklama beriw"),s=Ve("div","pad23 stack23"),r=Ve("div","note23"),a=Ve("div","stack23");i.id="offer23",i.lang="kaa",n.id="offerTitle23",i.setAttribute("aria-labelledby",n.id),t.append(n,Pn("\xD7",()=>i.close())),t.lastChild.setAttribute("aria-label","Jab\u0131w"),r.setAttribute("role","status"),s.append(r,a),i.append(t,s),document.head.append(e),document.body.append(i);for(let g of["keydown","keyup"])i.addEventListener(g,b=>b.stopPropagation());let o=!1,c;i.addEventListener("close",()=>{c?.abort(),e.remove(),i.remove()},{once:!0}),i.showModal();let l=(g,b=!1)=>{r.textContent=g,r.classList.toggle("err23",b),i.scrollTop=0};function h(){let g=Ve("div","create23"),b=Ve("div","stack23"),m=Ve("form"),p=Ve("div","preview23"),v=Ve("div","duo23"),A=Ve("strong"),S=Ve("p"),M=Ve("b"),w=Ve("p"),x=Ve("div","tag23","K\xF3rinisi");p.append(A,S,M),b.append(x,p,w),m.append(v);let T=ac(m,"Atama","title",32),I=ac(m,"Reklama m\xE1tini","text",72),R=ac(m,"Baylan\u0131s \xB7 q\xE1lese\u0144iz","contact",36,!1),L=Ve("button","main23","Buy\u0131rtpa beriw \xB7 29 000 som");L.type="submit",m.append(L);function N(){A.textContent=T.value.trim()||"Sizi\u0144 atama\u0144\u0131z",S.textContent=I.value.trim()||"Reklama m\xE1tini",M.textContent=R.value.trim()}let D="board";function k(G){D=G;let Y=G==="board";v.firstChild.setAttribute("aria-pressed",String(Y)),v.lastChild.setAttribute("aria-pressed",String(!Y)),p.classList.toggle("spot23",!Y),w.textContent=Y?"Qala k\xF3shelerindegi reklama bannerlerinde k\xF3rinedi.":"H\xE1r 3 minut say\u0131n 5 sekundqa tol\u0131q ekranda k\xF3rsetiletu\u01F5\u0131n reklamalar qatar\u0131na qos\u0131lad\u0131."}return v.append(Pn("Banner",()=>k("board")),Pn("Tol\u0131q ekran",()=>k("spot"))),b.append(Ve("strong","","29 000 som \xB7 24 saat"),Ve("small","","H\xE1r bir or\u0131n ush\u0131n b\xF3lek t\xF3lenedi. Reklama m\xE1tini tast\u0131y\u0131qlan\u01F5annan keyin t\xF3le\u0144. T\xF3lem avtomat t\xFArde tast\u0131y\u0131qlan\u01F5annan baslap reklama 24 saat k\xF3rsetiledi. Donat etkenler reklaman\u0131 k\xF3rmeydi. \xC1piway\u0131 donat reklaman\u0131 iske t\xFAsirmeydi.")),k("board"),N(),m.addEventListener("input",N),m.onsubmit=G=>{if(G.preventDefault(),!T.value.trim()||!I.value.trim())return l(vs.invalid,!0);d("create",{placement:D,title:T.value.trim(),text:I.value.trim(),contact:R.value.trim()})},g.append(b,m),g}function u(g,b,m,p,v){let A=Ve("article","card23 stack23"),S=Ve("div","row23"),M=g.id;return A.append(Ve("div","tag23",(g.placement==="board"?"Banner":"Tol\u0131q ekran")+" \xB7 "+Kf[g.status]),Ve("h3","",g.title),Ve("p","",g.text)),g.contact&&A.append(Ve("p","",g.contact)),A.append(Ve("div","id23","ID "+M)),b&&A.append(Ve("small","","Profil "+g.uid)),g.price&&g.days&&A.append(Ve("strong","",g.price.toLocaleString("ru-RU")+" som \xB7 "+g.days*24+" saat")),g.status==="live"&&g.ends&&A.append(Ve("small","","Tamamlan\u0131w waqt\u0131 \xB7 "+new Date(g.ends).toLocaleString("ru-RU"))),m&&g.status==="quoted"&&p&&(A.append(Ve("p","","T\xF3lem avtomat t\xFArde tast\u0131y\u0131qlan\u01F5annan baslap reklama 24 saat k\xF3rsetiledi. T\xF3legen bolsa\u0144\u0131z, \xABJa\u0144alaw\xBB t\xFAymesin bas\u0131\u0144. Qayta t\xF3leme\u0144.")),S.append(Pn("T\xF3lew \u2197",async w=>{let x=w.currentTarget;x.disabled=!0;try{await zh(g,v)}catch{i.open&&l("T\xF3lem beti ash\u0131lmad\u0131. Buy\u0131rtpan\u0131 ja\u0144ala\u0144.",!0)}finally{x.disabled=!1}},"main23"))),b&&!m&&["pending","quoted"].includes(g.status)&&(g.status==="pending"&&S.append(Pn("M\xE1tindi tast\u0131y\u0131qlaw",()=>{confirm(M+" \xB7 Reklama m\xE1tinin tast\u0131y\u0131qlays\u0131z ba? Reklama t\xF3lemnen keyin sh\u0131\u01F5ad\u0131.")&&d("approve",{id:M})},"main23")),S.append(Pn("Biykarlaw",()=>{confirm(M+" \xB7 Buy\u0131rtpan\u0131 biykarlays\u0131z ba?")&&d("reject",{id:M})},"danger23"))),g.status==="live"&&(b||m)&&S.append(Pn("Toqtat\u0131w",()=>{confirm(M+" \xB7 Reklaman\u0131 toqtatas\u0131z ba?")&&d("stop",{id:M})},"danger23")),S.childElementCount&&A.append(S),A}function f({admin:g,orders:b,uid:m,checkoutReady:p,checkoutMerchant:v}){let A=Pn("Ja\u0144alaw",()=>d("list")),S=Ve("div","row23");if(S.append(Ve("h3","",g?"Buy\u0131rtpalar":"Buy\u0131rtpalar\u0131m"),A),a.replaceChildren(),p||a.append(Ve("p","note23","T\xF3lem x\u0131zmeti ele qos\u0131lma\u01F5an. H\xE1zir buy\u0131rtpa beriwge bolad\u0131, t\xF3lewge bolmayd\u0131.")),g)a.append(S);else{let M=h();if(b.length){M.hidden=!0;let w=Pn("Ja\u0144a reklama",()=>{M.hidden=!M.hidden,w.textContent=M.hidden?"Ja\u0144a reklama":"Forman\u0131 jab\u0131w",w.setAttribute("aria-expanded",String(!M.hidden))},"main23");w.setAttribute("aria-expanded","false"),S.append(w),a.append(S,M)}else a.append(M,S)}b.length||a.append(Ve("p","","H\xE1zir buy\u0131rtpa joq."));for(let M of b)a.append(u(M,g,!g||m===M.uid,p===!0,v))}async function d(g,b={}){if(o||!i.open)return;o=!0,l("K\xFAti\u0144\u2026"),a.inert=!0,c=new AbortController;let m=setTimeout(()=>c.abort(),12e3);try{let p=await fetch("api/ads23",{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:g,...b}),signal:c.signal});if(!i.open)return;if(p.status===401){a.replaceChildren(Ve("strong","","Banner yamasa tol\u0131q ekran \xB7 29 000 som / 24 saat"),Pn("Ja\u0144alaw",()=>d("list"))),l(vs.login,!0);return}let v=await p.json();if(!i.open)return;if(!p.ok||v.error){l(Object.hasOwn(vs,v.error)?vs[v.error]:vs.unavailable,!0);return}if(g!=="list"&&!Array.isArray(v.orders))return o=!1,clearTimeout(m),await d("list");f(v),l(g==="list"?"":g==="create"?"Buy\u0131rtpa jiberildi.":"Buy\u0131rtpa ja\u0144aland\u0131.")}catch{i.open&&l(vs.unavailable,!0)}finally{clearTimeout(m),o=!1,a.inert=!1,i.open&&!a.childElementCount&&a.append(Pn("Ja\u0144alaw",()=>d("list")))}}d("list")}function Vh(i){let e=i.querySelector("h1"),t=i.querySelector(".caption22"),n=i.querySelector("section p"),s=document.createElement("div");s.className="contact23",n.after(s);let r=document.createElement("div"),a=document.createElement("button"),o=i.querySelector("section a"),c=!1;r.className="offerRow23",o.before(r),r.append(o,a),a.type="button",a.textContent="Reklama beriw",a.onclick=()=>{c=!c,a.textContent=c?"So\u0144\u0131nan ash\u0131lad\u0131 \u2713":"Reklama beriw"};let l=[e.cloneNode(!0),t.textContent,n.textContent],h=[],u=0,f="nr.slot23";try{u=Math.max(0,Number(sessionStorage.getItem(f))||0)}catch{}function d(){c=!1,a.textContent="Reklama beriw";let b=Date.now(),m=h.filter(v=>v.ends>=b+5e3);if(i.classList.toggle("slot23",!!m.length),!m.length){e.replaceChildren(...l[0].cloneNode(!0).childNodes),t.textContent=l[1],n.textContent=l[2],s.textContent="";return}let p=m[u%m.length];u=(u+1)%m.length;try{sessionStorage.setItem(f,String(u))}catch{}t.textContent="REKLAMA",e.textContent=p.title,n.textContent=p.text,s.textContent=p.contact||""}let g=document.createElement("style");return g.textContent=`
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
 }`,document.head.append(g),{show:d,set:b=>{h=b},after(){c&&(c=!1,Gh())}}}function Hh(){let i=document.createElement("dialog"),e=document.createElement("style");i.id="donate21",i.lang="kaa",i.hidden=!0,i.setAttribute("aria-labelledby","supportTitle22"),i.setAttribute("aria-describedby","supportInfo22"),i.innerHTML=`<div class="sheet22">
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
 `,document.head.append(e),document.body.append(i);let t=Vh(i),n=i.querySelector("b"),s=i.querySelector("i");i.addEventListener("cancel",m=>m.preventDefault()),addEventListener("keydown",m=>{!i.open||document.getElementById("online21")?.open||m.ctrlKey||m.metaKey||m.altKey||(m.stopImmediatePropagation(),m.key==="Escape"&&m.preventDefault())},!0);let r=180,a="nr.support21.seconds",o=0,c=0,l=0,h=0;try{let m=Number(sessionStorage.getItem(a));m>=0&&m<300&&(o=Math.min(m,r));let p=Number(sessionStorage.getItem("nr.ad22.left"));p>0&&p<=5&&(c=p)}catch{}function u(){try{sessionStorage.setItem(a,String(o)),c>0?sessionStorage.setItem("nr.ad22.left",String(c)):sessionStorage.removeItem("nr.ad22.left")}catch{}}function f(){clearTimeout(h),o=0,c=0,l=0,h=0,i.open&&i.close(),i.hidden=!0,u()}function d(){if(!l||document.hidden||!i.open)return;let m=l-performance.now();m>0?h=setTimeout(d,Math.ceil(m)):(f(),t.after())}function g(){l&&(c=Math.max(.001,(l-performance.now())/1e3)),clearTimeout(h),h=0,l=0,u()}addEventListener("pagehide",g),document.addEventListener("visibilitychange",g);function b(m,p,v){if(document.hidden)return i.open;if(!i.open&&!p)return!1;if(c<=0){if(o+=Math.max(0,Math.min(1,m||0)),o+1e-6<r||!v)return!1;o=0,c=5,u()}if(!v)return!1;i.open||(t.show(),i.hidden=!1,i.showModal()),l||(l=performance.now()+c*1e3,h=setTimeout(d,Math.ceil(c*1e3))),c=Math.max(.001,(l-performance.now())/1e3);let A=String(Math.ceil(c));return n.textContent!==A&&(n.textContent=A),s.style.transform="scaleX("+(1-c/5)+")",!0}return{advance:b,panel:i,dismiss:f,pause:g,setSpots:t.set}}function Wh(){let i=Hh(),{panel:e,dismiss:t}=i,n=0,s=0,r=!1,a=[],o=1/0;async function c(){let u=++s;n=90;try{let f=await fetch("api/pass16",{method:"POST",cache:"no-store",credentials:"same-origin",signal:AbortSignal.timeout(6e3)});if(!f.ok)throw Error();let d=await f.json();if(u!==s)return;let g=/^[A-F0-9]{10}$/.test(d.id||""),b=e.querySelector("small");b.classList.toggle("profile21",g),b.textContent=g?"Donat t\xFAsindirmesine ID jaz\u0131\u0144 \xB7 "+d.id:"Oy\u0131n biypul. Donat q\xE1legenler ush\u0131n.",l.adFree=d.adFree===!0||d.mode==="verified"&&d.paid===!0;let m=p=>l.adFree||!Array.isArray(p)?[]:p.filter(v=>typeof v?.title=="string"&&typeof v.text=="string"&&Number.isFinite(v.ends)&&v.ends>Date.now());a=m(d.boards),i.setSpots(m(d.spots)),o=Math.min(1/0,...a.map(p=>p.ends)),r=!0,l.adFree&&t()}catch{u===s&&(n=30,r=!1,a=[],i.setSpots([]),t())}}function l(u,f){if(document.getElementById("offer23")?.open)return!0;if(document.hidden)return e.open;let d=Number.isFinite(u)?Math.max(0,Math.min(u,1)):0;return(n-=d)<=0&&c(),l.adFree?!1:i.advance(d,f,r)}l.adFree=!0,l.refresh=c,addEventListener("focus",c),addEventListener("pageshow",u=>{u.persisted&&c()});let h=!1;return l.boards=(u,f,d,g)=>{if(u){if(o<=Date.now()&&(a=a.filter(b=>b.ends>Date.now()),o=Math.min(1/0,...a.map(b=>b.ends))),u.setCampaigns(a),l.adFree||!r){if(!h){for(let b of u.batches?.values()||[])b.visible=!1;for(let b of u.posts||[])b.removeFromParent();u.posts=[],h=!0}return}h&&(u.lx=1/0,u.invalid=!0,h=!1),u.update(f),u.track(d,g)}},l}function qh(i,e){let t=!1,n=!1,s=!1,r=0,a=0,o=0,c=document.createElement("dialog");c.id="online21",c.lang="kaa",c.innerHTML='<strong>N\xD3KIS  /  ONLINE</strong><h2>Internetke qos\u0131l\u0131w</h2><p aria-live="polite"></p><button type="button">Qayta tekseriw</button>',c.style.cssText="max-width:min(330px,85vw);box-sizing:border-box;border:1px solid #4c7579;background:#09232e;color:white;font:15px/1.4 system-ui;border-radius:18px;padding:20px;text-align:left;position:fixed;inset:0;margin:auto;z-index:99999";let l=document.createElement("style");l.textContent="#online21:not([open]){display:none!important}#online21::backdrop{background:#02131ecd}#online21 strong{color:#85f5ce;font-size:12px;letter-spacing:.1em}#online21 h2{font:700 21px system-ui;margin:10px 0}#online21 button{padding:11px 15px;color:#07242c;background:#9bf4d0;border:0;font:bold 15px system-ui;border-radius:11px;touch-action:manipulation}",document.head.append(l),document.body.append(c),c.oncancel=d=>d.preventDefault();let h=(d,g)=>{d&&c.querySelector("p").textContent!==g&&(c.querySelector("p").textContent=g),d!==t&&(t=d,d?c.showModal():c.close(),e(d))};for(let d of["keydown","keyup"])addEventListener(d,g=>{t&&(g.stopImmediatePropagation(),g.code==="Escape"&&g.preventDefault())},!0);function u(){if(i||n||!navigator.onLine)return;let d=++r;n=!0;let g=new AbortController,b=setTimeout(()=>g.abort(),6500),m=new URL("./",location.href);m.searchParams.set("check21",String(Date.now())),fetch(m,{method:"HEAD",cache:"no-store",credentials:"omit",redirect:"error",signal:g.signal}).then(p=>{r===d&&(s=p.ok&&/text\/html/i.test(p.headers.get("content-type")||""))}).catch(()=>{r===d&&(s=!1)}).finally(()=>{clearTimeout(b),r===d&&(n=!1,clearTimeout(a),a=setTimeout(u,s?16e3:3200))})}function f(){i?i.w?.readyState===1?i.send({t:"ping",c:Date.now()}):i.url&&i.st==="down"&&navigator.onLine&&(clearTimeout(i.rt),i.st="off",i.connect(i.url,i.hello)):u()}return c.querySelector("button").onclick=f,addEventListener("offline",()=>{r++,s=!1,n=!1,clearTimeout(a),i&&(i.rx21=0),h(!0,"Internet baylan\u0131s\u0131 \xFAzildi. Qayta qos\u0131l\u01F5anda dawam etesiz.")}),addEventListener("online",f),document.addEventListener("visibilitychange",()=>{document.hidden||f()}),i||u(),()=>{let d=performance.now(),g=navigator.onLine;if(i){let b=i.w?.readyState===1,m=b&&i.ack21&&!!i.rx21&&d-i.rx21<16500;!m&&b&&g&&d-(i.rx21||i.open21)>19500&&d-o>1800&&(o=d,i.w.close()),s=m}return h(!s||!g,g?"Oy\u0131n serveri menen baylan\u0131s tekserilip at\u0131r\u2026":"Internet baylan\u0131s\u0131 \xFAzildi. Qayta qos\u0131l\u01F5anda dawam etesiz."),t}}var ku=0,Xc=1,Bu=2;var ls=1,Ou=2,sr=3,Sn=0,kt=1,ht=2,hs=0,rr=1,us=2,jc=3,Yc=4,zu=5;var fs=100,Gu=101,Vu=102,Hu=103,Wu=104,qu=200,Xu=201,ju=202,Yu=203,Jc=204,Kc=205,Ju=206,Ku=207,Zu=208,Qu=209,$u=210,e0=211,t0=212,n0=213,i0=214,go=0,xo=1,bo=2,Os=3,vo=4,yo=5,_o=6,Mo=7,Zc=0,s0=1,r0=2,Kn=0,Qc=1,$c=2,el=3,Qr=4,tl=5,nl=6,il=7,Uc="attached",Oo="detached",sl=300,_i=301,ki=302,$r=303,ea=304,Kt=1e3,pn=1001,zs=1002,lt=1003,ar=1004;var ta=1005;var ft=1006,zo=1007;var cn=1008;var tn=1009,rl=1010,al=1011,or=1012,Go=1013,kn=1014,nn=1015,Bn=1016,Vo=1017,Ho=1018,ds=1020,ol=35902,cl=35899,ll=1021,hl=1022,Tn=1023,Wn=1026,Zn=1027,Bi=1028,Wo=1029,Oi=1030,qo=1031;var Xo=1033,na=33776,ia=33777,sa=33778,ra=33779,jo=35840,Yo=35841,Jo=35842,Ko=35843,Zo=36196,Qo=37492,$o=37496,e1=37488,t1=37489,aa=37490,n1=37491,i1=37808,s1=37809,r1=37810,a1=37811,o1=37812,c1=37813,l1=37814,h1=37815,u1=37816,f1=37817,d1=37818,p1=37819,m1=37820,g1=37821,x1=36492,b1=36494,v1=36495,y1=36283,_1=36284,oa=36285,M1=36286;var Qi=2300,$i=2301,po=2302,Fc=2303,Nc=2400,kc=2401,Bc=2402,a0=2500;var ul=0,ca=1,cr=2,o0=3200;var w1=0,c0=1,Mi="",vt="srgb",Zt="srgb-linear",Dr="linear",$e="srgb";var mo=7680;var l0=519,h0=512,u0=513,f0=514,fl=515,d0=516,p0=517,dl=518,pl=519,ml=35044;var gl="300 es",Mn=2e3,Gs=2001;function Zf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Qf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qf.Float16Array=Float16Array);function $f(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function m0(){let i=Vs("canvas");return i.style.display="block",i}var Xh={},Hs=null;function Ur(...i){let e="THREE."+i.shift();Hs?Hs("log",e,...i):console.log(e,...i)}function g0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Te(...i){i=g0(i);let e="THREE."+i.shift();if(Hs)Hs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ce(...i){i=g0(i);let e="THREE."+i.shift();if(Hs)Hs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wn(...i){let e=i.join(" ");e in Xh||(Xh[e]=!0,Te(...i))}function x0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var b0={[go]:go,[bo]:_o,[vo]:vo,[Os]:yo,[xo]:xo,[_o]:bo,[Mo]:Mo,[yo]:Os},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jh=1234567,Pr=Math.PI/180,es=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function xl(i,e){return(i%e+e)%e}function ed(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function td(i,e,t){return i!==e?(t-i)/(e-i):0}function Lr(i,e,t){return(1-t)*i+t*e}function nd(i,e,t,n){return Lr(i,e,1-Math.exp(-t*n))}function id(i,e=1){return e-Math.abs(xl(i,e*2)-e)}function sd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function rd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ad(i,e){return i+Math.floor(Math.random()*(e-i+1))}function od(i,e){return i+Math.random()*(e-i)}function cd(i){return i*(.5-Math.random())}function ld(i){i!==void 0&&(jh=i);let e=jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hd(i){return i*Pr}function ud(i){return i*es}function fd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function dd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function la(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*h,o*l);break;default:Te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function S1(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=S1(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function vl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=S1(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var T1={DEG2RAD:Pr,RAD2DEG:es,generateUUID:Qn,clamp:Xe,euclideanModulo:xl,mapLinear:ed,inverseLerp:td,lerp:Lr,damp:nd,pingpong:id,smoothstep:sd,smootherstep:rd,randInt:ad,randFloat:od,randFloatSpread:cd,seededRandom:ld,degToRad:hd,radToDeg:ud,isPowerOfTwo:fd,ceilPowerOfTwo:dd,floorPowerOfTwo:la,setQuaternionFromProperEuler:pd,normalize:vl,denormalize:bl},Ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],b=r[a+3];if(u!==b||c!==f||l!==d||h!==g){let m=c*f+l*d+h*g+u*b;m<0&&(f=-f,d=-d,g=-g,b=-b,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),A=Math.sin(v);p=Math.sin(p*v)/A,o=Math.sin(o*v)/A,c=c*p+f*o,l=l*p+d*o,h=h*p+g*o,u=u*p+b*o}else{c=c*p+f*o,l=l*p+d*o,h=h*p+g*o,u=u*p+b*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-o*d,e[t+2]=l*g+h*d+o*f-c*u,e[t+3]=h*g-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new F,Yh=new rn,Fe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],b=s[0],m=s[3],p=s[6],v=s[1],A=s[4],S=s[7],M=s[2],w=s[5],x=s[8];return r[0]=a*b+o*v+c*M,r[3]=a*m+o*A+c*w,r[6]=a*p+o*S+c*x,r[1]=l*b+h*v+u*M,r[4]=l*m+h*A+u*w,r[7]=l*p+h*S+u*x,r[2]=f*b+d*v+g*M,r[5]=f*m+d*A+g*w,r[8]=f*p+d*S+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=f*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cc.makeScale(e,t)),this}rotate(e){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cc=new Fe,Jh=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function md(){let i={enabled:!0,workingColorSpace:Zt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$e&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zt]:{primaries:e,whitePoint:n,transfer:Dr,toXYZ:Jh,fromXYZ:Kh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:$e,toXYZ:Jh,fromXYZ:Kh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),i}var He=md();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ys===void 0&&(ys=Vs("canvas")),ys.width=e.width,ys.height=e.height;let s=ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gd=0,Ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lc(s[a].image)):r.push(lc(s[a]))}else r=lc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}var xd=0,hc=new F,Ct=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=pn,s=pn,r=ft,a=cn,o=Tn,c=tn,l=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Qn(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Te(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Te(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kt:e.x=e.x-Math.floor(e.x);break;case pn:e.x=e.x<0?0:1;break;case zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kt:e.y=e.y-Math.floor(e.y);break;case pn:e.y=e.y<0?0:1;break;case zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=sl;Ct.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Xe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,S=(d+1)/2,M=(p+1)/2,w=(h+f)/4,x=(u+b)/4,T=(g+m)/4;return A>S&&A>M?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=x/n):S>M?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=T/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=x/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-b)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},So=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ct({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends So{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qs=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=lt,this.minFilter=lt,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=lt,this.minFilter=lt,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var De=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,f,d,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,d,g,b,m)}set(e,t,n,s,r,a,o,c,l,h,u,f,d,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-b*l,t[9]=-o*c,t[2]=b-f*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,b=l*u;t[0]=f+b*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=b+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,b=l*u;t[0]=f-b*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=b-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+b,t[1]=c*u,t[5]=b*l+f,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-b*u}else if(e.order==="XZY"){let f=a*c,d=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+b,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bd,e,vd)}lookAt(e,t,n){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ai.crossVectors(n,fn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ai.crossVectors(n,fn)),Ai.normalize(),Ua.crossVectors(fn,Ai),s[0]=Ai.x,s[4]=Ua.x,s[8]=fn.x,s[1]=Ai.y,s[5]=Ua.y,s[9]=fn.y,s[2]=Ai.z,s[6]=Ua.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],v=n[3],A=n[7],S=n[11],M=n[15],w=s[0],x=s[4],T=s[8],I=s[12],R=s[1],L=s[5],N=s[9],D=s[13],k=s[2],G=s[6],Y=s[10],H=s[14],Z=s[3],W=s[7],Q=s[11],ge=s[15];return r[0]=a*w+o*R+c*k+l*Z,r[4]=a*x+o*L+c*G+l*W,r[8]=a*T+o*N+c*Y+l*Q,r[12]=a*I+o*D+c*H+l*ge,r[1]=h*w+u*R+f*k+d*Z,r[5]=h*x+u*L+f*G+d*W,r[9]=h*T+u*N+f*Y+d*Q,r[13]=h*I+u*D+f*H+d*ge,r[2]=g*w+b*R+m*k+p*Z,r[6]=g*x+b*L+m*G+p*W,r[10]=g*T+b*N+m*Y+p*Q,r[14]=g*I+b*D+m*H+p*ge,r[3]=v*w+A*R+S*k+M*Z,r[7]=v*x+A*L+S*G+M*W,r[11]=v*T+A*N+S*Y+M*Q,r[15]=v*I+A*D+S*H+M*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15],v=c*d-l*f,A=o*d-l*u,S=o*f-c*u,M=a*d-l*h,w=a*f-c*h,x=a*u-o*h;return t*(b*v-m*A+p*S)-n*(g*v-m*M+p*w)+s*(g*A-b*M+p*x)-r*(g*S-b*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],v=t*o-n*a,A=t*c-s*a,S=t*l-r*a,M=n*c-s*o,w=n*l-r*o,x=s*l-r*c,T=h*b-u*g,I=h*m-f*g,R=h*p-d*g,L=u*m-f*b,N=u*p-d*b,D=f*p-d*m,k=v*D-A*N+S*L+M*R-w*I+x*T;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return e[0]=(o*D-c*N+l*L)*G,e[1]=(s*N-n*D-r*L)*G,e[2]=(b*x-m*w+p*M)*G,e[3]=(f*w-u*x-d*M)*G,e[4]=(c*R-a*D-l*I)*G,e[5]=(t*D-s*R+r*I)*G,e[6]=(m*S-g*x-p*A)*G,e[7]=(h*x-f*S+d*A)*G,e[8]=(a*N-o*R+l*T)*G,e[9]=(n*R-t*N-r*T)*G,e[10]=(g*w-b*S+p*v)*G,e[11]=(u*S-h*w-d*v)*G,e[12]=(o*I-a*L-c*T)*G,e[13]=(t*L-n*I+s*T)*G,e[14]=(b*A-g*M-m*v)*G,e[15]=(h*M-u*A+f*v)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,b=a*h,m=a*u,p=o*u,v=c*l,A=c*h,S=c*u,M=n.x,w=n.y,x=n.z;return s[0]=(1-(b+p))*M,s[1]=(d+S)*M,s[2]=(g-A)*M,s[3]=0,s[4]=(d-S)*w,s[5]=(1-(f+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+A)*x,s[9]=(m-v)*x,s[10]=(1-(f+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),c=_s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let l=1/a,h=1/o,u=1/c;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,t.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Mn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,b;if(c)g=r/(a-r),b=a*r/(a-r);else if(o===Mn)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Gs)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Mn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,b;if(c)g=1/(a-r),b=a/(a-r);else if(o===Mn)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===Gs)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_s=new F,Ln=new De,bd=new F(0,0,0),vd=new F(1,1,1),Ai=new F,Ua=new F,fn=new F,Zh=new De,Qh=new rn,hi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yd=0,$h=new F,Ms=new rn,ii=new De,Fa=new F,br=new F,_d=new F,Md=new rn,eu=new F(1,0,0),tu=new F(0,1,0),nu=new F(0,0,1),iu={type:"added"},wd={type:"removed"},ws={type:"childadded",child:null},uc={type:"childremoved",child:null},fc=!0,dc=!0,yt=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new hi,n=new rn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new Fe}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=fc,this.matrixWorldAutoUpdate=dc,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(eu,e)}rotateY(e){return this.rotateOnAxis(tu,e)}rotateZ(e){return this.rotateOnAxis(nu,e)}translateOnAxis(e,t){return $h.copy(e).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eu,e)}translateY(e){return this.translateOnAxis(tu,e)}translateZ(e){return this.translateOnAxis(nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fa.copy(e):Fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(br,Fa,this.up):ii.lookAt(Fa,br,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(ii),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ce("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(iu),ws.child=e,this.dispatchEvent(ws),ws.child=null):Ce("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wd),uc.child=e,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(iu),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,_d),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,Md,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dc=e}};yt.DEFAULT_UP=new F(0,1,0);var bt=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sd={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},v0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},ji={h:0,s:0,l:0};function pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=He.workingColorSpace){if(e=xl(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pc(a,r,e+1/3),this.g=pc(a,r,e),this.b=pc(a,r,e-1/3)}return He.colorSpaceToWorking(this,s),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&Te("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Te("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Te("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=v0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Te("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return He.workingToColorSpace(Wt.copy(this),e),Math.round(Xe(Wt.r*255,0,255))*65536+Math.round(Xe(Wt.g*255,0,255))*256+Math.round(Xe(Wt.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=vt){He.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,s=Wt.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(ji),Dn.s===0&&(Dn.h=ji.h),ji.s===0&&(ji.h=Dn.h);let n=Lr(Dn.h,ji.h,t),s=Lr(Dn.s,ji.s,t),r=Lr(Dn.l,ji.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Me;Me.NAMES=v0;var Nr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Me(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var js=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new F,si=new F,mc=new F,ri=new F,Ss=new F,Ts=new F,su=new F,gc=new F,xc=new F,bc=new F,vc=new Ke,yc=new Ke,_c=new Ke,Ys=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Un.subVectors(s,t),si.subVectors(n,t),mc.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(si),c=Un.dot(mc),l=si.dot(si),h=si.dot(mc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ri.x),c.addScaledVector(a,ri.y),c.addScaledVector(o,ri.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return vc.setScalar(0),yc.setScalar(0),_c.setScalar(0),vc.fromBufferAttribute(e,t),yc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vc,r.x),a.addScaledVector(yc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(e,t,n,s){return Un.subVectors(n,t),si.subVectors(e,t),Un.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Un.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,n),Ts.subVectors(r,n),gc.subVectors(e,n);let c=Ss.dot(gc),l=Ts.dot(gc);if(c<=0&&l<=0)return t.copy(n);xc.subVectors(e,s);let h=Ss.dot(xc),u=Ts.dot(xc);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Ss,a);bc.subVectors(e,r);let d=Ss.dot(bc),g=Ts.dot(bc);if(g>=0&&d<=g)return t.copy(r);let b=d*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ts,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return su.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(su,o);let p=1/(m+b+f);return a=b*p,o=f*p,t.copy(n).addScaledVector(Ss,a).addScaledVector(Ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(e.matrixWorld),this.union(Na)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(vr),ka.subVectors(this.max,vr),As.subVectors(e.a,vr),Es.subVectors(e.b,vr),Rs.subVectors(e.c,vr),!Mc(Td,As,Es,Rs,ka)))return!1;Ei.subVectors(Es,As),Ri.subVectors(Rs,Es),Yi.subVectors(As,Rs);let t=[0,-Ei.z,Ei.y,0,-Ri.z,Ri.y,0,-Yi.z,Yi.y,Ei.z,0,-Ei.x,Ri.z,0,-Ri.x,Yi.z,0,-Yi.x,-Ei.y,Ei.x,0,-Ri.y,Ri.x,0,-Yi.y,Yi.x,0];return Mc(t,As,Es,Rs,ka)?(Ba.crossVectors(Ei,Ri),t=[Ba.x,Ba.y,Ba.z],Mc(t,As,Es,Rs,ka)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new F,new F,new F,new F,new F,new F,new F,new F],Fn=new F,Na=new mn,As=new F,Es=new F,Rs=new F,Ei=new F,Ri=new F,Yi=new F,vr=new F,ka=new F,Ba=new F,Ji=new F,Td=[1,0,0,0,1,0,0,0,1];function Mc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),c=e.dot(Ji),l=t.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Rt=new F,Oa=new Ae,Ad=0,et=class extends qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ad++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ml,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=e!==void 0?S1(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vl(e,this.array)}};var Js=class extends et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ks=class extends et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends et{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ed=new mn,yr=new F,wc=new F,an=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ed.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(wc)),this.expandByPoint(yr.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rd=0,_n=new De,Sc=new yt,Cs=new F,dn=new mn,_r=new mn,Gn=new F,za=new F,Ga=new F,it=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zf(e)?Ks:Js)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return Sc.lookAt(e),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(za.addVectors(this.boundingBox.min,dn.min),Ga.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(za),this.boundingBox.expandByPoint(Ga)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(za.addVectors(dn.min,_r.min),Ga.addVectors(dn.max,_r.max),dn.expandByPoint(za),dn.expandByPoint(Ga)):(dn.expandByPoint(_r.min),dn.expandByPoint(_r.max))}dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Gn.fromBufferAttribute(o,l),c&&(Cs.fromBufferAttribute(e,l),Gn.add(Cs)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new F,c[I]=new F;let h=new F,u=new F,f=new F,d=new Ae,g=new Ae,b=new Ae,m=new F,p=new F;function v(I,R,L){l[I]=l[R]=l[L]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),b.fromBufferAttribute(r,L),u.sub(h),f.sub(h),g.sub(d),b.sub(d);let N=1/(g.x*b.y-b.x*g.y);isFinite(N)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(N),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-b.x).multiplyScalar(N),o[I].add(m),o[R].add(m),o[L].add(m),c[I].add(p),c[R].add(p),c[L].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let I=0,R=A.length;I<R;++I){let L=A[I],N=L.start,D=L.count;for(let k=N,G=Math.min(e.count,N+D);k<G;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let S=new F,M=new F,w=new F,x=new F;function T(I){w.fromBufferAttribute(s,I),x.copy(w);let R=o[I];S.copy(R),S.sub(w.multiplyScalar(w.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),M.crossVectors(x,R);let N=M.dot(c[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,N)}for(let I=0,R=n.count;I<R;++I)l[I]&&T(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gn.fromBufferAttribute(e,t),Gn.normalize(),e.setXYZ(t,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?d=c[b]*o.data.stride+o.offset:d=c[b]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new et(f,h,u)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ml,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ru(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ru(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ru(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Qn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Jt=new F,Pi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?S1(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bl(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vl(e,this.data.array)}},Tc=new F,Cd=new F,Id=new Fe,Nn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tc.subVectors(n,t).cross(Cd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Id.getNormalMatrix(e),s=this.coplanarPoint(Tc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pd=0,$t=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=rr,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Kc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=l0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Te(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Te(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zs=class extends $t{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Is,Mr=new F,Ps=new F,Ls=new F,Ds=new Ae,wr=new Ae,y0=new De,Va=new F,Sr=new F,Ha=new F,au=new Ae,Ac=new Ae,ou=new Ae,kr=class extends yt{constructor(e=new Zs){if(super(),this.isSprite=!0,this.type="Sprite",Is===void 0){Is=new it;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ts(t,5);Is.setIndex([0,1,2,0,2,3]),Is.setAttribute("position",new Pi(n,3,0,!1)),Is.setAttribute("uv",new Pi(n,2,3,!1))}this.geometry=Is,this.material=e,this.center=new Ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),y0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Wa(Va.set(-.5,-.5,0),Ls,a,Ps,s,r),Wa(Sr.set(.5,-.5,0),Ls,a,Ps,s,r),Wa(Ha.set(.5,.5,0),Ls,a,Ps,s,r),au.set(0,0),Ac.set(1,0),ou.set(1,1);let o=e.ray.intersectTriangle(Va,Sr,Ha,!1,Mr);if(o===null&&(Wa(Sr.set(-.5,.5,0),Ls,a,Ps,s,r),Ac.set(0,1),o=e.ray.intersectTriangle(Va,Ha,Sr,!1,Mr),o===null))return;let c=e.ray.origin.distanceTo(Mr);c<e.near||c>e.far||t.push({distance:c,point:Mr.clone(),uv:Ys.getInterpolation(Mr,Va,Sr,Ha,au,Ac,ou,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Wa(i,e,t,n,s,r){Ds.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(wr.x=r*Ds.x-s*Ds.y,wr.y=s*Ds.x+r*Ds.y):wr.copy(Ds),i.copy(e),i.x+=wr.x,i.y+=wr.y,i.applyMatrix4(y0)}var oi=new F,Ec=new F,qa=new F,Xa=new F,ns=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ec.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),Xa.copy(this.origin).sub(Ec);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qa),o=Xa.dot(this.direction),c=-Xa.dot(qa),l=Xa.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let b=1/h;u*=b,f*=b,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ec).addScaledVector(qa,f),d}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,b=t.y-a.y,m=t.z-a.z,p=n.x-a.x,v=n.y-a.y,A=n.z-a.z,S=Math.abs(c),M=Math.abs(l),w=Math.abs(h),x,T,I,R,L,N,D,k,G,Y,H,Z;if(S>=M&&S>=w?(I=c,N=u,G=g,Z=p,c>=0?(x=l,T=h,R=f,L=d,D=b,k=m,Y=v,H=A):(x=h,T=l,R=d,L=f,D=m,k=b,Y=A,H=v)):M>=w?(I=l,N=f,G=b,Z=v,l>=0?(x=h,T=c,R=d,L=u,D=m,k=g,Y=A,H=p):(x=c,T=h,R=u,L=d,D=g,k=m,Y=p,H=A)):(I=h,N=d,G=m,Z=A,h>=0?(x=c,T=l,R=u,L=f,D=g,k=b,Y=p,H=v):(x=l,T=c,R=f,L=u,D=b,k=g,Y=v,H=p)),I===0)return null;let W=x/I,Q=T/I,ge=1/I,xe=R-W*N,je=L-Q*N,J=D-W*G,de=k-Q*G,ve=Y-W*Z,Re=H-Q*Z,pe=ve*de-Re*J,Be=xe*Re-je*ve,At=J*je-de*xe;if(s){if(pe<0||Be<0||At<0)return null}else if((pe<0||Be<0||At<0)&&(pe>0||Be>0||At>0))return null;let Ie=pe+Be+At;if(Ie===0)return null;let nt=ge*(pe*N+Be*G+At*Z);return(Ie>0?nt<0:nt>0)?null:this.at(nt/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class extends $t{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cu=new De,Ki=new ns,ja=new an,lu=new F,Ya=new F,Ja=new F,Ka=new F,hu=new F,uu=new F,fu=new F,Za=new Ae,Qa=new Ae,$a=new Ae,Rc=new Ke,eo=new Ke,du=new F,to=new F,ot=class extends yt{constructor(e=new it,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){eo.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(Rc.fromBufferAttribute(a[l],t),o?eo.addScaledVector(Rc,u):eo.addScaledVector(Rc.sub(n),u))}n.add(eo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(ja.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(ja,lu)===null||Ki.origin.distanceToSquared(lu)>(e.far-e.near)**2))&&(cu.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(cu),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),A=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,M=A;S<M;S+=3){let w=o.getX(S),x=o.getX(S+1),T=o.getX(S+2);s=no(this,p,e,n,l,h,u,w,x,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let v=o.getX(m),A=o.getX(m+1),S=o.getX(m+2);s=no(this,a,e,n,l,h,u,v,A,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),A=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,M=A;S<M;S+=3){let w=S,x=S+1,T=S+2;s=no(this,p,e,n,l,h,u,w,x,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let v=m,A=m+1,S=m+2;s=no(this,a,e,n,l,h,u,v,A,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ld(i,e,t,n,s,r,a,o){let c;if(e.side===kt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Sn,o),c===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(to);return l<t.near||l>t.far?null:{distance:l,point:to.clone(),object:i}}function no(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Ya),i.getVertexAttribute("position",c,Ja),i.getVertexAttribute("position",l,Ka);let h=Ld(i,e,t,n,Ya,Ja,Ka,du);if(h){let u=new F;Ys.getBarycoord(du,Ya,Ja,Ka,u),s&&(i.getVertexAttribute("uv",o,Za),i.getVertexAttribute("uv",c,Qa),i.getVertexAttribute("uv",l,$a),h.uv=new Ae().addScaledVector(Za,u.x).addScaledVector(Qa,u.y).addScaledVector($a,u.z)),r&&(i.getVertexAttribute("uv1",o,Za),i.getVertexAttribute("uv1",c,Qa),i.getVertexAttribute("uv1",l,$a),h.uv1=new Ae().addScaledVector(Za,u.x).addScaledVector(Qa,u.y).addScaledVector($a,u.z)),a&&(i.getVertexAttribute("normal",o,hu),i.getVertexAttribute("normal",c,uu),i.getVertexAttribute("normal",l,fu),h.normal=new F().addScaledVector(hu,u.x).addScaledVector(uu,u.y).addScaledVector(fu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new F,materialIndex:0};Ys.getNormal(Ya,Ja,Ka,f.normal),h.face=f,h.barycoord=u}return h}var Tr=new Ke,pu=new Ke,mu=new Ke,gu=new Ke,Ar=new Ke,io=new F,Cc=new an,xu=new De,Ic=new ns,is=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uc,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingBox.expandByPoint(io)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new an),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingSphere.expandByPoint(io)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cc.copy(this.boundingSphere),Cc.applyMatrix4(s),e.ray.intersectsSphere(Cc)!==!1&&(xu.copy(s).invert(),Ic.copy(e.ray).applyMatrix4(xu),!(this.boundingBox!==null&&Ic.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ic)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ar.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ar),n.x=Ar.x,n.y=Ar.y,n.z=Ar.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ke,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Uc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Oo?this.bindMatrixInverse.copy(this.bindMatrix).invert():Te("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;pu.fromBufferAttribute(s.attributes.skinIndex,e),mu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Tr.copy(t),t.set(0,0,0,0)):(Tr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Tr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=mu.getComponent(r);if(a!==0){let o=pu.getComponent(r);gu.copy(Tr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(gu,a)}}return t.isVector4&&(t.w=Tr.w),t.applyMatrix4(this.bindMatrixInverse)}},Li=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xn=class extends Ct{constructor(e=null,t=1,n=1,s,r,a,o,c,l=lt,h=lt,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bu=new De,Dd=new De,ss=class i{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Te("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Dd;bu.multiplyMatrices(o,t[r]),bu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xn(t,e,e,Tn,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Te("Skeleton: No bone found with UUID:",r),a=new Li),this.bones.push(a),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ui=class extends et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Us=new De,vu=new De,so=[],yu=new mn,Ud=new De,Er=new ot,Rr=new an,Qs=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ud)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),yu.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(yu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),Rr.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),vu.multiplyMatrices(n,Us),Er.matrixWorld=vu,Er.raycast(e,so);for(let a=0,o=so.length;a<o;a++){let c=so[a];c.instanceId=r,c.object=this,t.push(c)}so.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xn(new Float32Array(s*this.count),s,this.count,Bi,nn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zi=new an,Fd=new Ae(.5,.5),ro=new F,Di=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],b=r[9],m=r[10],p=r[11],v=r[12],A=r[13],S=r[14],M=r[15];if(s[0].setComponents(l-a,d-h,p-g,M-v).normalize(),s[1].setComponents(l+a,d+h,p+g,M+v).normalize(),s[2].setComponents(l+o,d+u,p+b,M+A).normalize(),s[3].setComponents(l-o,d-u,p-b,M-A).normalize(),n)s[4].setComponents(c,f,m,S).normalize(),s[5].setComponents(l-c,d-f,p-m,M-S).normalize();else if(s[4].setComponents(l-c,d-f,p-m,M-S).normalize(),t===Mn)s[5].setComponents(l+c,d+f,p+m,M+S).normalize();else if(t===Gs)s[5].setComponents(c,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);let t=Fd.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ro.x=s.normal.x>0?e.max.x:e.min.x,ro.y=s.normal.y>0?e.max.y:e.min.y,ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_u=new De,Ao=class i{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(_u,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var $s=class extends $t{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eo=new F,Ro=new F,Mu=new De,Cr=new ns,ao=new an,Pc=new F,wu=new F,rs=class extends yt{constructor(e=new it,t=new $s){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Eo.fromBufferAttribute(t,s-1),Ro.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Eo.distanceTo(Ro);e.setAttribute("lineDistance",new tt(n,1))}else Te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;Mu.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(Mu);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=l){let p=h.getX(b),v=h.getX(b+1),A=oo(this,e,Cr,c,p,v,b);A&&t.push(A)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(d),p=oo(this,e,Cr,c,b,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=l){let p=oo(this,e,Cr,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=oo(this,e,Cr,c,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function oo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Eo.fromBufferAttribute(o,s),Ro.fromBufferAttribute(o,r),t.distanceSqToSegment(Eo,Ro,Pc,wu)>n)return;Pc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Pc);if(!(l<e.near||l>e.far))return{distance:l,point:wu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Su=new F,Tu=new F,Br=class extends rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Su.fromBufferAttribute(t,s),Tu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Su.distanceTo(Tu);e.setAttribute("lineDistance",new tt(n,1))}else Te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Or=class extends rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fi=class extends $t{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Au=new De,Oc=new ns,co=new an,lo=new F,Ui=class extends yt{constructor(e=new it,t=new fi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,e.ray.intersectsSphere(co)===!1)return;Au.copy(s).invert(),Oc.copy(e.ray).applyMatrix4(Au);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,b=d;g<b;g++){let m=l.getX(g);lo.fromBufferAttribute(u,m),Eu(lo,m,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,b=d;g<b;g++)lo.fromBufferAttribute(u,g),Eu(lo,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Eu(i,e,t,n,s,r,a){let o=Oc.distanceSqToPoint(i);if(o<t){let c=new F;Oc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var zr=class extends Ct{constructor(e=[],t=_i,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},as=class extends Ct{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends Ct{constructor(e,t,n=kn,s,r,a,o=lt,c=lt,l,h=Wn,u=1){if(h!==Wn&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gr=class extends di{constructor(e,t=kn,n=_i,s,r,a=lt,o=lt,c,l=Wn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vr=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jn=class i extends it{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function g(b,m,p,v,A,S,M,w,x,T,I){let R=S/x,L=M/T,N=S/2,D=M/2,k=w/2,G=x+1,Y=T+1,H=0,Z=0,W=new F;for(let Q=0;Q<Y;Q++){let ge=Q*L-D;for(let xe=0;xe<G;xe++){let je=xe*R-N;W[b]=je*v,W[m]=ge*A,W[p]=k,l.push(W.x,W.y,W.z),W[b]=0,W[m]=0,W[p]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(xe/x),u.push(1-Q/T),H+=1}}for(let Q=0;Q<T;Q++)for(let ge=0;ge<x;ge++){let xe=f+ge+G*Q,je=f+ge+G*(Q+1),J=f+(ge+1)+G*(Q+1),de=f+(ge+1)+G*Q;c.push(xe,je,de),c.push(je,J,de),Z+=6}o.addGroup(d,Z,I),d+=Z,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pi=class i extends it{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,b=[],m=n/2,p=0;v(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function v(){let S=new F,M=new F,w=0,x=(t-e)/n;for(let T=0;T<=r;T++){let I=[],R=T/r,L=R*(t-e)+e;for(let N=0;N<=s;N++){let D=N/s,k=D*c+o,G=Math.sin(k),Y=Math.cos(k);M.x=L*G,M.y=-R*n+m,M.z=L*Y,u.push(M.x,M.y,M.z),S.set(G,x,Y).normalize(),f.push(S.x,S.y,S.z),d.push(D,1-R),I.push(g++)}b.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let R=b[I][T],L=b[I+1][T],N=b[I+1][T+1],D=b[I][T+1];(e>0||I!==0)&&(h.push(R,L,D),w+=3),(t>0||I!==r-1)&&(h.push(L,N,D),w+=3)}l.addGroup(p,w,0),p+=w}function A(S){let M=g,w=new Ae,x=new F,T=0,I=S===!0?e:t,R=S===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),g++;let L=g;for(let N=0;N<=s;N++){let k=N/s*c+o,G=Math.cos(k),Y=Math.sin(k);x.x=I*Y,x.y=m*R,x.z=I*G,u.push(x.x,x.y,x.z),f.push(0,R,0),w.x=G*.5+.5,w.y=Y*.5*R+.5,d.push(w.x,w.y),g++}for(let N=0;N<s;N++){let D=M+N,k=L+N;S===!0?h.push(k,k+1,D):h.push(k+1,k,D),T+=3}l.addGroup(p,T,S===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hr=class i extends pi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qt=class i extends it{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],g=[],b=[],m=[];for(let p=0;p<h;p++){let v=p*f-a;for(let A=0;A<l;A++){let S=A*u-r;g.push(S,-v,0),b.push(0,0,1),m.push(A/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let A=v+l*p,S=v+l*(p+1),M=v+1+l*(p+1),w=v+1+l*p;d.push(A,S,w),d.push(S,M,w)}this.setIndex(d),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var mi=class i extends it{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new F,f=new F,d=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){let v=[],A=p/n,S=a+A*o,M=e*Math.cos(S),w=Math.sqrt(e*e-M*M),x=0;p===0&&a===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let I=T/t,R=s+I*r;u.x=-w*Math.cos(R),u.y=M,u.z=w*Math.sin(R),g.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),m.push(I+x,1-A),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let A=h[p][v+1],S=h[p][v],M=h[p+1][v],w=h[p+1][v+1];(p!==0||a>0)&&d.push(A,S,w),(p!==n-1||c<Math.PI)&&d.push(S,M,w)}this.setIndex(d),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wr=class i extends it{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new F,d=new F,g=new F;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let p=(s+1)*b+m-1,v=(s+1)*(b-1)+m-1,A=(s+1)*(b-1)+m,S=(s+1)*b+m;c.push(p,v,S),c.push(v,A,S)}this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ru(s))s.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ru(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=ps(i[t]);for(let s in n)e[s]=n[s]}return e}function Ru(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Nd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}var _0={clone:ps,merge:jt},kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends $t{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kd,this.fragmentShader=Bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=Nd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Co=class extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nt=class extends $t{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=w1,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},en=class extends Nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Io=class extends $t{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=o0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Po=class extends $t{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ii(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ir(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Od(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Cu(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function zd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Yn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kc:r=e,o=2*t-n;break;case Bc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kc:a=e,c=2*n-t;break;case Bc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,p=-f*m+2*f*b-f*g,v=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,A=(-1-d)*m+(1.5+d)*b+.5*g,S=d*m-d*b;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+v*a[l+M]+A*a[c+M]+S*a[u+M];return r}},Do=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Uo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fo=class extends Yn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),b=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*b+a[c+m]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let b=a[l+g],m=a[c+g],p=d*f+g*2,v=u[p],A=u[p+1],S=e*f+g*2,M=h[S],w=h[S+1],x=Vd(n,t,v,M,s);r[g]=M0(x,b,A,w,m)}return r}};function M0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Gd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Vd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=M0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Gd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var on=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ii(t,this.TimeBufferType),this.values=Ii(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ii(e.times,Array),values:Ii(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ir(e.settings)&&(n.settings={inTangents:Ii(e.settings.inTangents,Array),outTangents:Ii(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qi:t=this.InterpolantFactoryMethodDiscrete;break;case $i:t=this.InterpolantFactoryMethodLinear;break;case po:t=this.InterpolantFactoryMethodSmooth;break;case Fc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Te("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qi;case this.InterpolantFactoryMethodLinear:return $i;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ir(this.settings)&&(Iu(this.settings.inTangents,e),Iu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ir(this.settings)&&(Pu(this.settings.inTangents,e),Pu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ce("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ce("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ce("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ce("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&$f(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ce("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===po,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[f+g]||b!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ir(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Iu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Pu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=$i;var gi=class extends on{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Qi;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};qr.prototype.ValueTypeName="color";var xi=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};xi.prototype.ValueTypeName="number";var No=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)rn.slerpFlat(r,0,a,l-o,a,l,c);return r}},bi=class extends on{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}};bi.prototype.ValueTypeName="quaternion";bi.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends on{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Qi;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};Fi.prototype.ValueTypeName="vector";var Xr=class{constructor(e="",t=-1,n=[],s=a0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Wd(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(on.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Od(c);c=Cu(c,1,h),l=Cu(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new xi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Hd(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xi;case"vector":case"vector2":case"vector3":case"vector4":return Fi;case"color":return qr;case"quaternion":return bi;case"bool":case"boolean":return gi;case"string":return vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Wd(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hd(i.type);if(i.times===void 0){let n=[],s=[];zd(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ir(i.settings)&&(t.settings={inTangents:Ii(i.settings.inTangents,Float32Array),outTangents:Ii(i.settings.outTangents,Float32Array)}),t}var Hn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Lu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Lu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Lu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ko=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},w0=new ko,Jn=class{constructor(e){this.manager=e!==void 0?e:w0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ci={},zc=class extends Error{constructor(e,t){super(e),this.response=t}},er=class extends Jn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Hn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ci[e]!==void 0){ci[e].push({onLoad:t,onProgress:n,onError:s});return}ci[e]=[],ci[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Te("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ci[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,b=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:A,value:S})=>{if(A)p.close();else{b+=S.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let w=0,x=h.length;w<x;w++){let T=h[w];T.onProgress&&T.onProgress(M)}p.enqueue(S),v()}},A=>{p.error(A)})}}});return new Response(m)}else throw new zc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Hn.add(`file:${e}`,l);let h=ci[e];delete ci[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=ci[e];if(h===void 0)throw this.manager.itemError(e),l;delete ci[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fs=new WeakMap,jr=class extends Jn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Fs.get(a);u===void 0&&(u=[],Fs.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Vs("img");function c(){h(),t&&t(this);let u=Fs.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Fs.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Hn.remove(`image:${e}`);let f=Fs.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Fs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var gn=class extends Jn{constructor(e){super(e)}load(e,t,n,s){let r=new Ct,a=new jr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},os=class extends yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},tr=class extends os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Lc=new De,Du=new F,Uu=new F,nr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Du.setFromMatrixPosition(e.matrixWorld),t.position.copy(Du),Uu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Lc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Gs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ho=new F,uo=new rn,Vn=new F,Yr=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ho,uo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ho,uo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,Vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ci=new F,Fu=new Ae,Nu=new Ae,St=class extends Yr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Fu,Nu),t.subVectors(Nu,Fu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gc=class extends nr{constructor(){super(new St(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=es*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Jr=class extends os{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Gc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Vc=class extends nr{constructor(){super(new St(90,1,.5,500)),this.isPointLightShadow=!0}},Kr=class extends os{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cs=class extends Yr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hc=class extends nr{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ni=class extends os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Hc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var yi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Dc=new WeakMap,Zr=class extends Jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Te("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Te("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Dc.has(a)===!0?(s&&s(Dc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Hn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Dc.set(c,l),Hn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Hn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ns=-90,ks=1,ir=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new St(Ns,ks,e,t);s.layers=this.layers,this.add(s);let r=new St(Ns,ks,e,t);r.layers=this.layers,this.add(r);let a=new St(Ns,ks,e,t);a.layers=this.layers,this.add(a);let o=new St(Ns,ks,e,t);o.layers=this.layers,this.add(o);let c=new St(Ns,ks,e,t);c.layers=this.layers,this.add(c);let l=new St(Ns,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bo=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _l="\\[\\]\\.:\\/",qd=new RegExp("["+_l+"]","g"),Ml="[^"+_l+"]",Xd="[^"+_l.replace("\\.","")+"]",jd=/((?:WC+[\/:])*)/.source.replace("WC",Ml),Yd=/(WCOD+)?/.source.replace("WCOD",Xd),Jd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ml),Kd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ml),Zd=new RegExp("^"+jd+Yd+Jd+Kd+"$"),Qd=["material","materials","bones","map"],fo=["__proto__","constructor","prototype"],Wc=class{constructor(e,t,n){let s=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qd,"")}static parseTrackName(e){let t=Zd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Te("PropertyBinding: No target node found for track: "+this.path+".");return}if(fo.includes(n)||fo.includes(t.objectIndex)||fo.includes(s)||fo.includes(r)){Ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ce("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=Wc;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K5=new Float32Array(1);var qc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function wl(i,e,t,n){let s=$d(n);switch(t){case ll:return i*e;case Bi:return i*e/s.components*s.byteLength;case Wo:return i*e/s.components*s.byteLength;case Oi:return i*e*2/s.components*s.byteLength;case qo:return i*e*2/s.components*s.byteLength;case hl:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case Xo:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:case Ko:return Math.max(i,16)*Math.max(e,8)/4;case jo:case Jo:return Math.max(i,8)*Math.max(e,8)/2;case Zo:case Qo:case e1:case t1:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $o:case aa:case n1:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case i1:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case s1:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case r1:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case a1:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case o1:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case c1:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case l1:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case h1:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case u1:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case f1:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case d1:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case p1:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case m1:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case g1:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case x1:case b1:case v1:return Math.ceil(i/4)*Math.ceil(e/4)*16;case y1:case _1:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oa:case M1:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $d(i){switch(i){case tn:case rl:return{byteLength:1,components:1};case or:case al:case Bn:return{byteLength:2,components:1};case Vo:case Ho:return{byteLength:2,components:4};case kn:case Go:case nn:return{byteLength:4,components:1};case ol:case cl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function X0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function r2(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,u),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let b=f[d],m=f[g];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,b=f.length;g<b;g++){let m=f[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var a2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o2=`#ifdef USE_ALPHAHASH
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
#endif`,c2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f2=`#ifdef USE_AOMAP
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
#endif`,d2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p2=`#ifdef USE_BATCHING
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
#endif`,m2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v2=`#ifdef USE_IRIDESCENCE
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
#endif`,y2=`#ifdef USE_BUMPMAP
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
#endif`,_2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C2=`#define PI 3.141592653589793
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
} // validated`,I2=`vec3 transformedNormal = objectNormal;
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
#endif`,P2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F2="gl_FragColor = linearToOutputTexel( gl_FragColor );",N2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k2=`#ifdef USE_ENVMAP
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
#endif`,B2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O2=`#ifdef USE_ENVMAP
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
#endif`,z2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G2=`#ifdef USE_ENVMAP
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
#endif`,V2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X2=`#ifdef USE_GRADIENTMAP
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
}`,j2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z2=`#ifdef USE_ANISOTROPY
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
#endif`,Q2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,np=`PhysicalMaterial material;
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
#endif`,ip=`uniform sampler2D dfgLUT;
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
}`,sp=`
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,op=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mp=`#if defined( USE_POINTS_UV )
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
#endif`,gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vp=`#if defined( USE_MORPHCOLORS )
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
#endif`,yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wp=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,e3=`#ifdef USE_TRANSMISSION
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
#endif`,t3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a3=`uniform sampler2D t2D;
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
}`,o3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c3=`uniform float backgroundBlurriness;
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
}`,l3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u3=`#include <common>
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
}`,f3=`#if DEPTH_PACKING == 3200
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
}`,d3=`#define DISTANCE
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
}`,p3=`#define DISTANCE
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
}`,m3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x3=`uniform float scale;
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
}`,b3=`uniform vec3 diffuse;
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
}`,v3=`#include <common>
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
}`,y3=`uniform vec3 diffuse;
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
}`,_3=`#define LAMBERT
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
}`,M3=`#define LAMBERT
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
}`,w3=`#define MATCAP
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
}`,S3=`#define MATCAP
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
}`,T3=`#define NORMAL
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
}`,A3=`#define NORMAL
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
}`,E3=`#define PHONG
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
}`,R3=`#define PHONG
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
}`,C3=`#define STANDARD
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
}`,I3=`#define STANDARD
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
}`,P3=`#define TOON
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
}`,L3=`#define TOON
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
}`,D3=`uniform float size;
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
}`,U3=`uniform vec3 diffuse;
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
}`,F3=`#include <common>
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
}`,N3=`uniform vec3 color;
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
}`,k3=`uniform float rotation;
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
}`,B3=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:a2,alphahash_pars_fragment:o2,alphamap_fragment:c2,alphamap_pars_fragment:l2,alphatest_fragment:h2,alphatest_pars_fragment:u2,aomap_fragment:f2,aomap_pars_fragment:d2,batching_pars_vertex:p2,batching_vertex:m2,begin_vertex:g2,beginnormal_vertex:x2,bsdfs:b2,iridescence_fragment:v2,bumpmap_pars_fragment:y2,clipping_planes_fragment:_2,clipping_planes_pars_fragment:M2,clipping_planes_pars_vertex:w2,clipping_planes_vertex:S2,color_fragment:T2,color_pars_fragment:A2,color_pars_vertex:E2,color_vertex:R2,common:C2,defaultnormal_vertex:I2,displacementmap_pars_vertex:P2,displacementmap_vertex:L2,emissivemap_fragment:D2,emissivemap_pars_fragment:U2,colorspace_fragment:F2,colorspace_pars_fragment:N2,envmap_fragment:k2,envmap_common_pars_fragment:B2,envmap_pars_fragment:O2,envmap_pars_vertex:z2,envmap_physical_pars_fragment:Z2,envmap_vertex:G2,fog_vertex:V2,fog_pars_vertex:H2,fog_fragment:W2,fog_pars_fragment:q2,gradientmap_pars_fragment:X2,lightmap_pars_fragment:j2,lights_lambert_fragment:Y2,lights_lambert_pars_fragment:J2,lights_pars_begin:K2,lights_toon_fragment:Q2,lights_toon_pars_fragment:$2,lights_phong_fragment:ep,lights_phong_pars_fragment:tp,lights_physical_fragment:np,lights_physical_pars_fragment:ip,lights_fragment_begin:sp,lights_fragment_maps:rp,lights_fragment_end:ap,lightprobes_pars_fragment:op,logdepthbuf_fragment:cp,logdepthbuf_pars_fragment:lp,logdepthbuf_pars_vertex:hp,logdepthbuf_vertex:up,map_fragment:fp,map_pars_fragment:dp,map_particle_fragment:pp,map_particle_pars_fragment:mp,metalnessmap_fragment:gp,metalnessmap_pars_fragment:xp,morphinstance_vertex:bp,morphcolor_vertex:vp,morphnormal_vertex:yp,morphtarget_pars_vertex:_p,morphtarget_vertex:Mp,normal_fragment_begin:wp,normal_fragment_maps:Sp,normal_pars_fragment:Tp,normal_pars_vertex:Ap,normal_vertex:Ep,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Cp,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:Pp,iridescence_pars_fragment:Lp,opaque_fragment:Dp,packing:Up,premultiplied_alpha_fragment:Fp,project_vertex:Np,dithering_fragment:kp,dithering_pars_fragment:Bp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:Gp,shadowmap_pars_vertex:Vp,shadowmap_vertex:Hp,shadowmask_pars_fragment:Wp,skinbase_vertex:qp,skinning_pars_vertex:Xp,skinning_vertex:jp,skinnormal_vertex:Yp,specularmap_fragment:Jp,specularmap_pars_fragment:Kp,tonemapping_fragment:Zp,tonemapping_pars_fragment:Qp,transmission_fragment:$p,transmission_pars_fragment:e3,uv_pars_fragment:t3,uv_pars_vertex:n3,uv_vertex:i3,worldpos_vertex:s3,background_vert:r3,background_frag:a3,backgroundCube_vert:o3,backgroundCube_frag:c3,cube_vert:l3,cube_frag:h3,depth_vert:u3,depth_frag:f3,distance_vert:d3,distance_frag:p3,equirect_vert:m3,equirect_frag:g3,linedashed_vert:x3,linedashed_frag:b3,meshbasic_vert:v3,meshbasic_frag:y3,meshlambert_vert:_3,meshlambert_frag:M3,meshmatcap_vert:w3,meshmatcap_frag:S3,meshnormal_vert:T3,meshnormal_frag:A3,meshphong_vert:E3,meshphong_frag:R3,meshphysical_vert:C3,meshphysical_frag:I3,meshtoon_vert:P3,meshtoon_frag:L3,points_vert:D3,points_frag:U3,shadow_vert:F3,shadow_frag:N3,sprite_vert:k3,sprite_frag:B3},fa=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:hs});r.uniforms.tEquirect.value=t;let a=new ot(s,r),o=t.minFilter;return t.minFilter===cn&&(t.minFilter=ft),new ir(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},R1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ir(1,10,null),this._boxMesh=new ot(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===_i||e.mapping===ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=T0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=S0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=T0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function C1(i,e,t){return new fa(i,{minFilter:cn,generateMipmaps:e,type:Bn,colorSpace:Zt,depthBuffer:t})}function hr(i,e,t){return new Xt({name:i,uniforms:e,vertexShader:Ge.cube_vert,fragmentShader:t,side:kt,blending:hs,depthTest:!1,depthWrite:!1})}function S0(i){return hr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function T0(i){return hr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var O3=256,A0=256,z3=512,Al=class{constructor(e){this._cubeMapGenerator=new R1(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(la(6/r),16),O3),o=Math.min(2*a,A0),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=C1(a,!1,!1),n.texture.minFilter=ft);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=G3());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===_i||e.mapping===ki?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(la(s),A0),z3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=C1(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function G3(){return hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var fe={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},ei={basic:{uniforms:jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:jt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:jt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Me(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:jt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:jt([fe.points,fe.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:jt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:jt([fe.common,fe.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:jt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:jt([fe.sprite,fe.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:jt([fe.common,fe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:jt([fe.lights,fe.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};ei.physical={uniforms:jt([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var A1={r:0,b:0,g:0},V3=new De,j0=new Fe;j0.set(-1,0,0,0,1,0,0,0,1);function H3(i,e,t,n,s,r){let a=new Me(0),o=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,g=null;function b(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let x=w.mapping;(x===_i||x===ki||x===$r||x===ea)&&M.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(M):w=e.get(w)}return w}function m(M){let w=M.background,x=d.get(M);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(M,x));let T=M.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==T){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Al(i)),x.renderTarget=g.fromTexture(w,T,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function p(M){let w=!1,x=b(M);x===null?A(a,o):x&&x.isColor&&(A(x,1),w=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,w){let x=b(w);x&&x.isCubeTexture?(l===void 0&&(l=new ot(new jn(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:ps(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(V3.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(j0),l.material.toneMapped=He.getTransfer(x.colorSpace)!==$e,(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ot(new qt(2,2),new Xt({name:"BackgroundMaterial",uniforms:ps(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=He.getTransfer(x.colorSpace)!==$e,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function A(M,w){M.getRGB(A1,yl(i)),t.buffers.color.setClear(A1.r,A1.g,A1.b,w,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,A(a,o)},render:p,addToRenderList:v,dispose:S}}function W3(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,N,D,k,G){let Y=!1,H=u(L,k,D,N);r!==H&&(r=H,l(r.object)),Y=d(L,k,D,G),Y&&g(L,k,D,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,S(L,N,D,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,N,D,k){let G=k.wireframe===!0,Y=n[N.id];Y===void 0&&(Y={},n[N.id]=Y);let H=L.isInstancedMesh===!0?L.id:0,Z=Y[H];Z===void 0&&(Z={},Y[H]=Z);let W=Z[D.id];W===void 0&&(W={},Z[D.id]=W);let Q=W[G];return Q===void 0&&(Q=f(c()),W[G]=Q),Q}function f(L){let N=[],D=[],k=[];for(let G=0;G<t;G++)N[G]=0,D[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:k,object:L,attributes:{},index:null}}function d(L,N,D,k){let G=r.attributes,Y=N.attributes,H=0,Z=D.getAttributes();for(let W in Z)if(Z[W].location>=0){let ge=G[W],xe=Y[W];if(xe===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(xe=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(xe=L.instanceColor)),ge===void 0||ge.attribute!==xe||xe&&ge.data!==xe.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function g(L,N,D,k){let G={},Y=N.attributes,H=0,Z=D.getAttributes();for(let W in Z)if(Z[W].location>=0){let ge=Y[W];ge===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ge=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ge=L.instanceColor));let xe={};xe.attribute=ge,ge&&ge.data&&(xe.data=ge.data),G[W]=xe,H++}r.attributes=G,r.attributesNum=H,r.index=k}function b(){let L=r.newAttributes;for(let N=0,D=L.length;N<D;N++)L[N]=0}function m(L){p(L,0)}function p(L,N){let D=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;D[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),G[L]!==N&&(i.vertexAttribDivisor(L,N),G[L]=N)}function v(){let L=r.newAttributes,N=r.enabledAttributes;for(let D=0,k=N.length;D<k;D++)N[D]!==L[D]&&(i.disableVertexAttribArray(D),N[D]=0)}function A(L,N,D,k,G,Y,H){H===!0?i.vertexAttribIPointer(L,N,D,G,Y):i.vertexAttribPointer(L,N,D,k,G,Y)}function S(L,N,D,k){b();let G=k.attributes,Y=D.getAttributes(),H=N.defaultAttributeValues;for(let Z in Y){let W=Y[Z];if(W.location>=0){let Q=G[Z];if(Q===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let ge=Q.normalized,xe=Q.itemSize,je=e.get(Q);if(je===void 0)continue;let J=je.buffer,de=je.type,ve=je.bytesPerElement,Re=de===i.INT||de===i.UNSIGNED_INT||Q.gpuType===Go;if(Q.isInterleavedBufferAttribute){let pe=Q.data,Be=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,At=Q.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ie=0;Ie<W.locationSize;Ie++)p(W.location+Ie,pe.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ie=0;Ie<W.locationSize;Ie++)m(W.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ie=0;Ie<W.locationSize;Ie++)A(W.location+Ie,xe/W.locationSize,de,ge,Be*ve,(At+xe/W.locationSize*Ie)*ve,Re)}else{if(Q.isInstancedBufferAttribute){for(let pe=0;pe<W.locationSize;pe++)p(W.location+pe,Q.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pe=0;pe<W.locationSize;pe++)m(W.location+pe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let pe=0;pe<W.locationSize;pe++)A(W.location+pe,xe/W.locationSize,de,ge,xe*ve,xe/W.locationSize*pe*ve,Re)}}else if(H!==void 0){let ge=H[Z];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(W.location,ge);break;case 3:i.vertexAttrib3fv(W.location,ge);break;case 4:i.vertexAttrib4fv(W.location,ge);break;default:i.vertexAttrib1fv(W.location,ge)}}}}v()}function M(){I();for(let L in n){let N=n[L];for(let D in N){let k=N[D];for(let G in k){let Y=k[G];for(let H in Y)h(Y[H].object),delete Y[H];delete k[G]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let D in N){let k=N[D];for(let G in k){let Y=k[G];for(let H in Y)h(Y[H].object),delete Y[H];delete k[G]}}delete n[L.id]}function x(L){for(let N in n){let D=n[N];for(let k in D){let G=D[k];if(G[L.id]===void 0)continue;let Y=G[L.id];for(let H in Y)h(Y[H].object),delete Y[H];delete G[L.id]}}}function T(L){for(let N in n){let D=n[N],k=L.isInstancedMesh===!0?L.id:0,G=D[k];if(G!==void 0){for(let Y in G){let H=G[Y];for(let Z in H)h(H[Z].object),delete H[Z];delete G[Y]}delete D[k],Object.keys(D).length===0&&delete n[N]}}}function I(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function q3(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function X3(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Tn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==tn&&x!==nn&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Te("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:S,maxSamples:M,samples:w}}function j3(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nn,o=new Fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,A=v*4,S=p.clippingState||null;c.value=S,S=h(g,f,A,d);for(let M=0;M!==A;++M)S[M]=t[M];p.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let p=d+b*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,S=d;A!==b;++A,S+=4)a.copy(u[A]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var E0=256,Y3=3,J3=20,Y0=256,J0=16,K3=3,Z3=new F,Q3=new Me,da=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new R1(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Z3}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(Q3));let m=new ir(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(E0,la(e))}_fromTexture(e,t){e.mapping===_i||e.mapping===ki?this._setSize(e.image.length===0?E0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=C1(e,!1,!1),n=Math.log2(e)-Y3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=C1(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$3(),this._integrationMaterial=em());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/J0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-K3)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Y0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function $3(){return hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function em(){return hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:J0}},`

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
	`)}function tm(){return hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J3}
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
	`)}function nm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===$r||d===ea)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let b=new fa(g.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",l),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===$r||d===ea,b=d===_i||d===ki;if(g||b){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new da(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return g&&v&&v.height>0||b&&v&&c(v)?(n===null&&(n=new da(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===$r?f.mapping=_i:d===ea&&(f.mapping=ki),f}function c(f){let d=0,g=6;for(let b=0;b<g;b++)f[b]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function im(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wn("WebGLRenderer: "+n+" extension not supported."),s}}}function sm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let b=r.get(g);b&&(e.remove(b),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(g){let b=g.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function u(g){let b=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=b!==null?b.count:m.count-1,A=m.count>=65535?Ks:Js,S=new A(Math.ceil(v/3)*6,1),M=S.array;if(b!==null){let x=b.array;p=b.version;for(let T=0,I=0;T<v;T+=3){let R=x[T+0],L=x[T+1],N=x[T+2];M[I++]=R,M[I++]=L,M[I++]=L,M[I++]=N,M[I++]=N,M[I++]=R}}else{p=m.version;for(let x=0,T=0;x<v;x+=3){let I=x+0,R=x+1,L=x+2;M[T++]=I,M[T++]=R,M[T++]=R,M[T++]=L,M[T++]=L,M[T++]=I}}S.version=p;let w=r.get(g);w&&e.remove(w),r.set(g,S)}function f(g){let b=r.get(g);if(b){let m=g.index;m!==null&&b.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let b=s[g].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function rm(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let b=0;for(let m=0;m<d;m++)b+=f[m];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function am(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ce("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function om(i,e,t){let n=new WeakMap,s=new Ke;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;d===!0&&(A=1),g===!0&&(A=2),b===!0&&(A=3);let S=o.attributes.position.count*A,M=1;S>e.maxTextureSize&&(M=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*M*4*u),x=new qs(w,S,M,u);x.type=nn,x.needsUpdate=!0;let T=A*4;for(let R=0;R<u;R++){let L=m[R],N=p[R],D=v[R],k=S*M*4*R;for(let G=0;G<L.count;G++){let Y=G*T;d===!0&&(s.fromBufferAttribute(L,G),w[k+Y+0]=s.x,w[k+Y+1]=s.y,w[k+Y+2]=s.z,w[k+Y+3]=0),g===!0&&(s.fromBufferAttribute(N,G),w[k+Y+4]=s.x,w[k+Y+5]=s.y,w[k+Y+6]=s.z,w[k+Y+7]=0),b===!0&&(s.fromBufferAttribute(D,G),w[k+Y+8]=s.x,w[k+Y+9]=s.y,w[k+Y+10]=s.z,w[k+Y+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Ae(S,M)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function cm(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var lm={[Qc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[el]:"CINEON_TONE_MAPPING",[Qr]:"ACES_FILMIC_TONE_MAPPING",[nl]:"AGX_TONE_MAPPING",[il]:"NEUTRAL_TONE_MAPPING",[tl]:"CUSTOM_TONE_MAPPING"};function hm(i,e,t,n,s,r){let a=new Qt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new it;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let u=new Co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ot(h,u),d=new cs(-1,1,1,-1,0,1),g=null,b=null,m=!1,p,v=null,A=[],S=!1,M=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),c!==null&&c.setSize(w,x);for(let T=0;T<A.length;T++){let I=A[T];I.setSize&&I.setSize(w,x)}},this.setEffects=function(w){A=w,S=A.length>0&&A[0].isRenderPass===!0;let x=a.width,T=a.height;A.length>0&&o===null&&(o=new Qt(x,T,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),c=new Qt(x,T,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&A.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new di(x,T),r===!0&&(l.format=Zn,l.type=ds)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<A.length;R++){let L=A[R];L.setSize&&L.setSize(x,T),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(w,x){if(m||w.toneMapping===Kn&&A.length===0)return!1;if(v=x,x!==null){let T=x.width,I=x.height;(a.width!==T||a.height!==I)&&this.setSize(T,I)}return S===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Kn,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=p,m=!0;let x=performance.now(),T=(x-M)/1e3;M=x;let I=a,R=o;for(let L=0;L<A.length;L++){let N=A[L];N.enabled!==!1&&(N.render(w,R,I,T),N.needsSwap!==!1&&(I=R,R=R===o?c:o))}if(g!==w.outputColorSpace||b!==w.toneMapping){g=w.outputColorSpace,b=w.toneMapping,u.defines={},He.getTransfer(g)===$e&&(u.defines.SRGB_TRANSFER="");let L=lm[b];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(v),w.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var K0=new Ct,Z0=new di(1,1),Q0=new Gr(1),$0=new qs,ef=new To,tf=new zr,R0=[],C0=[],I0=new Float32Array(16),P0=new Float32Array(9),L0=new Float32Array(4);function ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=R0[s];if(r===void 0&&(r=new Float32Array(s),R0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function P1(i,e){let t=C0[e];t===void 0&&(t=new Int32Array(e),C0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function um(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function mm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;L0.set(n),i.uniformMatrix2fv(this.addr,!1,L0),Ut(t,n)}}function gm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;P0.set(n),i.uniformMatrix3fv(this.addr,!1,P0),Ut(t,n)}}function xm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;I0.set(n),i.uniformMatrix4fv(this.addr,!1,I0),Ut(t,n)}}function bm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function Mm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function L1(i){return i.version===0&&(i.compareFunction=pl,i.needsUpdate=!0),i}function Am(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=L1(Z0):r=K0,t.setTexture2D(e||r,s)}function Em(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ef,s)}function Rm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=L1(Q0):r=tf,t.setTextureCube(e||r,s)}function Cm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$0,s)}function Im(i){switch(i){case 5126:return um;case 35664:return fm;case 35665:return dm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return xm;case 5124:case 35670:return bm;case 35667:case 35671:return vm;case 35668:case 35672:return ym;case 35669:case 35673:return _m;case 5125:return Mm;case 36294:return wm;case 36295:return Sm;case 36296:return Tm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Cm}}function Pm(i,e){i.uniform1fv(this.addr,e)}function Lm(i,e){let t=ur(e,this.size,2);i.uniform2fv(this.addr,t)}function Dm(i,e){let t=ur(e,this.size,3);i.uniform3fv(this.addr,t)}function Um(i,e){let t=ur(e,this.size,4);i.uniform4fv(this.addr,t)}function Fm(i,e){let t=ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Nm(i,e){let t=ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function km(i,e){let t=ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bm(i,e){i.uniform1iv(this.addr,e)}function Om(i,e){i.uniform2iv(this.addr,e)}function zm(i,e){i.uniform3iv(this.addr,e)}function Gm(i,e){i.uniform4iv(this.addr,e)}function Vm(i,e){i.uniform1uiv(this.addr,e)}function Hm(i,e){i.uniform2uiv(this.addr,e)}function Wm(i,e){i.uniform3uiv(this.addr,e)}function qm(i,e){i.uniform4uiv(this.addr,e)}function Xm(i,e,t){let n=this.cache,s=e.length,r=P1(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=L1(Z0):a=K0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function jm(i,e,t){let n=this.cache,s=e.length,r=P1(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ef,r[a])}function Ym(i,e,t){let n=this.cache,s=e.length,r=P1(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=L1(Q0):a=tf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Jm(i,e,t){let n=this.cache,s=e.length,r=P1(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$0,r[a])}function Km(i){switch(i){case 5126:return Pm;case 35664:return Lm;case 35665:return Dm;case 35666:return Um;case 35674:return Fm;case 35675:return Nm;case 35676:return km;case 5124:case 35670:return Bm;case 35667:case 35671:return Om;case 35668:case 35672:return zm;case 35669:case 35673:return Gm;case 5125:return Vm;case 36294:return Hm;case 36295:return Wm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Jm}}var El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Im(t.type)}},Rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Km(t.type)}},Cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Sl=/(\w+)(\])?(\[|\.)?/g;function D0(i,e){i.seq.push(e),i.map[e.id]=e}function Zm(i,e,t){let n=i.name,s=n.length;for(Sl.lastIndex=0;;){let r=Sl.exec(n),a=Sl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){D0(t,l===void 0?new El(o,i,e):new Rl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Cl(o),D0(t,u)),t=u}}}var lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Zm(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function U0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Qm=37297,$m=0;function e4(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var F0=new Fe;function t4(i){He._getMatrix(F0,He.workingColorSpace,i);let e=`mat3( ${F0.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(i)){case Dr:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function N0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+e4(i.getShaderSource(e),o)}else return r}function n4(i,e){let t=t4(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i4={[Qc]:"Linear",[$c]:"Reinhard",[el]:"Cineon",[Qr]:"ACESFilmic",[nl]:"AgX",[il]:"Neutral",[tl]:"Custom"};function s4(i,e){let t=i4[e];return t===void 0?(Te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var E1=new F;function r4(){He.getLuminanceCoefficients(E1);let i=E1.x.toFixed(4),e=E1.y.toFixed(4),t=E1.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a4(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function o4(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function c4(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ua(i){return i!==""}function k0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function B0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var l4=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(l4,h4)}function h4(i,e){let t=Ge[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Il(t)}var u4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O0(i){return i.replace(u4,f4)}function f4(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function z0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var d4={[ls]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function p4(i){return d4[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m4={[ki]:"ENVMAP_MODE_REFRACTION"};function g4(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m4[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x4={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[s0]:"ENVMAP_BLENDING_MIX",[r0]:"ENVMAP_BLENDING_ADD"};function b4(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":x4[i.combine]||"ENVMAP_BLENDING_NONE"}function v4(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=p4(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=g4(t),u=b4(t),f=a4(t),d=o4(r),g=s.createProgram(),b,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ua).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ua).join(`
`),m.length>0&&(m+=`
`)):(b=[z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),m=[z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Kn?s4("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,n4("linearToOutputTexel",t.outputColorSpace),r4(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),a=Il(a),a=k0(a,t),a=B0(a,t),o=Il(o),o=k0(o,t),o=B0(o,t),a=O0(a),o=O0(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+b+a,A=p+m+o,S=U0(s,s.VERTEX_SHADER,v),M=U0(s,s.FRAGMENT_SHADER,A);s.attachShader(g,S),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(M)||"",k=L.trim(),G=N.trim(),Y=D.trim(),H=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,M);else{let W=N0(s,S,"vertex"),Q=N0(s,M,"fragment");Ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+W+`
`+Q)}else k!==""?Te("WebGLProgram: Program Info Log:",k):(G===""||Y==="")&&(Z=!1);Z&&(R.diagnostics={runnable:H,programLog:k,vertexShader:{log:G,prefix:b},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(S),s.deleteShader(M),x=new lr(s,g),T=c4(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Qm)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$m++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=M,this}var y4=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ll(e),t.set(e,n)),n}},Ll=class{constructor(e){this.id=y4++,this.code=e,this.usedTimes=0}};function _4(i){return i===Oi||i===aa||i===oa}function M4(i,e,t,n,s,r){let a=new Fr,o=new Pl,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,T,I,R,L,N){let D=R.fog,k=L.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||G,Y),Z=f[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Te("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ge=Q!==void 0?Q.length:0,xe=0;k.morphAttributes.position!==void 0&&(xe=1),k.morphAttributes.normal!==void 0&&(xe=2),k.morphAttributes.color!==void 0&&(xe=3);let je,J,de,ve;if(Z){let ue=ei[Z];je=ue.vertexShader,J=ue.fragmentShader}else{je=x.vertexShader,J=x.fragmentShader;let ue=o.getVertexShaderStage(x),ze=o.getFragmentShaderStage(x);o.update(x,ue,ze),de=ue.id,ve=ze.id}let Re=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Be=L.isInstancedMesh===!0,At=L.isBatchedMesh===!0,Ie=!!x.map,nt=!!x.matcap,pt=!!H,Ye=pt&&H.isPMREMTexture===!0,Ot=!!x.aoMap,Mt=!!x.lightMap,xn=!!x.bumpMap&&x.wireframe===!1,mt=!!x.normalMap,Rn=!!x.displacementMap,zt=!!x.emissiveMap,un=!!x.metalnessMap,bn=!!x.roughnessMap,vn=x.anisotropy>0,U=x.clearcoat>0,yn=x.diffuseRoughness>0,gt=x.dispersion>0,xt=x.retroreflectivity>0,re=x.iridescence>0,It=x.sheen>0,Pe=x.transmission>0,Ne=vn&&!!x.anisotropyMap,E=U&&!!x.clearcoatMap,y=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,$=yn&&!!x.diffuseRoughnessMap,K=re&&!!x.iridescenceMap,ie=re&&!!x.iridescenceThicknessMap,ae=It&&!!x.sheenColorMap,X=It&&!!x.sheenRoughnessMap,j=!!x.specularMap,se=!!x.specularColorMap,be=!!x.specularIntensityMap,C=Pe&&!!x.transmissionMap,q=Pe&&!!x.thicknessMap,ee=!!x.gradientMap,ne=!!x.alphaMap,le=x.alphaTest>0,he=!!x.alphaHash,Le=!!x.extensions,te=Kn;x.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(te=i.toneMapping);let Oe=Ye?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Se={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:je,fragmentShader:J,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:ve,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:At,batchingColor:At&&L._colorsTexture!==null,instancing:Be,instancingColor:Be&&L.instanceColor!==null,instancingMorph:Be&&L.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ie,matcap:nt,envMap:pt,envMapMode:pt&&H.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?Oe.length-1:null,envMapSize:Ye?Oe[0].width:null,aoMap:Ot,lightMap:Mt,bumpMap:xn,normalMap:mt,displacementMap:Rn,emissiveMap:zt,normalMapObjectSpace:mt&&x.normalMapType===c0,normalMapTangentSpace:mt&&x.normalMapType===w1,packedNormalMap:mt&&x.normalMapType===w1&&_4(x.normalMap.format),metalnessMap:un,roughnessMap:bn,anisotropy:vn,anisotropyMap:Ne,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:B,diffuseRoughness:yn,diffuseRoughnessMap:$,dispersion:gt,retroreflection:xt,iridescence:re,iridescenceMap:K,iridescenceThicknessMap:ie,sheen:It,sheenColorMap:ae,sheenRoughnessMap:X,specularMap:j,specularColorMap:se,specularIntensityMap:be,transmission:Pe,transmissionMap:C,thicknessMap:q,gradientMap:ee,opaque:x.transparent===!1&&x.blending===rr&&x.alphaToCoverage===!1,alphaMap:ne,alphaTest:le,alphaHash:he,combine:x.combine,mapUv:Ie&&d(x.map.channel),aoMapUv:Ot&&d(x.aoMap.channel),lightMapUv:Mt&&d(x.lightMap.channel),bumpMapUv:xn&&d(x.bumpMap.channel),normalMapUv:mt&&d(x.normalMap.channel),displacementMapUv:Rn&&d(x.displacementMap.channel),emissiveMapUv:zt&&d(x.emissiveMap.channel),metalnessMapUv:un&&d(x.metalnessMap.channel),roughnessMapUv:bn&&d(x.roughnessMap.channel),anisotropyMapUv:Ne&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:X&&d(x.sheenRoughnessMap.channel),specularMapUv:j&&d(x.specularMap.channel),specularColorMapUv:se&&d(x.specularColorMap.channel),specularIntensityMapUv:be&&d(x.specularIntensityMap.channel),transmissionMapUv:C&&d(x.transmissionMap.channel),thicknessMapUv:q&&d(x.thicknessMap.channel),alphaMapUv:ne&&d(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(mt||vn),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Ie||ne),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:xe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ie&&x.map.isVideoTexture===!0&&He.getTransfer(x.map.colorSpace)===$e,decodeVideoTextureEmissive:zt&&x.emissiveMap.isVideoTexture===!0&&He.getTransfer(x.emissiveMap.colorSpace)===$e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ht,flipSided:x.side===kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Le&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&x.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function b(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(T,x),p(T,x)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let T=f[x.type],I;if(T){let R=ei[T];I=_0.clone(R.uniforms)}else I=x.uniforms;return I}function A(x,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new v4(i,T,x,s),l.push(I),h.set(T,I)),I}function S(x){if(--x.usedTimes===0){let T=l.indexOf(x);l[T]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:v,acquireProgram:A,releaseProgram:S,releaseShaderCache:M,programs:l,dispose:w}}function w4(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function S4(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function G0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function V0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,b,m,p){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:m,group:p},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=a(f),v.groupOrder=b,v.renderOrder=f.renderOrder,v.z=m,v.group=p),e++,v}function c(f,d,g,b,m,p,v){v.reversedDepth===!0&&(m=-m);let A=o(f,d,g,b,m,p);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):t.push(A)}function l(f,d,g,b,m,p){let v=o(f,d,g,b,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||S4),n.length>1&&n.sort(d||G0),s.length>1&&s.sort(d||G0)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function T4(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new V0,i.set(n,[a])):s>=r.length?(a=new V0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function A4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Me};break;case"SpotLight":t={position:new F,direction:new F,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function E4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var R4=0;function C4(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function I4(i){let e=new A4,t=E4(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new De,a=new De;function o(l){let h=0,u=0,f=0,d=0,g=0,b=0,m=0,p=0,v=0,A=0,S=0,M=0,w=0,x=0,T=0,I=0;l.sort(C4);for(let L=0,N=l.length;L<N;L++){let D=l[L],k=D.color,G=D.intensity,Y=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Oi?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*G,u+=k.g*G,f+=k.b*G;else if(D.isSunLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=t.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=H;let ge=W.getViewportCount();for(let xe=0;xe<ge;xe++)n.sunShadowMatrix[b+xe]=W.getMatrix(xe),n.sunShadowCascade[b+xe]=W._cascadeData[xe];b+=ge,g++}n.sun[d]=Z,d++}else if(D.isDirectionalLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=t.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=D.shadow.matrix,M++}n.directional[m]=Z,m++}else if(D.isSpotLight){let Z=e.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(k).multiplyScalar(G),Z.distance=Y,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[v]=Z;let W=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,W.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=W.matrix,D.castShadow){let Q=t.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=H,x++}v++}else if(D.isRectAreaLight){let Z=e.get(D);Z.color.copy(k).multiplyScalar(G),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[A]=Z,A++}else if(D.isPointLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let W=D.shadow,Q=t.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=D.shadow.matrix,w++}n.point[p]=Z,p++}else if(D.isHemisphereLight){let Z=e.get(D);Z.skyColor.copy(D.color).multiplyScalar(G),Z.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[S]=Z,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==A||R.hemiLength!==S||R.numSunShadows!==g||R.numDirectionalShadows!==M||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=A,n.point.length=p,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=m,R.pointLength=p,R.spotLength=v,R.rectAreaLength=A,R.hemiLength=S,R.numSunShadows=g,R.numDirectionalShadows=M,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=T,n.version=R4++)}function c(l,h){let u=0,f=0,d=0,g=0,b=0,m=0,p=h.matrixWorldInverse;for(let v=0,A=l.length;v<A;v++){let S=l[v];if(S.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),u++}else if(S.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(S.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let M=n.rectArea[b];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),b++}else if(S.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function H0(i){let e=new I4(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function P4(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new H0(i),e.set(s,[o])):r>=a.length?(o=new H0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var L4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D4=`uniform sampler2D shadow_pass;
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
}`,U4=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],F4=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],W0=new De,ha=new F,Tl=new F;function N4(i,e,t){let n=new Di,s=new Ae,r=new Ae,a=new Ke,o=new Io,c=new Po,l={},h=t.maxTextureSize,u={[Sn]:kt,[kt]:Sn,[ht]:ht},f=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:L4,fragmentShader:D4}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new it;g.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ot(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let p=this.type;this.render=function(w,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Ou&&(Te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(hs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=p!==this.type;D&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=w.length;k<G;k++){let Y=w[k],H=Y.shadow;if(H===void 0){Te("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Z=H.getFrameExtents();s.multiply(Z),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,H.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===sr){if(Y.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Qt(s.x,s.y,{format:Oi,type:Bn,minFilter:ft,magFilter:ft,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new di(s.x,s.y,nn),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=Wn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=lt,H.map.depthTexture.magFilter=lt}else Y.isPointLight?(H.map=new fa(s.x),H.map.depthTexture=new Gr(s.x,kn)):(H.map=new Qt(s.x,s.y),H.map.depthTexture=new di(s.x,s.y,kn)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=Wn,this.type===ls?(H.map.depthTexture.compareFunction=W?dl:fl,H.map.depthTexture.minFilter=ft,H.map.depthTexture.magFilter=ft):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=lt,H.map.depthTexture.magFilter=lt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,T);let ge=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let xe=0;xe<Q;xe++){let je=H.getCamera(xe);if(Y.isPointLight){let J=H.camera,de=H.matrix,ve=Y.distance||J.far;ve!==J.far&&(J.far=ve,J.updateProjectionMatrix()),ha.setFromMatrixPosition(Y.matrixWorld),J.position.copy(ha),Tl.copy(J.position),Tl.add(U4[xe]),J.up.copy(F4[xe]),J.lookAt(Tl),J.updateMatrixWorld(),de.makeTranslation(-ha.x,-ha.y,-ha.z),W0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(W0,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(H.map),i.clear());let J=H.getViewport(xe);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(a)}n=H.getFrustum(xe),S(x,T,je,Y,ge,this.type)}H.isPointLightShadow!==!0&&this.type===sr&&v(H,T),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(I,R,L)};function v(w,x){let T=e.update(b);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Qt(s.x,s.y,{format:Oi,type:Bn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,T,f,b,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,T,d,b,null)}function A(w,x,T,I){let R=null,L=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)R=L;else if(R=T.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=R.uuid,D=x.uuid,k=l[N];k===void 0&&(k={},l[N]=k);let G=k[D];G===void 0&&(G=R.clone(),k[D]=G,x.addEventListener("dispose",M)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,I===sr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=T}return R}function S(w,x,T,I,R,L){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===sr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let k=e.update(w),G=w.material;if(Array.isArray(G)){let Y=k.groups;for(let H=0,Z=Y.length;H<Z;H++){let W=Y[H],Q=G[W.materialIndex];if(Q&&Q.visible){let ge=A(w,Q,I,L);w.onBeforeShadow(i,w,x,T,k,ge,W),i.renderBufferDirect(T,null,k,ge,w,W),w.onAfterShadow(i,w,x,T,k,ge,W)}}}else if(G.visible){let Y=A(w,G,I,L);w.onBeforeShadow(i,w,x,T,k,Y,null),i.renderBufferDirect(T,null,k,Y,w,null),w.onAfterShadow(i,w,x,T,k,Y,null)}}let D=w.children;for(let k=0,G=D.length;k<G;k++)S(D[k],x,T,I,R,L)}function M(w){w.target.removeEventListener("dispose",M);for(let T in l){let I=l[T],R=w.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function k4(i,e){function t(){let C=!1,q=new Ke,ee=null,ne=new Ke(0,0,0,0);return{setMask:function(le){ee!==le&&!C&&(i.colorMask(le,le,le,le),ee=le)},setLocked:function(le){C=le},setClear:function(le,he,Le,te,Oe){Oe===!0&&(le*=te,he*=te,Le*=te),q.set(le,he,Le,te),ne.equals(q)===!1&&(i.clearColor(le,he,Le,te),ne.copy(q))},reset:function(){C=!1,ee=null,ne.set(-1,0,0,0)}}}function n(){let C=!1,q=!1,ee=null,ne=null,le=null;return{setReversed:function(he){if(q!==he){let Le=e.get("EXT_clip_control");he?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),q=he;let te=le;le=null,this.setClear(te)}},getReversed:function(){return q},setTest:function(he){he?pe(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(he){ee!==he&&!C&&(i.depthMask(he),ee=he)},setFunc:function(he){if(q&&(he=b0[he]),ne!==he){switch(he){case go:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case bo:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case yo:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=he}},setLocked:function(he){C=he},setClear:function(he){le!==he&&(le=he,q&&(he=1-he),i.clearDepth(he))},reset:function(){C=!1,ee=null,ne=null,le=null,q=!1}}}function s(){let C=!1,q=null,ee=null,ne=null,le=null,he=null,Le=null,te=null,Oe=null;return{setTest:function(Se){C||(Se?pe(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(Se){q!==Se&&!C&&(i.stencilMask(Se),q=Se)},setFunc:function(Se,ue,ze){(ee!==Se||ne!==ue||le!==ze)&&(i.stencilFunc(Se,ue,ze),ee=Se,ne=ue,le=ze)},setOp:function(Se,ue,ze){(he!==Se||Le!==ue||te!==ze)&&(i.stencilOp(Se,ue,ze),he=Se,Le=ue,te=ze)},setLocked:function(Se){C=Se},setClear:function(Se){Oe!==Se&&(i.clearStencil(Se),Oe=Se)},reset:function(){C=!1,q=null,ee=null,ne=null,le=null,he=null,Le=null,te=null,Oe=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],b=null,m=!1,p=null,v=null,A=null,S=null,M=null,w=null,x=null,T=new Me(0,0,0),I=0,R=!1,L=null,N=null,D=null,k=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=Z>=2);let Q=null,ge={},xe=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),J=new Ke().fromArray(xe),de=new Ke().fromArray(je);function ve(C,q,ee,ne){let le=new Uint8Array(4),he=i.createTexture();i.bindTexture(C,he),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<ee;Le++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(q+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return he}let Re={};Re[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(Os),mt(!1),Rn(Xc),pe(i.CULL_FACE),Mt(hs);function pe(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Be(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function At(C,q){return C===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===q&&f[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),f[i.DRAW_FRAMEBUFFER]=q,f[i.READ_FRAMEBUFFER]=q,!0):f[C]===q?!1:(i.bindFramebuffer(C,q),f[C]=q,!0)}function Ie(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),f[C]||null}function nt(C,q){let ee=g,ne=!1;if(C){ee=d.get(q),ee===void 0&&(ee=[],d.set(q,ee));let le=C.textures;if(ee.length!==le.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Le=le.length;he<Le;he++)ee[he]=i.COLOR_ATTACHMENT0+he;ee.length=le.length,ne=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ne=!0);ne&&i.drawBuffers(ee)}function pt(C){return b!==C?(i.useProgram(C),b=C,!0):!1}let Ye={[fs]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};Ye[Hu]=i.MIN,Ye[Wu]=i.MAX;let Ot={[qu]:i.ZERO,[Xu]:i.ONE,[ju]:i.SRC_COLOR,[Jc]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Zu]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Yu]:i.ONE_MINUS_SRC_COLOR,[Kc]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[e0]:i.CONSTANT_COLOR,[t0]:i.ONE_MINUS_CONSTANT_COLOR,[n0]:i.CONSTANT_ALPHA,[i0]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(C,q,ee,ne,le,he,Le,te,Oe,Se){if(C===hs){m===!0&&(Be(i.BLEND),m=!1);return}if(m===!1&&(pe(i.BLEND),m=!0),C!==zu){if(C!==p||Se!==R){if((v!==fs||M!==fs)&&(i.blendEquation(i.FUNC_ADD),v=fs,M=fs),Se)switch(C){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ce("WebGLState: Invalid blending: ",C);break}else switch(C){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jc:Ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:Ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ce("WebGLState: Invalid blending: ",C);break}A=null,S=null,w=null,x=null,T.set(0,0,0),I=0,p=C,R=Se}return}le=le||q,he=he||ee,Le=Le||ne,(q!==v||le!==M)&&(i.blendEquationSeparate(Ye[q],Ye[le]),v=q,M=le),(ee!==A||ne!==S||he!==w||Le!==x)&&(i.blendFuncSeparate(Ot[ee],Ot[ne],Ot[he],Ot[Le]),A=ee,S=ne,w=he,x=Le),(te.equals(T)===!1||Oe!==I)&&(i.blendColor(te.r,te.g,te.b,Oe),T.copy(te),I=Oe),p=C,R=!1}function xn(C,q){C.side===ht?Be(i.CULL_FACE):pe(i.CULL_FACE);let ee=C.side===kt;q&&(ee=!ee),mt(ee),C.blending===rr&&C.transparent===!1?Mt(hs):Mt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ne=C.stencilWrite;o.setTest(ne),ne&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),un(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(C){L!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),L=C)}function Rn(C){C!==ku?(pe(i.CULL_FACE),C!==N&&(C===Xc?i.cullFace(i.BACK):C===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),N=C}function zt(C){C!==D&&(H&&i.lineWidth(C),D=C)}function un(C,q,ee){C?(pe(i.POLYGON_OFFSET_FILL),(k!==q||G!==ee)&&(k=q,G=ee,a.getReversed()&&(q=-q,ee=-ee),i.polygonOffset(q,ee))):Be(i.POLYGON_OFFSET_FILL)}function bn(C){C?pe(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function vn(C){C===void 0&&(C=i.TEXTURE0+Y-1),Q!==C&&(i.activeTexture(C),Q=C)}function U(C,q,ee){ee===void 0&&(Q===null?ee=i.TEXTURE0+Y-1:ee=Q);let ne=ge[ee];ne===void 0&&(ne={type:void 0,texture:void 0},ge[ee]=ne),(ne.type!==C||ne.texture!==q)&&(Q!==ee&&(i.activeTexture(ee),Q=ee),i.bindTexture(C,q||Re[C]),ne.type=C,ne.texture=q)}function yn(){let C=ge[Q];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(C){Ce("WebGLState:",C)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(C){Ce("WebGLState:",C)}}function re(){try{i.texSubImage2D(...arguments)}catch(C){Ce("WebGLState:",C)}}function It(){try{i.texSubImage3D(...arguments)}catch(C){Ce("WebGLState:",C)}}function Pe(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ce("WebGLState:",C)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ce("WebGLState:",C)}}function E(){try{i.texStorage2D(...arguments)}catch(C){Ce("WebGLState:",C)}}function y(){try{i.texStorage3D(...arguments)}catch(C){Ce("WebGLState:",C)}}function B(){try{i.texImage2D(...arguments)}catch(C){Ce("WebGLState:",C)}}function $(){try{i.texImage3D(...arguments)}catch(C){Ce("WebGLState:",C)}}function K(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function ie(C,q){u[C]!==q&&(i.pixelStorei(C,q),u[C]=q)}function ae(C){J.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),J.copy(C))}function X(C){de.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),de.copy(C))}function j(C,q){let ee=l.get(q);ee===void 0&&(ee=new WeakMap,l.set(q,ee));let ne=ee.get(C);ne===void 0&&(ne=i.getUniformBlockIndex(q,C.name),i.uniformBlockBinding(q,ne,ne),ee.set(C,ne))}function se(C,q,ee){let le=l.get(q).get(C);c[le]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,ee),c[le]=ee)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,ge={},f={},c={},d=new WeakMap,g=[],b=null,m=!1,p=null,v=null,A=null,S=null,M=null,w=null,x=null,T=new Me(0,0,0),I=0,R=!1,L=null,N=null,D=null,k=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Be,bindFramebuffer:At,getBoundFramebuffer:Ie,drawBuffers:nt,useProgram:pt,setBlending:Mt,setMaterial:xn,setFlipSided:mt,setCullFace:Rn,setLineWidth:zt,setPolygonOffset:un,setScissorTest:bn,activeTexture:vn,bindTexture:U,unbindTexture:yn,compressedTexImage2D:gt,compressedTexImage3D:xt,texImage2D:B,texImage3D:$,pixelStorei:ie,getParameter:K,updateUBOMapping:j,uniformBlockBinding:se,texStorage2D:E,texStorage3D:y,texSubImage2D:re,texSubImage3D:It,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Ne,scissor:ae,viewport:X,reset:be}}function B4(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ae,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,b=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,y){return m?new OffscreenCanvas(E,y):Vs("canvas")}function v(E,y,B){let $=1,K=Ne(E);if((K.width>B||K.height>B)&&($=B/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ie=Math.floor($*K.width),ae=Math.floor($*K.height);f===void 0&&(f=p(ie,ae));let X=y?p(ie,ae):f;return X.width=ie,X.height=ae,X.getContext("2d").drawImage(E,0,0,ie,ae),Te("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ie+"x"+ae+")."),X}else return"data"in E&&Te("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function A(E){return E.type===nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function S(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,y,B,$,K,ie=!1){if(E!==null){if(i[E]!==void 0)return i[E];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ae;$&&(ae=e.get("EXT_texture_norm16"),ae||Te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=y;if(y===i.RED&&(B===i.FLOAT&&(X=i.R32F),B===i.HALF_FLOAT&&(X=i.R16F),B===i.UNSIGNED_BYTE&&(X=i.R8),B===i.UNSIGNED_SHORT&&ae&&(X=ae.R16_EXT),B===i.SHORT&&ae&&(X=ae.R16_SNORM_EXT)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.R8UI),B===i.UNSIGNED_SHORT&&(X=i.R16UI),B===i.UNSIGNED_INT&&(X=i.R32UI),B===i.BYTE&&(X=i.R8I),B===i.SHORT&&(X=i.R16I),B===i.INT&&(X=i.R32I)),y===i.RG&&(B===i.FLOAT&&(X=i.RG32F),B===i.HALF_FLOAT&&(X=i.RG16F),B===i.UNSIGNED_BYTE&&(X=i.RG8),B===i.UNSIGNED_SHORT&&ae&&(X=ae.RG16_EXT),B===i.SHORT&&ae&&(X=ae.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RG8UI),B===i.UNSIGNED_SHORT&&(X=i.RG16UI),B===i.UNSIGNED_INT&&(X=i.RG32UI),B===i.BYTE&&(X=i.RG8I),B===i.SHORT&&(X=i.RG16I),B===i.INT&&(X=i.RG32I)),y===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGB8UI),B===i.UNSIGNED_SHORT&&(X=i.RGB16UI),B===i.UNSIGNED_INT&&(X=i.RGB32UI),B===i.BYTE&&(X=i.RGB8I),B===i.SHORT&&(X=i.RGB16I),B===i.INT&&(X=i.RGB32I)),y===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),B===i.UNSIGNED_INT&&(X=i.RGBA32UI),B===i.BYTE&&(X=i.RGBA8I),B===i.SHORT&&(X=i.RGBA16I),B===i.INT&&(X=i.RGBA32I)),y===i.RGB&&(B===i.UNSIGNED_SHORT&&ae&&(X=ae.RGB16_EXT),B===i.SHORT&&ae&&(X=ae.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),y===i.RGBA){let j=ie?Dr:He.getTransfer(K);B===i.FLOAT&&(X=i.RGBA32F),B===i.HALF_FLOAT&&(X=i.RGBA16F),B===i.UNSIGNED_BYTE&&(X=j===$e?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ae&&(X=ae.RGBA16_EXT),B===i.SHORT&&ae&&(X=ae.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function x(E,y){let B;return E?y===null||y===kn||y===ds?B=i.DEPTH24_STENCIL8:y===nn?B=i.DEPTH32F_STENCIL8:y===or&&(B=i.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===kn||y===ds?B=i.DEPTH_COMPONENT24:y===nn?B=i.DEPTH_COMPONENT32F:y===or&&(B=i.DEPTH_COMPONENT16),B}function T(E,y){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==lt&&E.minFilter!==ft?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function I(E){let y=new WeakRef(E);n.get(E).__ref=y,g.add(y),b.register(E,y,y)}function R(E){let y=n.get(E).__ref;y!==void 0&&(g.delete(y),b.unregister(y))}function L(E){D(E.target)}function N(E){k(E.target)}function D(E){E.removeEventListener("dispose",L),R(E),Y(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function k(E){E.removeEventListener("dispose",N),R(E),Z(E)}function G(){for(let E of g){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?k(y):D(y))}g.clear(),u.clear()}function Y(E){let y=n.get(E);if(y.__webglInit===void 0)return;let B=E.source,$=d.get(B);if($){let K=$[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(E),Object.keys($).length===0&&d.delete(B)}n.remove(E)}function H(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let B=E.source,$=d.get(B);delete $[y.__cacheKey],a.memory.textures--}function Z(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&D(B),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let ie=0;ie<y.__webglFramebuffer[K].length;ie++)i.deleteFramebuffer(y.__webglFramebuffer[K][ie]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let $=E.textures;for(let K=0,ie=$.length;K<ie;K++){let ae=n.get($[K]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove($[K])}n.remove(E)}let W=0;function Q(){W=0}function ge(){return W}function xe(E){W=E}function je(){let E=W;return E>=s.maxTextures&&Te("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,E}function J(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function de(E,y){let B=n.get(E);if(E.isVideoTexture&&It(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let $=E.image;if($===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(B,E,y);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function ve(E,y){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){Mt(B,E,y);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function Re(E,y){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){Mt(B,E,y);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function pe(E,y){let B=n.get(E);if(E.version>0&&B.__version!==E.version){xn(B,E,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}let Be={[Kt]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[zs]:i.MIRRORED_REPEAT},At={[lt]:i.NEAREST,[ar]:i.NEAREST_MIPMAP_NEAREST,[ta]:i.NEAREST_MIPMAP_LINEAR,[ft]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},Ie={[h0]:i.NEVER,[pl]:i.ALWAYS,[u0]:i.LESS,[fl]:i.LEQUAL,[f0]:i.EQUAL,[dl]:i.GEQUAL,[d0]:i.GREATER,[p0]:i.NOTEQUAL};function nt(E,y){let B=y.magFilter,$=y.minFilter;if(y.type===nn&&y.format!==Wn&&y.format!==Zn&&e.has("OES_texture_float_linear")===!1&&((B!==lt||$!==lt&&$!==ar)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=lt,$=$!==lt&&$!==ft&&y.mipmaps.length>0?ar:lt),i.texParameteri(E,i.TEXTURE_WRAP_S,Be[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Be[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Be[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,At[B]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,At[$]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ie[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===lt||y.minFilter!==ta&&y.minFilter!==cn||y.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function pt(E,y){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",L),I(y));let $=y.source,K=d.get($);K===void 0&&(K={},d.set($,K));let ie=J(y);if(ie!==E.__cacheKey){K[ie]===void 0&&(K[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[ie].usedTimes++;let ae=K[E.__cacheKey];ae!==void 0&&(K[E.__cacheKey].usedTimes--,ae.usedTimes===0&&H(y)),E.__cacheKey=ie,E.__webglTexture=K[ie].texture}return B}function Ye(E,y,B){return Math.floor(Math.floor(E/B)/y)}function Ot(E,y,B,$){let ie=E.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,B,$,y.data);else{ie.sort((be,C)=>be.start-C.start);let ae=0;for(let be=1;be<ie.length;be++){let C=ie[ae],q=ie[be],ee=C.start+C.count,ne=Ye(q.start,y.width,4),le=Ye(C.start,y.width,4);q.start<=ee+1&&ne===le&&Ye(q.start+q.count-1,y.width,4)===ne?C.count=Math.max(C.count,q.start+q.count-C.start):(++ae,ie[ae]=q)}ie.length=ae+1;let X=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let be=0,C=ie.length;be<C;be++){let q=ie[be],ee=Math.floor(q.start/4),ne=Math.ceil(q.count/4),le=ee%y.width,he=Math.floor(ee/y.width),Le=ne,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,he),t.texSubImage2D(i.TEXTURE_2D,0,le,he,Le,te,B,$,y.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,se)}}function Mt(E,y,B){let $=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=i.TEXTURE_3D);let K=pt(E,y),ie=y.source;t.bindTexture($,E.__webglTexture,i.TEXTURE0+B);let ae=n.get(ie);if(ie.version!==ae.__version||K===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let te=He.getPrimaries(He.workingColorSpace),Oe=y.colorSpace===Mi?null:He.getPrimaries(y.colorSpace),Se=y.colorSpace===Mi||te===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let j=v(y.image,!1,s.maxTextureSize);j=Pe(y,j);let se=r.convert(y.format,y.colorSpace),be=r.convert(y.type),C=w(y.internalFormat,se,be,y.normalized,y.colorSpace,y.isVideoTexture);nt($,y);let q,ee=y.mipmaps,ne=y.isVideoTexture!==!0,le=ae.__version===void 0||K===!0,he=ie.dataReady,Le=T(y,j);if(y.isDepthTexture)C=x(y.format===Zn,y.type),le&&(ne?t.texStorage2D(i.TEXTURE_2D,1,C,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,C,j.width,j.height,0,se,be,null));else if(y.isDataTexture)if(ee.length>0){ne&&le&&t.texStorage2D(i.TEXTURE_2D,Le,C,ee[0].width,ee[0].height);for(let te=0,Oe=ee.length;te<Oe;te++)q=ee[te],ne?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,se,be,q.data):t.texImage2D(i.TEXTURE_2D,te,C,q.width,q.height,0,se,be,q.data);y.generateMipmaps=!1}else ne?(le&&t.texStorage2D(i.TEXTURE_2D,Le,C,j.width,j.height),he&&Ot(y,j,se,be)):t.texImage2D(i.TEXTURE_2D,0,C,j.width,j.height,0,se,be,j.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ne&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,C,ee[0].width,ee[0].height,j.depth);for(let te=0,Oe=ee.length;te<Oe;te++)if(q=ee[te],y.format!==Tn)if(se!==null)if(ne){if(he)if(y.layerUpdates.size>0){let Se=wl(q.width,q.height,y.format,y.type);for(let ue of y.layerUpdates){let ze=q.data.subarray(ue*Se/q.data.BYTES_PER_ELEMENT,(ue+1)*Se/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ue,q.width,q.height,1,se,ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,j.depth,se,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,C,q.width,q.height,j.depth,0,q.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,j.depth,se,be,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,C,q.width,q.height,j.depth,0,se,be,q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ne&&le&&t.texStorage2D(i.TEXTURE_2D,Le,C,ee[0].width,ee[0].height);for(let te=0,Oe=ee.length;te<Oe;te++)q=ee[te],y.format!==Tn?se!==null?ne?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,se,q.data):t.compressedTexImage2D(i.TEXTURE_2D,te,C,q.width,q.height,0,q.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,se,be,q.data):t.texImage2D(i.TEXTURE_2D,te,C,q.width,q.height,0,se,be,q.data)}else if(y.isDataArrayTexture)if(ne){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,C,j.width,j.height,j.depth),he)if(y.layerUpdates.size>0){let te=wl(j.width,j.height,y.format,y.type);for(let Oe of y.layerUpdates){let Se=j.data.subarray(Oe*te/j.data.BYTES_PER_ELEMENT,(Oe+1)*te/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,j.width,j.height,1,se,be,Se)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,se,be,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,j.width,j.height,j.depth,0,se,be,j.data);else if(y.isData3DTexture)ne?(le&&t.texStorage3D(i.TEXTURE_3D,Le,C,j.width,j.height,j.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,se,be,j.data)):t.texImage3D(i.TEXTURE_3D,0,C,j.width,j.height,j.depth,0,se,be,j.data);else if(y.isFramebufferTexture){if(le)if(ne)t.texStorage2D(i.TEXTURE_2D,Le,C,j.width,j.height);else{let te=j.width,Oe=j.height;for(let Se=0;Se<Le;Se++)t.texImage2D(i.TEXTURE_2D,Se,C,te,Oe,0,se,be,null),te>>=1,Oe>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==te){te.appendChild(j),u.add(y),te.onpaint=ze=>{let Et=ze.changedElements;for(let Cn of u)Et.includes(Cn.image)&&(Cn.needsUpdate=!0)},te.requestPaint();return}let Oe;try{Oe=te.getElementImageDefaultSize(j)}catch(ze){if(ze.name!=="InvalidStateError")throw ze;te.requestPaint();return}let Se=Math.ceil(Oe.width),ue=Math.ceil(Oe.height);if(Se===0||ue===0)return;(le||E.__width!==Se||E.__height!==ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Se,ue,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Se,E.__height=ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Se,height:ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ne&&le){let te=Ne(ee[0]);t.texStorage2D(i.TEXTURE_2D,Le,C,te.width,te.height)}for(let te=0,Oe=ee.length;te<Oe;te++)q=ee[te],ne?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,se,be,q):t.texImage2D(i.TEXTURE_2D,te,C,se,be,q);y.generateMipmaps=!1}else if(ne){if(le){let te=Ne(j);t.texStorage2D(i.TEXTURE_2D,Le,C,te.width,te.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,be,j)}else t.texImage2D(i.TEXTURE_2D,0,C,se,be,j);A(y)&&y.mipmapsAutoUpdate===!0&&S($),ae.__version=ie.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function xn(E,y,B){if(y.image.length!==6)return;let $=pt(E,y),K=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let ie=n.get(K);if(K.version!==ie.__version||$===!0){t.activeTexture(i.TEXTURE0+B);let ae=He.getPrimaries(He.workingColorSpace),X=y.colorSpace===Mi?null:He.getPrimaries(y.colorSpace),j=y.colorSpace===Mi||ae===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let se=y.isCompressedTexture||y.image[0].isCompressedTexture,be=y.image[0]&&y.image[0].isDataTexture,C=[];for(let ue=0;ue<6;ue++)!se&&!be?C[ue]=v(y.image[ue],!0,s.maxCubemapSize):C[ue]=be?y.image[ue].image:y.image[ue],C[ue]=Pe(y,C[ue]);let q=C[0],ee=r.convert(y.format,y.colorSpace),ne=r.convert(y.type),le=w(y.internalFormat,ee,ne,y.normalized,y.colorSpace),he=y.isVideoTexture!==!0,Le=ie.__version===void 0||$===!0,te=K.dataReady,Oe=T(y,q);nt(i.TEXTURE_CUBE_MAP,y);let Se;if(y.isDepthTexture){if(le=x(y.format===Zn,y.type),Le)if(he)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,le,q.width,q.height);else for(let ue=0;ue<6;ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,q.width,q.height,0,ee,ne,null)}else if(se){he&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,le,q.width,q.height);for(let ue=0;ue<6;ue++){Se=C[ue].mipmaps;for(let ze=0;ze<Se.length;ze++){let Et=Se[ze];y.format!==Tn?ee!==null?he?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,0,0,Et.width,Et.height,ee,Et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,le,Et.width,Et.height,0,Et.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,0,0,Et.width,Et.height,ee,ne,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,le,Et.width,Et.height,0,ee,ne,Et.data)}}}else{if(Se=y.mipmaps,he&&Le){Se.length>0&&Oe++;let ue=Ne(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,le,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(be){he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,C[ue].width,C[ue].height,ee,ne,C[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,C[ue].width,C[ue].height,0,ee,ne,C[ue].data);for(let ze=0;ze<Se.length;ze++){let Cn=Se[ze].image[ue].image;he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,0,0,Cn.width,Cn.height,ee,ne,Cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,le,Cn.width,Cn.height,0,ee,ne,Cn.data)}}else{he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ee,ne,C[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,le,ee,ne,C[ue]);for(let ze=0;ze<Se.length;ze++){let Et=Se[ze];he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,0,0,ee,ne,Et.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,le,ee,ne,Et.image[ue])}}}A(y)&&y.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ie.__version=K.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function mt(E,y,B,$,K,ie){let ae=r.convert(B.format,B.colorSpace),X=r.convert(B.type),j=w(B.internalFormat,ae,X,B.normalized,B.colorSpace),se=n.get(y),be=n.get(B);if(be.__renderTarget=y,!se.__hasExternalTextures){let C=Math.max(1,y.width>>ie),q=Math.max(1,y.height>>ie);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,ie,j,C,q,y.depth,0,ae,X,null):t.texImage2D(K,ie,j,C,q,0,ae,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,K,be.__webglTexture,0,xt(y)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,K,be.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(E,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let $=y.depthTexture,K=$&&$.isDepthTexture?$.type:null,ie=x(y.stencilBuffer,K),ae=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(y),ie,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(y),ie,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ie,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,E)}else{let $=y.textures;for(let K=0;K<$.length;K++){let ie=$[K],ae=r.convert(ie.format,ie.colorSpace),X=r.convert(ie.type),j=w(ie.internalFormat,ae,X,ie.normalized,ie.colorSpace);re(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(y),j,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(y),j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(E,y,B){let $=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(y.depthTexture);K.__renderTarget=y;let ie=$?y.depthTexture.image[0]:y.depthTexture.image;(!K.__webglTexture||ie.width!==y.width||ie.height!==y.height)&&(ie.width=y.width,ie.height=y.height,y.depthTexture.needsUpdate=!0),$?pe(y.depthTexture,0):de(y.depthTexture,0);let ae=K.__webglTexture,X=xt(y),j=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,se=y.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Wn)re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,j,ae,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,se,j,ae,0);else if(y.depthTexture.format===Zn)re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,j,ae,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,se,j,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(E){let y=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){let K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=$}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let $=0;$<6;$++)zt(y.__webglFramebuffer[$],E,$);else E.texture.mipmaps.length>0?zt(y.__webglFramebuffer[0],E,0):zt(y.__webglFramebuffer,E,0);else if(B){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=i.createRenderbuffer(),Rn(y.__webglDepthbuffer[$],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ie)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Rn(y.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function bn(E,y,B){let $=n.get(E);y!==void 0&&mt($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&un(E)}function vn(E){let y=E.texture,B=n.get(E),$=n.get(y);E.addEventListener("dispose",N),I(E);let K=E.textures,ie=E.isWebGLCubeRenderTarget===!0,ae=K.length>1;if(ae||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=y.version,a.memory.textures++),ie){B.__webglFramebuffer=[];for(let X=0;X<6;X++)if(y.mipmaps.length>0){B.__webglFramebuffer[X]=[];for(let j=0;j<y.mipmaps.length;j++)B.__webglFramebuffer[X][j]=i.createFramebuffer()}else B.__webglFramebuffer[X]=i.createFramebuffer()}else{if(y.mipmaps.length>0){B.__webglFramebuffer=[];for(let X=0;X<y.mipmaps.length;X++)B.__webglFramebuffer[X]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ae)for(let X=0,j=K.length;X<j;X++){let se=n.get(K[X]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&re(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let X=0;X<K.length;X++){let j=K[X];B.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[X]);let se=r.convert(j.format,j.colorSpace),be=r.convert(j.type),C=w(j.internalFormat,se,be,j.normalized,j.colorSpace,E.isXRRenderTarget===!0),q=xt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,C,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,B.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Rn(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),nt(i.TEXTURE_CUBE_MAP,y);for(let X=0;X<6;X++)if(y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)mt(B.__webglFramebuffer[X][j],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,j);else mt(B.__webglFramebuffer[X],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);A(y)?S(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let X=0,j=K.length;X<j;X++){let se=K[X],be=n.get(se),C=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,be.__webglTexture),nt(C,se),mt(B.__webglFramebuffer,E,se,i.COLOR_ATTACHMENT0+X,C,0),A(se)&&S(C)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(X=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,$.__webglTexture),nt(X,y),y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)mt(B.__webglFramebuffer[j],E,y,i.COLOR_ATTACHMENT0,X,j);else mt(B.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,X,0);A(y)?S(X):y.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&un(E)}function U(E){let y=E.textures;for(let B=0,$=y.length;B<$;B++){let K=y[B];if(A(K)&&K.mipmapsAutoUpdate===!0){let ie=M(E),ae=n.get(K).__webglTexture;t.bindTexture(ie,ae),S(ie),t.unbindTexture()}}}let yn=[];function gt(E){if(E.samples>0){if(re(E)===!1){let y=E.textures,B=E.width,$=E.height,K=i.COLOR_BUFFER_BIT,ie=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(E),X=y.length>1;if(X)for(let se=0;se<y.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let se=0;se<y.length;se++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let be=n.get(y[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,B,$,0,0,B,$,K,i.NEAREST),c===!0&&(yn.length=0,yn.push(i.COLOR_ATTACHMENT0+se),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&yn.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let se=0;se<y.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let be=n.get(y[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function xt(E){return Math.min(s.maxSamples,E.samples)}function re(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function It(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Pe(E,y){let B=E.colorSpace,$=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Zt&&B!==Mi&&(He.getTransfer(B)===$e?($!==Tn||K!==tn)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ce("WebGLTextures: Unsupported texture color space:",B)),y}function Ne(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=je,this.resetTextureUnits=Q,this.getTextureUnits=ge,this.setTextureUnits=xe,this.setTexture2D=de,this.setTexture2DArray=ve,this.setTexture3D=Re,this.setTextureCube=pe,this.rebindTextures=bn,this.setupRenderTarget=vn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=re,this.dispose=G}function O4(i,e){function t(n,s=Mi){let r,a=He.getTransfer(s);if(n===tn)return i.UNSIGNED_BYTE;if(n===Vo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ol)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rl)return i.BYTE;if(n===al)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===ll)return i.ALPHA;if(n===hl)return i.RGB;if(n===Tn)return i.RGBA;if(n===Wn)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===Bi)return i.RED;if(n===Wo)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===Xo)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(a===$e)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===Yo||n===Jo||n===Ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===Qo||n===$o||n===e1||n===t1||n===aa||n===n1)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===Qo)return a===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===e1)return r.COMPRESSED_R11_EAC;if(n===t1)return r.COMPRESSED_SIGNED_R11_EAC;if(n===aa)return r.COMPRESSED_RG11_EAC;if(n===n1)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===i1||n===s1||n===r1||n===a1||n===o1||n===c1||n===l1||n===h1||n===u1||n===f1||n===d1||n===p1||n===m1||n===g1)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===i1)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===s1)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===r1)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===a1)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===o1)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===c1)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===l1)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===h1)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===u1)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===f1)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===d1)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===p1)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===m1)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===g1)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===x1||n===b1||n===v1)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===x1)return a===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===b1)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===v1)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===y1||n===_1||n===oa||n===M1)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===y1)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_1)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===M1)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var z4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G4=`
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

}`,Dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:z4,fragmentShader:G4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ul=class extends qn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,b=typeof XRWebGLBinding<"u",m=new Dl,p={},v=t.getContextAttributes(),A=null,S=null,M=[],w=[],x=new Ae,T=null,I=null,R=new St;R.viewport=new Ke;let L=new St;L.viewport=new Ke;let N=[R,L],D=new Bo,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=M[J];return de===void 0&&(de=new Xs,M[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=M[J];return de===void 0&&(de=new Xs,M[J]=de),de.getGripSpace()},this.getHand=function(J){let de=M[J];return de===void 0&&(de=new Xs,M[J]=de),de.getHandSpace()};function Y(J){let de=w.indexOf(J.inputSource);if(de===-1)return;let ve=M[de];ve!==void 0&&(ve.update(J.inputSource,J.frame,l||a),ve.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<M.length;J++){let de=w[J];de!==null&&(w[J]=null,M[J].disconnect(de))}k=null,G=null,m.reset();for(let J in p)delete p[J];if(e.setRenderTarget(A),d=null,f=null,u=null,s=null,S=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Re=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?Zn:Wn,Re=v.stencil?ds:kn);let Be={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Qt(f.textureWidth,f.textureHeight,{format:Tn,type:tn,depthTexture:new di(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Qt(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(J){for(let de=0;de<J.removed.length;de++){let ve=J.removed[de],Re=w.indexOf(ve);Re>=0&&(w[Re]=null,M[Re].disconnect(ve))}for(let de=0;de<J.added.length;de++){let ve=J.added[de],Re=w.indexOf(ve);if(Re===-1){for(let Be=0;Be<M.length;Be++)if(Be>=w.length){w.push(ve),Re=Be;break}else if(w[Be]===null){w[Be]=ve,Re=Be;break}if(Re===-1)break}let pe=M[Re];pe&&pe.connect(ve)}}function W(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let de=J.near,ve=J.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),D.near=L.near=R.near=de,D.far=L.far=R.far=ve,(k!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,G=D.far),D.layers.mask=J.layers.mask|6,R.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Re=J.parent,pe=D.cameras;W(D,Re);for(let Be=0;Be<pe.length;Be++)W(pe[Be],Re);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,D,Re)};function Q(J,de,ve){ve===null?J.matrix.copy(de.matrixWorld):(J.matrix.copy(ve.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=es*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return p[J]};let ge=null;function xe(J,de){if(h=de.getViewerPose(l||a),g=de,h!==null){let ve=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Re=!1;ve.length!==D.cameras.length&&(D.cameras.length=0,Re=!0);for(let Ie=0;Ie<ve.length;Ie++){let nt=ve[Ie],pt=null;if(d!==null)pt=d.getViewport(nt);else{let Ot=u.getViewSubImage(f,nt);pt=Ot.viewport,Ie===0&&(e.setRenderTargetTextures(S,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(S))}let Ye=N[Ie];Ye===void 0&&(Ye=new St,Ye.layers.enable(Ie),Ye.viewport=new Ke,N[Ie]=Ye),Ye.matrix.fromArray(nt.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(nt.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(pt.x,pt.y,pt.width,pt.height),Ie===0&&(D.matrix.copy(Ye.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Re===!0&&D.cameras.push(Ye)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let Ie=u.getDepthInformation(ve[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,s.renderState)}if(pe&&pe.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let Ie=0;Ie<ve.length;Ie++){let nt=ve[Ie].camera;if(nt){let pt=p[nt];pt||(pt=new Vr,p[nt]=pt);let Ye=u.getCameraImage(nt);pt.sourceTexture=Ye}}}}for(let ve=0;ve<M.length;ve++){let Re=w[ve],pe=M[ve];Re!==null&&pe!==void 0&&pe.update(Re,de,l||a)}ge&&ge(J,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}let je=new X0;je.setAnimationLoop(xe),this.setAnimationLoop=function(J){ge=J},this.dispose=function(){}}},V4=new De,nf=new Fe;nf.set(-1,0,0,0,1,0,0,0,1);function H4(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,A,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,A):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),A=v.envMap,S=v.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(V4.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W4(i,e,t,n){let s={},r={};function a(v,A){let S=A.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,A){let S=s[v.id];S===void 0&&(g(v),S=c(v),s[v.id]=S,v.addEventListener("dispose",m));let M=A.program;n.updateUBOMapping(v,M);let w=e.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function c(v){let A=i.createBuffer(),S=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function l(v){let A=s[v.id],S=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,x=S.length;w<x;w++){let T=S[w];if(Array.isArray(T))for(let I=0,R=T.length;I<R;I++)h(T[I],w,I,M);else h(T,w,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,A,S,M){if(f(v,A,S,M)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){let R=x[I],L=b(R,!0);u(R,v.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,A,S){typeof v=="number"||typeof v=="boolean"?A[S]=v:v.isMatrix3?(A[S]=v.elements[0],A[S+1]=v.elements[1],A[S+2]=v.elements[2],A[S+3]=0,A[S+4]=v.elements[3],A[S+5]=v.elements[4],A[S+6]=v.elements[5],A[S+7]=0,A[S+8]=v.elements[6],A[S+9]=v.elements[7],A[S+10]=v.elements[8],A[S+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-S),S):v.toArray(A,S)}function f(v,A,S,M){let w=v.value,x=A+"_"+S;if(Array.isArray(w)){M[x]===void 0&&(M[x]=[]);let T=M[x],I=!1;for(let R=0;R<w.length;R++)d(w[R],T,R)===!0&&(I=!0);return I}return d(w,M,x)}function d(v,A,S){if(A[S]===void 0)return typeof v=="number"||typeof v=="boolean"?A[S]=v:ArrayBuffer.isView(v)?A[S]=v.slice():A[S]=v.clone(),!0;{let M=A[S];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return A[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function g(v){let A=v.uniforms,S=0,M=16;for(let x=0,T=A.length;x<T;x++){let I=Array.isArray(A[x])?A[x]:[A[x]];for(let R=0,L=I.length;R<L;R++){let N=I[R],D=Array.isArray(N.value)?N.value:[N.value],k=Array.isArray(A[x])||Array.isArray(N.value),G=S;for(let H=0,Z=D.length;H<Z;H++){let W=D[H],Q=b(W,k),ge=S%M,xe=ge%Q.boundary,je=ge+xe;S+=xe,je!==0&&M-je<Q.storage&&(S+=M-je),H===0&&(G=S),S+=Q.storage}let Y=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Y((S-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}let w=S%M;return w>0&&(S+=M-w),v.__size=S,v.__cache={},this}function b(v,A){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Te("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let A=v.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var q4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function X4(){return $n===null&&($n=new Xn(q4,16,16,Oi,Bn),$n.name="DFG_LUT",$n.minFilter=ft,$n.magFilter=ft,$n.wrapS=pn,$n.wrapT=pn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var I1=class{constructor(e={}){let{canvas:t=m0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=tn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let b=d,m=new Set([Xo,qo,Wo]),p=new Set([tn,kn,or,ds,Vo,Ho]),v=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,w=null,x=[],T=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,N=null,D=null,k=null,G=null;this._outputColorSpace=vt;let Y=0,H=0,Z=null,W=-1,Q=null,ge=new Ke,xe=new Ke,je=null,J=new Me(0),de=0,ve=t.width,Re=t.height,pe=1,Be=null,At=null,Ie=new Ke(0,0,ve,Re),nt=new Ke(0,0,ve,Re),pt=!1,Ye=new Di,Ot=new Ao,Mt=!1,xn=!1,mt=new De,Rn=new F,zt=new Ke,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bn=!1;function vn(){return Z===null?pe:1}let U=n;function yn(_,P){return t.getContext(_,P)}let gt,xt,re,It,Pe,Ne,E,y,B,$,K,ie,ae,X,j,se,be,C,q,ee,ne,le,he;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ue,!1),U===null){let P="webgl2";if(U=yn(P,_),U===null)throw yn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(_){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ce("WebGLRenderer: "+_.message),_}function Le(){gt=new im(U),gt.init(),ne=new O4(U,gt),xt=new X3(U,gt,e,ne),re=new k4(U,gt),xt.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),D=U.createFramebuffer(),k=U.createFramebuffer(),G=U.createFramebuffer(),It=new am(U),Pe=new w4,Ne=new B4(U,gt,re,Pe,xt,ne,It),E=new nm(R),y=new r2(U),le=new W3(U,y),B=new sm(U,y,It,le),$=new cm(U,B,y,le,It),C=new om(U,xt,Ne),j=new j3(Pe),K=new M4(R,E,gt,xt,le,j),ie=new H4(R,Pe),ae=new T4,X=new P4(gt),be=new H3(R,E,re,$,g,c),se=new N4(R,$,xt),he=new W4(U,It,xt,re),q=new q3(U,gt,It),ee=new rm(U,gt,It),It.programs=K.programs,R.capabilities=xt,R.extensions=gt,R.properties=Pe,R.renderLists=ae,R.shadowMap=se,R.state=re,R.info=It}b!==tn&&(I=new hm(b,t.width,t.height,o,s,r));let te=new Ul(R,U);this.xr=te,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let _=gt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=gt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(_){_===void 0||_===pe||(pe=_,this.setSize(ve,Re,!1))},this.getSize=function(_){return _.set(ve,Re)},this.setSize=function(_,P,V=!0){if(te.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=_,Re=P,t.width=Math.floor(_*pe),t.height=Math.floor(P*pe),V===!0&&(t.style.width=_+"px",t.style.height=P+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(ve*pe,Re*pe).floor()},this.setDrawingBufferSize=function(_,P,V){ve=_,Re=P,pe=V,t.width=Math.floor(_*V),t.height=Math.floor(P*V),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,_,P)},this.setEffects=function(_){if(b===tn){Ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let P=0;P<_.length;P++)if(_[P].isOutputPass===!0){Te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ge)},this.getViewport=function(_){return _.copy(Ie)},this.setViewport=function(_,P,V,O){_.isVector4?Ie.set(_.x,_.y,_.z,_.w):Ie.set(_,P,V,O),re.viewport(ge.copy(Ie).multiplyScalar(vn()).round())},this.getScissor=function(_){return _.copy(nt)},this.setScissor=function(_,P,V,O){_.isVector4?nt.set(_.x,_.y,_.z,_.w):nt.set(_,P,V,O),re.scissor(xe.copy(nt).multiplyScalar(vn()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(_){re.setScissorTest(pt=_)},this.setOpaqueSort=function(_){Be=_},this.setTransparentSort=function(_){At=_},this.getClearColor=function(_){return _.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(_=!0,P=!0,V=!0){let O=0;if(_){let z=!1;if(Z!==null){let oe=Z.texture.format;z=m.has(oe)}if(z){let oe=Z.texture.type,ye=p.has(oe),ce=be.getClearColor(),me=be.getClearAlpha(),Ee=ce.r,Ue=ce.g,Je=ce.b;ye?(v[0]=Ee,v[1]=Ue,v[2]=Je,v[3]=me,U.clearBufferuiv(U.COLOR,0,v)):(A[0]=Ee,A[1]=Ue,A[2]=Je,A[3]=me,U.clearBufferiv(U.COLOR,0,A))}else O|=U.COLOR_BUFFER_BIT}P&&(O|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&U.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),N=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),I!==null&&I.dispose(),be.dispose(),ae.dispose(),X.dispose(),Ne.dispose(),Pe.dispose(),E.dispose(),$.dispose(),B.dispose(),le.dispose(),he.dispose(),K.dispose(),te.dispose(),te.removeEventListener("sessionstart",Ih),te.removeEventListener("sessionend",Ph),Wi.stop()};function Oe(_){_.preventDefault(),Ur("WebGLRenderer: Context Lost."),L=!0}function Se(){Ur("WebGLRenderer: Context Restored."),L=!1;let _=It.autoReset,P=se.enabled,V=se.autoUpdate,O=se.needsUpdate,z=se.type;Le(),It.autoReset=_,se.enabled=P,se.autoUpdate=V,se.needsUpdate=O,se.type=z}function ue(_){Ce("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ze(_){let P=_.target;P.removeEventListener("dispose",ze),Et(P)}function Et(_){Cn(_),Pe.remove(_)}function Cn(_){let P=Pe.get(_).programs;P!==void 0&&(P.forEach(function(V){K.releaseProgram(V)}),(_.isShaderMaterial||_.isNodeMaterial)&&K.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,V,O,z,oe){P===null&&(P=un);let ye=z.isMesh&&z.matrixWorld.determinantAffine()<0,ce=Xf(_,P,V,O,z);re.setMaterial(O,ye);let me=V.index,Ee=1;if(O.wireframe===!0){if(me=B.getWireframeAttribute(V),me===void 0)return;Ee=2}let Ue=V.drawRange,Je=V.attributes.position,we=Ue.start*Ee,qe=(Ue.start+Ue.count)*Ee;oe!==null&&(we=Math.max(we,oe.start*Ee),qe=Math.min(qe,(oe.start+oe.count)*Ee)),me!==null?(we=Math.max(we,0),qe=Math.min(qe,me.count)):Je!=null&&(we=Math.max(we,0),qe=Math.min(qe,Je.count));let wt=qe-we;if(wt<0||wt===1/0)return;le.setup(z,O,ce,V,me);let ct,rt=q;if(me!==null&&(ct=y.get(me),rt=ee,rt.setIndex(ct)),z.isMesh)O.wireframe===!0?(re.setLineWidth(O.wireframeLinewidth*vn()),rt.setMode(U.LINES)):rt.setMode(U.TRIANGLES);else if(z.isLine){let Gt=O.linewidth;Gt===void 0&&(Gt=1),re.setLineWidth(Gt*vn()),z.isLineSegments?rt.setMode(U.LINES):z.isLineLoop?rt.setMode(U.LINE_LOOP):rt.setMode(U.LINE_STRIP)}else z.isPoints?rt.setMode(U.POINTS):z.isSprite&&rt.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))rt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Gt=z._multiDrawStarts,_e=z._multiDrawCounts,Yt=z._multiDrawCount,Qe=me?y.get(me).bytesPerElement:1,qi=Pe.get(O).currentProgram.getUniforms();for(let Vt=0;Vt<Yt;Vt++)qi.setValue(U,"_gl_DrawID",Vt),rt.render(Gt[Vt]/Qe,_e[Vt])}else if(z.isInstancedMesh)rt.renderInstances(we,wt,z.count);else if(V.isInstancedBufferGeometry){let Gt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,_e=Math.min(V.instanceCount,Gt);rt.renderInstances(we,wt,_e)}else rt.render(we,wt)};function Ch(_,P,V,O){N!==null&&_.isNodeMaterial&&N.setObject(O,_),Mt===!0&&j.setState(_,V,!1),_.transparent===!0&&_.side===ht&&_.forceSinglePass===!1?(_.side=kt,_.needsUpdate=!0,xr(_,P,O),_.side=Sn,_.needsUpdate=!0,xr(_,P,O),_.side=ht):xr(_,P,O)}this.compile=function(_,P,V=null){V===null&&(V=_),N!==null&&N.renderStart(_,P,V),w=X.get(V),w.init(P),T.push(w),V.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),_!==V&&_.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),xn=this.localClippingEnabled,Mt=j.init(this.clippingPlanes,xn),Mt===!0&&j.setGlobalState(this.clippingPlanes,P),N!==null&&se.render(w.state.shadowsArray,V,P);let O=new Set;return _.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let oe=z.material;if(oe)if(Array.isArray(oe))for(let ye=0;ye<oe.length;ye++){let ce=oe[ye];Ch(ce,V,P,z),O.add(ce)}else Ch(oe,V,P,z),O.add(oe)}),w=T.pop(),N!==null&&N.renderEnd(),O},this.compileAsync=function(_,P,V=null){let O=this.compile(_,P,V);return new Promise(z=>{function oe(){if(O.forEach(function(ye){let me=Pe.get(ye).currentProgram;(me===void 0||me.isReady())&&O.delete(ye)}),O.size===0){z(_);return}setTimeout(oe,10)}gt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let sc=null;function Wf(_){sc&&sc(_)}function Ih(){Wi.stop()}function Ph(){Wi.start()}let Wi=new X0;Wi.setAnimationLoop(Wf),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(_){sc=_,te.setAnimationLoop(_),_===null?Wi.stop():Wi.start()},te.addEventListener("sessionstart",Ih),te.addEventListener("sessionend",Ph),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){Ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(_,P);let V=te.enabled===!0&&te.isPresenting===!0,O=I!==null&&(Z===null||V)&&I.begin(R,Z);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(P),P=te.getCamera()),_.isScene===!0&&_.onBeforeRender(R,_,P,Z),w=X.get(_,T.length),w.init(P),w.state.textureUnits=Ne.getTextureUnits(),T.push(w),mt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Ot.setFromArrayCamera(P):Ye.setFromProjectionMatrix(mt,Mn,P.reversedDepth),xn=this.localClippingEnabled,Mt=j.init(this.clippingPlanes,xn),M=ae.get(_,x.length),M.init(),x.push(M),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let ye=R.xr.getDepthSensingMesh();ye!==null&&rc(ye,P,-1/0,R.sortObjects)}rc(_,P,0,R.sortObjects),M.finish(),N!==null&&N.updateLights(w.state.lightsArray),R.sortObjects===!0&&M.sort(Be,At),bn=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,bn&&be.addToRenderList(M,_),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&j.beginShadows();let z=w.state.shadowsArray;if(se.render(z,_,P),Mt===!0&&j.endShadows(),(O&&I.hasRenderPass())===!1){let ye=M.opaque,ce=M.transmissive;if(w.setupLights(),P.isArrayCamera){let me=P.cameras;if(ce.length>0)for(let Ee=0,Ue=me.length;Ee<Ue;Ee++){let Je=me[Ee];Dh(ye,ce,_,Je)}bn&&be.render(_);for(let Ee=0,Ue=me.length;Ee<Ue;Ee++){let Je=me[Ee];Lh(M,_,Je,Je.viewport)}}else ce.length>0&&Dh(ye,ce,_,P),bn&&be.render(_),Lh(M,_,P)}Z!==null&&H===0&&(Ne.updateMultisampleRenderTarget(Z),Ne.updateRenderTargetMipmap(Z)),O&&I.end(R),_.isScene===!0&&_.onAfterRender(R,_,P),le.resetDefaultState(),W=-1,Q=null,T.pop(),T.length>0?(w=T[T.length-1],Ne.setTextureUnits(w.state.textureUnits),Mt===!0&&j.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,N!==null&&N.renderEnd()};function rc(_,P,V,O){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)V=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)w.pushLight(_),_.castShadow&&w.pushShadow(_);else if(_.isSprite){let ye=P.isArrayCamera?Ot:Ye;if(!_.frustumCulled||_.intersectsFrustum(ye)){O&&zt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(mt);let ce=$.update(_),me=_.material;me.visible&&M.push(_,ce,me,V,zt.z,null,P)}}else if(_.isMesh||_.isLine||_.isPoints){let ye=P.isArrayCamera?Ot:Ye;if(!_.frustumCulled||_.intersectsFrustum(ye)){let ce=$.update(_),me=_.material;if(O&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),zt.copy(_.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),zt.copy(ce.boundingSphere.center)),zt.applyMatrix4(_.matrixWorld).applyMatrix4(mt)),Array.isArray(me)){let Ee=ce.groups;for(let Ue=0,Je=Ee.length;Ue<Je;Ue++){let we=Ee[Ue],qe=me[we.materialIndex];qe&&qe.visible&&M.push(_,ce,qe,V,zt.z,we,P)}}else me.visible&&M.push(_,ce,me,V,zt.z,null,P)}}}let oe=_.children;for(let ye=0,ce=oe.length;ye<ce;ye++)rc(oe[ye],P,V,O)}function Lh(_,P,V,O){let{opaque:z,transmissive:oe,transparent:ye}=_;w.setupLightsView(V),Mt===!0&&j.setGlobalState(R.clippingPlanes,V),O&&re.viewport(ge.copy(O)),z.length>0&&La(z,P,V),oe.length>0&&La(oe,P,V),ye.length>0&&La(ye,P,V),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Dh(_,P,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[O.id]===void 0){let we=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[O.id]=new Qt(1,1,{generateMipmaps:!0,type:we?Bn:tn,minFilter:cn,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}let oe=w.state.transmissionRenderTarget[O.id],ye=O.viewport||ge;oe.setSize(ye.z*R.transmissionResolutionScale,ye.w*R.transmissionResolutionScale);let ce=R.getRenderTarget(),me=R.getActiveCubeFace(),Ee=R.getActiveMipmapLevel();R.setRenderTarget(oe),R.getClearColor(J),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),bn&&be.render(V);let Ue=R.toneMapping;R.toneMapping=Kn;let Je=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),w.setupLightsView(O),Mt===!0&&j.setGlobalState(R.clippingPlanes,O),La(_,V,O),Ne.updateMultisampleRenderTarget(oe),Ne.updateRenderTargetMipmap(oe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let qe=0,wt=P.length;qe<wt;qe++){let ct=P[qe],{object:rt,geometry:Gt,material:_e,group:Yt}=ct;if(_e.side===ht&&rt.layers.test(O.layers)){let Qe=_e.side;_e.side=kt,_e.needsUpdate=!0,Uh(rt,V,O,Gt,_e,Yt),_e.side=Qe,_e.needsUpdate=!0,we=!0}}we===!0&&(Ne.updateMultisampleRenderTarget(oe),Ne.updateRenderTargetMipmap(oe))}R.setRenderTarget(ce,me,Ee),R.setClearColor(J,de),Je!==void 0&&(O.viewport=Je),R.toneMapping=Ue}function La(_,P,V){let O=P.isScene===!0?P.overrideMaterial:null;for(let z=0,oe=_.length;z<oe;z++){let ye=_[z],{object:ce,geometry:me,group:Ee}=ye,Ue=ye.material;Ue.allowOverride===!0&&O!==null&&(Ue=O),ce.layers.test(V.layers)&&Uh(ce,P,V,me,Ue,Ee)}}function Uh(_,P,V,O,z,oe){N!==null&&z.isNodeMaterial&&N.setObject(_,z),_.onBeforeRender(R,P,V,O,z,oe),_.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),z.onBeforeRender(R,P,V,O,_,oe),z.transparent===!0&&z.side===ht&&z.forceSinglePass===!1?(z.side=kt,z.needsUpdate=!0,R.renderBufferDirect(V,P,O,z,_,oe),z.side=Sn,z.needsUpdate=!0,R.renderBufferDirect(V,P,O,z,_,oe),z.side=ht):R.renderBufferDirect(V,P,O,z,_,oe),_.onAfterRender(R,P,V,O,z,oe)}function Fh(_){let P=0;for(let V of _)V.texture!==null&&P++;return P}function xr(_,P,V){P.isScene!==!0&&(P=un);let O=Pe.get(_),z=w.state.lights,oe=w.state.shadowsArray,ye=z.state.version,ce=K.getParameters(_,z.state,oe,P,V,w.state.lightProbeGridArray),me=K.getProgramCacheKey(ce),Ee=O.programs;O.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;let Ue=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;O.envMap=E.get(_.envMap||O.environment,Ue),O.envMapRotation=O.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,Ee===void 0&&(_.addEventListener("dispose",ze),Ee=new Map,O.programs=Ee,O.programVariants=new Map);let Je=Ee.get(me);if(Je!==void 0){if(O.currentProgram===Je&&O.lightsStateVersion===ye)return kh(_,ce),Je}else ce.uniforms=K.getUniforms(_),N!==null&&_.isNodeMaterial&&N.build(_,V,ce),_.onBeforeCompile(ce,R),Je=K.acquireProgram(ce,me),Ee.set(me,Je),O.uniforms=ce.uniforms;let we=O.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(we.clippingPlanes=j.uniform),kh(_,ce),O.needsLights=Yf(_),O.lightsStateVersion=ye,O.needsLights&&(we.ambientLightColor.value=z.state.ambient,we.sunLights.value=z.state.sun,we.sunLightShadows.value=z.state.sunShadow,we.directionalLights.value=z.state.directional,we.directionalLightShadows.value=z.state.directionalShadow,we.spotLights.value=z.state.spot,we.spotLightShadows.value=z.state.spotShadow,we.rectAreaLights.value=z.state.rectArea,we.ltc_1.value=z.state.rectAreaLTC1,we.ltc_2.value=z.state.rectAreaLTC2,we.pointLights.value=z.state.point,we.pointLightShadows.value=z.state.pointShadow,we.hemisphereLights.value=z.state.hemi,we.sunShadowMatrix.value=z.state.sunShadowMatrix,we.sunShadowCascade.value=z.state.sunShadowCascade,we.directionalShadowMatrix.value=z.state.directionalShadowMatrix,we.spotLightMatrix.value=z.state.spotLightMatrix,we.spotLightMap.value=z.state.spotLightMap,we.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=Fh(w.state.lightProbeGridArray),O.currentProgram=Je,O.uniformsList=null,Je}function qf(_,P,V,O,z){let oe=Pe.get(_),ye=oe.currentProgram.id+","+O+","+z,ce=oe.programVariants.get(ye);return ce===void 0?(ce=xr(_,P,V),oe.programVariants.set(ye,ce)):(oe.currentProgram=ce,oe.uniformsList=null,oe.outputColorSpace=O,oe.toneMapping=z),ce}function Nh(_){if(_.uniformsList===null){let P=_.currentProgram.getUniforms();_.uniformsList=lr.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function kh(_,P){let V=Pe.get(_);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function Xf(_,P,V,O,z){P.isScene!==!0&&(P=un),Ne.resetTextureUnits();let oe=P.fog,ye=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,ce=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:He.workingColorSpace,me=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ee=E.get(O.envMap||ye,me),Ue=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Je=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),we=!!V.morphAttributes.position,qe=!!V.morphAttributes.normal,wt=!!V.morphAttributes.color,ct=Kn;O.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ct=R.toneMapping);let rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Gt=rt!==void 0?rt.length:0,_e=Pe.get(O),Yt=w.state.lights;if(Mt===!0&&(xn===!0||_!==Q)){let ut=_===Q&&O.id===W;j.setState(O,_,ut)}let Qe=!1,qi=!1;O.version===_e.__version?_e.needsLights&&_e.lightsStateVersion!==Yt.state.version||z.isBatchedMesh&&_e.batching===!1||!z.isBatchedMesh&&_e.batching===!0||z.isBatchedMesh&&_e.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&_e.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&_e.instancing===!1||!z.isInstancedMesh&&_e.instancing===!0||z.isSkinnedMesh&&_e.skinning===!1||!z.isSkinnedMesh&&_e.skinning===!0||z.isInstancedMesh&&_e.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&_e.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&_e.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&_e.instancingMorph===!1&&z.morphTexture!==null||_e.envMap!==Ee||O.fog===!0&&_e.fog!==oe||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==j.numPlanes||_e.numIntersection!==j.numIntersection)||_e.vertexAlphas!==Ue||_e.vertexTangents!==Je||_e.morphTargets!==we||_e.morphNormals!==qe||_e.morphColors!==wt||_e.morphTargetsCount!==Gt||_e.numLightProbeGrids!==Fh(w.state.lightProbeGridArray)?Qe=!0:(_e.outputColorSpace!==ce||_e.toneMapping!==ct)&&(qi=!0):(Qe=!0,_e.__version=O.version);let Vt=_e.currentProgram;(Qe===!0||qi===!0)&&(Vt=qi===!0?qf(O,P,z,ce,ct):xr(O,P,z),N&&O.isNodeMaterial&&N.onUpdateProgram(O,Vt,_e));let Da=!1,Ti=!1,Xi=!1,Ze=Vt.getUniforms(),Ft=_e.uniforms;if(re.useProgram(Vt.program)&&(Da=!0,Ti=!0,Xi=!0),O.id!==W&&(W=O.id,Ti=!0),Da||Q!==_){re.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Ze.setValue(U,"projectionMatrix",_.projectionMatrix),Ze.setValue(U,"viewMatrix",_.matrixWorldInverse);let Pt=Ze.map.cameraPosition;Pt!==void 0&&Pt.setValue(U,Rn.setFromMatrixPosition(_.matrixWorld)),xt.logarithmicDepthBuffer&&Ze.setValue(U,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Ze.setValue(U,"isOrthographic",_.isOrthographicCamera===!0),Q!==_&&(Q=_,Ti=!0,Xi=!0)}if(_e.needsLights&&(Yt.state.sunShadowMap.length>0&&Ze.setValue(U,"sunShadowMap",Yt.state.sunShadowMap,Ne),Yt.state.directionalShadowMap.length>0&&Ze.setValue(U,"directionalShadowMap",Yt.state.directionalShadowMap,Ne),Yt.state.spotShadowMap.length>0&&Ze.setValue(U,"spotShadowMap",Yt.state.spotShadowMap,Ne),Yt.state.pointShadowMap.length>0&&Ze.setValue(U,"pointShadowMap",Yt.state.pointShadowMap,Ne)),z.isSkinnedMesh){Ze.setOptional(U,z,"bindMatrix"),Ze.setOptional(U,z,"bindMatrixInverse");let ut=z.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),Ze.setValue(U,"boneTexture",ut.boneTexture,Ne))}z.isBatchedMesh&&(Ze.setOptional(U,z,"batchingTexture"),Ze.setValue(U,"batchingTexture",z._matricesTexture,Ne),Ze.setOptional(U,z,"batchingIdTexture"),Ze.setValue(U,"batchingIdTexture",z._indirectTexture,Ne),Ze.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&Ze.setValue(U,"batchingColorTexture",z._colorsTexture,Ne));let In=V.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&C.update(z,V,Vt),(Ti||_e.receiveShadow!==z.receiveShadow)&&(_e.receiveShadow=z.receiveShadow,Ze.setValue(U,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(Ft.envMapIntensity.value=P.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=X4()),Ti){if(Ze.setValue(U,"toneMappingExposure",R.toneMappingExposure),_e.needsLights&&jf(Ft,Xi),oe&&O.fog===!0&&ie.refreshFogUniforms(Ft,oe),ie.refreshMaterialUniforms(Ft,O,pe,Re,w.state.transmissionRenderTarget[_.id]),_e.needsLights&&_e.numLightProbeGrids>0){let ut=S,Pt=0;for(let zn of w.state.lightProbeGridArray)zn.texture!==null&&(ut.textures[Pt]=zn.texture,ut.min[Pt]=zn.boundingBox.min,ut.max[Pt]=zn.boundingBox.max,ut.resolution[Pt]=zn.resolution,ut.intensity[Pt]=zn.intensity,Pt++);for(let zn in ut)ut[zn].length=Pt;Ft.probesSH.value=ut.textures,Ft.probesMin.value=ut.min,Ft.probesMax.value=ut.max,Ft.probesResolution.value=ut.resolution,Ft.probesIntensity.value=ut.intensity}lr.upload(U,Nh(_e),Ft,Ne)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(lr.upload(U,Nh(_e),Ft,Ne),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Ze.setValue(U,"center",z.center),Ze.setValue(U,"modelViewMatrix",z.modelViewMatrix),Ze.setValue(U,"normalMatrix",z.normalMatrix),Ze.setValue(U,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let ut=O.uniformsGroups;for(let Pt=0,zn=ut.length;Pt<zn;Pt++){let Oh=ut[Pt];he.update(Oh,Vt),he.bind(Oh,Vt)}}return Vt}function jf(_,P){_.ambientLightColor.needsUpdate=P,_.sunLights.needsUpdate=P,_.sunLightShadows.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function Yf(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(_,P,V){let O=Pe.get(_);O.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Pe.get(_.texture).__webglTexture=P,Pe.get(_.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,P){let V=Pe.get(_);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(_,P=0,V=0){Z=_,Y=P,H=V;let O=null,z=!1,oe=!1;if(_){let ce=Pe.get(_);if(ce.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(U.FRAMEBUFFER,ce.__webglFramebuffer),ge.copy(_.viewport),xe.copy(_.scissor),je=_.scissorTest,re.viewport(ge),re.scissor(xe),re.setScissorTest(je),W=-1;return}else if(ce.__webglFramebuffer===void 0)Ne.setupRenderTarget(_);else if(ce.__hasExternalTextures)Ne.rebindTextures(_,Pe.get(_.texture).__webglTexture,Pe.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ue=_.depthTexture;if(ce.__boundDepthTexture!==Ue){if(Ue!==null&&Pe.has(Ue)&&(_.width!==Ue.image.width||_.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(_)}}let me=_.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(oe=!0);let Ee=Pe.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ee[P])?O=Ee[P][V]:O=Ee[P],z=!0):_.samples>0&&Ne.useMultisampledRTT(_)===!1?O=Pe.get(_).__webglMultisampledFramebuffer:Array.isArray(Ee)?O=Ee[V]:O=Ee,ge.copy(_.viewport),xe.copy(_.scissor),je=_.scissorTest}else ge.copy(Ie).multiplyScalar(pe).round(),xe.copy(nt).multiplyScalar(pe).round(),je=pt;if(V!==0&&(O=D),re.bindFramebuffer(U.FRAMEBUFFER,O)&&re.drawBuffers(_,O),re.viewport(ge),re.scissor(xe),re.setScissorTest(je),z){let ce=Pe.get(_.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+P,ce.__webglTexture,V)}else if(oe){let ce=P;for(let me=0;me<_.textures.length;me++){let Ee=Pe.get(_.textures[me]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+me,Ee.__webglTexture,V,ce)}}else if(_!==null&&V!==0){let ce=Pe.get(_.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ce.__webglTexture,V)}W=-1};function Bh(_){let P=Pe.get(_);return(P.__readFormat!==_.format||P.__readType!==_.type)&&(P.__readFormat=_.format,P.__readType=_.type,P.__formatReadable=xt.textureFormatReadable(_.format),P.__typeReadable=xt.textureTypeReadable(_.type)),P}this.readRenderTargetPixels=function(_,P,V,O,z,oe,ye,ce=0){if(!(_&&_.isWebGLRenderTarget)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Pe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ye!==void 0&&(me=me[ye]),Array.isArray(me)&&(me=me[0]),me){let Ee=re.getBoundFramebuffer(U.READ_FRAMEBUFFER);re.bindFramebuffer(U.READ_FRAMEBUFFER,me);try{let Ue=_.textures[ce],Je=Ue.format,we=Ue.type;_.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ce);let qe=Bh(Ue);if(qe.__formatReadable===!1){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-O&&V>=0&&V<=_.height-z&&U.readPixels(P,V,O,z,ne.convert(Je),ne.convert(we),oe)}finally{re.bindFramebuffer(U.READ_FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(_,P,V,O,z,oe,ye,ce=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Pe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ye!==void 0&&(me=me[ye]),Array.isArray(me)&&(me=me[0]),me)if(P>=0&&P<=_.width-O&&V>=0&&V<=_.height-z){let Ee=re.getBoundFramebuffer(U.READ_FRAMEBUFFER);re.bindFramebuffer(U.READ_FRAMEBUFFER,me);let Ue=_.textures[ce],Je=Ue.format,we=Ue.type;_.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ce);let qe=Bh(Ue);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.bufferData(U.PIXEL_PACK_BUFFER,oe.byteLength,U.STREAM_READ),U.readPixels(P,V,O,z,ne.convert(Je),ne.convert(we),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(U.READ_FRAMEBUFFER,Ee);let ct=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await x0(U,ct,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,oe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(wt),U.deleteSync(ct),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,P=null,V=0){let O=Math.pow(2,-V),z=Math.floor(_.image.width*O),oe=Math.floor(_.image.height*O),ye=P!==null?P.x:0,ce=P!==null?P.y:0;Ne.setTexture2D(_,0),re.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,ye,ce,z,oe),re.unbindTexture()},this.copyTextureToTexture=function(_,P,V=null,O=null,z=0,oe=0){let ye,ce,me,Ee,Ue,Je,we,qe,wt,ct=_.isCompressedTexture?_.mipmaps[oe]:_.image;if(V!==null)ye=V.max.x-V.min.x,ce=V.max.y-V.min.y,me=V.isBox3?V.max.z-V.min.z:1,Ee=V.min.x,Ue=V.min.y,Je=V.isBox3?V.min.z:0;else{let Ze=Math.pow(2,-z);ye=Math.floor(_.width*Ze),ce=Math.floor(_.height*Ze),_.isDataArrayTexture?me=ct.depth:_.isData3DTexture?me=Math.floor(ct.depth*Ze):me=1,Ee=0,Ue=0,Je=0}O!==null?(we=O.x,qe=O.y,wt=O.z):(we=0,qe=0,wt=0);let rt=ne.convert(P.format),Gt=ne.convert(P.type),_e;P.isData3DTexture?(Ne.setTexture3D(P,0),_e=U.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ne.setTexture2DArray(P,0),_e=U.TEXTURE_2D_ARRAY):(Ne.setTexture2D(P,0),_e=U.TEXTURE_2D),re.activeTexture(U.TEXTURE0),re.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,P.flipY),re.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),re.pixelStorei(U.UNPACK_ALIGNMENT,P.unpackAlignment);let Yt=re.getParameter(U.UNPACK_ROW_LENGTH),Qe=re.getParameter(U.UNPACK_IMAGE_HEIGHT),qi=re.getParameter(U.UNPACK_SKIP_PIXELS),Vt=re.getParameter(U.UNPACK_SKIP_ROWS),Da=re.getParameter(U.UNPACK_SKIP_IMAGES);re.pixelStorei(U.UNPACK_ROW_LENGTH,ct.width),re.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ct.height),re.pixelStorei(U.UNPACK_SKIP_PIXELS,Ee),re.pixelStorei(U.UNPACK_SKIP_ROWS,Ue),re.pixelStorei(U.UNPACK_SKIP_IMAGES,Je);let Ti=_.isDataArrayTexture||_.isData3DTexture,Xi=P.isDataArrayTexture||P.isData3DTexture;if(_.isDepthTexture){let Ze=Pe.get(_),Ft=Pe.get(P),In=Pe.get(Ze.__renderTarget),ut=Pe.get(Ft.__renderTarget);re.bindFramebuffer(U.READ_FRAMEBUFFER,In.__webglFramebuffer),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Pt=0;Pt<me;Pt++)Ti&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(_).__webglTexture,z,Je+Pt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(P).__webglTexture,oe,wt+Pt)),U.blitFramebuffer(Ee,Ue,Ee+ye,Ue+ce,we,qe,we+ye,qe+ce,U.DEPTH_BUFFER_BIT,U.NEAREST);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||_.isRenderTargetTexture||Pe.has(_)){let Ze=Pe.get(_),Ft=Pe.get(P);re.bindFramebuffer(U.READ_FRAMEBUFFER,k),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let In=0;In<me;In++)Ti?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ze.__webglTexture,z,Je+In):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ze.__webglTexture,z),Xi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ft.__webglTexture,oe,wt+In):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ft.__webglTexture,oe),z!==0?U.blitFramebuffer(Ee,Ue,Ee+ye,Ue+ce,we,qe,we+ye,qe+ce,U.COLOR_BUFFER_BIT,U.NEAREST):Xi?U.copyTexSubImage3D(_e,oe,we,qe,wt+In,Ee,Ue,ye,ce):U.copyTexSubImage2D(_e,oe,we,qe,Ee,Ue,ye,ce);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Xi?_.isDataTexture||_.isData3DTexture?U.texSubImage3D(_e,oe,we,qe,wt,ye,ce,me,rt,Gt,ct.data):P.isCompressedArrayTexture?U.compressedTexSubImage3D(_e,oe,we,qe,wt,ct.width,ct.height,me,rt,ct.data):U.texSubImage3D(_e,oe,we,qe,wt,ye,ce,me,rt,Gt,ct):_.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,oe,we,qe,ye,ce,rt,Gt,ct.data):_.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,oe,we,qe,ct.width,ct.height,rt,ct.data):U.texSubImage2D(U.TEXTURE_2D,oe,we,qe,ye,ce,rt,Gt,ct);re.pixelStorei(U.UNPACK_ROW_LENGTH,Yt),re.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qe),re.pixelStorei(U.UNPACK_SKIP_PIXELS,qi),re.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),re.pixelStorei(U.UNPACK_SKIP_IMAGES,Da),oe===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&U.generateMipmap(_e),re.unbindTexture()},this.initRenderTarget=function(_){Pe.get(_).__webglFramebuffer===void 0&&Ne.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ne.setTextureCube(_,0):_.isData3DTexture?Ne.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ne.setTexture2DArray(_,0):Ne.setTexture2D(_,0),re.unbindTexture()},this.resetState=function(){Y=0,H=0,Z=null,re.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}};var Fl={street14:{value:null},origin14:{value:new F},reflect14:{value:0},finish14:{value:null},finishReady:{value:0}};var sf=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),A=0;A<p.length;++A){var S=p.charCodeAt(A);v[A]=S>96?S-97:S>64?S-39:S+4}for(var M=0,A=0;A<p.length;++A)v[M++]=v[A]<60?n[v[A]]:(v[A]-60)*64+v[++A];return v.buffer.slice(0,M)}function c(p,v,A,S,M,w,x){var T=p.exports.sbrk,I=S+3&-4,R=T(I*M),L=T(w.length),N=new Uint8Array(p.exports.memory.buffer);N.set(w,L);var D=v(R,S,M,L,w.length);if(D==0&&x&&x(R,I,M),A.set(N.subarray(R,R+S*M)),T(R-T(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(A){var S=A.data;v.pending-=S.count,v.requests[S.id][S.action](S.value),delete v.requests[S.id]},v}function g(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),A=new Blob([v],{type:"text/javascript"}),S=URL.createObjectURL(A),M=u.length;M<p;++M)u[M]=d(S);for(var M=p;M<u.length;++M)u[M].object.postMessage({});u.length=p,URL.revokeObjectURL(S)}function b(p,v,A,S,M){for(var w=u[0],x=1;x<u.length;++x)u[x].pending<w.pending&&(w=u[x]);return new Promise(function(T,I){var R=new Uint8Array(A),L=++f;w.pending+=p,w.requests[L]={resolve:T,reject:I},w.object.postMessage({id:L,count:p,size:v,source:R,mode:S,filter:M},[R.buffer])})}function m(p){var v=p.data;self.ready.then(function(A){if(!v.id)return self.close();try{var S=new Uint8Array(v.count*v.size);c(A,A.exports[v.mode],S,v.count,v.size,v.source,A.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:S},[S.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,v,A,S,M){c(r,r.exports.meshopt_decodeVertexBuffer,p,v,A,S,r.exports[l[M]])},decodeIndexBuffer:function(p,v,A,S){c(r,r.exports.meshopt_decodeIndexBuffer,p,v,A,S)},decodeIndexSequence:function(p,v,A,S){c(r,r.exports.meshopt_decodeIndexSequence,p,v,A,S)},decodeGltfBuffer:function(p,v,A,S,M,w){c(r,r.exports[h[M]],p,v,A,S,r.exports[l[w]])},decodeGltfBufferAsync:function(p,v,A,S,M){return u.length>0?b(p,v,A,h[S],l[M]):a.then(function(){var w=new Uint8Array(p*v);return c(r,r.exports[h[S]],w,p,v,A,r.exports[l[M]]),w})}}})();var af=24.72;var of=Math.atan2(9.48,46.84),n7=-141.96+af*Math.cos(of),i7=197.39-af*Math.sin(of);var cf=[["w1297147854",[127.807,-225.592,161.562,-186.408],[[15,25,33,187,160,112,5],[17,28,36,207,177,124,5],[15,25,32,184,157,110,5],[14,23,29,168,144,101,5],[17,27,35,201,172,121,5],[15,24,31,179,153,107,5],[14,23,30,171,147,103,5],[14,22,30,189,162,113,5],[17,30,39,208,178,125,0],[16,28,37,196,168,118,0],[17,29,38,203,173,122,0],[18,30,40,212,182,128,0],[17,28,38,201,172,120,0],[17,29,39,206,176,124,0],[17,30,40,211,181,127,0],[16,28,38,199,170,120,0],[16,27,36,191,163,115,0],[16,28,36,193,165,116,0],[18,31,41,218,186,131,0]]],["w168289084",[-703.944,645.895,-645.466,712.355],[[23,28,41,189,188,184,5],[25,31,45,208,207,202,5],[21,26,38,175,174,170,5],[24,30,44,202,201,196,5],[21,26,37,173,172,168,5],[24,29,43,198,197,192,5],[20,26,37,190,189,185,5],[25,32,48,202,201,196,0],[25,33,48,203,202,197,0],[26,33,49,207,206,201,0],[25,33,49,206,205,200,0],[24,32,47,198,197,192,0],[25,32,47,199,198,193,0],[24,31,46,194,193,188,0],[24,31,45,191,190,186,0],[24,31,47,196,195,191,0],[27,35,52,219,218,212,0],[26,34,51,213,212,207,0]]],["w300611877",[356.768,-329.122,385.882,-309.318],[[19,35,67,189,188,184,5],[21,38,74,208,207,202,5],[18,33,64,180,179,175,5],[18,32,62,175,174,170,5],[19,34,67,188,187,182,5],[18,33,65,182,181,177,5],[17,31,60,169,168,164,5],[20,37,72,202,201,196,5],[17,31,61,190,189,185,5],[24,41,79,208,207,202,0],[23,40,77,203,202,197,0],[22,39,74,196,195,190,0],[23,39,75,198,197,192,0],[24,42,81,213,212,207,0],[24,41,78,206,205,201,0],[23,39,76,200,199,194,0],[23,40,78,205,204,199,0],[23,40,76,201,200,195,0],[24,40,78,205,204,200,0],[22,38,73,193,192,187,0],[22,38,74,195,194,189,0],[22,39,75,197,197,192,0],[25,43,83,219,218,212,0]]],["w300615865",[-145.212,-1553.541,-123.309,-1516.919],[[53,80,126,201,201,198,5],[58,88,138,220,220,217,5],[51,77,121,193,193,190,5],[52,79,125,199,199,196,5],[48,73,115,183,183,180,5],[46,70,110,175,175,173,5],[50,76,119,190,190,187,5],[52,79,124,198,198,195,5],[46,72,113,201,201,199,5],[58,88,137,206,206,203,0],[60,91,142,213,213,210,0],[60,92,143,215,215,212,0],[58,89,138,207,207,205,0],[60,91,141,212,212,209,0],[61,93,145,218,218,215,0],[59,91,141,212,212,209,0],[58,88,138,207,207,204,0],[61,94,145,218,218,215,0],[59,89,139,209,209,206,0],[61,94,146,219,219,216,0],[60,92,142,214,214,211,0],[62,94,146,220,220,217,0],[61,92,144,216,216,213,0],[61,92,143,215,215,212,0],[59,90,139,209,209,206,0],[61,93,144,217,217,214,0],[59,90,140,210,210,207,0],[58,89,139,208,208,205,0],[62,95,148,222,222,219,0],[63,96,149,224,224,221,0],[59,90,141,211,211,208,0],[63,96,150,225,225,222,0],[63,97,150,226,226,222,0],[63,95,148,222,222,219,0],[65,99,154,231,231,228,0]]],["w300615868",[91.098,-1602.092,112.412,-1561.419],[[18,22,26,194,182,161,5],[19,23,27,202,191,168,5],[21,25,30,223,210,185,5],[20,24,29,214,202,178,5],[17,20,24,200,189,166,5],[17,20,25,204,192,169,5],[23,25,31,213,201,177,0],[23,26,32,219,206,181,0],[23,26,31,215,203,179,0],[24,26,32,221,208,183,0],[24,27,32,223,210,185,0],[22,25,31,211,198,175,0],[24,27,33,227,213,188,0],[25,28,34,234,221,195,0]]],["w365566188",[14.238,-1750.012,77.842,-1721.018],[[9,23,60,194,183,161,5],[10,26,69,223,210,185,5],[9,23,62,200,188,166,5],[9,24,63,204,192,169,5],[10,25,67,216,204,180,5],[10,25,66,214,201,177,5],[9,21,57,204,192,169,5],[10,27,69,210,198,175,0],[10,28,71,216,204,180,0],[10,27,71,215,203,179,0],[10,27,70,213,200,177,0],[10,28,72,219,206,182,0],[10,28,73,222,209,184,0],[10,29,73,223,210,185,0],[11,30,77,234,221,195,0]]],["w365567703",[-2622.011,576.579,-2605.199,618.571],[[20,35,48,181,155,108,5],[23,40,55,207,177,124,5],[21,36,49,185,159,111,5],[20,33,44,189,162,113,5],[23,40,56,195,167,117,0],[24,41,56,198,169,119,0],[23,41,56,197,168,118,0],[24,41,57,200,171,120,0],[25,43,59,208,178,125,0],[25,43,60,210,179,126,0],[25,44,60,211,181,127,0],[24,42,57,201,172,121,0],[24,42,58,203,174,122,0],[25,42,59,206,176,124,0],[26,45,62,218,186,131,0]]],["w365567717",[-950.782,-861.902,-899.788,-803.047],[[112,124,140,187,186,182,5],[124,138,156,208,207,202,5],[113,125,142,189,188,184,5],[108,121,136,182,181,176,5],[107,119,135,180,179,174,5],[112,124,141,188,187,182,5],[108,120,136,181,180,176,5],[112,125,141,188,187,183,5],[101,113,128,190,189,185,5],[134,148,167,210,209,204,0],[130,144,162,204,203,198,0],[130,144,163,205,204,199,0],[134,149,168,211,210,205,0],[126,140,158,199,198,193,0],[127,140,159,200,199,194,0],[135,150,169,213,212,207,0],[132,146,165,207,206,202,0],[128,142,160,201,200,196,0],[126,139,157,198,197,192,0],[128,141,160,201,200,195,0],[131,146,165,207,206,201,0],[129,143,162,203,202,197,0],[131,146,164,207,206,201,0],[130,145,163,205,204,199,0],[129,143,161,203,202,197,0],[131,145,164,206,205,200,0],[125,138,156,196,195,191,0],[125,139,157,197,196,192,0],[127,141,159,200,199,194,0],[136,150,170,214,213,207,0],[129,142,161,202,201,197,0],[132,147,166,208,207,202,0],[133,147,166,209,208,203,0],[127,141,160,201,200,195,0],[133,148,167,210,209,204,0],[128,142,161,202,201,196,0],[124,138,156,196,195,190,0],[126,139,158,198,197,192,0],[127,140,158,199,198,193,0],[131,145,163,206,205,200,0],[139,154,174,219,218,212,0]]],["w365597823",[-856.701,69.138,-824.518,128.681],[[32,54,90,179,153,107,5],[37,62,104,207,177,124,5],[32,54,91,181,155,108,5],[31,52,86,172,147,103,5],[29,49,83,165,141,99,5],[30,50,83,166,142,99,5],[33,56,94,187,160,112,5],[30,51,84,189,162,113,5],[39,64,107,201,172,121,0],[39,64,108,202,173,122,0],[40,65,110,206,176,124,0],[40,65,109,205,175,123,0],[40,66,110,207,177,124,0],[39,65,109,204,175,123,0],[38,62,105,197,168,118,0],[38,63,105,197,169,119,0],[38,63,106,199,170,119,0],[39,63,107,200,171,120,0],[39,65,108,203,174,122,0],[39,63,106,199,170,120,0],[38,62,104,195,167,117,0],[37,60,101,190,162,114,0],[37,61,102,192,164,115,0],[37,62,104,195,167,117,0],[37,61,103,193,165,116,0],[37,60,102,191,163,115,0],[41,67,113,212,181,127,0],[40,66,111,208,178,125,0],[40,66,112,209,179,126,0],[42,69,116,218,186,131,0]]],["w368465790",[1419.159,1664.689,1478.901,1717.341],[[23,39,65,154,153,148,5],[25,43,72,170,169,164,5],[23,39,66,155,155,150,5],[21,37,61,144,144,139,5],[23,40,67,158,157,152,5],[23,40,66,156,156,151,5],[20,35,59,155,154,150,5],[26,46,76,168,167,162,0],[27,46,77,170,169,164,0],[26,46,77,169,168,163,0],[26,46,75,166,165,160,0],[26,45,75,165,164,160,0],[26,45,74,164,163,158,0],[27,47,77,171,170,165,0],[25,43,72,159,158,153,0],[25,44,72,159,159,154,0],[25,45,74,163,162,158,0],[25,44,74,162,161,157,0],[25,44,73,161,160,155,0],[28,49,81,179,178,173,0]]],["w383701638",[-25.561,435.769,-6.909,460.191],[[35,51,72,182,179,158,5],[40,58,82,207,204,180,5],[36,53,74,187,185,163,5],[36,53,75,189,186,164,5],[32,46,68,189,187,165,5],[41,60,85,201,198,175,0],[40,58,83,196,193,170,0],[39,58,82,194,191,169,0],[42,61,87,206,203,179,0],[40,60,84,199,196,173,0],[40,59,84,198,195,173,0],[41,60,86,203,200,176,0],[39,58,83,195,192,170,0],[41,61,86,204,201,177,0],[40,59,83,197,194,171,0],[42,62,87,207,204,180,0],[42,62,88,208,205,181,0],[43,63,90,212,209,185,0],[40,60,85,201,198,175,0],[43,63,89,211,208,184,0],[41,61,87,205,202,178,0],[44,65,92,218,215,189,0]]],["w414550487",[-31.7,-2195.26,-10.159,-2164.16],[[6,12,23,176,165,143,5],[7,14,26,201,188,163,5],[6,12,22,171,160,138,5],[6,13,23,179,168,145,5],[6,11,21,184,172,149,5],[8,16,29,203,190,165,0],[7,16,28,197,184,160,0],[8,17,29,206,193,167,0],[8,16,28,198,186,161,0],[7,15,27,189,177,153,0],[7,16,27,192,180,156,0],[8,17,30,211,198,172,0]]],["w426782607",[-726.934,621.855,-684.625,658.645],[[8,9,12,182,181,177,5],[9,10,14,208,207,202,5],[8,9,13,190,189,184,5],[9,10,13,200,199,194,5],[7,8,11,164,163,159,5],[8,9,11,190,189,185,5],[9,10,16,202,201,197,0],[10,10,16,207,206,201,0],[9,10,15,195,194,190,0],[10,11,17,219,218,212,0]]],["w443173344",[-3960.71,1214.99,-3923.071,1252.279],[[12,18,23,201,201,198,5],[13,20,25,220,220,217,5],[11,17,22,190,190,188,5],[12,18,22,196,196,194,5],[11,17,21,186,186,183,5],[10,17,20,201,201,199,5],[13,20,26,213,213,210,0],[13,21,26,217,217,214,0],[13,20,25,209,209,206,0],[13,21,27,221,221,218,0],[12,19,25,203,203,200,0],[12,19,24,199,199,196,0],[12,20,25,207,207,204,0],[14,22,28,231,231,228,0]]],["w443348068",[-2435.952,651.749,-2428.448,663.772],[[93,97,133,199,183,175,5],[103,108,147,220,203,194,5],[86,90,122,183,169,161,5],[90,94,128,192,177,169,5],[84,89,121,201,186,177,5],[104,109,149,209,193,184,0],[105,110,150,211,194,186,0],[106,111,152,213,196,188,0],[106,112,153,214,198,189,0],[104,110,150,210,194,185,0],[106,111,151,212,196,187,0],[103,109,148,208,192,183,0],[104,110,149,209,193,185,0],[105,111,151,212,195,187,0],[107,112,153,215,198,189,0],[107,113,154,216,199,190,0],[109,114,156,219,202,193,0],[109,115,157,220,203,194,0],[110,116,158,222,204,195,0],[111,116,159,223,206,196,0],[110,116,159,222,205,196,0],[112,118,161,226,208,199,0],[112,118,160,225,208,198,0],[115,121,165,231,213,204,0]]],["w448255266",[-1024.631,-743.822,-995.448,-691.179],[[22,40,78,191,191,188,5],[25,46,90,220,220,217,5],[21,39,76,186,186,183,5],[20,38,74,201,201,199,5],[25,49,93,215,215,212,0],[25,50,94,217,217,214,0],[25,50,93,216,216,213,0],[26,50,95,220,220,217,0],[26,50,94,218,218,215,0],[24,48,90,208,208,205,0],[24,48,91,210,210,207,0],[25,49,92,213,213,210,0],[24,47,90,207,207,205,0],[24,47,89,206,206,203,0],[25,48,91,210,210,208,0],[23,44,84,194,194,191,0],[23,46,86,199,199,197,0],[24,46,87,201,201,199,0],[23,45,84,195,195,192,0],[24,47,88,204,204,201,0],[24,46,88,203,203,200,0],[23,46,87,201,201,198,0],[27,53,100,231,231,228,0],[21,38,75,183,183,181,5],[20,37,71,174,174,172,5],[23,41,81,198,198,195,5]]],["w449910744",[-2270.243,-55.593,-2237.538,-23.797],[[15,24,47,154,153,149,5],[17,26,52,170,169,164,5],[15,23,47,153,152,147,5],[15,23,46,150,149,145,5],[14,21,42,155,154,150,5],[17,28,54,165,164,159,0],[17,28,55,167,166,161,0],[17,28,56,169,168,163,0],[17,29,56,170,169,164,0],[16,27,53,161,160,155,0],[16,26,52,157,156,152,0],[16,27,54,163,162,157,0],[16,27,52,158,157,153,0],[16,26,51,155,154,150,0],[18,29,58,176,174,169,0],[18,30,59,179,178,173,0]]],["w458898096",[-179.812,655.488,-60.118,749.042],[[33,43,57,182,181,177,5],[38,49,65,208,207,202,5],[35,45,59,190,189,184,5],[32,41,55,175,174,170,5],[31,40,53,170,169,165,5],[35,45,60,192,191,186,5],[33,42,56,179,178,174,5],[34,44,58,186,185,181,5],[34,43,57,183,182,178,5],[33,43,56,180,180,175,5],[31,39,53,190,189,185,5],[40,51,68,203,202,198,0],[41,52,69,207,206,201,0],[39,50,66,198,197,192,0],[39,50,67,200,199,194,0],[40,52,69,206,205,200,0],[40,51,67,202,201,196,0],[40,52,68,205,204,199,0],[39,51,67,201,200,195,0],[38,49,65,195,194,189,0],[39,49,66,197,196,191,0],[39,49,65,195,195,190,0],[41,52,70,209,208,203,0],[41,53,70,210,209,204,0],[42,53,71,212,211,206,0],[42,54,71,214,212,207,0],[37,47,63,188,187,183,0],[37,48,63,189,188,184,0],[37,47,62,187,186,181,0],[38,49,64,193,192,187,0],[38,48,64,192,191,186,0],[36,47,62,186,185,180,0],[37,48,64,191,190,185,0],[43,55,73,219,218,212,0]]],["w459846429",[1058.862,1501.832,1083.439,1525.669],[[31,46,116,152,127,113,5],[34,51,128,168,140,125,5],[31,46,115,151,126,112,5],[30,44,111,146,121,108,5],[33,50,125,164,137,122,5],[28,41,105,154,128,114,5],[36,54,133,163,136,122,0],[36,54,134,164,137,123,0],[37,55,136,167,139,125,0],[37,55,137,168,140,125,0],[37,54,135,166,138,123,0],[36,54,135,165,138,123,0],[37,55,135,166,139,124,0],[35,53,130,160,133,119,0],[36,53,131,161,134,120,0],[36,53,133,163,136,121,0],[36,53,132,162,135,121,0],[39,58,144,177,147,132,0],[38,57,140,172,144,128,0]]],["w466937304",[-226.352,-199.461,-217.989,-192.478],[[23,32,40,134,134,130,5],[28,38,48,161,160,155,5],[23,32,41,136,135,131,5],[27,37,47,157,156,152,5],[24,33,42,140,139,135,5],[31,42,53,167,166,161,0],[30,41,52,163,162,157,0],[31,42,54,168,167,163,0],[31,43,54,170,169,164,0],[29,40,50,158,157,152,0],[30,40,51,160,159,155,0],[29,40,51,159,158,154,0],[30,41,51,161,160,156,0],[30,41,53,165,164,159,0],[29,40,51,170,169,164,5],[33,45,57,179,178,173,0]]],["w466939302",[-850.843,55.428,-833.728,64.052],[[15,26,44,200,188,166,5],[14,24,41,186,175,154,5],[15,25,42,192,181,159,5],[19,30,52,221,208,184,0]]],["w466939303",[-868.022,52.238,-834.687,67.202],[[14,24,41,186,175,154,5],[15,25,42,192,181,159,5],[15,26,44,200,188,166,5],[15,25,43,195,184,162,5]]],["w476922102",[2234.011,1671.861,2294.139,1734.829],[[63,115,216,175,150,105,5],[62,115,215,175,149,105,5],[74,136,255,207,177,124,5],[65,120,225,183,156,109,5],[65,119,223,181,155,108,5],[62,114,214,174,148,104,5],[67,123,231,187,160,112,5],[67,123,230,187,160,112,5],[64,118,222,180,154,108,5],[62,114,213,173,148,104,5],[58,106,199,180,154,107,5],[59,109,204,185,158,110,5],[76,140,235,200,172,120,0],[77,141,236,202,172,121,0],[78,144,241,206,176,124,0],[78,143,241,205,176,123,0],[78,143,240,205,175,123,0],[77,140,235,201,172,120,0],[74,136,228,195,167,117,0],[75,137,229,196,167,118,0],[77,141,237,202,173,121,0],[76,139,234,200,171,120,0],[76,139,233,199,170,119,0],[79,144,242,207,177,124,0],[76,140,234,200,171,120,0],[77,140,236,201,172,121,0],[75,137,230,196,168,118,0],[77,142,238,203,174,122,0],[79,144,241,206,176,124,0],[78,142,238,203,174,122,0],[77,142,237,203,173,122,0],[78,142,239,204,174,122,0],[78,143,239,204,175,123,0],[81,148,249,212,182,128,0],[75,138,231,197,169,118,0],[65,120,224,182,156,109,5],[60,110,206,167,143,100,5],[68,124,233,189,162,113,5],[62,114,215,174,149,104,5],[67,124,232,188,161,113,5],[68,125,235,191,163,114,5],[74,135,227,194,166,116,0],[74,136,227,194,166,116,0],[74,136,229,195,167,117,0],[71,130,218,186,159,112,0],[71,131,219,187,160,112,0],[72,131,220,188,161,113,0],[73,135,226,193,165,116,0],[73,134,226,193,165,116,0],[73,134,225,192,164,115,0]]],["w563782972",[-1073.462,-993.662,-1052.778,-964.108],[[55,101,207,192,192,189,5],[53,97,199,185,185,182,5],[63,116,237,220,220,217,5],[55,101,206,191,191,189,5],[54,99,202,188,188,185,5],[56,102,209,194,194,191,5],[51,95,194,201,201,199,5],[63,117,229,208,208,205,0],[61,113,222,201,201,199,0],[61,114,224,203,203,200,0],[63,117,230,209,209,206,0],[64,119,234,212,212,209,0],[62,116,227,206,206,203,0],[61,114,223,202,202,200,0],[62,114,224,203,203,200,0],[62,116,228,207,207,204,0],[61,113,223,202,202,199,0],[62,114,225,204,204,201,0],[65,120,236,214,214,211,0],[65,121,237,215,215,212,0],[65,121,238,216,216,213,0],[63,116,228,207,207,204,0],[66,123,241,219,219,216,0],[64,119,233,211,211,209,0],[65,120,235,213,213,210,0],[65,121,236,214,214,211,0],[66,123,240,218,218,215,0],[62,115,226,205,205,202,0],[66,122,240,218,218,215,0],[67,124,242,220,220,217,0],[60,111,218,198,198,195,0],[62,115,225,204,204,201,0],[60,112,219,199,199,196,0],[64,119,232,211,211,208,0],[60,112,220,199,199,197,0],[61,113,221,201,201,198,0],[68,126,248,225,225,222,0],[64,120,235,213,213,210,0],[68,127,249,226,226,223,0],[70,130,255,231,231,228,0]]],["w644681820",[-2535.66,174.299,-2525.649,192.611],[[19,34,49,190,190,187,5],[22,39,57,220,220,217,5],[18,32,46,201,201,199,5],[23,40,58,210,210,207,0],[23,41,59,214,214,211,0],[23,40,59,212,212,209,0],[23,41,60,216,216,213,0],[24,42,61,221,221,218,0],[24,42,60,218,218,216,0],[25,44,64,231,231,228,0]]],["w645381007",[-2458.251,206.39,-2425.91,232.28],[[22,38,49,177,165,143,5],[25,43,56,201,188,163,5],[22,37,49,175,164,142,5],[20,35,45,184,172,149,5],[25,45,58,195,182,158,0],[24,44,57,190,178,155,0],[25,46,59,198,185,161,0],[26,46,60,201,188,163,0],[25,45,57,193,180,156,0],[26,47,60,202,189,164,0],[25,44,57,191,179,155,0],[24,44,56,189,176,153,0],[27,49,63,211,198,172,0]]],["w690940797",[2388.371,1810.051,2520.328,1900.989],[[44,58,101,200,200,197,5],[48,64,111,220,220,217,5],[43,58,100,198,198,196,5],[40,54,94,186,186,183,5],[42,56,97,192,192,190,5],[41,54,94,186,186,184,5],[40,54,93,184,184,182,5],[44,59,102,202,202,199,5],[42,57,98,194,194,192,5],[41,55,95,188,188,186,5],[43,57,99,196,196,194,5],[41,55,96,190,190,187,5],[45,60,104,206,206,203,5],[45,60,103,205,205,202,5],[42,56,96,191,191,188,5],[43,57,100,198,198,195,5],[45,59,103,204,204,201,5],[42,56,98,194,194,191,5],[43,57,98,195,195,192,5],[44,59,101,201,201,198,5],[50,66,115,215,215,212,0],[51,67,117,218,218,215,0],[50,66,116,216,216,213,0],[51,66,116,216,216,213,0],[51,67,116,217,217,214,0],[52,68,120,223,223,220,0],[52,68,119,222,222,219,0],[53,69,121,226,226,223,0],[51,67,118,220,220,217,0],[50,65,114,213,213,210,0],[50,66,114,213,213,210,0],[48,63,111,206,206,204,0],[49,64,111,208,208,205,0],[49,65,114,212,212,209,0],[49,65,113,211,211,208,0],[48,63,110,205,205,202,0],[48,64,111,207,207,204,0],[49,64,113,210,210,207,0],[48,62,109,203,203,201,0],[47,62,109,203,203,200,0],[49,64,112,209,209,206,0],[48,63,109,204,204,201,0],[54,71,124,231,231,228,0],[38,52,91,201,201,199,5]]],["w709195044",[-2268.855,43.608,-2250.73,72.3],[[48,58,67,173,148,104,5],[57,70,80,207,177,124,5],[46,56,64,166,142,99,5],[52,64,73,189,162,113,5],[48,59,67,174,149,104,5],[49,61,69,179,153,107,5],[51,63,72,186,159,111,5],[46,57,66,189,162,113,5],[56,68,79,191,163,114,0],[56,69,79,191,164,115,0],[57,70,80,194,166,117,0],[57,69,80,193,165,116,0],[58,70,81,196,168,118,0],[56,68,78,189,162,114,0],[59,72,83,201,172,121,0],[60,73,84,204,174,122,0],[61,74,85,206,177,124,0],[59,71,82,199,170,119,0],[60,74,85,206,176,123,0],[61,74,86,207,177,124,0],[58,71,82,198,169,119,0],[57,70,81,195,167,117,0],[58,71,81,197,169,118,0],[64,78,90,218,186,131,0]]],["w733462672",[-1038.912,-866.683,-1021.428,-816.538],[[30,40,66,174,173,169,5],[36,48,79,208,207,202,5],[31,42,69,181,181,176,5],[31,42,68,180,179,175,5],[32,43,71,187,186,181,5],[29,38,65,190,189,185,5],[35,47,77,191,190,186,0],[36,48,78,194,193,189,0],[36,49,79,197,196,191,0],[37,50,82,203,202,197,0],[38,51,83,207,206,201,0],[37,51,82,204,203,198,0],[36,49,80,199,198,193,0],[37,50,81,202,201,196,0],[36,48,79,196,195,190,0],[37,49,81,201,200,195,0],[38,51,84,208,207,202,0],[37,49,80,199,198,193,0],[40,54,88,219,218,212,0]]],["w839385399",[1931.765,2916.685,1953.455,2938.666],[[72,70,91,180,179,174,5],[84,81,105,208,207,202,5],[76,73,94,187,186,182,5],[76,73,95,188,187,183,5],[70,67,87,173,172,168,5],[69,67,86,190,189,185,5],[88,85,110,204,203,198,0],[88,85,111,205,204,199,0],[88,86,111,206,205,200,0],[89,86,112,207,206,201,0],[87,85,110,204,203,198,0],[83,80,104,193,192,187,0],[83,81,105,194,193,189,0],[83,81,104,193,192,188,0],[84,81,106,196,195,190,0],[84,81,105,195,194,189,0],[84,82,106,196,195,191,0],[85,82,106,197,196,191,0],[94,91,118,219,218,212,0]]],["w878904121",[413.408,-1362.902,526.941,-1263.138],[[135,148,163,205,193,170,5],[146,161,177,223,210,185,5],[135,149,163,206,194,171,5],[126,139,153,193,181,160,5],[139,153,169,212,200,176,5],[135,149,164,206,194,171,5],[133,147,161,203,191,169,5],[123,136,149,188,177,156,5],[122,135,149,187,176,155,5],[134,148,163,205,193,170,5],[124,136,150,189,178,157,5],[122,134,148,186,175,154,5],[127,140,154,194,183,161,5],[122,135,148,187,176,155,5],[132,146,161,202,191,168,5],[125,138,151,191,180,158,5],[148,164,180,213,201,177,0],[149,164,180,214,201,177,0],[149,165,181,215,202,178,0],[153,169,186,220,207,183,0],[154,170,186,221,208,183,0],[149,164,181,214,202,178,0],[150,165,182,215,203,179,0],[154,170,187,221,209,184,0],[149,165,182,215,202,178,0],[155,171,188,223,210,185,0],[148,163,179,212,200,176,0],[147,163,179,212,200,176,0],[143,157,173,205,193,170,0],[143,158,174,206,194,171,0],[148,163,180,213,200,177,0],[152,168,185,219,206,182,0],[143,158,173,205,193,170,0],[144,159,174,207,195,172,0],[151,167,183,217,204,180,0],[142,157,173,205,193,170,0],[147,162,179,212,199,176,0],[144,159,175,207,195,172,0],[153,170,186,221,208,183,0],[150,166,182,216,203,179,0],[150,166,183,216,204,180,0],[151,166,183,217,204,180,0],[145,161,177,209,197,174,0],[146,161,178,210,198,174,0],[151,167,184,218,205,181,0],[146,161,177,210,198,174,0],[147,162,178,211,199,175,0],[146,162,178,211,198,175,0],[152,167,184,218,205,181,0],[152,168,184,218,206,181,0],[145,160,176,208,196,173,0],[163,180,198,234,221,195,0],[131,145,159,200,189,166,5],[121,134,147,185,174,154,5],[132,146,160,202,190,167,5],[119,132,145,204,192,169,5],[153,168,185,219,207,182,0],[154,171,188,222,209,185,0],[154,170,188,222,209,184,0],[145,160,177,209,197,173,0],[153,169,185,220,207,182,0]]],["w884289837",[-2551.512,672.649,-2444.109,725.832],[[29,35,38,174,149,104,5],[34,42,45,207,177,124,5],[30,37,39,181,155,109,5],[31,38,41,188,161,113,5],[27,34,36,166,142,99,5],[28,35,37,171,146,102,5],[30,36,39,179,153,108,5],[28,35,38,173,148,104,5],[33,41,44,202,173,121,5],[28,34,37,189,162,113,5],[36,44,48,200,171,120,0],[36,45,48,202,173,121,0],[37,45,49,205,175,123,0],[35,43,47,196,168,118,0],[37,46,49,207,177,124,0],[36,45,49,204,174,122,0],[36,44,47,199,170,119,0],[35,44,47,197,169,119,0],[37,46,50,208,178,125,0],[38,47,51,213,182,128,0],[39,48,52,218,186,131,0],[31,38,40,186,159,112,5]]],["w886382868",[1168.551,1589.68,1208.501,1628.93],[[125,131,141,198,198,195,5],[139,146,157,220,220,217,5],[126,132,142,199,199,196,5],[114,119,129,201,201,199,5],[146,152,165,216,216,213,0],[146,152,164,216,216,213,0],[146,153,165,217,217,214,0],[147,153,165,217,217,214,0],[148,154,167,219,219,216,0],[145,152,164,215,215,213,0],[148,154,166,219,219,216,0],[147,154,166,218,218,215,0],[147,153,166,218,218,215,0],[148,155,167,220,220,217,0],[145,151,163,214,214,212,0],[145,151,164,215,215,212,0],[144,151,163,214,214,211,0],[140,146,157,207,207,204,0],[140,147,158,208,208,205,0],[143,149,161,212,212,209,0],[135,141,152,200,200,197,0],[135,141,153,200,200,198,0],[136,142,154,202,202,199,0],[136,142,153,201,201,199,0],[139,145,156,206,206,203,0],[139,145,157,206,206,203,0],[138,145,156,205,205,202,0],[137,143,154,203,203,200,0],[141,147,159,209,209,206,0],[142,148,160,210,210,207,0],[143,150,162,213,213,210,0],[144,150,162,213,213,210,0],[156,163,176,231,231,228,0]]],["w901958177",[1841.619,1205.008,1858.271,1221.461],[[16,20,25,201,201,198,5],[16,20,24,197,197,194,5],[18,22,27,220,220,217,5],[18,21,26,213,213,210,5],[15,18,22,201,201,199,5],[19,23,28,213,213,211,0],[20,23,28,216,216,213,0],[20,24,28,219,219,216,0],[20,24,29,222,222,219,0],[21,25,30,231,231,228,0]]],["w966724456",[-116.142,-1340.651,-100.859,-1322.069],[[52,63,31,201,201,198,5],[57,69,34,220,220,217,5],[49,60,29,190,190,187,5],[51,62,31,198,198,195,5],[50,60,30,192,192,190,5],[46,57,28,201,201,199,5],[61,74,37,221,221,218,0],[58,69,35,208,208,205,0],[58,70,35,210,210,207,0],[62,75,38,225,225,222,0],[59,71,36,213,213,210,0],[60,72,36,216,216,213,0],[61,73,37,220,220,217,0],[60,73,37,218,218,215,0],[59,72,36,215,215,212,0],[60,72,37,217,217,214,0],[58,70,36,210,210,208,0],[59,70,36,212,212,209,0],[57,69,35,207,207,204,0],[62,74,38,223,223,220,0],[64,77,39,231,231,228,0]]],["r13991033",[-1125.481,-1686.632,-1050.528,-1599.191],[[212,141,72,235,196,145,5,"wYBB1I1IwoFCuXs/uHo/wIBBuHo+s3c9yYZEunw/qnE6rXM7xIJDw4FCz4lGtHg9snY8"],[174,115,59,215,179,132,5,"rnM7"],[237,158,81,247,206,153,0,"25JL1I1I1Y5J3JNL4JVN2ZFK4JVM2pJL041I1I5J2ZBK2pFK2pFL35VM0oxI2JBK4ZZN5plP55pP0YtH0YxI04xI1I1J3JJL1o5J3ZNL1o9J3ZRM3ZNM4JZN149K4pZN4pdN5ppP149J15BK3pRM35RMv39BwIBCzYlGzYhGzIhGzolG7Z5R"]]],["r2243350",[502.403,-359.717,622.356,-267.204],[[186,108,26,222,174,92,5,"lVcVumwaqWIYnVsWpF8XllcVqGIXo18Xol4Xm1oWqGIYnFoWnFsWl1gV"],[153,89,21,203,159,84,5,"mVkV"]]],["r7328963",[-2118.631,657.189,-2007.879,736.221],[[76,51,39,148,123,110,5,"RS4jTDMnQy0iRS8kQSwhPiogPikgQi0iPCkfQiwiQy0jQSshRC4jRi8kQSwiPyogQCsh"],[62,40,32,135,112,100,5,"Pigg"],[84,57,44,156,130,116,0,"SzMnSTEmSTImTDMoTzUpTDQoTjUpSjInUTcrTzYpTTQoUjcrSjMnUDYqUjgrTzYqTTUpTTQpSzMoUTcqUDcqVDks"]]],["r9046537",[-157.602,-215.031,-95.018,-168.246],[[51,51,48,124,123,120,5,"KyspMDAuLy8sMzMwKSknLi4sKysoLCwqKiooLS0qLCwpMjIv"],[41,40,38,113,112,109,5,"KSgm"],[58,57,54,131,130,126,0,"NDMwNTQyNjUyNTQxNzYzNDMxNTUyNjUzMzIvMjIvMzIwNDQxMzMwMjEvODc0OTg1Ojk2"]]],["w1021397885",[-389.535,-336.476,-317.824,-306.694],[[109,33,21,175,102,83,5,"WxwSaiAUXx0SYB0SXBwSZB4TVxoRYx4TXh0SYB0TaB8U"]]],["w1049362384",[843.401,2250.15,859.68,2274.121],[[21,17,14,82,75,69,5,"Eg8MFREOEw8NEg4MEQ4L"],[23,20,17,87,79,73,0,"FRMQFhMQFRIQFhMRFhQRFBEPFBIPFRIPFxQR"]]],["w1064504733",[-788.732,-.862,-759.017,11.082],[[141,118,67,196,181,140,5,"dWI4jXZDdmM4gGs9f2o8"],[115,97,55,179,166,128,5,"c2E3"],[158,132,75,206,190,147,0,"jndEinNBi3RCj3hEkXlFjXZDjXVDknpFln1HnoRLk3pGknpGk3tGlX1Hl35Ij3dEkHhEmH9IlHtGmoBJjndDlHxGmoFJjHVDhW8/iXNBinRChnBAinNC"]]],["w1086223586",[2333.906,2385.595,2355.314,2407.435],[[112,100,84,177,168,155,5,"ZVpMcGRUZVtMZltMXVNG"],[92,82,69,162,154,142,5,"XFJF"],[126,112,94,186,177,163,0,"dWhXdmlYd2pZdWhYdmhYeGpZdGhXb2NTcGNTcWRUcGRUcmZVc2ZWdGdXdGdWfnBe"]]],["w1115512974",[224.839,-1707.131,296.861,-1626.478],[[164,100,34,210,168,104,5,"klkepGQikVgehlEci1UdlFofkFgellsfmF0fj1ceilQd"],[135,82,28,192,154,95,5,"h1Ic"],[184,112,39,221,177,110,0,"p2YjqGYkqWcko2Qjo2MirWklrWolomMio2MjpGQjr2olqmgkpWUjrmolqmckq2gkpWQjpmUjqGcksGsls20momIirGkkp2Ujsm0moWIiuHAnrGgkrGklsWwlsWwm"]]],["w1123686577",[-1370.732,521.249,-1346.898,535.312],[[74,36,25,147,106,90,5,"QB8WSiQZPR4VRiIYSCMY"],[61,29,20,134,96,82,5,"PR0U"],[83,40,28,155,112,95,0,"SSMYSSMZSiQZSyQZTSUaTiUaTyYaTCUaTiYaTyYbTCQaTCQZUygcUScb"]]],["w1126944959",[-373.302,-1563.192,-359.398,-1548.348],[[168,157,139,212,206,195,5,"mI5+qJ2Ll459l419kYh4kol5"],[138,129,114,194,189,178,5,"ioFy"],[188,176,156,223,217,205,0,"qp+Nr6SRsKWSq6COraKPsqeUsqaUsKSSsaWTsaWSrKGPraKQrqOQs6eUtamWtaqWt6uYt6yYqqCNr6ORrqORr6SSqZ+NsqaTvLCc"]]],["w1128129275",[1589.269,1978.179,1640.851,2029.742],[[63,90,86,136,160,157,5,"N09LPVhUOVFNP1pWNUxINEtI"],[51,74,71,124,146,143,5,"M0pH"],[70,100,96,143,168,165,0,"PVdUPVhUPllWPllVPlhUPlhVP1lWP1pWQVxZQV1ZQl5bQl9bQV1aQ19bRGJeRmRgP1pXQFtXQFtYQFxYQV5aQl5aP1tXQVxYPVdT"]]],["w1162588706",[2131.114,1854.934,2162.326,1871.976],[[146,65,5,199,138,40,5,"ejYEkkEFjj8FhDsFejcEfzkEhTsFezcEgDkEfDcEiz4FhzwFgzsF"]]],["w1456460656",[-329.476,-1739.137,-255.383,-1686.273],[[60,43,22,133,115,85,5,"PCsWNCUTNicUNCYT"]]],["w170143304",[-314.326,-1671.407,-226.074,-1615.624],[[60,43,22,133,115,85,5,"PCsWNSYTNCYTNCUTNicUOSkVNycU"],[49,35,18,121,105,77,5,"LSARLyER"]]],["w170188431",[-923.182,-1103.992,-860.778,-1019.118],[[29,20,10,96,81,57,5,"GhIJHRQKGxIJGxMJHBQKGREJ"],[23,17,9,87,73,51,5,"FxEJ"],[32,22,11,101,86,60,0,"HBMKHRQKHhUKHBQKHhQKHxULHxUKIBYL"]]],["w191689557",[847.681,2251.68,915.029,2318.549],[[64,40,17,137,111,73,5,"OiQPQCgROCMPPicR"],[71,44,18,144,117,77,0,"QikRQyoRPicQPycQPiYQQCgQQCcQQSgRQSgQQSkRQykRPSYQRywS"]]],["w191689560",[864.973,2200.133,914.008,2248.728],[[130,74,22,189,147,84,5,"cEATgkoWdkMUf0gVcUATdUMU"],[106,61,18,173,134,76,5,"ZToRaj0SXzcQ"]]],["w191689563",[914.293,2149.232,963.798,2198.858],[[130,74,22,189,147,84,5,"d0QUgkoWdkMUf0gVdUMU"],[106,61,18,173,134,76,5,"XzcQZToRaj0S"]]],["w191693647",[1971.711,2276.431,2042.998,2350.088],[[31,23,21,100,86,83,5,"HBUTHxcVHRUT"],[35,26,25,106,91,88,0,"IBgXIRkYIRgYIRgX"]]],["w191693662",[1228.241,2650.31,1298.199,2723.419],[[125,93,49,186,163,121,5,"c1YtfV0xb1Ira08qd1gva1AqcFMselswc1Utb1Msak8qblIrclUtcVQs"],[103,77,39,170,149,110,5,"XUUjX0ckZ00nYkkl"]]],["w191693723",[1660.451,2172.021,1734.499,2241.46],[[125,93,49,186,163,121,5,"cFMsfV0xaE0paE4pelswZ00paU4pZkwoZUsoZUwoZUsnblErcVQsdFYudFYt"],[103,77,39,170,149,110,5,"XUUjZ00nYkkl"]]],["w191693725",[1932.246,2734.867,1985.243,2785.664],[[161,147,151,208,200,202,5,"kYSIoZOXh3t/iHx/koaJkoWJh3t+hnt+hXp9nY+T"],[132,121,123,190,183,185,5,"hHl7"],[180,165,169,219,210,212,0,"qJqeqJqdqZueqpygp5mdq52hppicp5mcqpyfppmctKWpp5qdo5WZopWYo5aZppibpZibpZebqZufq5ygoZSYopSY"]]],["w191695389",[1969.73,1409.73,2020.7,1458.211],[[17,10,4,72,59,33,5,"DwkEEAkEEQoE"],[14,9,3,65,53,29,5,"DgkD"],[18,11,4,76,63,35,0,"EQoEEAoEEAoDEgsE"]]],["w191695398",[2050.883,1456.363,2094.776,1497.716],[[74,40,17,147,112,74,5,"QyQPSigRPiEOQCMPQSMPSCcR"]]],["w191695415",[537.797,-1174.533,670.112,-1135.678],[[128,101,44,188,169,116,5,"dVwogGUscFkndFsodFwofWIremAq"],[105,83,36,172,154,106,5,"aVMkZlEj"],[144,113,50,198,178,122,0,"iWwwgWUtgmYtimwwjG4xhGguhGcuhWguhmkuiGsvhWkuiWswhmkvgWYtg2cthmovg2Yth2oviGovg2cuiWsvi20wfmMsfWIsgGUtgGQskHEy"]]],["w191695424",[375.423,-1503.467,428.337,-1406.043],[[156,82,50,205,154,122,5,"nFIyh0crjUotgUQpgEMpj0sukEwujEkthkYri0kt"]]],["w191695432",[1936.601,1378.111,1980.978,1424.618],[[136,112,84,193,177,155,5,"fGZMiHBUfWdNe2VMhW1S"],[112,92,69,177,162,142,5,"cFxF"],[152,126,94,203,186,163,0,"jHRXjXVXkHdZj3dZjHRWi3RWi3NWkHhZjXRXjnVYjnZYj3ZYiXFVinJViHFUhG1RhW5SiXJVhG1Sh3BUh3BTiXFUmH5e"]]],["w206118247",[621.598,383.608,660.552,434.136],[[133,112,96,191,177,165,5,"b15QhXBgdWJUdGJUcF5ReWZXdGFTbl1QcF9Rgm1e"],[109,92,79,175,162,151,5,"bVxP"],[149,126,107,201,186,174,0,"iXRjiXRiinVjinRjjXdljHdljnhmh3Jhh3Nhi3Vki3VjiHNii3Zkj3lmhnJgkXtokXpohnFghnJhiHNhiXNihXBghXFggW1dgm5dg25ehHBfhXBfgW1clX5r"]]],["w206227516",[1795.939,1246.379,1826.901,1279.252],[[17,14,20,74,66,79,5,"DwwSEQ4UDw0S"],[14,10,15,67,60,72,5,"DgoP"],[20,15,21,78,70,83,0,"Eg4TEw4UEw4TEg0TEQ0SFA8V"]]],["w206227580",[-406.548,448.071,-333.761,474.258],[[175,170,157,216,213,206,5,"r6qdoZ2Rop6SnJeMoZyQnJiMkY2Cm5eLmZWJk4+E"]]],["w206227593",[458.048,151.008,479.301,197.201],[[96,68,43,165,141,115,5,"UTokYEQrTjcjUDkkTjgjTTcjVDsmVz0nWD4nXkIq"],[79,56,35,151,129,105,5,"Tzgj"],[107,76,49,174,148,121,0,"XEEqXUIqXUIrX0QsYEQsX0MrYkYtYkUtZkgvY0YtaEowXEIqXkIrX0MsXkMrZEcuYUUsZUguY0cuYUUtYEUsY0cta0wx"]]],["w206227600",[2300.706,1614.756,2325.564,1639.244],[[173,93,4,215,163,36,5,"nVQErV0EnFQEnlUE"],[142,77,4,197,149,32,5,"jk0E"],[194,105,5,226,172,38,0,"tGEFtWIFt2MFtGIFuGMFtmIFuGQFs2EFwmkF"]]],["w206233404",[-312.219,-2073.679,-292.621,-2030.551],[[186,108,26,222,174,92,5,"ol4XumwaoV4X"],[153,89,21,203,159,84,5,"kVUUlVcUmVkV"]]],["w206233417",[-377.019,-2170.179,-316.132,-2145.931],[[186,108,26,222,174,92,5,"nFoWpWAX"]]],["w206233421",[435.289,277.859,479.021,299.362],[[41,28,9,113,95,54,5,"JhoIKRwJJRkIJBkIIRcHIxgIJBgIJRoIKBsJ"],[46,32,10,119,100,57,0,"KR0JKh0JKh4JKx4JLB4KLB8KLR8KLB4JLiAK"]]],["w206233429",[-328.657,-2153.448,-301.112,-2079.953],[[186,108,26,222,174,92,5,"ol4Xumwao14XoV4XqGIY"],[153,89,21,203,159,84,5,"kVUUlVcUmVkV"]]],["w206233433",[-352.248,-2088.638,-324.772,-2021.012],[[186,108,26,222,174,92,5,"pF8Xumwaol4X"],[153,89,21,203,159,84,5,"kVUUlVcUilATjlIT"]]],["w209966824",[-314.22,554.54,-275.01,573.59],[[139,108,108,195,174,174,5,"i2xsgGNjeV5eeF5ee19f"]]],["w210946774",[1047.573,1419.813,1115.927,1494.228],[[77,40,9,149,112,54,5,"RiQISycJQyMIPiAHSSYJPyAHPyEHQCEHQCEITSgJRSQI"],[63,33,8,136,102,49,5,"Oh8HPyEIPSAIPB8IOR4H"]]],["w210946776",[1273.788,1682.459,1309.821,1717.922],[[71,49,8,144,121,48,5,"QCwHRzEIQS0HRTAI"],[58,39,6,131,110,43,5,"OicG"],[80,55,8,152,128,51,0,"SjMHSzMHTDQISzQHSzQISTIHUDcI"]]],["w210946797",[1083.785,1508.654,1157.556,1577.227],[[77,40,9,149,112,54,5,"QyMISycJQCEHSSYJTSgJQCEIQSIIRiQIRCMIRSQI"],[63,33,8,136,102,49,5,"PB8IPyEIPSAIOh8HOR4H"]]],["w210946801",[968.932,2350.992,1016.108,2421.348],[[141,118,67,196,181,140,5,"gGs9eWU5gm0+jXZDgWw9fGg7eGQ5fWg7hnBAfWk8eGU5iXNBe2c7dmM4d2M4f2o8e2c6f2s9"],[115,97,55,179,166,128,5,"aFcybVw0c2E3"]]],["w210946802",[702.992,2358.311,773.838,2405.048],[[141,118,67,196,181,140,5,"dmM4gGs9iXNBgm0+hnBAcF41cV42cl82cV82jXZDf2s9c2A3cmA2e2c6"],[115,97,55,179,166,128,5,"c2E3"]]],["w210946804",[2120.221,2410.941,2223.37,2495.07],[[99,108,54,167,174,127,5,"Y2w2W2MxWmMxWGAwVFsuVFwuU1stVVwuU1otUlktUlotUFgsUVgsVl4vWmIx"],[81,89,43,153,159,116,5,"TVUpUVkrT1cq"],[110,121,61,176,183,134,0,"Yms2YWs2Ymw2Z3E5aXM6Xmc0Xmg0Y203X2g1ZG43W2QyXGUzX2k1YGo1YGk1ZnA4W2QzXGYzWmMyW2UzXWYzYWo2YGo2XWY0XWc0X2g0Ymw3ZW84ZG84ZnA5aHI6ZnE5aHM6Z3I5ZXA4aHI5ZG44ZG03bnk9WmQy"]]],["w270858716",[293.968,-949.792,357.772,-909.708],[[119,72,30,182,145,98,5,"bUIbd0geYDoYZT0ZaD8aZz4adEYd"],[98,59,25,166,132,89,5,"YjsZ"],[134,81,34,191,153,103,0,"d0geeEgee0ofekoffEsfeEkefkwge0sff00geEkfgE0ggk8hf0wgfEsgeUkfg08hfUsgfUwghlEi"]]],["w300424886",[1347.829,1753.03,1404.03,1810.771],[[136,97,27,193,166,93,5,"bU4WiGEbe1gZe1gYd1UYclEXcVAWdVQXelcYcVEWc1IXgVwahV8aclIXeFUYfFgZ"],[152,109,30,203,175,98,0,"jWUckGccj2cckGgdjmYciGIbiWIbi2Qci2Qbj2YciWMbimMbjGQciGEbg14ahF8ah2EbjGUcmG0elGod"]]],["w300615863",[-167.342,-1746.142,-67.618,-1639.057],[[15,15,10,70,70,57,5,"Dw8KDg4JDAwIDQ0I"],[17,17,11,74,74,60,0,"Dw8KEBAKDg4JDw8JERELEBAL"]]],["w300615871",[426.625,-408.411,441.811,-389.546],[[161,164,163,208,210,209,5,"jI+OoaSjkpSTjI6OkZSTi46NkpWUnaCfmZyb"],[132,135,133,190,192,191,5,"hIeF"],[180,184,182,219,221,220,0,"qKuqo6alpKemqKyqqq6spqmnpamnqayqq6+tp6qoo6elpKimqayrpqmoqa2rq66sp6upoqaktLi2"]]],["w300615873",[437.628,-342.042,499.862,-314.588],[[14,10,3,68,58,27,5,"DQkDDgoDDAkDDQoDCwgCDAgD"],[11,9,2,61,52,24,5,"CggCCwkC"],[17,11,3,72,61,29,0,"EAsDDwoDEQsDEAoD"]]],["w364772992",[2379.544,1580.613,2495.307,1678.477],[[52,40,4,125,112,33,5,"LCIDNCgELyQEMCUELyUEKyEDLCED"],[42,33,3,114,102,29,5,"KiED"],[59,45,4,132,118,35,0,"NikENyoEOCoENioEOCsENCgENSgEOSwEOiwENSkEOy0E"]]],["w365567701",[-2851.003,573.387,-2830.518,626.212],[[134,61,17,192,134,74,5,"ejcPhj0RdTUPdDUPgzsRfzoQ"],[110,50,14,176,122,67,5,"bjIO"],[151,68,20,202,141,78,0,"kEETiD0Shz0Sk0ITij4Siz4SjD8TjT8Tj0ATkUETiT4Siz8SjUATk0IUj0ETjkATkUITkkITjD8Sl0QU"]]],["w365567714",[-993.472,-983.432,-973.297,-944.977],[[23,20,9,86,79,53,5,"FBEIFxQJExEIEhAH"],[18,15,7,78,72,48,5,"Eg8H"],[26,21,10,91,83,56,0,"GBQJGBMJFxMJGRQJGRQKFxIJGhUK"]]],["w365567715",[-992.283,-1145.753,-962.898,-1124.138],[[173,115,23,215,179,86,5,"nGgVrXMXlmQUl2QUjF0T"],[142,94,18,197,164,78,5,"jl4S"],[194,129,26,226,188,91,0,"tHgYr3QXsHUYtXgYuHoZsncYt3oZsnYYtXkYr3UYtnkYuHsZs3cYr3UXrnQXtHcYqHAXqXEXqnEXrXMXrHIXrHMXqXAXo2wWpG0WwoEa"]]],["w365567716",[-939.152,-791.922,-880.299,-738.308],[[124,14,8,185,66,48,5,"cA0HfA4IbAwHcQ0H"],[101,10,6,169,60,43,5,"ZQoG"],[139,15,8,195,70,51,0,"hQ4IfQ4Hfg4Hhg4Ihw8IgA4HgQ4Hgg4HhA4Igw4Igg4Ifw4HiA8IfQ0Hiw8I"]]],["w365568217",[-1005.452,-665.903,-973.958,-622.648],[[61,44,20,134,117,79,5,"NSYRPSwUNygSMyUR"],[50,36,15,122,107,72,5,"MiQP"],[68,51,21,141,123,83,0,"Py8TPi8TQDAUPS4TPS0TPy8UPzAUQTAUQTEUQjIUPi4TRDMV"]]],["w365568219",[-1644.384,-1063.315,-1587.528,-978.565],[[22,20,20,85,81,80,5,"FBMTFhQUExISFRMTExERFBISFRQUEhAQ"],[25,22,22,90,86,85,0,"FxQUGBUVFxUVFhMTFhQUGRYWFRMT"]]],["w365572996",[-692.167,-2619.396,-591.6,-2533.238],[[84,68,33,155,141,102,5,"SjwdVEQhTT4eRjkcTD4eUEEfRzkcTD0eSTsdRzocTj8fUkIg"],[69,56,27,142,129,93,5,"RTgb"],[94,76,37,163,148,108,0,"V0YiVEQhVUQhWUgjVkYiWEciV0ciWEcjVUUhUkIgUkMgT0AfUEAfU0MhU0QhWkgjWkkjW0okXEokWkkkW0kkVUUiXkwl"]]],["w365573895",[-156.197,-1254.318,-136.022,-1217.673],[[138,74,10,194,147,58,5,"ekEJikoKdT8IekIJdD4IeUEJcDwIbzsIbjsIbzwIeEAJcz4I"]]],["w365583494",[1465.051,805.102,1505.558,844.259],[[76,49,5,148,121,40,5,"RS0FTDEFRCwE"],[84,55,6,156,128,43,0,"TTMGTTIGTjMGTzQGUDQGTzMG"]]],["w365593209",[-288.66,-1915.18,-257.72,-1856.871],[[206,130,33,232,189,102,5,"zoIhvHces3EdqGobpWgatHIdtXId"]]],["w365597833",[144.831,-149.959,167.258,-113.432],[[202,147,84,230,200,156,5,"t4VMxY9SsYFKqnxHypNUqHtGsIBJtoVMr4BJqntH"]]],["w365601452",[-310.086,-461.265,-278.845,-370.475],[[133,116,80,191,180,152,5,"dWZGhXRQdGVGa15BcGJDa11Aal1Ab2FDeGhIgnFO"]]],["w365845606",[929.194,2060.834,945.855,2077.036],[[163,121,49,209,183,121,5,"jWkqo3kxk20slG4s"],[133,99,39,191,167,110,5,"hWMn"],[182,135,55,220,193,128,0,"oHcwoXcxongxoXgxo3kxonkxpXoypnsyqHwzp3wzpHoyqH0zqn4zqX4zrIA0rYA0qX0zrH80qn40q380toc3"]]],["w366245293",[2123.213,2788.364,2146.846,2812.807],[[18,18,15,78,78,71,5,"EBAOEhIP"],[15,15,13,71,71,64,5,"Dw8N"],[21,21,17,82,82,75,0,"ExMQFBQQFRUR"]]],["w366245294",[2204.056,2693.007,2225.674,2714.835],[[56,56,40,129,129,111,5,"MzMkODgoMjIkNzcn"],[45,45,32,118,118,101,5,"LS0g"],[63,63,44,136,136,117,0,"OjopOzspPDwqOzsqPz8s"]]],["w366350105",[1306.604,3027.483,1327.837,3048.857],[[23,21,26,86,82,91,5,"FRMYFxUaFRMXFhQZ"],[18,17,21,78,74,83,5,"EhEV"],[26,23,29,91,87,96,0,"GBUbGRYbGRYcGBYbGhcd"]]],["w367228972",[-1775.564,-707.954,-1739.076,-662.005],[[32,23,10,101,87,58,5,"HRUJIBcK"],[26,20,9,92,79,52,5,"GhQJ"],[36,26,11,107,92,61,0,"IhgKIhkKIRgKIBcKJBoL"]]],["w367756451",[1997.989,2340.937,2091.632,2438.222],[[11,8,4,61,49,33,5,"CgcECwgECgcDCQcDCggE"],[10,6,3,55,44,29,5,"CgYD"],[13,9,4,65,52,35,0,"DAgEDAkECwgEDQkE"]]],["w367756466",[-208.444,643.256,-174.837,670.624],[[17,9,11,74,52,60,5,"DwgKDgcJEAkKEQkL"]]],["w367756490",[-79.282,400.81,-48.038,436.142],[[142,142,139,197,197,195,5,"gYF+d3d1g4OBioqIgIB+fHx6goJ/h4eEjo6L"],[159,159,156,207,207,205,0,"m5uYn5+cl5eUk5OQ"]]],["w367756510",[381.409,-683.331,407.862,-620.148],[[130,90,48,189,160,120,5,"cU4qglowck8qc08qdVEr"],[106,74,38,173,146,109,5,"akom"],[145,100,54,199,168,126,0,"hl0yh10yiV8ziV4zhlwyglkwg1oxglowhVwyhVwxgloxgVkwhVsxhFsxil8ziF0yiF4zg1sxkWQ2"]]],["w367756513",[-251.251,-545.272,-227.688,-502.409],[[29,22,8,96,85,49,5,"GhQHHRYIGRMH"],[23,18,6,87,77,44,5,"FxIG"],[32,25,9,101,90,52,0,"HhcIHRYIHRcIHhgJIBkJHhgIHxgJ"]]],["w367756515",[-23.057,389.983,16.467,415.378],[[164,166,144,210,211,198,5,"kJJ+nJ6JhIV0iox5pKaQlZeDhYZ1oKKMkJF+jpB9lJaCj5F+iYt4"]]],["w367756526",[-802.995,-2294.685,-732.135,-2191.044],[[141,95,31,196,164,99,5,"gFYcjV8fdlAaeFEaglgdg1gdglcc"],[115,78,25,179,150,90,5,"c04Z"],[158,106,35,206,173,104,0,"kmIgk2Igk2MhlWQhk2Ihl2Uhl2YimmcilmUhkWEglGMhlmQhkWIgjmAgj2AgnmojjV4fjV8fkGEgkGAglGQhjF4fmWcimGYijl8f"]]],["w367756531",[430.707,-1059.713,469.762,-1039.348],[[74,55,25,147,128,89,5,"QTAWSjcZQzIXPi4VRjQY"],[61,44,20,134,117,81,5,"PSwU"],[83,62,28,155,135,94,0,"SzgZTToaTDkaTjsaSjgZSjcZTTkaTjoaTzsbTzsaTDgaSTYZSTcZSTYYUz4cUTwb"]]],["w367758178",[-1430.782,389.468,-1343.458,424.932],[[51,45,36,124,118,106,5,"LSggMy0kKiUdLykhLScgKyYeLScfLCcf"],[41,37,29,113,108,96,5,"KSUd"],[58,52,40,131,124,112,0,"NTAlNS8lNzEmNS8kNC4kNC8kNjAlMy4jNjElOjQo"]]],["w367758191",[-325.105,438.734,-285.194,458.376],[[82,65,45,154,138,118,5,"SDknUkEtRzknSDkoUD8sTj4r"]]],["w367758217",[-196.382,497.468,-127.967,557.333],[[108,70,21,174,143,82,5,"Xj0SbEYVYj8TZ0MUZEETYT8TWzsSaUQU"],[89,57,17,159,131,74,5,"WTkR"],[121,78,23,183,151,87,0,"cEkVcEgVcUkVbUcVbUYVckoWb0gVb0cVbEYVc0oWcUkWeU4XdEsWbkcVdkwWakUUakQUa0UUbEYUbEUUckkWaEMUZ0MUZ0IUaUQUdUwW"]]],["w367763354",[249.747,1567.597,294.923,1610.723],[[125,93,49,186,163,121,5,"cVQsfV0xclUtaU4pak8pelsw"],[103,77,39,170,149,110,5,"Z00n"]]],["w367763400",[185.478,-1471.932,337.162,-1404.548],[[142,69,0,197,142,5,5,"gT8AjkUAezwAgD4AikMAfDwAcjcAdzoAdjkAh0IAfz4A"],[117,57,0,180,130,4,5,"dTkA"],[159,77,0,207,150,6,0,"mEkAj0UAkEYAmEoAm0sAkkcAlEgAlUgAlkkAk0cAl0kAkUYAlEcAmUoAjkUAkEUAkkYAn00Ai0MAjEQAjUUAjUQAmkoAlkgAmksA"]]],["w368465794",[1397.889,1575.548,1425.011,1602.641],[[133,81,13,191,153,65,5,"eEkMhVENeUoMdkgMekoM"],[109,67,10,175,140,59,5,"bUMK"],[149,91,14,201,161,69,0,"i1UNjFUNjVYNilQNilUNjlYNhVENhlINiVMNiFMNgE4MgU4MgU8MhFEMhFAMjFYNiVQNlVsO"]]],["w380991594",[-1047.226,-1292.876,-1032.564,-1276.254],[[74,40,17,147,112,74,5,"QCMPSigRQyQPQSMPRiYQRCUQ"],[61,33,14,134,102,67,5,"OB8NPSEOOh8NNx4NOyAO"]]],["w380991595",[-1026.706,-1253.416,-994.074,-1234.364],[[74,40,17,147,112,74,5,"QSMPSigRSCcRRiYQQyQPQiQPRCUQ"],[61,33,14,134,102,67,5,"Nx4NOyAOPSEOOB8NOh8N"]]],["w380991596",[-1055.953,-1335.244,-1040.067,-1317.967],[[74,40,17,147,112,74,5,"QyQPSigRQCMPRiYQRCUQ"],[61,33,14,134,102,67,5,"OB8NNx4NOyAOPSEOOh8N"]]],["w380991597",[-1065.096,-1382.925,-1001.005,-1359.874],[[74,40,17,147,112,74,5,"QSMPSigROyAOQCMPPCEOQiMPSCcRRCUQOyAN"],[61,33,14,134,102,67,5,"PSEO"]]],["w381739306",[1118.38,1846.419,1147.8,1878.751],[[6,6,7,42,41,46,5,"BgYH"],[7,6,8,45,44,49,0,"BwYHBwYIBgYHBgUH"]]],["w383078809",[-2857.221,517.759,-2843.779,550.76],[[255,130,0,255,189,4,5,"3nEA/4IA23AA"],[209,106,0,234,173,3,5,"0WoA"],[255,145,0,255,199,4,0,"84oA9IsA5YIA5oMA54MA+I0A6oUA9YsA6IQA64UA54QA7IYA7YcA8YkA7ocA+Y0A8ooA9owA94wA6YQA8IkA74gA8okA64YA8IgA6YUA7ogA/5EA"]]],["w383078842",[-2240.678,643.181,-2214.891,665.148],[[156,82,50,205,154,122,5,"iUgsnFIyiEgsgkQqg0UqfEEoiEcrfUIo"]]],["w383086174",[-5.542,-559.412,7.893,-548.058],[[55,38,18,128,109,78,5,"MCEQNyYSMiIQLiAPNCQR"],[44,31,15,117,99,71,5,"LB8P"],[62,43,21,135,115,82,0,"OSgTOigUOigTOykUOCcTOScTNiYSNiUSNyYTNyYSPisV"]]],["w383701644",[10.908,699.138,72.912,723.142],[[20,10,17,79,59,76,5,"EgkQFAoREQkPEgkP"],[15,9,14,72,53,69,5,"DwkO"],[21,11,20,83,63,80,0,"FAoTEwoSFAsTFAsUEwoTFQsU"]]],["w390005452",[380.938,408.838,424.272,432.872],[[168,125,48,212,186,120,5,"mHErqH0wkWwq"],[138,103,38,194,170,109,5,"imcm"],[188,140,54,223,196,126,0,"qn4xq38xrYEyr4IysIMzsoUzsoQzrYAyqn8xr4Myq4AxroIys4UzsIMytIY0tYc0t4g1t4k1qX4xqX4wrIAxrIAyroEysYQzqH0wvIw2"]]],["w391945073",[-168.95,-1205,-140.97,-1169.07],[[116,112,88,180,177,159,5,"amZRdHBYamdRYl9KXltHamZQXVpHbWlTaWVPZWJNYV5KaWVQYl5KYV5JaWZQY19LX1xIcW1Wa2dR"]]],["w392111137",[-32.035,-2456.035,-1.784,-2409.204],[[67,56,9,140,129,53,5,"PTMIQzgJOC8IOzEIOjEINS0HOjAIPDMINi0HQTcJ"],[55,45,7,128,118,48,5,"Ny0H"],[75,63,10,147,136,56,0,"RjsJRzwJRjoJRToJRDkJQzkJRzsJQzgJRzwKSDwKST0KRDoJSz8K"]]],["w392114489",[178.937,-1802.759,243.422,-1762.548],[[109,95,67,175,164,140,5,"ZVg+bV9DYFQ7XVE5X1M7X1M6W084XlI6Y1Y9W1A4XFA4XFA5YVQ7ZFc+WU43"],[122,106,75,184,173,147,0,"c2NGa11CbF5Cc2RHb2BEb2FEdmdJcGFFbF5Db2FFcGJFbV9Dd2dJcWJFdGVHdGRHbl9DbV5DbmBEcWJGcmNGcWNGdWZIc2RGdmZIdWVIbF1CempL"]]],["w392652978",[-429.882,-1561.782,-384.888,-1537.898],[[71,51,51,144,123,123,5,"PiwsRzMzQS4u"],[58,40,40,131,112,112,5,"Oigo"],[80,57,57,152,130,130,0,"SzU1SDMzSTQ0TDY2SjQ0SjU1SDQ0TTc3Tjc3SzY2Tjg4RjIyRzMzRzIyUDk5"]]],["w410927656",[-2.852,191.968,16.532,207.882],[[154,154,159,204,204,207,5,"gYGGmpqfh4eLhoaK"],[126,126,130,187,187,189,5,"fn6C"],[172,172,178,215,215,218,0,"mpqgn5+loKClnp6jo6OooqKoo6OplZWblpacm5ugmZmem5uhrKyympqfn5+knZ2joKCmpKSqpaWqp6etqKiunJyhoaGmoaGnnZ2inp6koqKn"]]],["w422419996",[-3919.413,1193.566,-3891.236,1219.544],[[36,30,20,106,98,79,5,"IRsSJB4UIBsS"],[29,25,15,96,89,72,5,"HRkP"],[40,34,21,112,103,83,0,"JSATJSAUJiAUJR8TKCIV"]]],["w427621073",[2018.822,2506.331,2042.899,2530.978],[[171,112,68,214,177,141,5,"lWE7q3BEmmU9m2Y+"],[141,92,56,196,162,129,5,"jVw4"],[192,126,76,225,186,148,0,"ompAp25CqW9Do2tAq3BEqG5CqG9DqG5DrXJFrnJFsXRGsHRGs3VHsnVHs3ZHtHZHtndItXdItnhIt3hJuHlJsnVGu3tKu3pKwH5M"]]],["w427850336",[-50.653,-1841.092,-6.948,-1820.128],[[149,124,63,201,185,136,5,"g203lXw/gmw3hnA5"],[122,101,51,184,169,124,5,"emUz"],[167,139,70,211,195,143,0,"ln0/moFBm4FBl30/mYBAnoNCmX9An4RDlXw/moBAnYNClXw+moBBlnw/nIJBl34/mH5AnoRCnYJCnIJCmH9Al35AnIFBk3o+lHs+knk9kXk9kno9lHw+n4VDoIVDoodEo4hEp4tG"]]],["w438437504",[66.559,-1728.211,96.231,-1651.848],[[22,18,18,85,77,77,5,"FBAQFhISFRISFRER"],[18,15,15,77,70,70,5,"Eg8P"],[25,20,20,90,81,81,0,"FxMTFxISGBMTFhISFhERGBQUGRQU"]]],["w438517191",[-282.672,-569.212,-263.157,-549.168],[[51,35,21,124,105,83,5,"LB4SMyMVLR8SLiAT"],[41,29,17,113,96,75,5,"KR0R"],[58,39,25,131,111,88,0,"NiQXNyUYNCMWNCMXNSQXNSMXNiUXNyUXOCUYOCYYOSYYOicZ"]]],["w439127211",[300.088,-506.422,319.762,-485.338],[[55,39,25,128,110,90,5,"MCIWMiMXNycZ"],[44,32,20,117,100,82,5,"LCAU"],[62,44,28,135,116,95,0,"OikaOyoaOyobOCgZOSgaOSkaPiwc"]]],["w439127212",[315.937,-465.583,335.412,-436.828],[[43,38,28,115,109,95,5,"JyIZKyYcJSEYJiEYKiUb"],[35,31,23,105,99,86,5,"Ih4WIx8X"],[49,43,32,121,115,100,0,"LykfLCcdMCofLSgdLScdLigeLikeLSgeLykeMSsg"]]],["w439975625",[1872.77,3010.88,1892.599,3034.019],[[29,7,8,97,45,50,5,"GgYHHQcIGAYH"],[25,5,7,88,40,45,5,"GQUH"],[33,7,9,102,48,53,0,"HwcIHwcJHwYIIQcJIAcJ"]]],["w439975626",[1894.408,2969.688,1928.022,2988.602],[[51,34,26,123,104,91,5,"Lh8YMyIaLB0XLB4X"],[40,28,21,112,95,83,5,"KBwV"],[57,39,29,130,110,96,0,"MyMaNSQbNCMaNCQbNiUbNCQaNSUbNiUcNyUcNyYcOCYcOScd"]]],["w443647277",[-3853.976,1270.613,-3801.903,1317.927],[[157,144,115,206,198,179,5,"joJonZBzjoNo"],[129,118,94,189,181,164,5,"gXZe"],[176,161,129,217,208,188,0,"pJZ4pZd5p5h6pph6pJZ5o5V4pZZ5o5V3p5l7ppd5p5l6n5F1oJJ1opR3opR2sKGB"]]],["w446798685",[-986.843,-949.922,-961.018,-929.138],[[45,36,3,118,106,28,5,"JR4CLSQDJx8DKSED"],[37,29,2,108,96,25,5,"JR0C"],[52,40,3,124,112,30,0,"LyQDMCUDMSUDMSYDLSMDLiMDLiQDNCgD"]]],["w447280627",[-93.372,-1034.362,-78.097,-1013.187],[[107,31,9,173,99,54,5,"YRwIax8JXhsIWhoIZh0JWRoHaB4JXRsI"],[87,25,8,158,90,49,5,"VxkI"],[119,35,10,182,104,57,0,"ciIKbyEJcyIKbCAJayAJdCIKcSEJbSAJcCEJbiAJax8JcSEKah8JZx4JaB8JaR8JdyMK"]]],["w447280628",[-89.6,-1015.642,-74.459,-992.168],[[164,128,96,210,188,165,5,"pIBgimxRkHFUkHBUjW5TiGpP"],[135,105,79,192,172,151,5,"d1xFcllDh2lPeV5HfmJKhGZNclhCc1lDel9Hd11GeF1GdFpEc1pEb1ZBblZBdVtFblVAdVtEdlxFcVhCfGBIg2ZM"]]],["w449420769",[-371.74,690.91,-354.94,707.967],[[95,81,42,164,153,114,5,"VkkmX1EqUkYk"],[78,67,34,150,140,104,5,"TkMi"],[106,91,48,173,161,120,0,"Y1UtZFYtZVYuYlQtYlUtalsw"]]],["w449631259",[-489.354,-2775.834,-456.666,-2736.636],[[97,101,92,166,169,162,5,"V1tTWFxUYWVcWFtT"],[80,83,76,152,154,148,5,"UFNM"],[109,113,103,175,178,171,0,"ZWlfZWhfZWlgZ2thZGhfZmlgaGtiZmpgbXFnZ2tiZ2phZmphY2ZdY2de"]]],["w449910748",[-1837.67,-516.07,-1807.48,-481.27],[[32,21,5,101,82,38,5,"HRMFIBUF"],[26,17,4,92,74,34,5,"GhEE"],[36,23,6,107,87,41,0,"IRUGIhUGIhYGJBcGIBUFIRUFHxQFIBQF"]]],["w454442678",[-1733.034,-984.095,-1652.206,-934.124],[[50,31,20,122,100,80,5,"LhwSMR4UKxsRMB0TLBsRKhoRLh0TLBsSMh8ULRwS"]]],["w454693283",[-1075.004,-1358.715,-1059.325,-1340.655],[[74,40,17,147,112,74,5,"QyQPSigRQSMPSCcRRCUQRiYQ"],[61,33,14,134,102,67,5,"OB8NPSEOOh8NOyAO"]]],["w455882165",[-847.362,-1171.271,-826.739,-1156.328],[[36,21,8,106,83,50,5,"HhIHJBUIIRMHHxIH"],[29,17,7,96,75,45,5,"HREH"],[40,25,9,112,88,53,0,"IxYIJBYIJhgJJRcIJBcIJhgIJxgJKBkJ"]]],["w458493525",[771.975,2388.765,786.735,2403.245],[[28,11,18,95,61,77,5,"GQoQHAsS"],[23,10,15,86,55,70,5,"FwoP"],[32,13,20,100,65,81,0,"HgwTHgwSIA0U"]]],["w459842204",[1217.443,1647.712,1257.528,1687.258],[[184,130,35,221,189,105,5,"pnYguIIjmm0doXIfm24eoXEfmWwdoHEem20dpnUg"],[207,145,39,232,199,111,0,"v4YkwIckxIklw4klxYoluYEjuoIjvoUkvYUkwYckwogkwIYkwogltH4is30itX8iuIEjt4Ejt4AjtoAitn8iuoMj"]]],["w465562760",[-136.292,-1442.342,-110.008,-1419.546],[[44,36,10,117,106,57,5,"KCAJLCQKJh8JKCEJ"],[36,29,9,107,96,51,5,"JB0J"],[51,40,11,123,112,60,0,"MSYLLiQKMScLMicLLyUKMCUKMCYKMygL"]]],["w465562763",[-146.191,-1487.261,-126.978,-1459.748],[[134,87,21,192,158,83,5,"eU8ThlcVeU4T"],[110,71,17,176,144,75,5,"bkcR"],[151,98,25,202,166,88,0,"jFsXiFgXiVkXjVsXj10Yi1oXiloXjVwXiFkXkV4Yk18YilkXjlwXk2AYiFgWl2IZ"]]],["w475493662",[-491.268,-908.088,-473.932,-891.543],[[125,93,49,186,163,121,5,"aE0pfV0xaU4pbFAqelsw"],[103,77,39,170,149,110,5,"Z00n"]]],["w475913148",[-48.052,-86.171,20.202,-58.918],[[33,18,10,102,77,56,5,"HhAJIRIKIBIKHRAJHA8IGg4I"],[37,20,10,108,81,59,0,"IRIJIhIJIBEJHxEIIxMKIhMJIxMJJBQKJRQKJBMK"]]],["w476215103",[-54.929,-1087.209,-32.781,-1037.341],[[138,74,10,194,147,58,5,"ikoKeUEJdT8IekEJdD4IbzwIcz4IeEEJeEAJ"]]],["w476215105",[176.832,-1064.278,227.078,-1041.741],[[45,22,10,118,84,55,5,"LRYKJxMJJhIIJhMIKBMJJBII"]]],["w476215106",[184.693,-1028.108,234.958,-1005.132],[[45,22,10,118,84,55,5,"LRYKJxMJJhIIJBIIJhMIKBMJ"]]],["w476215107",[192.632,-991.689,242.859,-969.422],[[25,10,1,88,58,14,5,"GQoBFwkBFgkBFAgBFQgB"],[27,11,1,93,61,15,0,"GQoBGAoBGgoB"]]],["w476467681",[195.482,-1139.058,218.248,-1089.162],[[45,22,10,118,84,55,5,"LRYKKBMJKRQJJRIIJhMIJBIIJhIIJxMJ"]]],["w476467682",[132.812,-1175.798,183.078,-1153.022],[[45,22,10,118,84,55,5,"LRYKJxMJJBIIJhIIJhMI"]]],["w476475661",[965.773,1995.652,1008.808,2038.698],[[138,74,10,194,147,58,5,"d0AJikoKcz4IeEAJdD4IdT8IeUEJekIJekEJ"]]],["w476475666",[1011.823,1949.872,1054.878,1992.918],[[138,74,10,194,147,58,5,"ikoKfkMJfUMJcz0IeEAJdD4Icz4IeEEJeUEJbzwIbzsI"]]],["w476475672",[1058.252,1903.432,1101.287,1946.468],[[138,74,10,194,147,58,5,"ikoKeUEJfUMJdD4IeEAJcz4IeEEJ"]]],["w476475677",[862.593,2096.822,905.648,2139.868],[[138,74,10,194,147,58,5,"ikoKeUEJeEAJcz4Icz0Id0AJdD4IfUMJ"]]],["w476475682",[812.152,2146.332,855.177,2189.328],[[138,74,10,194,147,58,5,"ikoKeUEJeEAJcz4IeEEJdD4I"]]],["w476475692",[1077.984,1856.954,1122.266,1898.716],[[170,99,20,213,167,79,5,"jlIRqmMUlFYRpmEUjlMRol4TlVcRm1oSj1MRmloSkFQRllgSmVkS"]]],["w476478468",[1135.411,1709.671,1177.369,1753.7],[[138,74,10,194,147,58,5,"ikoKfUMJeUEJdD4IbzsIdT8IcDwIeEEJekEJ"]]],["w476478470",[1194.783,1764.912,1237.758,1808.028],[[138,74,10,194,147,58,5,"ikoKfUMJfkMJdD4IeEEJeUEJcz4IbjsIeEAJbzsI"]]],["w476478475",[1030.691,1613.93,1072.47,1658.12],[[138,74,10,194,147,58,5,"ikoKeEAJeUEJdD4Icz4IbzsIekEJdT8IfUMJeEEJ"]]],["w476478481",[642.599,2025.109,687.851,2065.652],[[138,74,10,194,147,58,5,"ikoKekEJdT8JdT8IeUEJcDwIdD4IbjsIcz4IeEEJeEAJfUMJ"]]],["w476478484",[763.656,2169.255,807.345,2211.675],[[170,99,20,213,167,79,5,"nFsSqmMUpmEUkFQRllcSj1MRol4TlVcSj1QRilAQjlMRjlIRlFYRmlkSmVkS"]]],["w476478489",[630.267,1968.437,676.052,2008.222],[[138,74,10,194,147,58,5,"ikoKf0QJeUEJfUMJdD4IbzwIdT8IekEJdT8Jdj8JekIJ"]]],["w476478796",[541.649,1926.538,573.201,1960.401],[[138,74,10,194,147,58,5,"cz4IikoKdD4IfUMJeUEJbzsIbjsIeEEJbzwIekEJ"]]],["w476478797",[501.649,1877.369,533.42,1911.061],[[45,22,10,118,84,55,5,"KRQJLRYKJhMIJxMJJhIIJBIIKBMJ"]]],["w476478798",[583.279,1975.468,614.821,2009.332],[[138,74,10,194,147,58,5,"cz4IikoKdD4IfUMJbzsIeUEJekEJ"]]],["w476479302",[885.142,2048.982,927.699,2092.479],[[138,74,10,194,147,58,5,"fUMJikoKcz0Icz4IbzsIdD4IeUEJbzwIeEAJfkQJ"]]],["w476479303",[1096.15,1652.16,1140.68,1693.62],[[138,74,10,194,147,58,5,"fUMJeEAJikoKcz4IeEEJdD4IdT8IeUEJdT8JekEJfkMJfkQJ"]]],["w476922100",[2076.094,1763.115,2149.445,1784.826],[[118,62,38,181,135,109,5,"XzIfdj4mZzYhZDQgaDYhXjIeYDIfaDchXjEeYzQgZjYh"]]],["w476922101",[2073.214,1806.843,2146.436,1827.756],[[118,62,38,181,135,109,5,"XzIfdj4mZzYhYzQgXjIeZjYhXjEeaDchaDYhYDIf"]]],["w476926128",[2207.041,1640.04,2258.22,1694.27],[[66,49,26,139,121,91,5,"OywXQjEaOisXNScVOSsXNSgVPCwY"],[54,39,21,127,110,83,5,"NSYUMyUUMiQTNicV"],[74,55,29,146,128,96,0,"RTMbRTQbRjQbRjQcRDMbQzIaQjEaRDIbQTAaQTAZQzEaSjcd"]]],["w476926130",[2162.642,1815.601,2216.389,1867.369],[[146,65,5,199,138,40,5,"ezcEkkEFhTsFejYEiz4FdTQEfzgEgDkEfzkEdjUEgzsF"]]],["w476926131",[2071.444,1851.054,2132.116,1870.096],[[146,65,5,199,138,40,5,"fDcEjj8FgDkEij0FejYEfzkEhDsFfjgEhzwFgzsF"]]],["w476926134",[2001.79,2126.46,2052.929,2180.72],[[152,124,86,203,185,157,5,"iXBOmHxWhWxLgGhIemRFhW1Lhm1Me2RFh25MfWZGfWZHh25NfmZHjHJP"]]],["w476926135",[2050.591,2072.909,2101.61,2127.28],[[152,124,86,203,185,157,5,"inBOmHxWf2hIemRFhGxLhWxLe2RFgGhIhm1MfGVGi3FPinFO"]]],["w476926137",[1927.062,2070.212,1979.328,2123.479],[[146,65,5,199,138,40,5,"hDsFkkEFfzkEejYEiz4FgDkEdjUEhTsFdjQEejcEhjwFfTcEeDUEgToEfzgEgzsF"]]],["w476926143",[1872.602,2131.312,1925.038,2184.418],[[146,65,5,199,138,40,5,"hDsFkkEFfjgEeTYEiz4FdDQEfzkEdjQEejYEhTsFgDkEgTkEgzsF"]]],["w476926151",[1985.171,2049.181,2037.139,2102.719],[[146,65,5,199,138,40,5,"gDkEhjwFfDcEdzUEgTkEfzkEfzgEejYEezcEdjUEhTsF"]]],["w476926155",[2026.834,1988.364,2045.815,2048.916],[[146,65,5,199,138,40,5,"ejYEkkEFhDsFeTYEjj8FejcEfzkEgDkEezcEhTsFhzwFgzsF"]]],["w476926158",[1992.169,1932.909,2042.181,1988.062],[[146,65,5,199,138,40,5,"gDkEhTsFdzUEgTkEejcEfjgEeTYEfzkEjj8FfDcE"]]],["w476926159",[2030.8,1978.609,2045.811,1989.436],[[146,65,5,199,138,40,5,"ejYEgDkEjj8Fiz4FhzwF"]]],["w476926160",[2026.245,2047.844,2041.666,2059.399],[[146,65,5,199,138,40,5,"gDkEiz4FejYEhzwFgzsF"]]],["w476926161",[2100.15,2035.52,2140.97,2078.671],[[152,124,86,203,185,157,5,"e2RFmHxWhGxLemNFf2hIhW1LgGlJhWxLe2VGinFOiXBO"]]],["w476926162",[2126.264,1974.564,2144.867,2035.007],[[152,124,86,203,185,157,5,"mHxWgWlJf2hIemNFgGlJf2dIfmdHgGhIhWxLh25MlHlU"]]],["w476926164",[2080.109,1925.139,2135.621,1974.832],[[152,124,86,203,185,157,5,"mHxWi3FPhW1LgGhIe2VGe2RFhWxLhGxLeWNFemNFf2hIi3FOinFO"]]],["w476926917",[2028.045,1731.276,2047.644,1791.974],[[31,27,22,100,93,84,5,"GRYSHxsWGhcSHhoVHRkUGhcTHBkUHBgUHRoVGhYSGxgT"]]],["w476928222",[1602.268,1459.748,1655.352,1513.503],[[168,136,67,212,193,140,5,"knY6qIhDjHE4hm02jHI4mHs9h202pIVBmXw9k3c6h242"],[138,112,55,194,177,128,5,"inA3"],[188,152,75,223,203,147,0,"sI5GsY9GspBHs5BHr41Gro1Gr45GsI9Gro1FsY9HroxFrYxFvJhLt5RJ"]]],["w476928223",[1552.522,1511.151,1604.998,1564.228],[[121,88,68,183,159,141,5,"b1E+eVhEa048ZEg4Ykc3a008ak08Y0g3ak07YUc3blA+aU07"],[99,72,56,167,145,129,5,"XkQ1XEM0YUY3Y0g4"],[135,99,76,193,167,148,0,"fFtGf11IgF5Ie1pFfVtGfVxGfVxHflxHfl1HellFelpFd1dDdlZCeFhEellEh2NMdFVBdFVCeFhDd1hDf11H"]]],["w476928224",[1660.551,1398.93,1711.67,1453.2],[[125,93,49,186,163,121,5,"cVQsfV0xbVEraU4pd1gvZUsoblIrblErak8pb1MsZ00oZ00pbFAq"],[103,77,39,170,149,110,5,"XUUjYkklZ00nX0ck"]]],["w476928225",[1899.616,1347.896,1952.454,1401.884],[[62,42,23,135,114,87,5,"OScVPioXNyUUNSQUPCkWMyITNCMTOSYVNiUUOCYV"],[51,34,20,123,104,79,5,"MyIU"],[69,48,26,142,120,92,0,"PywYQS0YQi4ZQS0ZQCwYQC0YQy8ZRTAa"]]],["w476928229",[1728.457,1387.687,1776.684,1444.084],[[125,93,49,186,163,121,5,"clUtfV0xaU4pd1gvZUsoblIrelswcFMscVQsak8qZkwoc1Utb1MrZ00oc1YtdFYtbFAqaE0pdFcu"],[103,77,39,170,149,110,5,"XUUjYkklZ00nX0ckZEsm"]]],["w476929096",[1762.702,1297.602,1815.548,1350.308],[[125,93,49,186,163,121,5,"cVQsfV0xclUtblIrZUsnd1gvZUsoak8qb1MsZ00paE0pcFMselswb1Ira08qZ0woa1Aqc1YtbFEr"],[103,77,39,170,149,110,5,"XUUjZ00nYkkl"]]],["w476963216",[1689.291,1456.441,1743.429,1507.789],[[40,36,31,112,107,100,5,"Ih8aJyMeIyAbKCQfIR4ZIR0ZIx8bJCEcJCAc"],[33,30,26,102,97,91,5,"HxwYHx0ZIR4a"],[45,41,35,118,113,106,0,"KSUgKSYgKichKychKiYgKiYhKCUfKCQfLSkjLCgiJiMeJyMe"]]],["w476963823",[2301.061,1697.171,2355.049,1748.61],[[82,54,26,154,127,91,5,"SC8XUjYaQisVQiwVRS0WSzEYSDAX"],[68,43,21,141,116,83,5,"PygTQSkUQioURCsV"],[92,61,29,162,134,96,0,"VTkbVjkbVzobVzocVTgbTDIYUDUZUTYaTDMYTjQZTzQZUjYaUTYZUTUZTzUZUzcaXD0dVDgbVzkbUjcaVDgaWjsc"]]],["w476966094",[1110.847,1956.105,1154.984,1999.774],[[170,99,20,213,167,79,5,"m1oSpmEUqmMUj1MRlVcSol4TiVAQlVcRjlMRj1QRjVIRlFYRmlkSmloSilAQllcSkFQRmVkS"]]],["w476966095",[1155.756,1910.276,1199.264,1954.545],[[170,99,20,213,167,79,5,"m1oSpmEUqmMUj1MRlFYRjlMRol4TkFQRlVcSjlIRh08QiVAQlVcRmVkS"]]],["w476966096",[1035.947,2032.236,1079.873,2076.114],[[170,99,20,213,167,79,5,"llcSqmMUm1oSpmEUj1MRol4TlVcSlFYRlVYRjlMRjlIRmloSmlkSiE8QlVcRkFQRiVAQmVkS"]]],["w476973263",[1470.34,2905.48,1536.11,2962.341],[[170,99,20,213,167,79,5,"ilAQol4TkVQRqmMUlVcRpmEUkFQRlVcSlFYRlVYRiVAQnFsSjlMRj1MRiE8QmVkS"]]],["w476973264",[1537.937,2953.047,1599.984,3014.234],[[170,99,20,213,167,79,5,"kVQRol4Tl1gSqmMUm1oSj1MRi1EQllcSpmEUlVcSjlMRkFQRj1QRm1sSnFsSmVkSlFYRnVwT"]]],["w476973267",[1598.072,2997.952,1659.518,3059.708],[[133,104,35,191,171,105,5,"dVsfeV8ghWgjcFgeb1YdeF4geV4gcFcdb1cddFoeblYdgmUidFsfcFgdcVge"],[109,84,29,175,156,96,5,"alIcaFAcZU4b"],[149,116,39,201,180,111,0,"imwkimskjm4liWskjW4ljG0ljW0li2wkhWgjhmgjiWokiGokh2kji20kiGojgWUigmUihWcjhGcjkXEmhmkjgGQigWQilXQn"]]],["w476973272",[1688.325,2983.724,1768.925,3060.696],[[170,99,20,213,167,79,5,"jlIRiE8QjlMRlVcRm1oSlVcSj1MRlFYRj1QRmloSkFQRllcSmVkS"]]],["w477066847",[1912.695,2790.164,1965.295,2844.385],[[50,23,14,122,86,69,5,"LRUNMhcOKhMMLBQMKBMLMRYO"],[40,18,11,111,78,62,5,"KBIL"],[56,26,17,129,91,73,0,"NBgQNRkQNRgQMhcPMxgPMxgQMRcPNhkQNhkRNxkROBoR"]]],["w477162863",[1657.852,3050.853,1688.957,3066.928],[[170,99,20,213,167,79,5,"iVAQol4TjlMRnVwTh08QlFYRj1MRlVcRmVkS"]]],["w477168341",[-1349.142,515.828,-1324.908,533.842],[[6,17,44,43,74,117,5,"BQ8mBhEsBQ8o"],[5,14,36,38,67,107,5,"BQ4k"],[7,20,51,46,78,123,0,"BhIuBhItBhIvBxMwBxMvBhMvBxQyBxQz"]]],["w481715709",[1966.105,1795.635,2027.065,1814.426],[[31,27,22,100,93,84,5,"GhcSHhoVHRkUGRYSGxgTHRoVHBgU"]]],["w498489600",[-2590.253,457.826,-2502.946,505.264],[[118,90,73,181,160,146,5,"bFJDdlpJZEw+aFBBa1JC"],[97,74,60,166,146,133,5,"YUo8"],[132,100,82,190,168,154,0,"eVxLdllJdlpJelxMfV5NfF5NeVtLdVlJclZHcldHdVhJdlpKfV9Oel1Md1pKe11MfV9NeFtLeFtKe11Nc1dHcVZGdVhIc1dIhGRSfl9OfmBOgGFQgWJQ"]]],["w505271407",[671.548,908.757,692.393,932.262],[[164,159,147,210,207,200,5,"lJCFpJ+Tjop/j4uBioV7j4uA"],[135,130,121,192,189,183,5,"h4J5"],[184,178,165,221,218,210,0,"q6aapqGVp6KWrKebrqmcqaSYrqicqaOXrKaap6GVqKKWqaOYraebr6mdqqWZq6aZq6WZpaCUpqCVp6GWsKqesaufs62hs62gqqSYpZ+UqKOXs66hpqCUuLKl"]]],["w511118177",[142.212,-1417.608,162.798,-1381.483],[[45,22,10,118,84,55,5,"JhIILRYKJhMIJxMJJBIIKBMJ"]]],["w511118178",[131.573,-1370.017,168.047,-1349.273],[[45,22,10,118,84,55,5,"JhMILRYKKBMJJxMJJhII"]]],["w517237519",[681.816,1199.985,743.713,1307.653],[[29,30,31,97,98,99,5,"GRobHR4fFxgZGBkaGhobGBgZGxscGxwcGRkaGhscHB0e"],[25,25,25,88,89,90,5,"GRkZ"],[33,34,35,102,103,104,0,"Hx8gHyAgHyAhHh8gHR4fHR0eHR4eHh4fHh8fHB0eISIjICEi"]]],["w517237524",[683.657,933.698,725.092,1090.453],[[14,11,14,68,61,67,5,"DAoMDgsOCwkLDAkMDQoN"],[11,10,11,61,55,61,5,"CwoL"],[17,13,15,72,65,71,0,"DwwOEAwODwsNDwwNEQ0P"]]],["w517328638",[-703.087,-68.212,-680.133,-15.798],[[171,127,38,214,187,109,5,"kGsgq38mi2cflm8hlW8hj2ogiWYeimYfjmogp3wl"],[141,104,31,196,171,99,5,"jWgf"],[192,142,43,225,197,115,0,"pnslp3wlqHwmq34mqn4mtocpqH0mqX0mqn0mq38mrH8msoMorYAnroEnsIMosIIosIInsYMorH8nsoQorIAntYYproAns4Qor4EntIUotoYppnolp3slwI4r"]]],["w517328641",[-828.354,-218.455,-707.526,-144.984],[[130,72,11,189,145,60,5,"bTwJcT8KaDoJdkEKbT0JbDwJaDkJ"]]],["w525660144",[117.371,130.306,145.446,185.12],[[168,175,186,212,216,222,5,"maCqpKu1qK+6jJGbmJ6okpiikpihkZehl52njJKbk5mjoKaxmZ+phoyVjZOdjpOdnaOto6q0nqSunqSvnaSunKOtnKKtmJ+ooaiz"]]],["w525663525",[-3297.989,666.961,-3266.592,727.818],[[17,11,7,73,62,47,5,"DgkGEQsHDwoGEAoG"],[14,10,6,66,56,42,5,"DgoG"],[18,14,8,77,66,50,0,"EQ0HEQ0IEA0HEg4I"]]],["w525663526",[-3343.151,728.08,-3281.75,757.511],[[54,29,13,127,97,65,5,"LBcKNh0NLxkLMRoMLBcLLRgL"],[43,25,10,116,88,59,5,"KxkK"],[61,33,14,134,102,69,0,"OB4NNx4NNx0NOh8NOR8NOB8NPSEO"]]],["w525663527",[-3426.231,780.779,-3364.819,809.751],[[6,8,3,44,49,29,5,"BQcDBggDBgcDBQcCBQYC"],[5,6,3,39,44,26,5,"BQYD"],[7,9,4,47,52,31,0,"BggEBwgEBwkE"]]],["w537063412",[471.008,388.738,487.121,405.411],[[157,139,88,206,195,159,5,"jn5QnYtYiHhMjX1Pj35Q"],[129,114,72,189,178,145,5,"gXJI"],[176,156,99,217,205,167,0,"noxZo5FcpJFcn41aoo9bppReoY9bppNepJJcn41ZoI1ap5ReoI5apZJdopBbo5BcpJJdoY5appNdsJxj"]]],["w560455811",[1933.366,2261.886,1971.423,2299.154],[[139,121,66,195,183,139,5,"fW08i3lCfm48fm08fW07"],[114,99,54,178,167,127,5,"cmM2"],[156,135,74,205,193,146,0,"kX5Fkn5FkX1FlIBGk4BGk39GkH1FkH1Ekn9Fk39FnIdK"]]],["w560455812",[1937.766,2222.485,1955.264,2240.144],[[161,118,36,208,181,106,5,"kmshoXYkk2wh"],[132,97,29,190,166,96,5,"hGEd"],[180,132,40,219,190,112,0,"pnolp3olp3slqn0mqHslq30mqnwmtIQo"]]],["w560465596",[-687.717,-208.345,-568.195,-172.755],[[133,116,80,191,180,152,5,"b2BChXRQdGVGbmBCb2FDa11AdGVFdWZGa15BbF5BcGJEdmdHcWJEbV9BcGFDcGJDeGlIgnFO"]]],["w560465598",[-666.373,-132.327,-603.075,-90.908],[[133,116,80,191,180,152,5,"dGVGhXRQc2RFb2BDb2FDc2VFeGlIa11AalxAal1AdWZGbmBCgnFO"]]],["w560467973",[291.313,-1011.512,310.706,-992.32],[[112,92,45,177,162,118,5,"Xk0mcFwtYVAnXU0lWUkkYlAnYlEn"],[92,76,37,162,148,108,5,"XEwl"],[126,103,52,186,171,124,0,"fmc0"]]],["w560467979",[35.538,-1881.062,51.902,-1856.888],[[39,32,39,110,101,110,5,"Ix0jJyAnIRshIhwi"],[32,26,32,100,92,100,5,"IBog"],[44,36,44,116,107,116,0,"KiIqKSEpKSIpKiMqKCEoKCAoKyMrJh8mJyAnLCQs"]]],["w560472200",[-2487.245,473.719,-2438.069,537.804],[[139,111,46,195,176,119,5,"eWEoi28ueWAofWQpeGAofmUqemEof2Uq"],[114,91,38,178,161,108,5,"clsm"],[156,124,53,205,185,125,0,"jHAwjXAwj3IxjnEwkHIxlnczlngzmHk0kXQxknQylHUykHMxlHYyk3Uyj3Ewj3Exl3gzknQxkXMxjG8wnHw1lXYzlXczjG8v"]]],["w560493562",[-3925.898,1321.032,-3829.942,1417.618],[[66,34,9,139,104,53,5,"PB8IQiIJNxwINx0IOx8IOB0I"],[54,28,7,127,95,48,5,"NhwH"],[74,39,10,146,110,56,0,"RCQJRSQJRiUJQyMJRiUKRSUJQiMJSicK"]]],["w563782969",[-1045.402,-818.242,-1018.328,-789.488],[[14,7,4,69,46,34,5,"DAYDDgcEDQYE"],[17,8,5,73,49,36,0,"DwcFEAcFEAgFDwcEDgcEEQgF"]]],["w564433610",[624.08,1090.098,672.452,1211.96],[[100,82,78,168,154,150,5,"W0tHZFJOWEhEUUI/UEI/V0hEV0dEUEI+U0RBVEVBVEVCYlBM"],[82,68,64,154,141,137,5,"UkRA"],[112,92,87,177,162,158,0,"Z1VQaFVRaldSaFVQaldTYVBMYlBMYlFMZFJNZFJOY1JNaFZRaVZRY1FNZVNPZlRPZlNPZVNOZ1RQYVBLa1hTbFhUbVpVbVlVaVZScFxX"]]],["w571425912",[3.034,-2320.186,20.857,-2301.684],[[173,108,36,215,174,107,5,"nWIhrWwknmMhlV0f"],[142,89,30,197,159,97,5,"jlke"],[194,121,41,226,183,113,0,"s3AmtHAmt3Ins28msm8muHMntXEmtnEmrm0lr20luHIntnInsW4lsG4ltHEmwnkp"]]],["w622033362",[2101.103,1423.442,2121.207,1443.418],[[149,114,86,201,178,157,5,"h2dOlXJWh2hOhmdN"],[122,93,71,184,163,143,5,"el1H"],[167,127,96,211,187,165,0,"m3ZZnHdannhbn3lbnHZanHZZnXdamnVZp39g"]]],["w640336045",[-397.652,-1208.592,-363.748,-1102.518],[[40,29,29,112,97,97,5,"IxkZKB0dIhgYJRsbIRgYIBcXJBoaIhkZIxoaJxwcJhwc"],[33,25,25,102,88,88,5,"IRkZ"],[45,33,33,118,102,102,0,"KR4eKh4eKB4eKh8fKx8fKB0dLCAgJx0dJxwcLSEh"]]],["w642082405",[-1737.732,617.439,-1703.148,651.512],[[7,8,11,47,50,62,5,"BwgLBgcJ"],[8,9,14,50,53,66,0,"BwgNCAkNCAgNCAkO"]]],["w644681818",[-2606.183,300.608,-2563.408,338.753],[[88,51,6,159,123,42,5,"Ty4FWDMGUC4F"],[72,40,5,145,112,38,5,"SCgF"],[99,57,7,167,130,45,0,"XDUHXTUHXjYHXTYHXDUGYzkH"]]],["w645979026",[-1053.208,-1267.807,-1033.473,-1248.872],[[151,96,26,202,165,91,5,"l2Aag1MXhVQXiVcYglMW"],[169,107,29,212,174,96,0,"mGAanGMbnWMbmGEam2IboGUbl2AamWEan2UboWYcmmEanWQbnGIbnmQbn2Qb"]]],["w648803514",[217.978,-1046.613,230.213,-1034.838],[[43,30,17,115,98,76,5,"JxsPKx4RJhoP"],[35,25,14,105,89,69,5,"IxkO"],[49,34,20,121,103,80,0,"LB4SLB8SLR8SLSATLiATLR8TLyATMSIU"]]],["w691235404",[390.407,-1354.175,419.464,-1324.906],[[69,36,10,142,107,58,5,"PyEJRSQKPiEJ"],[57,30,9,130,97,52,5,"OR4J"],[77,41,11,150,113,61,0,"RyYKSCYKSScKTSkL"]]],["w701851848",[-313.293,789.568,-293.672,809.103],[[87,55,36,158,128,107,5,"Si4eVzckTzIhSS4eTDAfVTYj"],[71,44,30,144,117,97,5,"Rywe"],[98,62,41,166,135,113,0,"VzclWjkmWzomWDglXTsnWjklXDsnWzkmXDonXDomVTYkVjYkVzckVTYjYj4pYDwo"]]],["w705495004",[-3725.433,955.356,-3678.267,996.143],[[42,37,32,114,108,101,5,"JiEdKiUgJiIdIx8bJSEcJSAcJB8bJyId"],[34,30,26,104,98,92,5,"Ih4a"],[48,42,36,120,114,107,0,"LCchLSchLSciLSgiLigiLCYhMCok"]]],["w708461967",[1292.653,818.863,1395.247,891.038],[[21,20,25,82,79,88,5,"ExIXFRQZEhEVEhIW"],[17,15,20,74,72,80,5,"EQ8U"],[23,21,27,87,83,93,0,"FRMZFhQZFhQaFRQZFBMYFRMYFBIXExIXFBIYFxUb"]]],["w709195041",[-2284.439,49.784,-2263.543,73.039],[[44,17,1,117,75,9,5,"KA8BLBEBJQ4BIw4BJg8B"],[36,14,1,107,68,7,5,"JA4B"],[51,20,1,123,79,10,0,"LxMBMBMBLhIBLxIBLBEBLRIBMRMBMhMBMhQBLREBMxQB"]]],["w711079127",[-13.711,480.419,12.622,545.662],[[141,116,79,196,180,151,5,"emVFjXRPdmFCe2VFemVE"],[115,95,65,179,165,138,5,"c19B"],[158,130,88,206,189,159,0,"k3lSlHpSlntTlXtTj3ZQkHdQkXhRkXdRjnVPknhRlnxUlHlSj3VPkHZQnoJYknlSknhSlHpTlXpT"]]],["w711085856",[-464.009,-2797.399,-443.901,-2775.871],[[97,74,36,166,147,107,5,"V0MgYUokWEMgWEMh"],[80,61,30,152,134,97,5,"UD0e"],[109,83,41,175,155,113,0,"Zk4mZk4nZ08nZk0mZ04naE8nZU0mYkslY0slZEwmbVMp"]]],["w713322384",[-7.145,-2347.725,13.015,-2322.595],[[116,73,28,180,146,94,5,"aUIZdEkcakIZ"],[95,60,22,165,133,85,5,"XzwW"],[130,82,31,189,154,99,0,"eUwdek0deU0de04de00deEwddUocdEkcd0sceEsdfE4dglIffE4efU8eflAef1Aedkoc"]]],["w715394223",[79.318,-2001.862,102.462,-1974.007],[[103,80,58,170,152,131,5,"WkYzZ1A6U0AvXkk1WkYyXUg0VkMx"],[84,66,46,155,139,119,5,"VEIu"],[115,90,65,179,160,138,0,"Z1E6a1M8a1Q9aFE7alM8bVU9aVI8bVY+c1pBa1Q8aVM8Z1A6bFU9aVI7aFI7bFQ9bVU+"]]],["w719435180",[-946.803,-1042.363,-926.977,-1006.857],[[66,44,9,139,116,52,5,"OSYIQiwJPCgI"],[54,36,7,127,106,47,5,"NiQH"],[74,50,10,146,122,55,0,"Qy0JQy4JRC4JRS8JRi8JRS4JQi0JRjAKRzAKSDEKSjIK"]]],["w727071832",[-289.485,-344.815,-259.985,-267.765],[[133,116,80,191,180,152,5,"cGJDcWJEb2FDcGFDeWpJdGVGa11Aa15AdWZGal1AdGVFalxAa15BbF5BgnFOeWlJfm5M"]]],["w727071833",[-311.595,-270.725,-259.175,-245.065],[[133,116,80,191,180,152,5,"dGVGeWpJbF5Ba15Ba11Aal1AcWJEdWZGbF9Ba15AgnFO"]]],["w729667904",[-2689.504,465.875,-2643.595,493.124],[[161,108,28,208,174,94,5,"kmIZoWwck2Mak2IZ"],[132,89,22,190,159,85,5,"hFkW"],[180,121,31,219,183,99,0,"p3AdqHEdqXEdqnIdqnMdo20cpG4cpm8dpW8cpnAdrXQerHQer3Yeq3MdsHYep3Edo24com0coWwcoGwcqXIdtHkf"]]],["w742629670",[-3854.312,1176.247,-3842.688,1187.643],[[27,27,17,93,93,74,5,"FxcOGxsRGBgP"],[22,22,14,85,85,67,5,"FhYO"],[30,30,20,98,98,78,0,"GhoRGhoSGxsSHR0THBwTHh4U"]]],["w746381778",[-2336.03,639.93,-2252.341,654.629],[[156,82,50,205,154,122,5,"nFIyiUgsg0Uq"]]],["w746381779",[-2354.491,639.56,-2335.53,734.901],[[45,21,14,118,83,66,5,"JhIMLRUOJxIMKRMN"],[37,17,10,108,75,60,5,"JREK"],[52,25,15,124,88,70,0,"MBcOMRgOMRcOLxYNLxcOMhgOMxgPLhYNLRYNNBkP"]]],["w761702397",[-40.766,-2101.236,-17.365,-2080.444],[[15,14,17,70,68,76,5,"Dg0PDw4RDQwODQwPDAwODg0Q"]]],["w787965984",[-319.402,-1999.922,-294.018,-1983.698],[[32,23,10,101,87,55,5,"HBQJHRUJIBcK"],[26,20,8,92,79,50,5,"GhQI"],[36,26,10,107,92,58,0,"IRgJIhgJIhkJIBcJIhkKIxkKIRcJJBoK"]]],["w878240913",[1207.05,1636.669,1220.01,1651.37],[[35,22,10,105,85,56,5,"IBQJIxYKHxQJ"],[29,18,8,96,77,50,5,"HRII"],[39,25,10,111,90,59,0,"JBcJJRgJJRgKJRcJJxkK"]]],["w878904122",[470.487,-1270.114,544.292,-1226.626],[[23,22,22,87,84,84,5,"FRQUFxYWExMTFBMTExIS"],[20,18,18,79,76,76,5,"FBIS"],[26,25,25,92,89,89,0,"GBcXGRgYGBgYGhkZFxYWFxcX"]]],["w879565451",[-1035.752,-784.582,-1015.408,-747.488],[[34,29,34,104,96,104,5,"HhkeIh0iHBgcHxofHRgd"],[28,23,28,95,87,95,5,"HBcc"],[39,32,39,110,101,110,0,"JB4kJR4lIx0jJB0kJyAnJR8lJh8m"]]],["w881534914",[-44.17,1212.39,-23.49,1231.49],[[133,58,17,191,131,75,5,"eDUPhToReDQPeTUP"],[109,46,14,175,119,68,5,"bS4O"],[149,65,20,201,138,79,0,"ijwTiz0TjT0TizwTjT4Tjj4TijwSjD0TiTwSlUEU"]]],["w882743311",[1723.771,3087.681,1770.658,3137.75],[[54,37,31,127,108,99,5,"MSIcNiUfLyAbMSEc"],[43,30,25,116,98,90,5,"Kx4Z"],[61,42,35,134,114,104,0,"OCcgOighOScgOSchNiUfNSUfNyYgPSoj"]]],["w882786870",[30.098,-1859.542,54.558,-1836.268],[[133,56,17,191,129,74,5,"bi4OhTgRczEPdDEPgjcRcC8Oay0OeDMP"],[109,45,14,175,118,67,5,"bS0O"],[149,63,20,201,136,78,0,"izsTjDsThzkSiDoSjTwTiToSiDkSjjwTijoTijsThjkSjTsTgjcRgzcSgzgShTgSgjcShDgSlT8UkT0U"]]],["w883665990",[37.27,-2265.81,73.93,-2241.97],[[109,55,25,175,128,88,5,"YTEWbTcZXzAWYzIXXjAWZTMX"],[90,44,20,160,117,80,5,"WiwU"],[122,62,27,184,135,93,0,"bzgZbzkZczoZbzgYdDsacTkZcToZczsaczsZcjoZbjgYcDkZbTgYbTcYbDcYazcYej4bazYY"]]],["w883678200",[-797.243,-51.552,-785.198,-43.428],[[25,20,18,89,81,78,5,"FREPGBQSFhEQGRQSFxIQ"],[20,17,15,81,73,71,5,"FBEP"],[28,22,21,94,86,82,0,"GRMSGRMTGRQTGhQTGhUUGxUUGhQUHBYV"]]],["w884019463",[-505.069,643.83,-491.6,656.549],[[8,9,4,50,52,34,5,"BwgDCAkEBwgE"],[7,7,3,45,47,30,5,"BwcD"],[9,10,5,53,55,36,0,"CAkECAkFCQoFCQkFBwgE"]]],["w884277119",[-330.24,695.1,-252.331,761.681],[[50,31,20,122,100,80,5,"Lh0SLRwSMh8UKhoRLBsRLhwSLBsSMR4UKxoR"]]],["w884285545",[-1037.982,-1210.002,-994.348,-1129.058],[[127,81,22,187,153,84,5,"cUgUf1EWbEUTdUsUc0kUaUMSfE8Vb0cTZkESakQScEcTZ0ISa0QTakMSbkYTa0QSdEoU"],[104,67,18,171,140,76,5,"aEMS"],[142,91,25,197,161,89,0,"glMXglQXg1QXhlYYh1YYgVMXhVYXflAWflEWf1EWjlsZhVUXhFQXhFUXgFIXf1IWgFIWiFcYilgYilkYgVIX"]]],["w884285549",[-1142.77,-1747.282,-1114.257,-1687.578],[[127,115,84,187,179,155,5,"f3NUcWZKcGVKa2FHdGlNZ11EdGlMb2RJc2hMbmRJfHBSamBGc2lMZlxDbGJHcGZKdWpN"],[142,129,94,197,188,163,0,"gnZWg3dXg3dWhnpZhnlZh3tZfnNUf3NUf3RUgHRVhHhXgHRUgHVVgXVVhHhYhXlYiHxagXVWiXxbin5cin5bhXhYgXZWgndWh3taiHtain1bfnJThnlYh3pZjoFe"]]],["w884285553",[-1185.452,-1625.572,-1156.308,-1562.513],[[255,173,65,255,215,138,5,"15I3/61B4Jg53pc51ZA23ZY435c504825pw73pY5zYs06J071ZE2zIs0+ak/8qQ+"],[209,142,53,234,197,126,5,"0Y41"],[255,194,73,255,226,145,0,"67ND7LNE7LRE5q9C5K5B8bdF6rJD6bJD8LdF67JD7LND5a9C5a5C5a5B569C8rhF7bRE7rVE6LBC77ZE8bhF57BC6LFD9LpG6bFD9btG+L1H77VE7bVE+b1H87lG9LlG1KI93ag/3qlA1qM936pA46xB4qxB3Kg/3qk//8JJ"]]],["w884285565",[-1231.525,-1389.005,-1188.525,-1318.085],[[36,32,13,107,101,65,5,"HxsLJCANIBwMIx8NIR0MIBwLHhsLHxwLIR4M"],[30,26,10,97,92,59,5,"HhoK"],[41,36,14,113,107,69,0,"JSENJiENJyINJSANJSAMJiINJCAMIx4MIx8MKSQOKCMO"]]],["w884728863",[-93.572,-1238.281,-74.978,-1202.728],[[52,22,1,125,85,14,5,"LhMBNBYBLxQB"],[42,18,1,114,77,12,5,"KhIB"],[59,25,1,132,90,15,0,"NhcBNxcBOBgBNRYBNRcBNxgBORgBOhgBNBYBOxkB"]]],["w884815540",[14.895,-1975.056,45.766,-1884.525],[[15,14,17,70,68,76,5,"DQwPDw4RDg0QDAsODQwODg0P"]]],["w884815547",[-11.265,-2100.415,25.845,-1983.705],[[15,14,17,70,68,76,5,"DAwODg0QDQwPDw4RDQwODAsODg0P"]]],["w885575832",[-4392.991,1568.149,-4370.209,1589.421],[[128,74,20,188,147,80,5,"dEMSgEoU"],[105,61,17,172,134,73,5,"aT0R"],[144,83,22,198,155,85,0,"hk0Uhk0ViE8ViE4VhU0Uh04ViU8VilAVjFEVkFMW"]]],["w886390610",[94.825,-533.242,150.092,-449.952],[[72,49,23,145,121,86,5,"QSwVSDEXQi0VOicSOigTQS0VOScS"],[59,39,18,132,110,78,5,"OycS"],[81,55,26,153,128,91,0,"SzMYTDQZSTIXSTIYTDQYTTQZSjMYSDEXSTEXSjIYRzAXRzEXRjAXRC4WRjAWRS8WRi8WTjUZTzUZTDMYTzYZUTcaTTUZ"]]],["w886392312",[508.789,14.869,514.602,29.942],[[58,29,4,131,97,34,5,"NBoEOh0ENRoEMRgDMBgD"],[65,33,5,138,102,36,0,"PiAFOx4FPyAFPR8FPB4FPh8FPB8FOh4EOR0EOh0EQSEF"]]],["w886725955",[466.158,1844.917,484.453,1863.443],[[161,151,121,208,202,183,5,"jINpoZd5kYhtgXlh"],[132,123,99,190,185,167,5,"hHtj"],[180,169,135,219,212,193,0,"qJ5+qZ5+qZ9/q6CAqqCAq6GAp51+qJ1+qZ5/pJp7pZp7o5l7ppx8ppt8n5V3npV3n5Z3oJZ4oZd5oZd4npR2oJd4p5x9oph6nZR2nZN2npR3tKmH"]]],["w890908558",[-34.87,-2230.571,-19.199,-2213.279],[[25,3,3,88,30,26,5,"FgMDGQMDFQIC"],[20,3,2,80,27,23,5,"FAMC"],[27,4,3,93,32,28,0,"GQQDGAQDGgQDFwMDGAMDGwQD"]]],["w890908559",[-31.34,-2216.67,-15.91,-2200.78],[[17,17,20,76,76,81,5,"Dw8REREUDw8S"],[14,14,17,69,69,73,5,"Dg4R"],[20,20,22,80,80,86,0,"ExMUEhIUExMVEhITERETFBQW"]]],["w891424503",[1956.692,2217.002,2027.728,2271.169],[[68,49,29,141,121,97,5,"Pi0bRDEdPy0bPSwaPiwa"],[56,39,25,129,110,88,5,"NyYYOCcZ"],[76,55,33,148,128,102,0,"RjMfRzMfSDQfRjMeRTIeRjIeRzQfQS8cQzEdQzAdTDchSjYg"]]],["w964593698",[-4797.62,-1711.321,-4779.359,-1693.329],[[125,93,49,186,163,121,5,"cVQsfV0xclUtelsw"],[103,77,39,170,149,110,5,"Z00n"]]],["w966721415",[-35.593,-753.193,-19.627,-731.417],[[39,32,15,110,101,71,5,"IhwNJyAPIx0O"],[32,26,13,100,92,64,5,"IBoN"],[44,36,17,116,107,75,0,"KSEQKCAPKCEPKSIQKiIQKCEQLCQRJyAPJh8PKyMR"]]],["w966724444",[97.673,-1360.147,109.286,-1344.973],[[45,22,10,118,84,55,5,"LRYKJhIIJxMJ"]]],["w966774305",[-355.411,-932.331,-342.509,-910.009],[[101,67,17,169,140,72,5,"WDoPZUMRWz0PWzwPVDgO"],[83,55,14,154,128,65,5,"UzcO"],[113,75,18,178,147,76,0,"aUYRZkQQZ0QQakYRa0cRaEURaUURY0IQZEIQZUMQcUsS"]]],["w966800251",[-1002.218,-1663.838,-978.252,-1639.622],[[128,111,59,188,176,132,5,"c2Q1gG87b2AzdGQ1"],[105,91,48,172,161,120,5,"aVsw"],[144,124,66,198,185,139,0,"h3Q+inc/i3hAh3U+iHY/jHlAiHU/iHU+iXY/hnM9kHxChnQ+g3E8hHE8hXI9hHI9hHI8gnA8g3A8hXM9"]]],["w966821209",[-17.312,-2152.363,-.077,-2136.938],[[20,20,5,81,81,40,5,"FBQFEhIF"],[22,22,6,86,86,43,0,"FBQFExMFFBQGFRUGFhYG"]]],["w966821259",[-82.671,-2263.411,-60.139,-2238.248],[[14,14,11,66,67,61,5,"DAwKDAwJDg4LDQ0KCwsJ"],[10,11,10,60,61,55,5,"CgsK"],[15,15,13,70,71,65,0,"DQ0LDQ0MDg4MDw8N"]]],["w969460131",[-2071.465,-195.396,-2047.995,-170.865],[[147,138,93,200,194,163,5,"gHhRk4pde3ROhXxUhX1U"],[121,113,77,183,177,149,5,"eXFN"],[165,154,105,210,204,172,0,"lYtfkIdckYhcloxfmI5gk4lel41gk4ldkYdckYhdmI5hkIZcnZJkmY9impBinJJjmo9im5Bim5FjnJJkn5RlnpRloZZmmY9hnJFjpZpp"]]],["w970338557",[-2117.575,-281.655,-2068.635,-242.584],[[51,39,13,124,110,63,5,"LiMMMycNKyELMiYN"],[41,32,10,113,100,57,5,"KSAK"],[58,44,14,131,116,67,0,"NikNNyoNOiwONSkNNykNNSgNNCcNNCgNOSsO"]]],["w970338559",[-2130.615,-215.236,-2109.874,-194.854],[[151,112,53,202,177,126,5,"iGUwl3A1f14s"],[123,92,43,185,162,115,5,"e1wr"],[169,126,60,212,186,133,0,"nnY4n3c4oHc5n3c5n3Y4oXg5nXU4nnU4lG40lG41lW81l3A2l3E2lnA1l3A1lG81mXI2mnM3nHQ3m3Q3qX48"]]],["w981342011",[55.338,938.648,74.042,954.722],[[86,96,97,157,165,166,5,"SlNUVmBhS1RUTldYTVZX"],[71,79,80,143,151,152,5,"R09Q"],[96,107,109,165,174,175,0,"WWRmWWNlWmRmW2VnVmBiV2FjWGJkW2ZoV2FiWWRlWGNkWmVmWGJjYGtt"]]],["w982300786",[-308.525,-2806.345,-291.395,-2790.125],[[80,63,63,152,136,136,5,"SDk5UD8/QzU1RTc3"],[66,51,51,139,124,124,5,"QjMz"],[90,70,70,160,143,143,0,"VEJCVUJCVEFBUkBAU0FBU0BAUT8/VkNDTj09Tz09UD4+Tz4+WEREWkZG"]]]];var Nl=new Map;for(let[i,[e,t,n,s],r]of cf)for(let a=Math.floor((e-.08)/250);a<=Math.floor((n+.08)/250);a++)for(let o=Math.floor((t-.08)/250);o<=Math.floor((s+.08)/250);o++){let h=function(u,f,d,g,b,m,p){let v=p<<24|u<<16|f<<8|d;l.has(v)||l.set(v,[]),l.get(v).push({id:i,x:e-.08,z:t-.08,u:n+.08,v:s+.08,R:g,G:b,B:m})},c=a+"_"+o;Nl.has(c)||Nl.set(c,new Map);let l=Nl.get(c);for(let[u,f,d,g,b,m,p,v]of r){if(!v){h(u,f,d,g,b,m,p);continue}let A=atob(v),S=u*u+f*f+d*d;for(let M=0;M<A.length;M+=3){let w=A.charCodeAt(M),x=A.charCodeAt(M+1),T=A.charCodeAt(M+2),I=(w*u+x*f+T*d)/S,R=L=>Math.min(255,Math.round(L*I));h(w,x,T,R(g),R(b),R(m),p)}}}var zi={x:-1388.682,z:-886.925,h:Math.PI/2+167.32*Math.PI/180},lf=Math.cos(167.32*Math.PI/180),hf=Math.sin(167.32*Math.PI/180);function uf(i,e){return[zi.x+lf*i-hf*e,zi.z+hf*i+lf*e]}var d7=uf(-4.61,-6.87),p7=uf(-4.61,.3);var j4=new Float64Array(1),x7=new Int32Array(j4.buffer);function kl(i,e){if(e===ul)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===cr||e===ca){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===cr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function ff(i){let e=new Map,t=new Map,n=i.clone();return df(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function df(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)df(i.children[n],e.children[n],t)}var U1=class extends Jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Wl(t)}),this.register(function(t){return new ql(t)}),this.register(function(t){return new Xl(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new Kl(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new Hl(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new jl(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new Gl(t)}),this.register(function(t){return new F1(t,We.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new F1(t,We.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new sh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=yi.extractUrlBase(e);a=yi.resolveURL(l,this.path)}else a=yi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new er(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===bf){try{a[We.KHR_BINARY_GLTF]=new rh(e)}catch(u){s&&s(u);return}r=JSON.parse(a[We.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new fh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case We.KHR_MATERIALS_UNLIT:a[u]=new Vl;break;case We.KHR_DRACO_MESH_COMPRESSION:a[u]=new ah(r,this.dracoLoader);break;case We.KHR_TEXTURE_TRANSFORM:a[u]=new oh;break;case We.KHR_MESH_QUANTIZATION:a[u]=new ch;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Y4(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function _t(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var We={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gl=class{constructor(e){this.parser=e,this.name=We.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Me(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Zt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ni(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Kr(h),l.distance=u;break;case"spot":l=new Jr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ti(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Vl=class{constructor(){this.name=We.KHR_MATERIALS_UNLIT}getMaterialType(){return Lt}extendParams(e,t,n){let s=[];e.color=new Me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Zt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,vt))}return Promise.all(s)}},Hl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=_t(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Wl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return _t(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ae(r,r)}return Promise.all(s)}},ql=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return _t(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Xl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_DISPERSION}getMaterialType(e){return _t(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=_t(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},jl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return _t(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Yl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SHEEN}getMaterialType(e){return _t(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Zt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,vt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Jl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return _t(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Kl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_VOLUME}getMaterialType(e){return _t(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(r[0],r[1],r[2],Zt),Promise.all(s)}},Zl=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IOR}getMaterialType(e){return _t(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=_t(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ql=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SPECULAR}getMaterialType(e){return _t(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(r[0],r[1],r[2],Zt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,vt)),Promise.all(s)}},$l=class{constructor(e){this.parser=e,this.name=We.EXT_MATERIALS_BUMP}getMaterialType(e){return _t(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},eh=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return _t(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},th=class{constructor(e){this.parser=e,this.name=We.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},nh=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},ih=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},F1=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},sh=class{constructor(e){this.name=We.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==An.TRIANGLES&&l.mode!==An.TRIANGLE_STRIP&&l.mode!==An.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let b=new De,m=new F,p=new rn,v=new F(1,1,1),A=new Qs(g.geometry,g.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&v.fromBufferAttribute(c.SCALE,M),A.setMatrixAt(M,b.compose(m,p,v));let S=null;for(let M in c)if(M==="_COLOR_0"){let w=c[M];A.instanceColor=new ui(w.array,w.itemSize,w.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(S===null){let x=A.geometry;S=new it,S.name=x.name;for(let T in x.attributes)S.setAttribute(T,x.attributes[T]);for(let T in x.morphAttributes)S.morphAttributes[T]=x.morphAttributes[T];x.index!==null&&S.setIndex(x.index),S.morphTargetsRelative=x.morphTargetsRelative;for(let T of x.groups)S.addGroup(T.start,T.count,T.materialIndex);x.boundingBox!==null&&(S.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(S.boundingSphere=x.boundingSphere.clone()),S.drawRange.start=x.drawRange.start,S.drawRange.count=x.drawRange.count,S.userData=Object.assign({},x.userData),A.geometry=S}let w=c[M];S.setAttribute(M,new ui(w.array,w.itemSize,w.normalized))}yt.prototype.copy.call(A,g),this.parser.assignFinalMaterial(A),d.push(A)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},bf="glTF",pa=12,pf={JSON:1313821514,BIN:5130562},rh=class{constructor(e){this.name=We.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,pa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-pa,r=new DataView(e,pa),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===pf.JSON){let l=new Uint8Array(e,pa+a,o);this.content=n.decode(l)}else if(c===pf.BIN){let l=pa+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ah=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=We.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=hh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=hh[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=fr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let b=d.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}u(d)},o,l,Zt,f)})})}},oh=class{constructor(){this.name=We.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ch=class{constructor(){this.name=We.KHR_MESH_QUANTIZATION}},N1=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,b=g-l,m=-2*d+3*f,p=d-f,v=1-m,A=p-f+u;for(let S=0;S!==o;S++){let M=a[b+S+o],w=a[b+S+c]*h,x=a[g+S+o],T=a[g+S]*h;r[S]=v*M+A*w+m*x+p*T}return r}},J4=new rn,lh=class extends N1{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return J4.fromArray(r).normalize().toArray(r),r}},An={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},mf={9728:lt,9729:ft,9984:ar,9985:zo,9986:ta,9987:cn},gf={33071:pn,33648:zs,10497:Kt},Bl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},K4={CUBICSPLINE:void 0,LINEAR:$i,STEP:Qi},Ol={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Z4(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Sn})),i.DefaultMaterial}function ms(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ti(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Q4(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function $4(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function e5(i){let e,t=i.extensions&&i.extensions[We.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zl(t.attributes):e=i.indices+":"+zl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+zl(i.targets[n]);return e}function zl(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function uh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function t5(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var n5=new De,fh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Y4,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new gn(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Zr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new er(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ms(r,o,s),ti(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[We.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(yi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Bl[s.type],o=fr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new et(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Bl[s.type],l=fr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(d&&d!==u){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,A=t.cache.get(v);A||(b=new l(o,p*d,s.count*d/h),A=new ts(b,d/h),t.cache.add(v,A)),m=new Pi(A,c,f%d/h,g)}else o===null?b=new l(s.count*c):b=new l(o,f,s.count*c),m=new et(b,c,g);if(s.sparse!==void 0){let p=Bl.SCALAR,v=fr[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,M=new v(a[1],A,s.sparse.count*p),w=new l(a[2],S,s.sparse.count*c);o!==null&&(m=new et(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,T=M.length;x<T;x++){let I=M[x];if(m.setX(I,w[x*c]),c>=2&&m.setY(I,w[x*c+1]),c>=3&&m.setZ(I,w[x*c+2]),c>=4&&m.setW(I,w[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=mf[f.magFilter]||ft,h.minFilter=mf[f.minFilter]||cn,h.wrapS=gf[f.wrapS]||Kt,h.wrapT=gf[f.wrapT]||Kt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==lt&&h.minFilter!==ft,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(d,g){let b=d;t.isImageBitmapLoader===!0&&(b=function(m){let p=new Ct(m);p.needsUpdate=!0,d(p)}),t.load(yi.resolveURL(f,r.path),b,void 0,g)})})}let u=h.then(function(f){return l===!0&&o.revokeObjectURL(c),ti(f,a),f.userData.mimeType=a.mimeType||t5(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[We.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[We.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[We.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new fi,$t.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new $s,$t.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Nt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[We.KHR_MATERIALS_UNLIT]){let u=s[We.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Zt),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,vt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ht);let h=r.alphaMode||Ol.OPAQUE;if(h===Ol.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ol.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Lt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ae(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Lt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Lt){let u=r.emissiveFactor;o.emissive=new Me().setRGB(u[0],u[1],u[2],Zt)}return r.emissiveTexture!==void 0&&a!==Lt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,vt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ti(u,r),t.associations.set(u,{materials:e}),r.extensions&&ms(s,u,r),u})}createUniqueName(e){let t=at.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[We.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return xf(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=e5(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[We.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=xf(new it,l,t),l.mode===An.TRIANGLE_STRIP?f=f.then(d=>kl(d,ca)):l.mode===An.TRIANGLE_FAN&&(f=f.then(d=>kl(d,cr))),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Z4(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let b=h[d],m=a[d],p,v=l[d];if(m.mode===An.TRIANGLES||m.mode===An.TRIANGLE_STRIP||m.mode===An.TRIANGLE_FAN||m.mode===void 0){let A=r.isSkinnedMesh===!0,S=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");A&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=A&&S?new is(b,v):new ot(b,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===An.LINES)p=new Br(b,v);else if(m.mode===An.LINE_STRIP)p=new rs(b,v);else if(m.mode===An.LINE_LOOP)p=new Or(b,v);else if(m.mode===An.POINTS)p=new Ui(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&$4(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ti(p,r),m.extensions&&ms(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&ms(s,u[0],r),u[0];let f=new bt;r.extensions&&ms(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new St(T1.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new cs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new De;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ss(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],b=d.target,m=b.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],b=u[3],m=u[4],p=[];for(let A=0,S=f.length;A<S;A++){let M=f[A],w=d[A],x=g[A],T=b[A],I=m[A];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let R=n._createAnimationTracks(M,w,x,T,I);if(R)for(let L=0;L<R.length;L++)p.push(R[L])}let v=new Xr(r,void 0,p);return ti(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,n5)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,g=u[0];h.pivot=new F().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Li:l.length>1?h=new bt:l.length===1?h=l[0]:h=new yt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ti(h,r),r.extensions&&ms(n,h,r),r.matrix!==void 0){let u=new De;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new bt;n.name&&(r.name=s.createUniqueName(n.name)),ti(r,n),n.extensions&&ms(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add(ff(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof $t||f instanceof Ct)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Gi[r.path]===Gi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Gi[r.path]){case Gi.weights:h=xi;break;case Gi.rotation:h=bi;break;case Gi.translation:case Gi.scale:h=Fi;break;default:n.itemSize===1?h=xi:h=Fi;break}let u=s.interpolation!==void 0?K4[s.interpolation]:$i,f=this._getArrayFromAccessor(n);for(let d=0,g=c.length;d<g;d++){let b=new h(c[d]+"."+Gi[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=uh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof bi?lh:N1;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function i5(i,e,t){let n=e.attributes,s=new mn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){let h=uh(fr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,c=new F;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let b=uh(fr[f.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new an;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function xf(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=hh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return He.workingColorSpace!==Zt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${He.workingColorSpace}" not supported.`),ti(i,e),i5(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Q4(i,e.targets,t):i})}var{sin:C7,cos:I7,hypot:P7,min:L7,max:D7,floor:U7,abs:F7}=Math,N7=Math.PI*2;var dh=new Map;function ph(i,e,t,n,s,r){let a=t-i,o=n-e,c=a*a+o*o||1,l={x:i,z:e,dx:a,dz:o,d:c,r:s,base:r};for(let h=Math.floor((Math.min(i,t)-s-1.5)/8);h<=Math.floor((Math.max(i,t)+s+1.5)/8);h++)for(let u=Math.floor((Math.min(e,n)-s-1.5)/8);u<=Math.floor((Math.max(e,n)+s+1.5)/8);u++){let f=h*65536+u;dh.has(f)||dh.set(f,[]),dh.get(f).push(l)}}var k1=(i,e)=>[-264.9+.18149*i+.98339*e,360+.98339*i-.18149*e];for(let[i,e,t]of[[2.25,-9.6],[9.55,-9.55],[16.3,-9.6],[-.35,-2.7,1],[24.95,-2.45,1],[24.72,5.5,1],[-14.3,-3.5],[-14.2,7.75],[-8.75,7.75]]){let n=t?0:.76,s=t?.76:0;ph(...k1(i-n,e-s),...k1(i+n,e+s),.32,.53)}for(let[i,e]of[[5.9,-9.9],[13.1,-9.9],[24.8,3.95]])ph(...k1(i,e),...k1(i,e),.26,.53);var vf=30.94/Math.hypot(30.94,6.62),yf=-6.62/Math.hypot(30.94,6.62),_f=(i,e)=>[-806.25+i*vf+e*yf,38.56+i*yf-e*vf];for(let i of[-1,1])ph(..._f(i*15.82,-9.28),..._f(i*15.82,9.28),1.53,1.15);var o5=250,B1=3*o5,c5=new Uint8Array(B1*B1),ma=new Xn(c5,B1,B1,Bi);ma.minFilter=ma.magFilter=ft;ma.unpackAlignment=1;ma.needsUpdate=!0;var l5=new Ae(1e6,1e6);var Tf=["Turf_D","Dust_D","Edge","Grain_D","Wear","Grain_N","Turf_N","Dust_N"],mh={roads21:{value:ma},origin21:{value:l5},hasEdge15:{value:0},earth8:{value:0}};for(let i of Tf)mh["pc"+i]={value:null};var h5=Tf.map(i=>"uniform sampler2D pc"+i+";").join(`
`)+`
uniform float earth8,hasEdge15;uniform sampler2D roads21;uniform vec2 origin21;vec2 detail371;`;var u5=new U1().setMeshoptDecoder(sf),D1={...Fl,...mh,tL:{value:null},night:{value:0},snow:{value:0},time:{value:0},sky:{value:new Me(.6,.72,.85)},tS:{value:null}};var Hg=new gn;var f5=()=>{let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new as(i)},z1=f5();var Af;async function d5(){let i=await fetch("player/aral6.nw");if(!i.ok)throw Error("Aral "+i.status);let e=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),t=new Uint32Array(e,0,1)[0],n=4+t,[s,r,a]=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),o={};await Promise.all(Object.entries(a).map(async([f,[d,g]])=>{let b=URL.createObjectURL(new Blob([new Uint8Array(e,n+d,g)],{type:"image/webp"}));try{let m=o[f]=await new gn().loadAsync(b);m.wrapS=m.wrapT=Kt,m.anisotropy=4,["head","bodytex","iris","white"].includes(f)&&(m.colorSpace=vt),f.endsWith("_n")&&m.repeat.set(8,8)}finally{URL.revokeObjectURL(b)}}));let c=(f,d)=>({color:f,roughness:.85,normalMap:d,normalScale:new Ae(.32,.32)}),l={top:c(new Me(.03,.066,.125),o.knit_n),pants:c(new Me(.062,.056,.042),o.twill_n),shoes:c(13092544,o.mesh_n),face:{map:o.head,color:new Me(1.54,1.52,1.53),roughness:.82,normalMap:o.normal,normalScale:new Ae(.5,-.5)},body:{map:o.bodytex,color:new Me(1.42,1.36,1.33),roughness:.72},eyes:{map:o.white,roughness:.23},teeth:{color:6305333,roughness:.57},hairbase:{color:2104087,roughness:.75},hair:{color:1644052,alphaTest:.53,alphaMap:o.density,side:ht,roughness:.64},brows:{color:5520176,alphaTest:.325,alphaMap:o.browmask,side:ht,roughness:.86}},h=s.map(([f,d,g,b,m,p,v,A,S])=>{let M=new it;for(let[x,T,I,R,L]of[["position",Float32Array,3,b],["normal",Int16Array,3,m,1],["uv",Float32Array,2,p],["skinIndex",Uint8Array,4,v],["skinWeight",Float32Array,4,A]])M.setAttribute(x,new et(new T(e,n+R,d*I),I,!!L));M.setIndex(new et(new Uint16Array(e,n+S,g),1));let w=new Nt(l[f]);return f==="eyes"&&(w.onBeforeCompile=x=>{x.uniforms.iris={value:o.iris},x.fragmentShader=`uniform sampler2D iris;
`+x.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   vec2 q=(vMapUv-.5)*3.16;float f=length(q);
   diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(iris,q*.5+.5).rgb*2.3,1.-smoothstep(.44,.51,f));`)}),{k:f,g:M,m:w}}),u={};for(let[f,[d,g]]of Object.entries(r))u[f]={count:d,data:new Float32Array(e,n+g,d*55*12)};return{pieces:h,poses:u}}var xa=class{constructor(){this.root=new bt,this.root.name="Aral",this.time=0,this.ready=(Af??=d5()).then(({pieces:e,poses:t})=>{if(this.dead)return;this.poses=t,this.mat=new Float32Array(660);let n=Array.from({length:55},()=>new Li);this.rig=new ss(n,n.map(()=>new De));for(let{k:r,g:a,m:o}of e){let c=new is(a,o);c.name=r,c.frustumCulled=!1,c.receiveShadow=!0,c.castShadow=!["eyes","teeth","brows"].includes(r),c.bindMode=Oo,c.bind(this.rig,new De),this.root.add(c)}let s=new ot(new qt(1.06,.88).rotateX(-Math.PI/2),new Lt({map:z1,color:0,transparent:!0,opacity:.61,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));s.position.y=.034,this.shadow=s,this.root.add(s),this.animate(0,0,0)}).catch(e=>{Af=null,console.error("Aral",e)})}pose(e,t,n,s,r,a,o=0){this.root.position.set(e,t,n),this.root.rotation.y=-s,this.rig&&this.animate(Math.abs(r),a,o)}animate(e,t,n){let s=Math.abs(n)>.32?n>0?"takeoff":"fall":e<.18?"idle":e>3.1?"run":"walk";s!==this.clip&&(this.blend=this.clip?0:1,this.from=this.mat.slice(),this.time=0,this.clip=s),this.shadow.visible=Math.abs(n)<.34;let{count:r,data:a}=this.poses[s];this.time+=t*(s==="idle"?15:s==="run"?30*e/3.75:s==="walk"?30*e/1.65:30);let o=s==="takeoff"?Math.min(r-1,36+this.time*1.8):s==="fall"?Math.min(r-1,22+this.time):this.time%r,c=Math.floor(o),l=o-c,h=c*660,u=(c+1)%r*660;this.blend=Math.min(1,this.blend+t*7.5);let f=this.mat;for(let d=0;d<660;d++)f[d]=(1-this.blend)*this.from[d]+this.blend*(a[h+d]*(1-l)+a[u+d]*l);for(let d=0;d<55;d++){let g=d*12;this.rig.bones[d].matrixWorld.set(f[g],f[g+1],f[g+2],f[g+3],f[g+4],f[g+5],f[g+6],f[g+7],f[g+8],f[g+9],f[g+10],f[g+11],0,0,0,1)}}dispose(){this.dead=!0,this.root.removeFromParent(),this.rig?.dispose(),this.shadow?.geometry.dispose(),this.shadow?.material.dispose()}};var p5;async function Ef(i){let e=new xa,[,t]=await Promise.all([e.ready,p5??=fetch("city11/helm.bin").then(n=>n.arrayBuffer()).then(n=>new Float32Array(n))]);if(!e.rig||t.length!==660)throw Error("AralBoat");return e.poses={idle:{count:1,data:t}},e.clip=null,e.animate(0,0,0),e.shadow.visible=!1,e.root.name="AralBoat",i.add(e.root),e}var gh={gale:{n:"Gale GT",v:66,a:11.5,g:1.5,L:2.72,r:.345,d:6.3},argent:{n:"Argent",v:50,a:7.6,g:1.2,L:2.58,r:.3,d:6.2},barkhan:{n:"Barkhan",v:56,a:8.6,g:1.2,L:3.02,r:.405,d:7,off:1},sting:{n:"Sting",v:52,a:10.6,g:1.35,L:2.95,r:.44,d:6.4,off:1}};Object.assign(gh,{steppe:{n:"STEPPE",v:53,a:8.8,g:1.28,L:2.42,r:.385,d:6.2,off:1},kestra:{n:"KESTRA",v:68,a:11.75,g:1.51,L:2.62,r:.342,d:6.2,off:0},vanta:{n:"VANTA",v:68,a:11.75,g:1.51,L:2.7,r:.35,d:6.2,off:0},rampart:{n:"RAMPART",v:53,a:8.8,g:1.28,L:2.8,r:.358,d:6.4,off:1},veyra:{n:"VEYRA R9",v:68,a:11.75,g:1.51,L:2.806,r:.345,d:6.3,off:0},onyx:{n:"ONYX GT",v:68,a:11.75,g:1.51,L:2.845,r:.357,d:6.4,off:0},rift:{n:"RIFT 04",v:68,a:11.75,g:1.51,L:2.971,r:.353,d:6.8,off:0},dune:{n:"DUNE XR",v:53,a:8.8,g:1.28,L:3.478,r:.449,d:7.3,off:1},sirocco:{n:"SIROCCO RS",v:68,a:11.75,g:1.51,L:2.446,r:.329,d:6.2,off:0},halo:{n:"HALO S1",v:68,a:11.75,g:1.51,L:3.292,r:.382,d:7.1,off:0},vector:{n:"VECTOR LM",v:68,a:11.75,g:1.51,L:3.024,r:.37,d:6.7,off:0},torq:{n:"TORQ VX",v:53,a:8.8,g:1.28,L:3.478,r:.449,d:7.3,off:1},lynx:{n:"LYNX RX",v:68,a:11.75,g:1.51,L:2.483,r:.302,d:6.2,off:0},strata:{n:"STRATA T2",v:53,a:8.8,g:1.28,L:2.646,r:.3,d:6.2,off:1}});var cx=new gn;var lx=new qt(3.8,6.8).rotateX(-Math.PI/2);var ux=30.94/Math.hypot(30.94,6.62),fx=-6.62/Math.hypot(30.94,6.62);var dx=3.33/19;var _5={sayan:["Gentra","Sayan",50,7.5,2.5824,.31568],tumar:["Nexia","Tumar",48,7,2.499,.30365],shabada:["Matiz","Shabada",41,6,2.3484,.26771],karvan:["Damas","Karvan",36,5,1.8716,.2832],labo:["","Arba",35,4.9,1.872,.283]};for(let[i,[,e,t,n,s,r]]of Object.entries(_5))gh[i]={n:e,v:t,a:n,L:s,r,d:6.1,g:1.16};var G1=new Map;function M5(i){return G1.has(i)||G1.set(i,(async()=>{let e=await fetch("locals7/"+i+"9.gz");if(!e.ok)throw Error(i);let t=await e.arrayBuffer();new Uint8Array(t)[0]===31&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let n=[];for(let s=0;s<t.byteLength;){let[r,a]=new Uint32Array(t,s,2);s+=8;let o=new Int16Array(t,s,r*8),c=new Uint8Array(t,s,r*16),l=new Int8Array(t,s,r*16),h=new it,u=new Float32Array(3*r),f=new Uint8Array(r*3),d=new Int8Array(r*3);for(let g=0;g<r;g++)for(let b=0;b<3;b++)u[g*3+b]=o[g*8+b]*.001,f[g*3+b]=c[g*16+9+b],d[g*3+b]=l[g*16+6+b];h.setAttribute("position",new et(u,3)),h.setAttribute("normal",new et(d,3,!0)),h.setAttribute("color",new et(f,3,!0)),s+=r*16,h.setIndex(new et(new Uint32Array(t,s,a),1)),s+=4*a,n.push(h)}return n})().catch(e=>{throw G1.delete(i),e})),G1.get(i)}var Yx=new jn;var Rf=(i=!1)=>new Nt({vertexColors:!0,roughness:i?.13:.51,side:ht,transparent:i,opacity:i?.57:1});var Cf=i=>-5.1+14e-5*i,w5=i=>-1211+.225*i,V1=class{constructor(e,t=!1){this.root=new bt,e.add(this.root),this.h=zi.h,this.z=zi.z-Math.cos(this.h)*.7561,this.x=zi.x+Math.sin(this.h)*.7561,this.v=0,this.y=Cf(this.z),this.time=0,this.skin=Rf(),this.glass=Rf(!0),this.pose(this),this.loaded=M5("cruiser").then(n=>{if(!this.dead)for(let s=0;s<n.length;s++){let r=new ot(n[s],s===3?this.glass:this.skin);s>=7&&r.position.set(.5625,1.12,-.025),this.root.add(r)}}),t||(this.loaded=Promise.all([this.loaded,Ef(this.root).then(n=>{this.dead?n.dispose():this.driver=n})]))}ride(e,t){this.time+=e,this.v+=(t.gas*6-t.brake*4-this.v*(t.hand?2:.27+Math.abs(this.v)*.009))*e,this.v=Math.max(-5,Math.min(19,this.v)),this.h+=e*t.steer*(.48+.4*Math.min(1,Math.abs(this.v)*.25))*(this.v<-.2?-1:1);let n=this.z-Math.cos(this.h)*e*this.v,s=this.x+Math.sin(this.h)*e*this.v;n>-2020&&n<300&&(Math.abs(s-w5(n))<20||Math.hypot(s-zi.x,n-zi.z)<7)?(this.x=s,this.z=n):this.v*=-.2,this.y=Cf(this.z)+Math.sin(this.time*2.4)*.043,this.pose(this),this.root.rotation.x=.027*Math.sin(this.time*2)+Math.abs(this.v)*.003,this.root.rotation.z=-.012*this.v*t.steer+.02*Math.cos(this.time*1.4)}pose(e){this.root.position.set(e.x,e.y,e.z),this.root.rotation.set(0,-e.h,0,"YXZ")}dispose(){this.dead=!0,this.driver?.dispose(),this.root.removeFromParent(),this.skin.dispose(),this.glass.dispose()}},Jx=30.94/Math.hypot(30.94,6.62),Kx=-6.62/Math.hypot(30.94,6.62);var H1=[[0,0],[0,-210],[112,-373],[328,-418],[521,-318],[581,-133],[494,7],[342,97],[315,268],[185,425],[-48,485],[-257,420],[-328,268],[-243,127],[-71,101]],Bt=H1.length,xh=3,S5=Bt*xh,dr=(i,e,t)=>Math.max(e,Math.min(t,i)),bh=i=>Math.atan2(Math.sin(i),Math.cos(i)),On=H1.map(([i,e],t)=>{let n=H1[(t+Bt-1)%Bt],s=H1[(t+1)%Bt],r=t?Math.atan2(s[0]-n[0],n[1]-s[1]):0;return{x:i,z:e,h:r,w:t?29:34}}),ni=(i,e)=>Math.hypot(e.x-i.x,e.z-i.z),Vi=(i,e)=>bh(Math.atan2(e.x-i.x,i.z-e.z)-i.h),T5=["boost","shot","guard","mine"],A5=[11,7,13,10],ba=class{constructor(e=()=>{}){this.fx=e,this.t=-3,this.mines=[],this.shots=[],this.winner=0,this.crew=[0,-1,1,-2,2,3].map((t,n)=>({id:n,x:t*7,z:n?18+n%2*9:35,v:0,h:0,turn:0,next:0,time:0,rank:0,stun:0,shield:0,turbo:0,cd:[0,0,0,0],last:0,ai:2+n*.9,hit:0,lean:0})),this.me=this.crew[0]}use(e,t){if(this.t<0||e.time||e.cd[t]>0||e.stun>.1)return!1;if(t===0&&(e.turbo=2.6),t===1){let n=this.crew.filter(s=>e!==s&&!s.time&&ni(e,s)<170&&Math.abs(Vi(e,s))<.65).sort((s,r)=>ni(e,s)-ni(e,r)+50*(Math.abs(Vi(e,s))-Math.abs(Vi(e,r))));this.shots.push({x:e.x+4*Math.sin(e.h),z:e.z-4*Math.cos(e.h),h:e.h,a:e,target:n[0],life:2.2})}return t===2&&(e.shield=3.9),t===3&&this.mines.push({x:e.x-6*Math.sin(e.h),z:e.z+6*Math.cos(e.h),a:e,life:19}),e.cd[t]=A5[t],this.fx(T5[t],e),!0}strike(e,t){if(t.life=0,e.shield>0){this.fx("block",e);return}e.v*=.56,e.stun=.85,e.hit=.42,this.fx("hit",e)}auto(e){let t=On[e.next%Bt],n=Math.sin(e.id*5+e.next*2.1)*(e.id?11:0),s=ni(e,t),r=Vi(e,{x:t.x+n*Math.cos(t.h),z:t.z+n*Math.sin(t.h)});return e.ai<this.t&&e.id&&(e.ai=this.t+1.5+.3*e.id,this.shots.some(a=>a.target===e)?this.use(e,2):this.crew.some(a=>a!==e&&ni(e,a)<100&&Math.abs(Vi(e,a))<.44)?this.use(e,1):(e.next+e.id)%3===0?this.use(e,3):s>100&&Math.abs(r)<.25&&this.use(e,0)),{gas:Math.abs(r)<1.1?1:0,brake:Math.abs(r)>1.15&&e.v>13?1:0,steer:dr(r*2.7,-1,1)}}reset(e){let t=On[(e.next+Bt-1)%Bt],n=On[e.next%Bt];Object.assign(e,{x:e.next?t.x:0,z:e.next?t.z:35,h:e.next?Math.atan2(n.x-t.x,t.z-n.z):0,v:0,turn:0,lean:0,turbo:0}),this.fx("reset",e)}step(e,t){if(this.t+=e,!(this.t<0||this.me.time)){for(let n of this.crew){if(n.time)continue;for(let l of["stun","turbo","shield","hit"])n[l]=Math.max(0,n[l]-e);for(let l=0;l<4;l++)n.cd[l]=Math.max(0,n.cd[l]-e);let s=n.id||!t?this.auto(n):t,r=(n.id?31.8+n.id*.52:36)+(n.turbo?14:0);n.turn+=(s.steer-n.turn)*(1-Math.exp(-e*6)),n.h+=n.turn*e*(.75+.51*Math.min(1,n.v/10))*(n.stun?.6:1),n.lean+=(n.turn*dr(n.v/20,0,1)-n.lean)*e*5;let a=n.stun?0:s.gas*(n.turbo?21:11.7);n.v=dr(n.v+(a-s.brake*17-.065*n.v-.006*n.v*Math.abs(n.v)-Math.abs(n.turn)*n.v*.115)*e,-5,Math.max(r,n.v-10*e)),n.x+=Math.sin(n.h)*n.v*e,n.z-=Math.cos(n.h)*n.v*e;for(let[l,h]of[[-145,-225],[224,235]]){let u=n.x-l,f=n.z-h,d=Math.hypot(u,f);d<27&&(n.x=l+u*27/(d||1),n.z=h+f*27/(d||1),n.v*=-.24,n.hit||this.fx("bump",n),n.hit=.4)}let o=On[n.next%Bt],c=ni(n,o);c<o.w?(n.next++,n.last=this.t,this.fx("gate",n),n.next>S5&&(n.time=this.t,n.rank=++this.winner,this.fx("finish",n))):(c>445||n.id&&this.t-n.last>24)&&(this.reset(n),n.last=this.t)}for(let n of this.crew)for(let s of this.crew){if(n.id>=s.id||n.time||s.time)continue;let r=ni(n,s);if(r>4.6)continue;let a=Math.atan2(s.x-n.x,s.z-n.z),o=Math.sin(a),c=Math.cos(a),l=(4.6-r)*.51;n.x-=o*l,n.z-=c*l,s.x+=o*l,s.z+=c*l,Math.max(0,(n.v*Math.sin(n.h)-s.v*Math.sin(s.h))*o-(n.v*Math.cos(n.h)-s.v*Math.cos(s.h))*c)>4&&(n.v*=.84,s.v*=.84,!n.hit&&!s.hit&&this.fx("bump",n.id?s:n),n.hit=s.hit=.18)}for(let n of this.shots)n.target&&!n.target.time&&(n.h+=dr(Vi(n,n.target),-3*e,3*e)),n.x+=Math.sin(n.h)*e*103,n.z-=Math.cos(n.h)*e*103;for(let n of[...this.shots,...this.mines]){n.life-=e;for(let s of this.crew)if(s!==n.a&&!s.time&&ni(s,n)<4.5){this.strike(s,n);break}}this.shots=this.shots.filter(n=>n.life>0),this.mines=this.mines.filter(n=>n.life>0)}}get pos(){let e=this.me;return e.rank||1+this.crew.filter(t=>t.next>e.next||t.next===e.next&&ni(t,On[t.next%Bt])<ni(e,On[e.next%Bt])).length}};var va=(i,e,t)=>(.46+.14*Math.sin(.031*i+.053*e-.47*t))*Math.sin(.116*i+.234*e-1.6*t)+.24*Math.sin(.324*i-.218*e-1.96*t)+.12*Math.sin(.44*i+.55*e-2.63*t)+.052*Math.sin(-.97*i+.72*e-3.45*t);function If(i,e){let t=Math.sin(i.h),n=Math.cos(i.h),s=(l,h)=>va(i.x+t*l+n*h,i.z-n*l+t*h,e),r=s(2.45,0),a=s(-2.45,0),o=s(0,-1.08),c=s(0,1.08);return{y:(r+a+o+c+2*s(0,0))/6-.067,pitch:Math.atan2(r-a,4.9),bank:Math.atan2(c-o,2.16)}}var E5=`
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
`;function Pf(i){let e=new Uint8Array(65536),t=994,n=()=>(t=t*16807%2147483647)/2147483647;for(let M=0;M<e.length;M++)e[M]=n()*256;let s=new Xn(e,256,256,Bi);s.wrapS=s.wrapT=Kt,s.magFilter=ft,s.minFilter=cn,s.generateMipmaps=!0,s.needsUpdate=!0;let r=new St,a=new De,o=new Qt(640,320),c={value:0},l={t:c,grain:{value:s},mirror:{value:o.texture},proj:{value:a}},h=(M,w,x,T=Sn)=>{let I=new ot(M,new Xt({side:T,uniforms:l,vertexShader:"uniform float t;varying vec3 wp;void main(){vec3 a=position;"+w+"wp=(modelMatrix*vec4(a,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:E5+"void main(){"+x+`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return i.add(I),I},u=h(new mi(4100,32,16),"",`vec3 r=normalize(wp-cameraPosition);vec3 c=dome(r);
 vec2 p=r.xz/max(.01,r.y+.045)*vec2(.012,.022)+t*.0001;
 float f=n(p)*.54+n(p*2.17)*.26+n(p*4.32)*.13+n(p*9.23)*.07;
 c=mix(c,vec3(1.28,1.18,1.09),smoothstep(.54,.82,f)*smoothstep(.04,.22,r.y)*.82);
 gl_FragColor=vec4(c,1.);`,kt),f=new qt(2,2,216,216);f.rotateX(-Math.PI/2);let d=f.attributes.position;for(let M=0;M<d.count;M++){let w=d.getX(M),x=d.getZ(M),T=Math.max(Math.abs(w),Math.abs(x)),I=49+2150*T**8;d.setXYZ(M,w*I,0,x*I)}let g=h(f,`vec2 p=a.xz+modelMatrix[3].xz;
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
 gl_FragColor=vec4(col,1.);`,ht);g.frustumCulled=!1;let b=new it,m=[],p=[],v=[];for(let M=0;M<=1e3;M++){let I=function(L){return Math.pow(.5+.5*Math.sin(L*6+.8*Math.cos(11*L)),2)*(.6+.4*Math.sin(L*3+1))},w=M*Math.PI/500,x=I(w),T=829+91*Math.sin(w*5)+29*Math.cos(w*21)+n()*3,R=22+x*148+6*Math.sin(w*37)+n()*3;for(let L=0;L<13;L++){let N=T+[0,14,34,65,92,120,145,154,150,154,152,230,320][L]+n()*7,D=L===0?-12:L===12?-20:R*[0,.01,.036,.1,.19,.31,.49,.59,.67,.89,1,1,0][L]+n()*2;m.push(95+Math.sin(w)*N,D,Math.cos(w)*N);let k=new Me([13937267,16768173,14337706,12161129,15652271,15654586,15917254,12222545,14528121,14859152,9457709,12226141,7955792][L]).multiplyScalar(.69+n()*.36);if(v.push(k.r,k.g,k.b),M&&L){let G=M*13+L;p.push(G-14,G-13,G,G-14,G,G-1)}}}b.setAttribute("position",new tt(m,3)),b.setAttribute("color",new tt(v,3)),b.setIndex(p),b.computeVertexNormals();let A=new Nt({vertexColors:!0,side:ht});A.onBeforeCompile=M=>{M.uniforms.grain={value:s},M.vertexShader=`varying vec3 land;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
land=position;`),M.fragmentShader=`varying vec3 land;uniform sampler2D grain;
`+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 q=vec2(land.x*.7+land.z*.5,land.y*2.)*.001;
 float a=texture2D(grain,q).r+.5*texture2D(grain,q*5.).r;
 diffuseColor.rgb*=.58+.46*a+.13*sin(land.y*1.16+sin(land.x*.09)+a);`)},i.add(new ot(b,A));let S=(M,w)=>{c.value=w,u.position.copy(M.position),g.position.set(M.position.x,0,M.position.z)};return S.reflect=(M,w,x,T)=>{if(T<.69){l.mirror.value=null;return}l.mirror.value=o.texture,r.copy(x),r.position.y*=-1;let I=x.getWorldDirection(new F);I.y*=-1,r.up.set(0,-1,0),r.lookAt(I.add(r.position)),r.updateMatrixWorld(),a.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),g.visible=u.visible=!1,M.shadowMap.autoUpdate=!1,M.setClearColor(0,0),M.setRenderTarget(o),M.render(w,r),M.setRenderTarget(null),g.visible=u.visible=!0,M.shadowMap.autoUpdate=!0},S}var ke=i=>document.getElementById(i),R5=ke("view"),En=new js,ln=new St(60,1,.18,4800),Hi=new I1({canvas:R5,antialias:!0,powerPreference:"high-performance"});Hi.toneMapping=Qr;Hi.toneMappingExposure=1.14;En.fog=new Nr(15457994,85e-5);var Si=new Ni(16769974,3.5);En.add(Si,Si.target,new tr(13100287,8033166,1.75));Si.castShadow=!0;Si.shadow.mapSize.set(1024,1024);Si.shadow.normalBias=.016;Object.assign(Si.shadow.camera,{left:-7,right:7,bottom:-7,top:7,near:1,far:65});Si.shadow.camera.updateProjectionMatrix();Hi.shadowMap.enabled=!0;Hi.shadowMap.type=ls;var gs=1;function J1(){ln.aspect=innerWidth/innerHeight,ln.updateProjectionMatrix(),Hi.setPixelRatio(Math.max(.65,Math.min(2,devicePixelRatio,Math.sqrt(26e5/(innerWidth*innerHeight)))*gs)),Hi.setSize(innerWidth,innerHeight,!1)}addEventListener("resize",J1);J1();var Lf=Pf(En),gr=new Set,ec=[],Nf=[],X1=[],C5=[16734504,1528779,714656,16755224,11354623,16523586],mr,Ma,dt=new ba(zf),Tt="intro",Aa=0,j1=0,K1=0,Th=0,st,wa,xs,bs=!1;function hn(i,e,t,n=0,s=0,r=0){let a=new ot(e,t);return i.add(a),a.position.set(n,s,r),a}var tc=i=>new Nt({color:i,roughness:.46}),nc=i=>new Lt({color:i,toneMapped:!1}),Ah=new Wr(1,.05,6,48),Df=new mi(1,24,14),Z1=document.createElement("canvas");Z1.width=Z1.height=128;var Eh=Z1.getContext("2d"),ic=Eh.createRadialGradient(64,64,3,64,64,64);ic.addColorStop(0,"#ffffffff");ic.addColorStop(.5,"#ffffffaa");ic.addColorStop(1,"#ffffff00");Eh.fillStyle=ic;Eh.fillRect(0,0,128,128);var Rh=new as(Z1),I5=(i,e)=>new Lt({map:Rh,transparent:!0,opacity:e,color:i,depthWrite:!1}),vh=tc(16250338),Ea=tc(1647921),Ra=tc(16732951),Sa=nc(5505003),yh=nc(16757539);function kf(i,e,t){let n=new bt;n.position.set(i,0,e),En.add(n);let s=(a,o,c,l,h)=>hn(n,new pi(a,o,c,24),h,0,l,0);s(18,29,10,0,Ea),s(6,9,6,7,vh);for(let a=0;a<5;a++)s(5.7-a*.43,6.13-a*.43,6,13+6*a,a%2?Ra:vh);s(5,5,1,40,Ea),s(3,3,5,43,yh),s(.4,5,4,47,Ra);let r=new kr(new Zs({map:Rh,color:16768386,transparent:!0,blending:us}));n.add(r),r.scale.setScalar(9),r.position.y=43}kf(-145,-225);kf(224,235);for(let[i,e]of On.entries()){let t=new bt;t.position.set(e.x,0,e.z),t.rotation.y=-e.h,En.add(t);let n=[];for(let r of[-1,1]){let a=new bt;t.add(a),a.position.x=r*(e.w+1);for(let[l,h,u,f,d]of[[.2,1.46,1.65,1.05,Ea],[1,1,1.42,.88,Ra],[1.7,.74,.98,.56,vh],[2.7,.41,.74,1.5,Ra],[3.57,.42,.42,.26,Ea]])hn(a,new pi(h,u,f,12),d,0,l,0);let o=hn(a,new pi(.16,.16,7,8),Sa,0,7,0),c=hn(a,new qt(2.4,5.6),new Lt({color:847306,side:ht}),r*1.32,7);n.push({p:a,pole:o,fin:c})}let s=new bt;t.add(s);for(let r of[-1,1]){let a=hn(s,new jn(5.8,1.26,.46),Sa,r*2.32,0);a.rotation.z=r*.48}Nf.push({group:t,pairs:n,arrow:s})}function P5(){let i=new it,e=60,t=new et(new Float32Array(e*3*3),3),n=[],s=[];for(let c=0;c<e;c++)for(let l=0;l<3;l++){n.push(l/2,c/(e-1));let h=c*3+l;c&&l&&s.push(h-4,h-3,h,h-4,h,h-1)}i.setIndex(s),i.setAttribute("position",t),i.setAttribute("uv",new tt(n,2));let r=hn(En,i,new Xt({transparent:!0,depthWrite:!1,side:ht,uniforms:{t:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec2 q;uniform float t;
 float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float noise(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);}
 void main(){vec2 a=q*vec2(24,74)-vec2(0,t*7.);float f=noise(a)*.45+noise(a*3.)*.29+noise(a*.28)*.26;
 float d=abs(q.x*2.-1.);float v=exp(-abs(d-.72+.15*(f-.5))*10.)+.8*exp(-d*6.)+.21;
 gl_FragColor=vec4(.84,.97,1.,(1.-smoothstep(.6,1.,d))*(1.-q.y)*smoothstep(.16,.72,f)*v);}`}));r.frustumCulled=!1;let a=-1,o=[];return(c,l)=>{if(!c){o=[],a=-1,r.visible=!1;return}if(r.visible=c.v>1.5,!r.visible){o=[],a=-1;return}let h=[c.x-2.65*Math.sin(c.h),c.z+2.65*Math.cos(c.h),c.h];l-a>.034&&(o.unshift(h),a=l,o.length>e&&o.pop());for(let u=0;u<e;u++){let[f,d,g]=u?o[Math.min(u,o.length-1)]:h,b=1.3+u*.0058*c.v;for(let m=-1;m<=1;m++){let p=f+Math.cos(g)*b*m,v=d+Math.sin(g)*b*m;t.setXYZ(u*3+m+1,p,va(p,v,l)+.1+.13*Math.abs(m),v)}}r.material.uniforms.t.value=l,t.needsUpdate=!0}}var Bf=1750,Of=new it,_h=new et(new Float32Array(Bf*3),3);Of.setAttribute("position",_h);var Q1=new Ui(Of,new fi({size:.19,color:15597567,map:Rh,opacity:.55,transparent:!0,depthWrite:!1}));En.add(Q1);Q1.frustumCulled=!1;function L5(i,e){if(Q1.visible=i.v>3,!Q1.visible)return;let t=Math.min(1,i.v/28),n=Math.sin(i.h),s=Math.cos(i.h);for(let r=0;r<Bf;r++){let a=(e*(1.4+r%7*.1)+Math.sin(r*233.1)*.46+1)%1,o=r%2?1:-1,c=o*(1.09+a*(1.1+r%11*.155)),l=-.45+a*i.v*(.21+.005*(r%13));_h.setXYZ(r,i.x+c*s-l*n,va(i.x+c*s-l*n,i.z+c*n+l*s,e)+.075+Math.sin(a*Math.PI)*(.15+r%17*.06)*t*(1-o*i.lean*.56),i.z+c*n+l*s)}_h.needsUpdate=!0}async function D5(i){let e=new V1(En);e.root.visible=!1,await e.loaded;let t=e.root.children.filter(a=>a.isMesh);for(let a=0;a<t.length;a++){let o=t[a];if(o.castShadow=o.receiveShadow=!i,(a===0||a===1)&&(o.material=tc(a===0?C5[i]:1386549),o.material.metalness=.32,o.material.roughness=.21,a||(o.material.onBeforeCompile=c=>{c.vertexShader=`varying vec3 localHull;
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
     #include <opaque_fragment>`)}}}let n=hn(e.root,new qt(4.8,9).rotateX(-Math.PI/2),I5(5927,.92),0,.13,0),s=hn(e.root,new mi(1,46,26),new Xt({uniforms:{t:{value:0},life:{value:0}},transparent:!0,depthWrite:!1,blending:us,vertexShader:`
 varying vec3 v,n,p;
 void main(){vec4 eye=modelViewMatrix*vec4(position,1.);v=-eye.xyz;n=normalMatrix*normal;p=position;gl_Position=projectionMatrix*eye;}`,fragmentShader:`uniform float t,life; varying vec3 v,n,p;
 void main(){
 float f=pow(1.-abs(dot(normalize(v),normalize(n))),2.4);
 float band=exp(-32.*abs(p.y-.55*sin(t*3.+p.x*.3)));
 float ripple=.5+.5*sin(34.*p.y+3.*sin(p.x*8.+p.z*6.-t*8.)-t*11.);
 vec3 c=mix(vec3(.02,.48,1.),vec3(.41,1.,.97),band+.28*ripple);
 gl_FragColor=vec4(c,min(1.,.035+f*(.67+.46*ripple)+band*.4)*smoothstep(0.,.33,life));}`}),0,.8);s.scale.set(2.13,2.1,4.25);let r=hn(e.root,Ah,nc(3145718),0,.4,3.4);r.scale.set(.98,.3,.3),ec[i]={b:e,shadow:n,shield:s,glow:r,trail:P5()},e.root.visible=!0}function U5(){if(st){st.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;st=new i,wa=st.createOscillator(),wa.type="sawtooth",xs=st.createGain(),xs.gain.value=0;let e=st.createBiquadFilter();e.frequency.value=290,wa.connect(e).connect(xs).connect(st.destination),wa.start(),Ma=st.createOscillator(),Ma.type="triangle",Ma.connect(xs),Ma.start();let t=st.createBuffer(1,st.sampleRate*3,st.sampleRate),n=t.getChannelData(0),s=0;for(let a=0;a<n.length;a++){let o=Math.random()*2-1;s=s*.82+.18*o,n[a]=(s+.24*o)*(.65+.23*Math.sin(a/st.sampleRate*Math.PI*4)+.12*Math.sin(a/st.sampleRate*Math.PI*16/3))}mr=st.createGain(),mr.gain.value=0;let r=st.createBufferSource();r.buffer=t,r.loop=!0,r.connect(mr).connect(st.destination),r.start()}function Uf(i,e,t){if(!st||bs)return;let n=st.createOscillator(),s=st.createGain(),r=st.currentTime;n.frequency.value=i,n.frequency.exponentialRampToValueAtTime(e,r+t),s.gain.value=.071,s.gain.exponentialRampToValueAtTime(1e-4,r+t),n.connect(s).connect(st.destination),n.start(),n.stop(r+t)}function Ff(i){ke("call").textContent=i,Th=Aa+1.35}function zf(i,e){if(i==="reset"&&ec[e.id]?.trail(null),["hit","block","bump","shot","boost"].includes(i)){let n=hn(En,Ah,nc(i==="block"?65535:16744756),e.x,.6,e.z);n.rotation.x=-Math.PI/2,X1.push({o:n,t:Aa})}if(e.id)return;let t={hit:"S\xD3QQ\xCD",block:"QALQAN!",bump:"SOQL\xCD\u01F4\xCDS",shot:"IMPULS",boost:"TURBO",guard:"QALQAN",mine:"DUZAQ",reset:"QAYTAR\xCDLD\xCD"}[i];t&&(Ff(t),Uf(i==="hit"?150:450,i==="hit"?40:760,.27)),i==="gate"&&(Uf(540,890,.12),e.next>1&&e.next%Bt===1&&e.next<=Bt*xh&&Ff(Math.floor(e.next/Bt)+1+" / 3")),i==="finish"&&N5()}var ya=new Map;function Gf(i,e){let t=dt.me,n=Tt==="intro";for(let h of dt.crew){let u=ec[h.id];if(!u)continue;let{root:f}=u.b;f.visible=!h.time||h===t;let d=h.x,g=h.z,b=If(h,i);h.y=b.y,u.b.pose(h),f.rotation.x=.009+h.v*.0019+b.pitch,f.rotation.z=.28*h.lean+b.bank,u.shield.visible=!!h.shield,u.shield.material.uniforms.t.value=i,u.shield.material.uniforms.life.value=h.shield,u.glow.visible=!!h.turbo,u.trail(f.visible?h:null,i)}let s=[...dt.shots,...dt.mines];for(let[h,u]of ya)s.includes(h)||(u.removeFromParent(),ya.delete(h));for(let h of s){let u="h"in h;if(!ya.has(h)){let d=new bt;ya.set(h,d),En.add(d),hn(d,Df,u?Sa:Ea).scale.set(.58,.53,u?2.9:.61),u?hn(d,new Hr(.46,8,8),Sa,0,0,4).rotation.x=1.57:(hn(d,Ah,Ra).rotation.x=1.57,hn(d,Df,yh,0,.66).scale.setScalar(.28))}let f=ya.get(h);f.position.set(h.x,va(h.x,h.z,i)+(u?1.32:.2),h.z),f.rotation.y=u?-h.h:i}for(let h=X1.length-1;h>=0;h--){let u=X1[h],f=i-u.t;u.o.scale.setScalar(1+f*14),f>.49&&(u.o.removeFromParent(),u.o.material.dispose(),X1.splice(h,1))}for(let[h,u]of Nf.entries()){let f=h===t.next%Bt;u.arrow.visible=f&&!n,u.arrow.rotation.y=On[h].h-t.h,u.arrow.position.y=8+Math.sin(i*3)*.7,u.arrow.scale.setScalar(dr(Math.hypot(u.group.position.x-t.x,u.group.position.z-t.z)/85,1,2.9));for(let{p:d,pole:g,fin:b}of u.pairs)d.position.y=Math.sin(i*2+h)*.21,g.visible=b.visible=f,b.material.color.set(h?844490:16756522),g.material=h?Sa:yh}L5(t,i),j1+=bh(t.h-j1)*(1-Math.exp(-7*e));let r=K1===2&&!n,a=K1===1&&!n,o=n?2.03+.37*Math.sin(i*.27):j1,c=n?11.5:r?24:a?7.4:12.2+t.v*.082,l=n?44:r?54:57+t.v*.47;ln.fov=l+(ln.aspect<1?17:0),ln.updateProjectionMatrix(),ln.position.set(t.x-Math.sin(o)*c,t.y*.29+(n?2.65:r?23:a?2.68:5.05),t.z+Math.cos(o)*c),ln.lookAt(t.x+Math.sin(o)*(n?0:7),n?.8:r?0:a?1.43:1.22,t.z-Math.cos(o)*(n?0:7)),n&&ln.aspect>1.14?ln.translateX(-2.9):n&&(ln.translateZ(8),ln.translateY(-4)),Si.position.set(t.x-13,11,t.z-24),Si.target.position.set(t.x,0,t.z),Lf(ln,i),Lf.reflect(Hi,En,ln,gs),Hi.render(En,ln)}function Mh(i){return String(Math.floor(i/60)).padStart(2,"0")+":"+(i%60).toFixed(1).padStart(4,"0")}var sn=ke("rad").getContext("2d");function F5(){let i=dt.me,e=On[i.next%Bt],t=dt.t;ke("pos").textContent=dt.pos+"/6",ke("lap").textContent=Math.min(3,1+Math.floor(Math.max(0,i.next-1)/Bt))+"/3",ke("clock").textContent=Mh(Math.max(0,t)),ke("turn").style.transform="rotate("+Vi(i,e)+"rad)",ke("dist").textContent=Math.round(Math.hypot(i.x-e.x,i.z-e.z))+" m",ke("speed").firstElementChild.textContent=Math.round(Math.abs(i.v*3.6)),t<0?ke("call").textContent=Math.ceil(-t):t<.72?ke("call").textContent="BASLA!":Aa>Th&&(ke("call").textContent="");for(let n=0;n<wh.length;n++){let s=ke("abilities").children[n],r=i.cd[n];s.disabled=r>0||t<0||i.stun>.1,s.lastChild.textContent=r?Math.ceil(r)+" s":wh[n]}sn.clearRect(0,0,300,300),sn.save(),sn.translate(128,142),sn.scale(.267,.267),sn.beginPath();for(let n of On)sn.lineTo(n.x,n.z);sn.closePath(),sn.strokeStyle="#add9e4aa",sn.lineWidth=17,sn.stroke();for(let n of[e,...dt.crew.slice(1),i])sn.fillStyle=n===e?"#18ffe2":n===i?"#ffb129":"white",sn.beginPath(),sn.arc(n.x,n.z,n===i?43:n===e?36:22,0,Math.PI*2),sn.fill();sn.restore()}function Ta(i=!1){if(!(ke("play").disabled||Tt==="run"||ke("online21")?.open)){if(i&&(Tt="intro"),ke("again21").hidden=!0,Pa(),U5(),Tt!=="paused"){dt=new ba(zf),j1=0,Th=0;for(let e of ec)e.trail(null)}Tt="run",gr.clear(),ke("hud").hidden=!1,ke("cover").hidden=!0}}function Ia(){Tt==="run"&&(Tt="paused",Pa(),ke("again21").hidden=!1,document.querySelectorAll(".on").forEach(i=>i.classList.remove("on")),ke("cover").hidden=!1,ke("hud").hidden=!0,ke("kicker").textContent="PAUZA",ke("play").textContent="Dawam etiw")}function N5(){Tt="done",Pa(),ke("cover").hidden=!1,ke("hud").hidden=!0,ke("play").textContent="Qayta baslaw",ke("kicker").textContent="M\xC1RE   /   "+dt.me.rank+"-OR\xCDN";let i=Math.min(dt.me.time,Number(localStorage.sea2035)||1/0);localStorage.sea2035=i,ke("msg").textContent="Waq\u0131t "+Mh(dt.me.time)+"   \u2022   Rekord "+Mh(i)}ke("play").onclick=()=>Ta();ke("again21").onclick=()=>Ta(!0);ke("reset").onclick=()=>{dt.t>=0&&dt.reset(dt.me)};ke("camera").onclick=()=>K1=(K1+1)%3;ke("pause").onclick=Ia;ke("mute").onclick=()=>{bs=!bs,ke("mute").textContent=bs?"\xD7":"\u266B",ke("mute").setAttribute("aria-pressed",String(bs))};var wh=["Turbo","Impuls","Qalqan","Duzaq"],k5=["M5 14l11-12-2 8h6L9 22l2-8z","M2 12h10M5 6l8 6-8 6M13 4l9 8-9 8","M12 2l9 4v5q0 6-9 11-9-5-9-11V6z","M12 2v5m0 10v5M2 12h5m10 0h5M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0"];wh.forEach((i,e)=>{let t=document.createElement("button");t.style.setProperty("--col",["#ffd650","#83fff5","#67baff","#ff7158"][e]),t.title=e+1+" \xB7 "+i,t.setAttribute("aria-label",t.title),t.innerHTML="<kbd>"+(e+1)+'</kbd><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="'+k5[e]+'"/></svg><span>'+i+"</span>",t.onclick=()=>{Tt==="run"&&dt.use(dt.me,e)},ke("abilities").appendChild(t)});var Vf={gas:["KeyW","ArrowUp"],brake:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"]},$1=new Map,Sh=new Set;function Ca(){for(let[i,[e,t]]of Object.entries(Vf)){let n=gr.has(e)||gr.has(t)||[...$1.values()].includes(i);n?Sh.add(e):Sh.delete(e),ke(i).classList.toggle("on",n)}}function Pa(){gr.clear(),$1.clear(),Ca()}for(let i of Object.keys(Vf)){let e=ke(i);e.onpointerdown=t=>{Tt!=="run"||t.button!==0||(t.preventDefault(),e.setPointerCapture(t.pointerId),$1.set(t.pointerId,i),Ca())},e.onlostpointercapture=e.onpointercancel=e.onpointerup=t=>{$1.delete(t.pointerId)&&Ca()}}var W1=i=>+Sh.has(i);function Hf(i){if(i.code&&i.code!=="Unidentified")return i.code;let e=i.key?.toLowerCase(),t="\u0446\u0444\u044B\u0432\u043A\u0441\u0437\u044C\u0442".indexOf(e);return t>=0?"Key"+"WASDRCPMN"[t]:/^[a-z]$/.test(e)?"Key"+e.toUpperCase():/^[1-4]$/.test(e)?"Digit"+e:e===" "?"Space":i.key}addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey||i.isComposing||i.target.closest?.("input,textarea,select"))return;let e=Hf(i);if(e==="Enter"||e==="NumpadEnter"){if(i.target.closest?.("button,a[href]"))return;i.preventDefault(),i.repeat||Ta();return}if(e==="Escape"||e==="KeyP"){i.preventDefault(),i.repeat||(Tt==="paused"?Ta():Ia());return}if(Tt==="paused"&&e==="KeyN"){i.preventDefault(),i.repeat||Ta(!0);return}if(Tt==="run"&&/^(Arrow(Left|Right|Up|Down)|Key[WASDMRC]|(Digit|Numpad)[1-4]|Shift(Left|Right)?|Space)$/.test(e)&&(i.preventDefault(),!i.repeat)){if(e==="Space"||e.startsWith("Shift"))return dt.use(dt.me,0);if(/^(Digit|Numpad)[1-4]$/.test(e))return dt.use(dt.me,+e.at(-1)-1);if(e==="KeyM")return ke("mute").click();if(e==="KeyR")return ke("reset").click();if(e==="KeyC")return ke("camera").click();gr.add(e),Ca()}});addEventListener("keyup",i=>{gr.delete(Hf(i))&&Ca()});addEventListener("blur",Ia);document.onvisibilitychange=()=>{document.hidden&&Ia()};var B5=qh(null,i=>{i&&(Ia(),Pa(),st&&(xs.gain.value=0,mr.gain.value=0))}),pr=performance.now(),q1=0,_a=0,O5=Wh();function Y1(i){if(B5()){pr=i,requestAnimationFrame(Y1);return}if(O5((i-pr)/1e3,Tt==="run")){Pa(),pr=i,st&&(xs.gain.value=0,mr.gain.value=0),requestAnimationFrame(Y1);return}let e=Math.min(.09,(i-pr)/1e3);if(pr=i,(Tt==="run"||Tt==="intro")&&(Aa+=e),Tt==="run"){let t={gas:W1("KeyW","ArrowUp"),brake:W1("KeyS","ArrowDown"),steer:W1("KeyD","ArrowRight")-W1("KeyA","ArrowLeft")},n=Math.ceil(e*90);for(let s=0;s<n;s++)dt.step(e/n,t);F5()}if(st){let t=Math.abs(dt.me.v);Ma.frequency.setTargetAtTime(35+t*1.33,st.currentTime,.12),mr.gain.setTargetAtTime(Tt==="run"&&!bs?.02+t*.003:0,st.currentTime,.1),xs.gain.setTargetAtTime(Tt==="run"&&!bs?.028:0,st.currentTime,.07),wa.frequency.setTargetAtTime(42+Math.abs(dt.me.v)*2.7,st.currentTime,.09)}Tt!=="paused"&&Tt!=="done"&&Gf(Aa,e),q1++,_a+=e,_a>2&&(q1/_a<28&&gs>.65?(gs*=.83,J1()):q1/_a>54&&gs<1&&(gs=Math.min(1,gs*1.08),J1()),q1=_a=0),requestAnimationFrame(Y1)}Promise.all(dt.crew.map(i=>D5(i.id))).then(()=>{Gf(0,.01),ke("play").textContent="B\xE1ygini baslaw",ke("play").disabled=!1,pr=performance.now(),requestAnimationFrame(Y1)}).catch(i=>{console.error(i),ke("msg").textContent="Kater j\xFAklenbedi. Betti ja\u0144ala\u0144."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
