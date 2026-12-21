// node meta.js -> JSON con títulos y duración (usado por build.py para el panel admin)
const fs=require("fs");const T=()=>"",UL=T,OL=T,NOTE=T,ALERT=T,CASO=T,FLOW=T,V=T,RK=T,LEY=T;let s="";
for(let i=1;i<=12;i++)s+=fs.readFileSync(__dirname+"/m"+i+".js","utf8")+"\n";
eval(s+";globalThis.MODS=[M1,M2,M3,M4,M5,M6,M7,M8,M9,M10,M11,M12]");
const tot=MODS.reduce((a,M)=>a+M.L.reduce((b,l)=>b+l.min,0)+M.fmin,0)+20;
const lq=MODS.map(M=>M.L.map(l=>l.q.length));
const fn=MODS.map(M=>M.fq?M.fq.length:0);
const examPool=MODS.reduce((a,M)=>a+M.L.reduce((b,l)=>b+l.q.length+(l.eq||[]).length,0)+(M.fq||[]).length,0);
const en=Math.min(25,examPool);
console.log(JSON.stringify({titles:MODS.map(M=>M.t),lt:MODS.map(M=>M.L.map(l=>l.t)),lessons:MODS.map(M=>M.L.length),tot,lessonQ:lq,finalN:fn,examN:en}));
