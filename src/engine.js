// Listado de oficinas y direcciones de Grupo Housfy para el desplegable de Centro de trabajo.
// Añade aquí las oficinas ("Nombre oficina – Dirección completa") en cuanto se disponga del listado definitivo.
const OFICINAS_HOUSFY=[{"e":"FINQUES FELIU, S.L.","o":[{"d":"Via Augusta, 143 Pis 3","l":"Barcelona"},{"d":"Carrer Tanger, 35","l":"Barcelona"},{"d":"Carrer Sant Jeroni, 5","l":"Cornellà"},{"d":"Carrer de la conquista, 94","l":"Badalona"},{"d":"Carrer Doctor Calsina, 308 Local","l":"Terrassa"},{"d":"Carrer del Pont de Can Vernet 12, 08173","l":"Sant Cugat"},{"d":"Carrer de Baltasar d'Espanya 27","l":"Sant Joan Despí"},{"d":"Carrer Verge dels Dolors 23, Local","l":"Sant Just Desvern"},{"d":"Carrer de las Parelladas 8, Pis 2","l":"Sitges"},{"d":"Carrer del Vallespir, 57","l":"Barcelona"},{"d":"Avenida de Madrid, 165","l":"Barcelona"}]},{"e":"HOUSFY REAL ESTATE, S.L.","o":[{"d":"Carrer Tanger, 35","l":"Barcelona"},{"d":"Carrer Rosselló, 28","l":"Barcelona"},{"d":"Calle de Bravo Murillo, 15","l":"Chamberí"},{"d":"Calle López de Hoyos, nº 117","l":"Madrid"}]},{"e":"HRE PROPERTY MGMT IBERIA, S.L.","o":[{"d":"Travesía Cdad. Dolores Hidalgo 11, 1º A","l":"Madrid"},{"d":"Calle del Ferrocarril, 37","l":"Arganzuela"},{"d":"Paseo de Alberto Palacios, 68","l":"Villaverde"},{"d":"Calle del Arroyo de la Media Legua, 64","l":"Moratalaz"},{"d":"Calle del Perú, 6","l":"Móstoles"},{"d":"Calle Suecia 83, 1º","l":"San Blas - Canillejas"},{"d":"Calle Secoya 3","l":"Carabanchel"},{"d":"Avenida de Betanzos 70, 1ºB","l":"Fuencarral - El Pardo"}]},{"e":"HRE GESTIO DE FINQUES, S.L.","o":[{"d":"Carrer Tanger, 35","l":"Barcelona"}]},{"e":"HIBO TECH SERVICES, S.L.","o":[{"d":"Carrer Tanger, 35","l":"Barcelona"}]},{"e":"UNIÓ CATALANA D'ADMINISTRADORS, S.L.","o":[{"d":"Carrer Buenos Aires, 50","l":"Barcelona"}]},{"e":"FINQUES MARTINEZ, S.L.","o":[{"d":"Carrer Bailén, 121","l":"Barcelona"}]},{"e":"DESPATX OLIVARES, S.L.","o":[{"d":"Passeig Valldaura, 128, Local 5","l":"Barcelona"}]},{"e":"HOUSFY SERVICES, S.L.","o":[{"d":"Carrer Tanger, 35","l":"Barcelona"}]},{"e":"HRE PM GIRONA, S.L.","o":[{"d":"Carrer Bilbao, 7","l":"Platja d'Aro"},{"d":"Calle de López i Puigcerver, 111","l":"Palamós"},{"d":"Av. Tarragona, 33","l":"Malgrat de Mar"},{"d":"Avinguda de Catalunya, 53B","l":"Cerdanyola del Vallès"},{"d":"Passeig Francesc Macià, 51 1ª Planta","l":"Rubí"}]},{"e":"SERRA EXPERIÈNCIA IMMOBILIÀRIA, S.L.U.","o":[{"d":"Carrer de Sant Pius, 17","l":"Vilanova i la Geltrú"},{"d":"Rambla Principal, 26","l":"Vilanova i la Geltrú"},{"d":"Avinguda Tarragona, 8","l":"Vilafranca del Penedès"},{"d":"Carrer Carç, 56","l":"Sant Pere de Ribes"},{"d":"Passeig de Vilanova, 8","l":"Sitges"}]}];
const normEmp=x=>String(x||"").toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^A-Z0-9]/g,"");
const ofiTxt=o=>o.d+", "+o.l;
const EMPRESAS=["FINQUES FELIU, S.L.", "HOUSFY REAL ESTATE, S.L.", "HRE PROPERTY MGMT IBERIA, S.L.", "HRE GESTIO DE FINQUES, S.L.", "HIBO TECH SERVICES, S.L.", "UNIÓ CATALANA D'ADMINISTRADORS, S.L.", "FINQUES MARTINEZ, S.L.", "DESPATX OLIVARES, S.L.", "HOUSFY SERVICES, S.L.", "HRE PM GIRONA, S.L.", "SERRA EXPERIÈNCIA IMMOBILIÀRIA, S.L.U."];
(function(){try{const B=window.__COURSE_BUILD__,k="prl_ofi_build";const o=localStorage.getItem(k);localStorage.setItem(k,B);if(o&&o!==B&&!sessionStorage.getItem("rl_"+B)){sessionStorage.setItem("rl_"+B,"1");location.reload()}}catch(e){}})();
setInterval(()=>{fetch(location.pathname+"?v="+Date.now(),{cache:"no-store"}).then(r=>r.text()).then(t=>{const m=t.match(/__COURSE_BUILD__="([^"]+)"/);if(m&&m[1]!==window.__COURSE_BUILD__&&!sessionStorage.getItem("rl_"+m[1])){try{tick(2)}catch(e){}sessionStorage.setItem("rl_"+m[1],"1");localStorage.setItem("prl_ofi_build",m[1]);setTimeout(()=>location.reload(),400)}}).catch(()=>{})},600000);
const KEY="curso-prl-ofi-v1";
const SK="curso-prl-ofi-session",TK="curso-prl-ofi-theme",RK_="curso-prl-ofi-recent";
const API=location.hostname==="curso-prl-oficina-housfy.onrender.com"?"https://curso-prl-taf-api.onrender.com":(location.protocol==="file:"?"https://curso-prl-taf-api.onrender.com":"");
const LS={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let REV=false,REVTOK=null;const REVH="a9f38bde2027987d98f82f09c9675126ee5efeae08b9ff1762ba75e3e0d58e28";
let U=null,TOKEN=null,st={done:{},scores:{}},syncT=null,syncing=false,ver=0,again=false;
async function api(p,o={}){const r=await fetch(API+p,{...o,headers:{"Content-Type":"application/json",...(TOKEN?{Authorization:"Bearer "+TOKEN}:{}),...(o.headers||{})}});let j={};try{j=await r.json()}catch(e){}return{ok:r.ok,status:r.status,j}}
function syncState(s){const el=document.getElementById("sync");if(!el)return;el.dataset.s=s;el.textContent={ok:"☁️ Sincronizado",wait:"⏳ Guardando…",off:"📴 Sin conexión · guardado en este dispositivo",err:"⚠️ Pendiente de sincronizar"}[s]||"";}
const save=()=>{if(!U||REV)return;acc();ver++;st.dirty=1;LS.set(KEY+":"+U.dni,st);clearTimeout(syncT);syncState("wait");syncT=setTimeout(sync,800)};
async function sync(){if(!U||!TOKEN||REV)return;if(syncing){again=true;return}if(!navigator.onLine){syncState("off");return}syncing=true;const v0=ver;try{const{dirty,...p}=st,lo={timeByKey:st.timeByKey,attempts:st.attempts},r=await api("/api/progress",{method:"PUT",body:JSON.stringify({progress:p})});
if(r.status===401){syncing=false;expired();return}if(!r.ok&&r.status!==409)throw 0;if(ver===v0||r.status===409){const last=st.last,ts=st.timeSec|0;st={...r.j.progress,last};st.timeSec=Math.max(st.timeSec|0,ts);mx(st,lo);LS.set(KEY+":"+U.dni,st);syncState("ok");refreshNav()}else again=true}catch(e){syncState(navigator.onLine?"err":"off")}syncing=false;if(again){again=false;sync()}}
function mx(a,b){for(const f of["timeByKey","attempts"]){a[f]=Object.assign({},a[f]||{});for(const k in(b&&b[f])||{})a[f][k]=Math.max(a[f][k]|0,b[f][k]|0)}return a}
const att=k=>{st.attempts=st.attempts||{};st.attempts[k]=(st.attempts[k]|0)+1};
// Tiempo de conexión: segundos activos con sesión iniciada y pestaña visible
let tLast=null;const fmtT=t=>{t=Math.floor((t||0)/60);return Math.floor(t/60)+" h "+(t%60)+" min"};
function acc(){const now=Date.now(),vis=document.visibilityState==="visible";let add=0;if(U&&tLast!=null){const dt=Math.round((now-tLast)/1000);if(dt>0&&dt<=120){st.timeSec=(st.timeSec|0)+dt;add=dt;const vk=vkey(curV);if(vk){st.timeByKey=st.timeByKey||{};st.timeByKey[vk]=(st.timeByKey[vk]|0)+dt}}}tLast=U&&vis?now:null;return add}
function tick(flush){if(acc()>0||flush===2){if(!U)return;if(flush===2){st.dirty=1;ver++;LS.set(KEY+":"+U.dni,st);sync()}else save()}}
["pointerdown","keydown","click","touchstart","scroll"].forEach(e=>addEventListener(e,()=>{if(U&&tLast==null&&document.visibilityState==="visible")tLast=Date.now()},{passive:true,capture:true}));
setInterval(()=>tick(),30000);
document.addEventListener("visibilitychange",()=>tick(document.visibilityState==="hidden"?2:0));
addEventListener("pagehide",()=>{tick(2)});
let curV={p:"home"};function refreshNav(){if(U&&nav.innerHTML){renderNav(curV);progress()}}
addEventListener("online",()=>{if(U)sync()});addEventListener("offline",()=>syncState("off"));
const $=s=>document.querySelector(s),main=$("#main"),nav=$("#nav");
let TH;const theme=t=>{TH=t;document.documentElement.dataset.theme=t;$("#theme").textContent=t==="dark"?"☀️":"🌙";LS.set(TK,t)};
theme(LS.get(TK,null)||LS.get(KEY,{}).theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
$("#theme").onclick=()=>theme(TH==="dark"?"light":"dark");
$("#menu").onclick=()=>nav.classList.toggle("open");
const FINALN=15,EXAMN=25;
const isGameOnly=m=>!!(MODS[m].game&&!(MODS[m].fq&&MODS[m].fq.length));
const mins=m=>MODS[m].L.reduce((a,l)=>a+l.min,0)+MODS[m].fmin;
const TOT=()=>MODS.reduce((a,_,m)=>a+mins(m),0)+20;
const hm=t=>(t>=60?Math.floor(t/60)+" h ":"")+(t%60?t%60+" min":"");
const keys=m=>MODS[m].L.map((_,i)=>m+"-"+i).concat(m+"-final");
const modPct=m=>{const ks=keys(m);return Math.round(ks.filter(k=>st.done[k]).length/ks.length*100)};
const allKeys=()=>MODS.flatMap((_,m)=>keys(m)).concat("exam");
// Avance secuencial: cada hito exige tener aprobado el anterior
function locked(k){if(REV)return false;const o=allKeys(),i=o.indexOf(k);return i>0&&!st.done[o[i-1]]}
function lockMsg(k){if(k==="exam")return"El examen final se abre cuando hayas completado todas las lecciones, juegos y tests del curso.";const[m,p]=k.split("-");
if(p==="final")return(isGameOnly(+m)?"El juego":"El test final")+" de la lección "+(+m)+" se abre cuando hayas completado todos sus apartados.";
if(+p>0)return"Para abrir este apartado debes completar antes el apartado "+(+m)+"."+(+p)+".";return"La lección "+(+m)+" se abre cuando hayas completado la evaluación de la lección "+(+m-1)+"."}
const vkey=v=>v.p==="exam"?"exam":(v.m!=null?v.m+"-"+v.p:null);
const LK=k=>locked(k)?` title="🔒 ${esc(lockMsg(k))}" aria-disabled="true"`:"";
function progress(){const ks=allKeys(),p=Math.round(ks.filter(k=>st.done[k]).length/ks.length*100);$("#bar").style.width=p+"%";$("#pct").textContent=p+"%";}
function renderNav(v){nav.innerHTML=`<a data-v="home" class="${v.p==="home"?"on":""}">🏠 Portada</a>`+MODS.map((M,m)=>`<details class="ng" ${v.m===m||v.p==="home"?"open":""}><summary>Lección ${m} <small>· ${modPct(m)}%</small></summary>`+M.L.map((l,i)=>`<a data-v="${m}-${i}" class="${v.m===m&&v.p===i?"on":""}${locked(m+"-"+i)?" lk":""}"${LK(m+"-"+i)}>${l.ico} ${m}.${i+1} ${l.t}<span class="ck">${st.done[m+"-"+i]?"✅":locked(m+"-"+i)?"🔒":""}</span></a>`).join("")+`<a data-v="${m}-final" class="${v.m===m&&v.p==="final"?"on":""}${locked(m+"-final")?" lk":""}"${LK(m+"-final")}>${isGameOnly(m)?"🎮 Juego de la lección":"🏁 Test final de la lección"}<span class="ck">${st.done[m+"-final"]?"✅":locked(m+"-final")?"🔒":""}</span></a></details>`).join("")+`<a data-v="exam" class="${v.p==="exam"?"on":""}${locked("exam")?" lk":""}"${LK("exam")}>🎓 Examen final del curso<span class="ck">${st.exam&&st.exam.pass?"✅":locked("exam")?"🔒":""}</span></a><a data-v="account" class="${v.p==="account"?"on":""}">👤 Mi cuenta y registro</a><p style="font-size:.8rem;color:var(--mut);padding:8px">Tu progreso se guarda en tu cuenta y se sincroniza entre dispositivos. <span id="sync"></span></p>`;
nav.querySelectorAll("a").forEach(a=>a.onclick=()=>go(parse(a.dataset.v)));syncState(st.dirty?(navigator.onLine?"err":"off"):"ok");}
function parse(s){if(!s||s==="home")return{p:"home"};if(s==="exam"||s==="account")return{p:s};const[m,p]=s.split("-");if(!MODS[+m]||!(p==="final"||MODS[+m].L[+p]))return{p:"home"};return{m:+m,p:p==="final"?"final":+p}}
function go(v){if(!U){auth();return}const vk=vkey(v);if(vk&&locked(vk)){lockView(vk);return}curV=v;nav.classList.remove("open");st.last=(v.p==="home"||v.p==="exam"||v.p==="account")?v.p:v.m+"-"+v.p;save();renderNav(v);progress();
if(v.p==="home")home();else if(v.p==="exam")exam();else if(v.p==="account")account();else if(v.p==="final")finalTest(v.m);else lesson(v.m,v.p);main.firstElementChild.classList.add("view");scrollTo({top:0,behavior:"smooth"});}
function lockView(k){nav.classList.remove("open");renderNav(curV);progress();const nx=nextStep();main.innerHTML=`<div class="view"><div class="card alert lockv" role="alert"><h2>🔒 Contenido bloqueado</h2><p>${esc(lockMsg(k))}</p><p>El curso se realiza en orden: cada lección se abre al aprobar el test de la anterior (70 % de aciertos), el test final de cada lección al aprobar todos sus apartados, la siguiente lección al aprobar el test final de la anterior y el examen final al aprobarlo todo.</p><button class="btn" id="gonx">Ir a lo pendiente ▶</button></div></div>`;$("#gonx").onclick=()=>go(parse(nx));scrollTo({top:0,behavior:"smooth"})}
function nextStep(){for(let m=0;m<MODS.length;m++){const i=MODS[m].L.findIndex((_,j)=>!st.done[m+"-"+j]);if(i>=0)return m+"-"+i;if(!st.done[m+"-final"])return m+"-final"}return "exam"}
const RACK=`<button type="button" class="hzoom" aria-label="Ampliar la imagen de portada"><img class="zoom" src="assets/portada.webp" data-hd="assets/portada-hd.webp" alt="Equipo de oficina del sector inmobiliario trabajando en un espacio luminoso y ordenado">🔍 Ver imagen</button>`;
function heroX(){const nL=MODS.reduce((a,M)=>a+M.L.length,0),nQ=MODS.reduce((a,M)=>a+M.L.reduce((b,l)=>b+l.q.length,0)+(M.fq?M.fq.length:0),0);
const ks=allKeys(),dn=ks.filter(k=>st.done[k]).length,pc=Math.round(dn/ks.length*100),nx=nextStep();
const mc=MODS.map((M,m)=>`<div class="mc lc" data-v="${nx.startsWith(m+"-")?nx:m+"-0"}"><span class="n" aria-hidden="true">${String(m).padStart(2,"0")}</span><span class="tag">Lección ${m}</span><h3>${M.t}</h3><p>${M.L.length} ${M.L.length===1?"lección":"lecciones"}</p><div class="mp"><i style="width:${modPct(m)}%"></i></div></div>`).join("");
return `<section class="hx hxp"><div><img class="logo-x" src="${LOGO}" alt="PREVIJOB · Servicio de Prevención"><br><span class="eyb">Formación PRL · Art. 19 Ley 31/1995</span><h2>Personal de oficinas · Grupo Housfy: <em>trabaja seguro</em></h2><p class="sub">Formación en prevención de riesgos laborales específica de tu puesto, basada en la evaluación de riesgos del centro: cada riesgo, su valoración y sus medidas preventivas, emergencias y primeros auxilios.</p>
<div class="cta"><button class="go lc" data-v="${nx}">${dn?"Continuar curso ▶":"Empezar curso ▶"}</button><button class="go2 lc" data-v="0-1">🎯 Riesgos de tu puesto</button></div>
<div class="pbar"><small>Tu progreso: ${pc}% (${dn}/${ks.length} hitos)</small><div><i style="width:${pc}%"></i></div></div></div>${RACK}</section>
<div class="stats"><div class="stat"><b>${MODS.length}</b><span>lecciones</span></div><div class="stat"><b>${nL}</b><span>apartados</span></div><div class="stat"><b>${nQ+EXAMN}</b><span>preguntas de autoevaluación</span></div></div>
<div class="mods">${mc}</div>`}
function home(){main.innerHTML=`<div>`+heroX()+`<div class="sech">Contenido del curso</div>`+MODS.map((M,m)=>`<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><div><span class="tag">Lección ${m}</span><h3 style="margin:.3em 0">${M.t}</h3><p style="color:var(--mut);margin:0">${M.s}</p></div><button class="btn st" data-m="${m}">${modPct(m)?"Continuar ▶":"Empezar ▶"}</button></div><div class="mp"><i style="width:${modPct(m)}%"></i></div><div class="grid">${M.L.map((l,i)=>`<div class="card lc" data-v="${m}-${i}"><div style="font-size:1.7rem">${l.ico}</div><span class="tag">Lección ${m}.${i+1}</span><h4>${l.t}</h4><p style="color:var(--mut);margin:0;font-size:.88rem">${l.q.length?l.q.length+" preguntas · "+(st.scores[m+"-"+i]!=null?"Nota: "+st.scores[m+"-"+i]+"/"+l.q.length:locked(m+"-"+i)?"🔒 Bloqueada":"Pendiente"):"Lectura · "+(st.done[m+"-"+i]?"Leído ✅":locked(m+"-"+i)?"🔒 Bloqueada":"Pendiente")}</p></div>`).join("")}<div class="card lc" data-v="${m}-final"><div style="font-size:1.7rem">${isGameOnly(m)?"🎮":"🏁"}</div><span class="tag t2">${isGameOnly(m)?"Actividad":"Evaluación"}</span><h4>${isGameOnly(m)?"Juego de la lección":"Test final de la lección"}</h4><p style="color:var(--mut);margin:0;font-size:.88rem">${isGameOnly(m)?"Juego interactivo":(M.fq?M.fq.length:0)+" preguntas"} · ${st.done[m+"-final"]?"Superado ✅":locked(m+"-final")?"🔒 Bloqueado":"Pendiente"}</p></div></div></div>`).join("")+`<div class="card lc" data-v="exam" style="border-top:3px solid var(--acc2)"><span class="tag t2">Evaluación final del curso</span><h3 style="margin:.3em 0">🎓 Examen final del curso</h3><p style="color:var(--mut);margin:0">${EXAMN} preguntas al azar de todo el curso (aprobado con el 70 %). ${st.exam?"Mejor nota: "+st.exam.ok+"/"+st.exam.n+(st.exam.pass?" ✅":""):"Pendiente"}</p></div><div class="card note"><b>ℹ️ Fuentes del curso.</b> Evaluación de riesgos laborales del puesto «Personal de oficinas» de las sociedades del Grupo Housfy, lugares de trabajo y medidas preventivas; RD 488/1997 sobre pantallas de visualización; Ley 31/1995 de Prevención de Riesgos Laborales (art. 19). Los fragmentos de normativa que no proceden de la evaluación se marcan como <b>Texto legal</b>.</div></div></div>`;
main.querySelectorAll(".lc").forEach(c=>c.onclick=()=>go(parse(c.dataset.v)));
main.querySelectorAll(".st").forEach(b=>b.onclick=()=>{const m=+b.dataset.m,nx=MODS[m].L.findIndex((_,i)=>!st.done[m+"-"+i]);go({m,p:nx<0?"final":nx})});}
function quizHTML(qs,id){return qs.map((q,k)=>`<div class="q" data-k="${k}"><p>${k+1}. ${q[0]}</p>${q[1].map((o,j)=>`<button class="opt" data-j="${j}">${"abcd"[j]}) ${o}</button>`).join("")}<div class="fb" role="status"></div></div>`).join("")+`<div class="score" id="sc-${id}"></div>`;}
function bindQuiz(qs,id,need,onDone){let ans=0,ok=0;main.querySelectorAll(".q").forEach(el=>{const q=qs[+el.dataset.k];el.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const j=+b.dataset.j,bs=el.querySelectorAll(".opt");bs.forEach(x=>x.disabled=true);bs[q[2]].classList.add("ok");const fb=el.querySelector(".fb");
if(j===q[2]){ok++;fb.textContent="✔ ¡Correcto!";fb.style.color="var(--ok)"}else{b.classList.add("ko");fb.textContent="✘ Incorrecto. Respuesta correcta: "+q[1][q[2]];fb.style.color="var(--ko)"}
if(++ans===qs.length){const s=$("#sc-"+id);s.innerHTML=`Puntuación: ${ok}/${qs.length} ${ok>=need?"🎉 ¡Superado!":"🔁 Repasa la lección y vuelve a intentarlo."} <button id="retry-${id}">Repetir</button>`;$("#retry-"+id).onclick=()=>go(parse(st.last));onDone(ok)}})});}
// ---- Juego con código de desbloqueo (Genially u otro HTML estático, p. ej. genially/leccion0/genially.html) ----
// Un apartado con «game:{src,t}» muestra el juego y un campo de código ANTES del test de autoevaluación; el test (y todo lo posterior) queda
// bloqueado hasta acertar el código. El código NO está en este JS: lo valida la API (/api/juego) y la API guarda quién lo ha superado.
// En modo revisión el test no se bloquea y el código se puede probar (/api/juego/revision, con el token de revisión).
const gOk=(g,k)=>!g||REV||!!st.done[k]||!!(st.juegos&&st.juegos[k]);
const gOnly=k=>/-final$/.test(k)&&isGameOnly(+k.split("-")[0]);
const gLab=k=>gOnly(k)?"actividad de la lección":(/-final$/.test(k)?"test final de la lección":"test de autoevaluación");
function gameHTML(g,k){if(!g)return"";const ok=gOk(g,k)&&!REV,id="g"+k;
return`<div class="card game" id="gm-${k}"><h3>🎮 ${g.t}</h3><p style="color:var(--mut);margin-top:0">Juega y al final apunta el código que aparece en pantalla.</p>
<div class="gframe"><iframe src="${g.src}" title="${g.t}" loading="lazy" allow="fullscreen" allowfullscreen></iframe></div>
<form class="gcode" id="gf-${k}" autocomplete="off" ${ok?"hidden":""}><label for="gi-${k}"><b>🔑 Código del juego</b></label><input id="gi-${k}" type="text" maxlength="40" autocapitalize="characters" spellcheck="false" placeholder="Escribe aquí el código" required><button class="btn" type="submit">Comprobar código</button></form>
<p class="gmsg" id="gs-${k}" role="status" aria-live="polite">${ok?(gOnly(k)?"✅ ¡Juego superado! Ya puedes pasar a la siguiente lección.":"✅ Código correcto: el "+gLab(k)+" está desbloqueado."):""}</p>
${REV?'<p class="gmsg" style="color:var(--mut)">👁️ Modo revisión: el test no se bloquea; aquí puedes probar el código del juego.</p>':""}
<p class="gmsg gl" id="gl-${k}" ${gOk(g,k)?"hidden":""}>🔒 ${gOnly(k)?"La siguiente lección se desbloquea al introducir el código del juego.":"El "+gLab(k)+" (y las lecciones siguientes) se desbloquean al introducir el código del juego."}</p></div>`}
function bindGame(g,k){if(!g)return;const f=$("#gf-"+k),s=$("#gs-"+k),inp=$("#gi-"+k);if(!f)return;
f.onsubmit=async ev=>{ev.preventDefault();const code=inp.value.trim();if(!code)return;const b=f.querySelector("button");b.disabled=true;s.style.color="var(--mut)";s.textContent="Comprobando…";
try{const r=REV?await api("/api/juego/revision",{method:"POST",headers:{"X-Revision":REVTOK||""},body:JSON.stringify({key:k,code})}):await api("/api/juego",{method:"POST",body:JSON.stringify({key:k,code})});
if(r.status===401&&!REV){expired();return}
if(r.ok&&r.j.ok){s.style.color="var(--ok)";f.hidden=true;
const only=gOnly(k);s.textContent=only?"✅ ¡Juego superado! Ya puedes pasar a la siguiente lección.":"✅ Código correcto: "+gLab(k)+" desbloqueado.";
if(!REV){st.juegos=Object.assign({},st.juegos,r.j.progress&&r.j.progress.juegos,{[k]:1});if(only){st.scores[k]=0;st.done[k]=1;save();refreshNav()}else LS.set(KEY+":"+U.dni,st)}
const q=$("#qc-"+k),l=$("#gl-"+k);if(q)q.hidden=false;if(l)l.hidden=true;if(q)q.scrollIntoView({behavior:"smooth",block:"start"})}
else{s.style.color="var(--ko)";s.textContent="✘ "+(r.j&&r.j.error||"No se pudo comprobar el código.");inp.select()}}
catch(e){s.style.color="var(--ko)";s.textContent="✘ No se pudo comprobar el código. Revisa tu conexión e inténtalo de nuevo."}
b.disabled=false}}
function lesson(m,i){const LL=MODS[m].L,l0=LL[i],hasQ=l0.q&&l0.q.length>0,l=Object.assign({},l0,{q:hasQ?l0.q.map(q=>{const o=shuffle(q[1].map((t,j)=>({t,c:j===q[2]})));return[q[0],o.map(x=>x.t),o.findIndex(x=>x.c)]}):[]}),k=m+"-"+i,need=Math.ceil(l.q.length*.7),nxLabel=i<LL.length-1?"Lección "+m+"."+(i+2):(isGameOnly(m)?"Juego de la lección":"Test final de la lección");main.innerHTML=`<div><span class="tag">Lección ${m} · Apartado ${i+1} de ${LL.length}</span><h2>${l.ico} ${l.t}</h2><div class="meta"><span>${hasQ?"📝 "+l.q.length+" preguntas":"📖 Lectura"}</span><span>📚 ${l.src}</span></div>
<div class="card"><b>🎯 Objetivos.</b> Al terminar esta lección podrás:${UL(l.obj)}</div>
${l.b.map((b,j)=>`<details class="bl" ${j<2?"open":""}><summary>${b[0]}</summary><div>${b[1]}</div></details>`).join("")}
<div class="card key"><b>💡 Idea clave.</b> ${l.key}</div>
${hasQ?`${gameHTML(l.game,k)}<div class="card" id="qc-${k}" ${gOk(l.game,k)?"":"hidden"}><h3>📝 Autoevaluación</h3><p style="color:var(--mut)">Necesitas ${need} aciertos de ${l.q.length} para dar la lección por superada.</p>${quizHTML(l.q,"q"+k)}</div>`:`<div class="card" style="text-align:center">${st.done[k]?`<p style="color:var(--ok);font-weight:700;margin:0">✅ Apartado completado.</p>`:`<button class="go" id="rdone">✅ Marcar apartado como leído y continuar ▶</button>`}</div>`}
<div class="pn"><button id="prev">◀ ${i?"Lección "+m+"."+i:"Portada"}</button><button class="btn" id="next">${nxLabel} ▶</button></div></div>`;
if(hasQ){bindGame(l.game,k);bindQuiz(l.q,"q"+k,need,ok=>{att(k);st.scores[k]=Math.max(ok,st.scores[k]||0);if(ok>=need)st.done[k]=1;save();renderNav({m,p:i});progress()})}else{const rb=$("#rdone");if(rb)rb.onclick=()=>{st.scores[k]=0;st.done[k]=1;save();renderNav({m,p:i});progress();go({m,p:i<LL.length-1?i+1:"final"})}}
$("#prev").onclick=()=>go(i?{m,p:i-1}:{p:"home"});$("#next").onclick=()=>{if(!hasQ&&!st.done[k]){st.scores[k]=0;st.done[k]=1;save();renderNav({m,p:i});progress()}go({m,p:i<LL.length-1?i+1:"final"})};bindMedia();}
function shuffle(a){for(let k=a.length-1;k>0;k--){const r=Math.floor(Math.random()*(k+1));[a[k],a[r]]=[a[r],a[k]]}return a}
function finalTest(m){const k=m+"-final",g=MODS[m].game;
if(isGameOnly(m)){main.innerHTML=`<div><div class="hero"><span class="tag" style="background:#ffffff22;color:#fff;border-color:#ffffff55">Actividad práctica</span><h2>🎮 Juego · Lección ${m}: ${MODS[m].t}</h2><p>Completa el juego e introduce el código final para superar la lección y desbloquear la siguiente.</p></div>
${gameHTML(g,k)}
<div class="pn"><button id="prev">◀ Último apartado</button><button class="btn" id="next">${m<MODS.length-1?"Lección "+(m+1):"Examen final"} ▶</button></div></div>`;
bindGame(g,k);$("#prev").onclick=()=>go({m,p:MODS[m].L.length-1});$("#next").onclick=()=>go(m<MODS.length-1?{m:m+1,p:0}:{p:"exam"});return}
const pool=shuffle((MODS[m].fq||[]).slice());
const n=Math.min(FINALN,pool.length),need=Math.ceil(n*.7);
const qs=pool.slice(0,n).map(q=>{const o=shuffle(q[1].map((t,j)=>({t,c:j===q[2]})));return[q[0],o.map(x=>x.t),o.findIndex(x=>x.c)]});
main.innerHTML=`<div><div class="hero"><span class="tag" style="background:#ffffff22;color:#fff;border-color:#ffffff55">Evaluación</span><h2>🏁 Test final · Lección ${m}: ${MODS[m].t}</h2><p>${n} preguntas nuevas de repaso. Necesitas ${need} aciertos (70 %). ${st.scores[k]!=null?"Mejor nota: "+st.scores[k]+"/"+n:""}</p></div>
<div class="card" id="qc-${k}">${quizHTML(qs,"f"+m)}</div>
<div class="pn"><button id="prev">◀ Último apartado</button><button class="btn" id="next">${m<MODS.length-1?"Lección "+(m+1):"Examen final"} ▶</button></div></div>`;
bindQuiz(qs,"f"+m,need,ok=>{att(k);st.scores[k]=Math.max(ok,st.scores[k]||0);if(ok>=need)st.done[k]=1;save();renderNav({m,p:"final"});progress()});
$("#prev").onclick=()=>go({m,p:MODS[m].L.length-1});$("#next").onclick=()=>go(m<MODS.length-1?{m:m+1,p:0}:{p:"exam"});}

let REVSIG=false;
// Firma previa al examen final: entrega de información (art. 18 LPRL) y consentimiento/renuncia a la vigilancia de la salud (art. 22 LPRL)
function firma(){const hoy=new Date().toLocaleDateString("es-ES");
main.innerHTML=`<div><div class="hero"><span class="tag" style="background:#ffffff22;color:#fff;border-color:#ffffff55">Antes del examen final</span><h2>✍️ Entrega de información y revisión médica</h2><p>Antes de hacer el examen final, firma la recepción de la información de tu puesto y elige si quieres hacer la revisión médica. Solo se firma una vez.</p></div>
<form class="card af sigf" id="sgf" novalidate>
<h3>1. Entrega de información (art. 18 LPRL)</h3>
<p>Yo, <b>${esc(U.name)}</b>, con DNI/NIE <b>${esc(U.dni)}</b>, de la empresa <b>${esc(U.company)}</b>, puesto de trabajo <b>Personal de oficinas</b>, reconozco haber recibido la información de los riesgos específicos que afectan a mi puesto de trabajo o función y de las medidas de protección y prevención aplicables a los mismos, según establece el artículo 18 de la Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales. La información entregada es el contenido de este curso.</p>
<div class="sgg"><label>Centro de trabajo (oficina y dirección) *<select id="sgc_sel" required>${(()=>{const me=normEmp(U.company),gs=OFICINAS_HOUSFY.slice().sort((a,b)=>(normEmp(b.e)===me)-(normEmp(a.e)===me));return'<option value="">— Selecciona tu oficina —</option>'+gs.map(g=>`<optgroup label="${esc(g.e)}">${g.o.map(o=>`<option value="${esc(ofiTxt(o))}" data-l="${esc(o.l)}">${esc(ofiTxt(o))}</option>`).join("")}</optgroup>`).join("")})()}<option value="__OTROS__">Otros (especificar)</option></select></label><label>Localidad *<input id="sgl" maxlength="80" required placeholder="Ej.: Barcelona"></label></div>
<div id="sgc_ow" style="margin-top:8px" hidden><label>Indica tu oficina y dirección *<input id="sgc" maxlength="120" placeholder="Ej.: Oficina de Barcelona, C/ …"></label></div>
<p class="dlinfo"><a href="informacion-puesto-oficinas-housfy.pdf" download="Informacion-del-puesto-personal-de-oficinas-Grupo-Housfy.pdf">📄 Descargar la información de tu puesto (PDF)</a><span class="hint">Puedes descargarla y conservarla. Recoge los riesgos de tu puesto y las medidas preventivas (el contenido de este curso, sin las pruebas).</span></p>
<label class="chk"><input type="checkbox" id="sgi"> Declaro que he recibido la información de los riesgos de mi puesto y de sus medidas preventivas *</label>
<h3>2. Reconocimientos médicos (art. 22 LPRL)</h3>
<p>De acuerdo con los artículos 196 y 197 de la Ley General de la Seguridad Social y el artículo 22 de la Ley de Prevención de Riesgos Laborales, la empresa tiene el deber de vigilar periódicamente el estado de salud de sus trabajadores y solicita tu consentimiento para realizar los reconocimientos médicos que con carácter general se hacen a todos los trabajadores de la empresa, así como los específicos que, por las características de tu trabajo o la reglamentación vigente, indique la evaluación de riesgos.</p>
<p>Los resultados de los reconocimientos son <b>confidenciales</b>: el personal sanitario no puede transmitir a la empresa ni a terceros el resultado del control sanitario salvo que lo autorices expresamente (art. 22.3 y 22.4 LPRL). A la empresa solo le consta tu <b>aptitud</b> para el puesto.</p>
<div class="sgr"><label class="chk"><input type="radio" name="sgm" value="1"> <b>Autorizo</b> la realización de los reconocimientos médicos indicados</label><label class="chk"><input type="radio" name="sgm" value="0"> <b>No autorizo</b> la realización de los reconocimientos médicos indicados</label></div>
<h3>3. Tu firma</h3>
<p style="font-size:.9rem;color:var(--mut)">Firma dentro del recuadro con el dedo, el lápiz o el ratón. Fecha: ${hoy}.</p>
<div class="sigbox"><canvas id="sgcv" aria-label="Recuadro para firmar"></canvas><span class="sigph" id="sgph">Firma aquí</span></div>
<p><button type="button" id="sgclr">🧽 Borrar firma</button></p>
<p class="err" id="sgerr" role="alert"></p>
<button class="go" type="submit">Firmar y continuar al examen ▶</button></form>
<div class="pn"><button id="prev">◀ Portada</button></div></div>`;
$("#prev").onclick=()=>go({p:"home"});
const cv=$("#sgcv"),cx=cv.getContext("2d");let drawn=false,dn=false,lp=null;
const fit=()=>{const r=cv.getBoundingClientRect(),d=Math.max(1,devicePixelRatio||1);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);cx.setTransform(d,0,0,d,0,0);cx.lineWidth=2.4;cx.lineCap="round";cx.lineJoin="round";cx.strokeStyle="#0b2a4a";drawn=false;$("#sgph").hidden=false};
fit();addEventListener("resize",()=>{if(!drawn&&document.body.contains(cv))fit()});
const pt=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);dn=true;lp=pt(e);cx.beginPath();cx.arc(lp[0],lp[1],1.1,0,7);cx.fill();drawn=true;$("#sgph").hidden=true};
cv.onpointermove=e=>{if(!dn)return;e.preventDefault();const p=pt(e);cx.beginPath();cx.moveTo(lp[0],lp[1]);cx.lineTo(p[0],p[1]);cx.stroke();lp=p};
cv.onpointerup=cv.onpointercancel=()=>{dn=false};
$("#sgclr").onclick=()=>{cx.clearRect(0,0,cv.width,cv.height);fit()};
const sgs=$("#sgc_sel"),sgow=$("#sgc_ow"),sgi_c=$("#sgc");sgs.onchange=()=>{const ot=sgs.value==="__OTROS__";sgow.hidden=!ot;sgi_c.required=ot;if(ot)sgi_c.focus();else{const op=sgs.selectedOptions[0];if(op&&op.dataset.l)$("#sgl").value=op.dataset.l}};
{const pc=U&&U.firma&&U.firma.centro;if(pc){const op=[...sgs.options].find(o=>o.value===pc);if(op)sgs.value=pc;else{sgs.value="__OTROS__";sgi_c.value=pc}sgs.onchange()}}
$("#sgf").onsubmit=async ev=>{ev.preventDefault();const er=$("#sgerr"),c=(sgs.value==="__OTROS__"?sgi_c.value:sgs.value).trim(),l=$("#sgl").value.trim(),mr=main.querySelector("input[name=sgm]:checked");const bad=[];
if(c.length<3)bad.push("centro de trabajo");if(l.length<2)bad.push("localidad");if(!$("#sgi").checked)bad.push("confirmar que has recibido la información");if(!mr)bad.push("elegir si autorizas o no la revisión médica");if(!drawn)bad.push("tu firma en el recuadro");
if(bad.length){er.textContent="Falta: "+bad.join(", ")+".";return}
const o=document.createElement("canvas");o.width=600;o.height=Math.round(600*cv.height/cv.width);const ox=o.getContext("2d");ox.fillStyle="#fff";ox.fillRect(0,0,o.width,o.height);ox.drawImage(cv,0,0,o.width,o.height);const sig=o.toDataURL("image/png");
if(REV){REVSIG=true;exam();return}
const b=ev.target.querySelector("button[type=submit]");b.disabled=true;er.textContent="Guardando la firma…";
try{const r=await api("/api/firma",{method:"POST",body:JSON.stringify({info:true,medical:mr.value==="1",centro:c,localidad:l,signature:sig})});
if(r.status===401){expired();return}if(!r.ok){er.textContent=r.j.error||"No se pudo guardar la firma.";b.disabled=false;return}
U={...U,firma:r.j.firma};LS.set(SK,{token:TOKEN,user:U});exam()}catch(e){er.textContent="No hay conexión con el servidor. La firma necesita conexión a internet; inténtalo de nuevo.";b.disabled=false}}}
function exam(){if(REV?!REVSIG:!(U&&U.firma)){firma();return}const pool=shuffle(MODS.flatMap(M=>M.L.flatMap(l=>l.q.concat(l.eq||[])).concat(M.fq||[])));const n=Math.min(EXAMN,pool.length),need=Math.ceil(n*.7);
const qs=pool.slice(0,n).map(q=>{const o=shuffle(q[1].map((t,j)=>({t,c:j===q[2]})));return[q[0],o.map(x=>x.t),o.findIndex(x=>x.c)]});
main.innerHTML=`<div><div class="hero"><span class="tag" style="background:#ffffff22;color:#fff;border-color:#ffffff55">Evaluación final del curso</span><h2>🎓 Examen final</h2><p>${n} preguntas al azar de un banco de ${pool.length}, de todas las lecciones. Necesitas ${need} aciertos (70 %) para superar el curso (APTO). ${st.exam?"Mejor nota: "+st.exam.ok+"/"+st.exam.n:""}</p></div><div class="card">${quizHTML(qs,"ex")}</div><div class="pn"><button id="prev">◀ Portada</button><button class="btn" id="next">👤 Mi cuenta ▶</button></div></div>`;
bindQuiz(qs,"ex",need,ok=>{att("exam");const pass=ok>=need,d=new Date().toISOString().slice(0,10);if(!st.exam||ok>st.exam.ok||(pass&&!st.exam.pass))st.exam={ok,n,pass:pass||(st.exam&&st.exam.pass)||false,date:pass?d:(st.exam&&st.exam.date)||d};if(pass)st.done.exam=1;save();renderNav({p:"exam"});progress()});
$("#prev").onclick=()=>go({p:"home"});$("#next").onclick=()=>go({p:"account"});}
function bindMedia(){}
let LBret=null;
function lbClose(){const b=document.querySelector(".lb");if(!b)return;b.remove();document.documentElement.classList.remove("lbo");if(LBret&&LBret.focus)LBret.focus();LBret=null}
function lbOpen(im){lbClose();LBret=im;const hd=im.dataset.hd||im.currentSrc||im.src;const b=document.createElement("div");b.className="lb";b.setAttribute("role","dialog");b.setAttribute("aria-modal","true");b.setAttribute("aria-label","Imagen ampliada: "+(im.alt||""));
b.innerHTML=`<button type="button" class="lbx" aria-label="Cerrar imagen ampliada">✕</button><div class="lbw"><img alt=""><p class="lbh">Pellizca o pulsa la imagen para ampliar · Esc o ✕ para cerrar</p></div>`;
const g=b.querySelector("img");g.alt=im.alt||"";g.src=im.currentSrc||im.src;if(hd!==g.src){const pre=new Image();pre.onload=()=>{g.src=hd};pre.src=hd}
g.onclick=e=>{e.stopPropagation();b.classList.toggle("z")};
b.onclick=e=>{if(e.target===b||e.target.classList.contains("lbw")||e.target.classList.contains("lbh"))lbClose()};
b.querySelector(".lbx").onclick=e=>{e.stopPropagation();lbClose()};
b.addEventListener("keydown",e=>{if(e.key==="Tab"){e.preventDefault();b.querySelector(".lbx").focus()}});
document.body.append(b);document.documentElement.classList.add("lbo");b.querySelector(".lbx").focus()}
document.addEventListener("click",e=>{const im=e.target.closest&&e.target.closest("figure img, img.zoom");if(im&&!im.closest(".lb")){e.preventDefault();lbOpen(im)}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){lbClose();return}const im=e.target;if((e.key==="Enter"||e.key===" ")&&im.matches&&im.matches("figure img, img.zoom")&&!im.closest(".lb")){e.preventDefault();lbOpen(im)}});

const LET="TRWAGMYFPDXBNJZSQVHLCKE";
function normDni(s){return String(s||"").toUpperCase().replace(/[\s.-]/g,"")}
function validDni(s){const d=normDni(s),m=d.match(/^([XYZ]|\d)(\d{7})([A-Z])$/);if(!m)return false;const n=+(("XYZ".indexOf(m[1])>=0?"XYZ".indexOf(m[1]):m[1])+m[2]);return LET[n%23]===m[3]}
const validMail=s=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
async function setHeader(){$("#uname").textContent=U?U.name:"";$("#ubtn").hidden=!U;$("#menu").hidden=!U;document.body.classList.toggle("noauth",!U)}
function recent(){return LS.get(RK_,[])}
function remember(u){LS.set(RK_,[{dni:u.dni,name:u.name}].concat(recent().filter(x=>x.dni!==u.dni)).slice(0,6))}
function emptySt(){return{done:{},scores:{},timeSec:0,timeByKey:{},attempts:{}}}
function start(user,token,prog){U=user;TOKEN=token;LS.set(SK,{token,user});remember(user);const cache=LS.get(KEY+":"+user.dni,null);
st=Object.assign(emptySt(),prog||{});if(cache&&cache.dirty){/* cambios offline pendientes: se fusionan en el servidor */const l=st.last;st=Object.assign(emptySt(),cache);st.last=cache.last||l;st.dirty=1}
if(cache){st.timeSec=Math.max(st.timeSec|0,cache.timeSec|0);mx(st,cache)}LS.set(KEY+":"+user.dni,st);tLast=document.visibilityState==="visible"?Date.now():null;setHeader();go(parse(st.last||"home"));if(st.dirty)sync()}
function expired(){const d=U&&U.dni;U=null;TOKEN=null;LS.del(SK);setHeader();auth("login",d,"Tu sesión ha caducado. Vuelve a introducir tu PIN; tu progreso local se conserva.")}
function logout(){if(U){tick(2)}tLast=null;U=null;TOKEN=null;st=emptySt();LS.del(SK);setHeader();auth("login")}
const RGPD_HTML=`<div class="note rgpd"><b>Protección de datos.</b> Tus datos (nombre, DNI/NIE, empresa y correo) se usarán únicamente para identificarte en este curso, registrar tu progreso y tus resultados y acreditar tu formación en prevención de riesgos laborales (art. 19 Ley 31/1995). Se guardan en el servidor del curso (base de datos con acceso restringido; el PIN se almacena cifrado) y una copia de tu progreso en este navegador. Tu empresa y su servicio de prevención pueden consultar tu progreso y tus resultados para acreditar la formación. Puedes descargar o eliminar tus datos desde «Mi cuenta». El responsable del tratamiento es tu empresa, ante la que puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad.</div>`;
const WAKE="Conectando con el servidor… si estaba en reposo puede tardar hasta 1 minuto.";
function auth(mode,pre,msg){nav.innerHTML="";const list=recent();mode=mode||(list.length?"login":"signup");
main.innerHTML=`<div class="view auth"><section class="hx ah hxp"><div><img class="logo-x" src="${LOGO}" alt="PREVIJOB · Servicio de Prevención"><br><span class="eyb">Formación PRL · Art. 19 Ley 31/1995</span><h2>Personal de oficinas · Grupo Housfy: <em>entra al curso</em></h2><p class="sub">Date de alta una sola vez con tus datos y un PIN. Tu progreso, tus notas y tu resultado quedan registrados a tu nombre y podrás continuar desde cualquier dispositivo.</p></div>${RACK}</section>
<div class="tabs" role="tablist"><button role="tab" id="tsign" aria-selected="${mode==="signup"}" class="${mode==="signup"?"btn":""}">✍️ Darme de alta</button><button role="tab" id="tlog" aria-selected="${mode==="login"}" class="${mode==="login"?"btn":""}">🔑 Acceder</button></div>
${mode==="signup"?`<form class="card af" id="fs" novalidate><h3>Alta de la persona trabajadora</h3>
<label>Nombre y apellidos *<input id="fn" autocomplete="name" maxlength="80" required></label>
<label>DNI / NIE *<input id="fd" maxlength="12" placeholder="12345678Z o X1234567L" autocapitalize="characters" required></label>
<label>Empresa *<select id="fe" required><option value="">Selecciona tu empresa…</option>${EMPRESAS.map(e=>`<option>${esc(e)}</option>`).join("")}</select></label>
<label>Correo electrónico corporativo *<input id="fm" type="email" autocomplete="email" maxlength="100" placeholder="tu correo de la empresa (no uno personal)" required><small style="display:block;font-weight:400;opacity:.8;margin-top:3px">Usa obligatoriamente tu correo de empresa, no uno personal.</small></label>
<label>PIN o contraseña * <small>(mínimo 4 caracteres)</small><input id="fp" type="password" autocomplete="new-password" maxlength="40" minlength="4" required></label>
<label>Repite el PIN *<input id="fp2" type="password" autocomplete="new-password" maxlength="40" required></label>
${RGPD_HTML}
<label class="chk"><input type="checkbox" id="fc"> He leído y acepto la información de protección de datos *</label>
<p class="err" id="ferr" role="alert"></p><button class="go" type="submit">Darme de alta y empezar ▶</button></form>`:
`<form class="card af" id="fl" novalidate><h3>Acceder con mi DNI/NIE y PIN</h3>${list.length?`<p style="font-size:.9rem">Recientes en este dispositivo: ${list.map(u=>`<button type="button" class="sw" data-d="${esc(u.dni)}">👤 ${esc(u.name)}</button>`).join(" ")}</p>`:""}
<label>DNI / NIE *<input id="ld" maxlength="12" autocapitalize="characters" autocomplete="username" required value="${esc(pre||"")}"></label>
<label>PIN o contraseña *<input id="lp" type="password" autocomplete="current-password" maxlength="40" required></label>
<p class="err" id="lerr" role="alert">${esc(msg||"")}</p><button class="go" type="submit">Entrar ▶</button><p style="font-size:.85rem;color:var(--mut)">¿Has olvidado tu PIN? Pide a tu empresa o al servicio de prevención que restablezca tu alta.</p></form>`}</div>`;
$("#tsign").onclick=()=>auth("signup");$("#tlog").onclick=()=>auth("login");
const busy=(f,on)=>{const b=f.querySelector("button[type=submit]");b.disabled=on};
if(mode==="signup")$("#fs").onsubmit=async ev=>{ev.preventDefault();const f=ev.target,n=$("#fn").value.trim().replace(/\s+/g," "),d=normDni($("#fd").value),c=$("#fe").value.trim(),m=$("#fm").value.trim(),p=$("#fp").value,er=$("#ferr");
const bad=[];if(n.length<5||!/\s/.test(n))bad.push("nombre y apellidos");if(!validDni(d))bad.push("DNI/NIE válido (comprueba la letra)");if(!EMPRESAS.includes(c))bad.push("empresa (elígela de la lista)");if(!validMail(m))bad.push("correo corporativo válido");if(p.length<4)bad.push("PIN de al menos 4 caracteres");else if(p!==$("#fp2").value)bad.push("los dos PIN deben coincidir");if(!$("#fc").checked)bad.push("aceptar la información de protección de datos");
if(bad.length){er.textContent="Revisa: "+bad.join(", ")+".";return}
const anon=LS.get(KEY,null),old=LS.get(KEY+":"+d,null),prog=old||anon||{};
busy(f,true);er.textContent=WAKE;try{const r=await api("/api/register",{method:"POST",body:JSON.stringify({name:n,dni:d,company:c,email:m,pin:p,consent:true,course:"ofi",progress:prog})});
if(!r.ok){er.textContent=r.j.error||"No se pudo completar el alta.";busy(f,false);return}if(anon&&!old)LS.del(KEY);LS.del(KEY+":"+d);start(r.j.user,r.j.token,r.j.progress)}catch(e){er.textContent="No hay conexión con el servidor. El alta necesita conexión a internet; inténtalo de nuevo.";busy(f,false)}};
else{main.querySelectorAll(".sw").forEach(b=>b.onclick=()=>{$("#ld").value=b.dataset.d;$("#lp").focus()});
$("#fl").onsubmit=async ev=>{ev.preventDefault();const f=ev.target,d=normDni($("#ld").value),p=$("#lp").value,er=$("#lerr");
if(!validDni(d)){er.textContent="Introduce un DNI/NIE válido.";return}if(!p){er.textContent="Introduce tu PIN.";return}
busy(f,true);er.textContent=WAKE;try{const r=await api("/api/login",{method:"POST",body:JSON.stringify({dni:d,pin:p,course:"ofi"})});
if(!r.ok){er.textContent=r.j.error||"No se pudo acceder.";busy(f,false);return}if(r.j.setup){setupScreen(r.j.setupToken,r.j.user);return}start(r.j.user,r.j.token,r.j.progress)}catch(e){er.textContent="No hay conexión con el servidor. Inténtalo de nuevo.";busy(f,false)}}}}
// Primer acceso de quien fue dado de alta por su empresa (carga de Excel): aceptar protección de datos y elegir PIN
function setupScreen(setupToken,u){nav.innerHTML="";
main.innerHTML=`<div class="view auth"><section class="hx ah hxp"><div><img class="logo-x" src="${LOGO}" alt="PREVIJOB · Servicio de Prevención"><br><span class="eyb">Formación PRL · Art. 19 Ley 31/1995</span><h2>Personal de oficinas · Grupo Housfy: <em>primer acceso</em></h2><p class="sub">Tu empresa ya te ha dado de alta en el curso. Antes de empezar, lee la información de protección de datos y elige tu propio PIN.</p></div>${RACK}</section>
<form class="card af" id="fx" novalidate><h3>Bienvenido/a, ${esc(u.name)}</h3><p style="font-size:.92rem">${esc(u.dni)} · ${esc(u.company)}</p>${RGPD_HTML}
<label class="chk"><input type="checkbox" id="xc"> He leído y acepto la información de protección de datos *</label>
<label>Elige tu PIN o contraseña * <small>(de 4 a 40 caracteres; sustituye al PIN inicial)</small><input id="xp" type="password" autocomplete="new-password" maxlength="40" minlength="4" required></label>
<label>Repite tu PIN *<input id="xp2" type="password" autocomplete="new-password" maxlength="40" required></label>
<p class="err" id="xerr" role="alert"></p><button class="go" type="submit">Guardar y entrar al curso ▶</button></form></div>`;
$("#fx").onsubmit=async ev=>{ev.preventDefault();const f=ev.target,p=$("#xp").value,er=$("#xerr"),bad=[];
if(!$("#xc").checked)bad.push("aceptar la información de protección de datos");if(p.length<4)bad.push("PIN de al menos 4 caracteres");else if(p!==$("#xp2").value)bad.push("los dos PIN deben coincidir");
if(bad.length){er.textContent="Revisa: "+bad.join(", ")+".";return}
const b=f.querySelector("button[type=submit]");b.disabled=true;er.textContent=WAKE;
try{const r=await api("/api/setup",{method:"POST",body:JSON.stringify({setupToken,pin:p,consent:true})});
if(r.status===401){auth("login",u.dni,r.j.error||"El paso ha caducado. Vuelve a acceder con tu PIN inicial.");return}
if(!r.ok){er.textContent=r.j.error||"No se pudo completar el paso.";b.disabled=false;return}
start(r.j.user,r.j.token,r.j.progress)}catch(e){er.textContent="No hay conexión con el servidor. Inténtalo de nuevo.";b.disabled=false}}}
function account(){
main.innerHTML=`<div><div class="hero"><h2>👤 Mi cuenta</h2><p>${esc(U.name)} · ${esc(U.dni)} · ${esc(U.company)} · ${esc(U.email)}</p></div>
<div class="card"><h3>⏱️ Tiempo de conexión</h3><p>Has dedicado <b>${fmtT(st.timeSec)}</b> al curso (tiempo activo con la sesión iniciada y el curso en pantalla).</p></div>
<div class="card"><h3>Mi registro</h3><p>Tu progreso se guarda en tu cuenta y se sincroniza entre dispositivos: puedes continuar el curso desde otro ordenador o móvil accediendo con tu DNI/NIE y tu PIN. Estado: <span id="sync2"></span></p><button class="btn" id="dl">⬇️ Descargar mi registro (JSON)</button> <button id="sn">🔄 Sincronizar ahora</button></div>
<div class="card"><h3>Sesión</h3><p><button id="nu">➕ Dar de alta a otra persona</button> <button id="sw">🔁 Cambiar de usuario</button> <button id="lo">🚪 Cerrar sesión</button></p></div>
<div class="card alert"><b>Eliminar mi cuenta.</b> Borra definitivamente tu alta, tu progreso y tus notas del servidor y de este navegador. <button id="del">Eliminar</button></div></div>`;
$("#sync2").textContent=$("#sync")?$("#sync").textContent:"";
$("#dl").onclick=download;$("#lo").onclick=logout;$("#sw").onclick=logout;$("#nu").onclick=()=>{logout();auth("signup")};$("#sn").onclick=async()=>{await sync();$("#sync2").textContent=$("#sync").textContent};
$("#del").onclick=async()=>{if(!confirm("¿Eliminar definitivamente tu cuenta, tu progreso y tus notas?"))return;const r=await api("/api/me",{method:"DELETE"}).catch(()=>({ok:false}));if(!r.ok){alert("No se pudo eliminar: necesitas conexión a internet.");return}LS.del(KEY+":"+U.dni);LS.set(RK_,recent().filter(x=>x.dni!==U.dni));logout()}}
function download(){const det=MODS.map((M,m)=>({leccion_n:m,titulo:M.t,porcentaje:modPct(m),lecciones:M.L.map((l,i)=>({leccion:m+"."+(i+1),titulo:l.t,minutos:l.min,superada:!!st.done[m+"-"+i],nota:st.scores[m+"-"+i]??null,preguntas:l.q.length})),test_modulo:{superado:!!st.done[m+"-final"],nota:st.scores[m+"-final"]??null,preguntas:FINALN}}));
const r={curso:"PRL para Personal de oficinas – Grupo Housfy (art. 19 Ley 31/1995)",generado:new Date().toISOString(),usuario:{...U},duracion_horas:+(TOT()/60).toFixed(2),tiempo_conexion_seg:st.timeSec|0,tiempo_por_hito_seg:st.timeByKey||{},intentos:st.attempts||{},progreso_total:Math.round(allKeys().filter(k=>st.done[k]).length/allKeys().length*100),examen_final:st.exam||null,modulos:det};
const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(r,null,2)],{type:"application/json"}));a.download="registro-prl-ofi-"+U.dni+".json";document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
$("#ubtn").onclick=()=>go({p:"account"});
(async()=>{let rv=null;try{rv=new URLSearchParams(location.search).get("revision")}catch(e){}
if(rv&&crypto&&crypto.subtle){try{const d=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(rv));REV=[...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,"0")).join("")===REVH;if(REV)REVTOK=rv}catch(e){}}
if(REV){U={name:"Modo revisión",dni:"REVISION",company:"Previjob",email:""};TOKEN=null;st=emptySt();const bn=document.createElement("div");bn.id="revbanner";bn.setAttribute("role","status");bn.style.cssText="position:sticky;top:0;z-index:9999;background:#e67e22;color:#fff;font-weight:800;text-align:center;padding:7px 10px;font-family:Montserrat,sans-serif;letter-spacing:.04em";bn.textContent="👁️ MODO REVISIÓN · navegación libre · no se guarda ningún progreso ni se registra ningún alumno";document.body.prepend(bn);setHeader();go({p:"home"});return}
{const S=LS.get(SK,null);if(S&&S.token&&S.user){U=S.user;TOKEN=S.token;st=Object.assign(emptySt(),LS.get(KEY+":"+U.dni,null)||{});tLast=document.visibilityState==="visible"?Date.now():null;setHeader();go(parse(st.last||"home"));
api("/api/me").then(r=>{if(r.status===401)return expired();if(!r.ok)return;api("/api/session",{method:"POST"}).catch(()=>{});U=r.j.user;LS.set(SK,{token:TOKEN,user:U});setHeader();if(st.dirty)sync();else{const l=st.last,ts=st.timeSec|0,lo={timeByKey:st.timeByKey,attempts:st.attempts};st=Object.assign(emptySt(),r.j.progress);st.last=l||st.last;st.timeSec=Math.max(st.timeSec|0,ts);mx(st,lo);LS.set(KEY+":"+U.dni,st);refreshNav();syncState("ok")}}).catch(()=>syncState("off"))}
else{setHeader();auth()}}})();
