
// Headless balance simulation: runs the real gameplay code (src/core.js + src/world.js) in Node.
const fs=require('fs'), path=require('path'), vm=require('vm');
const base=path.resolve(__dirname,'../game/src/');
const win={}; const ctxs={window:win, console, Math, performance:{now:()=>0}, addEventListener(){}, document:{}};
win.window=win; win.addEventListener=()=>{}; win.localStorage={getItem(){return null},setItem(){}};
const sandbox=Object.assign(win,{console,Math,performance:{now:()=>0}});
vm.createContext(sandbox);
for (const f of ['core.js','world.js']) vm.runInContext(fs.readFileSync(path.join(base,f),'utf8'),sandbox,{filename:f});
const SH=sandbox.SH;
function run(seed, skill, maxT){
  const G=new SH.Game(720,seed); let t=0, rr=SH.rng(seed*7+1), cool=0;
  const dt=1/60; G.onEvent=()=>{};
  while(G.state!=='dead' && t<maxT){
    cool-=dt;
    if(skill>0 && cool<=0 && G.state==='play'){
      const h=G.hero; let tgt=null;
      // react delay + accuracy: pick landing platform candidate
      let best=1e9;
      for(const p of G.platforms){ if(p.dead) continue; const dy=p.y-h.y; // below hero (to land on while falling) or above apex
        if(h.vy>0){ if(dy>0 && dy<best){best=dy;tgt=p;} } else { // rising: choose platform that is above and closest above
          if(dy<0 && -dy<best && -dy>40){best=-dy;tgt=p;} } }
      if(tgt){ const dx=tgt.x-h.x; const noise=(rr()-0.5)*2*(140/skill); if((dx+noise)*h.dir<-18) { G.flip(); cool=0.16+rr()*0.12/skill; } }
    }
    G.update(dt); t+=dt;
  }
  return {t, m:G.meters, score:Math.floor(G.score), cause:G.cause, state:G.state, perf:G.perfects, stars:G.starCount};
}
function stats(name, arr){ const f=k=>arr.map(a=>a[k]).sort((x,y)=>x-y); const q=(a,p)=>a[Math.floor(p*(a.length-1))];
  const T=f('t'),M=f('m'),S=f('score'); console.log(name.padEnd(14),'time p10/50/90:',q(T,.1).toFixed(0),q(T,.5).toFixed(0),q(T,.9).toFixed(0),' meters:',q(M,.1),q(M,.5),q(M,.9),' score p50/90:',q(S,.5),q(S,.9),' dead%',(100*arr.filter(a=>a.state==='dead').length/arr.length).toFixed(0)); }
const maxT=+process.argv[2]||300;
for (const [name,skill] of [['no input',0],['sloppy bot',0.6],['ok bot',1],['great bot',2.2]]) {
  const arr=[]; for(let s=1;s<=60;s++) arr.push(run(s,skill,maxT)); stats(name,arr);
  if(name==='ok bot'){ const c={}; arr.forEach(a=>c[a.cause||'alive']=(c[a.cause||'alive']||0)+1); console.log('   causes',JSON.stringify(c)); }
}
