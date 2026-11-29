// Logique de manche : tirage du mot, des rôles et de l’ordre
function startRound(){
  const nm=names();let p=pool();if(!p.length){S.cat='all';p=pool()}
  let av=p.filter(x=>!S.used.includes(x.w));
  if(!av.length){S.used=S.used.filter(u=>!p.some(x=>x.w===u));av=p}
  const pick=rnd(av);S.used.push(pick.w);save();
  let w2=null;
  if(S.und){const sib=(D.find(c=>c.id===pick.c)||rnd(D)).words.filter(x=>x!==pick.w);w2=rnd(sib)}
  const idx=nm.map((_,i)=>i).sort(()=>Math.random()-.5);
  G={screen:'wait',i:0,rev:false,nm,word:pick.w,w2,imps:idx.slice(0,S.imp),start:Math.random()*nm.length|0,sus:[],step:0,t:S.timer,run:false,rules:false};
  render();
}
function stopTick(){clearInterval(tick);tick=null}
