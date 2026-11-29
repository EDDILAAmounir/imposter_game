// Gestion des clics, saisies et démarrage
function applyTheme(){document.documentElement.dataset.theme=S.theme||'';if(!S.theme)delete document.documentElement.dataset.theme}
function addWord(){const el=document.getElementById('cw');const v=(el.value||'').trim();if(v&&!S.custom.includes(v)){S.custom.push(v);save();render()}}
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.name!==undefined){S.names[+t.dataset.name]=t.value;save()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='cw')addWord()});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b)return;
  const a=b.dataset.a,v=b.dataset.v;
  if(a==='close'&&e.target.closest('.modal>div')&&e.target.tagName!=='BUTTON')return;
  switch(a){
    case'theme':S.theme=document.documentElement.dataset.theme==='dark'||(!S.theme&&matchMedia('(prefers-color-scheme:dark)').matches)?'light':'dark';applyTheme();save();return;
    case'rules':G.rules=true;break;
    case'close':G.rules=false;break;
    case'n-':S.n=Math.max(3,S.n-1);S.imp=Math.min(S.imp,maxImp());save();break;
    case'n+':S.n=Math.min(12,S.n+1);save();break;
    case'imp':S.imp=+v;save();break;
    case'cat':S.cat=v;save();break;
    case'und':S.und=v==='1';save();break;
    case'timer':S.timer=+v;save();break;
    case'addw':addWord();return;
    case'delw':S.custom.splice(+v,1);if(!S.custom.length&&S.cat==='perso')S.cat='all';save();break;
    case'resetsc':S.scores={};save();break;
    case'go':stopTick();startRound();return;
    case'show':G.rev=true;break;
    case'hide':G.rev=false;break;
    case'next':G.rev=false;if(G.i<G.nm.length-1)G.i++;else{G.screen='play';G.t=S.timer}break;
    case'tm':
      if(G.run){stopTick();G.run=false}else{G.run=true;tick=setInterval(()=>{G.t--;const el=document.getElementById('tm');if(el){el.textContent=G.t>0?Math.floor(G.t/60)+':'+String(G.t%60).padStart(2,'0'):'Sala l’wa9t !'}if(G.t<=0){stopTick();G.run=false;try{navigator.vibrate&&navigator.vibrate(400)}catch(_){}}},1000)}
      render();return;
    case'vote':stopTick();G.run=false;G.screen='vote';break;
    case'sus':{const k=+v,p=G.sus.indexOf(k);if(p>=0)G.sus.splice(p,1);else if(G.sus.length<S.imp)G.sus.push(k);break}
    case'res':{if(G.sus.length!==S.imp)return;
      const s1=[...G.sus].sort().join(),s2=[...G.imps].sort().join();G.caught=s1===s2;
      G.nm.forEach((n,i)=>{const isI=G.imps.includes(i);S.scores[n]=(S.scores[n]||0)+(G.caught?(isI?0:1):(isI?2:0))});
      save();G.screen='result';G.step=0;break}
    case'rev':G.step=1;break;
    case'home':G={screen:'setup',rules:false};break;
  }
  render();
});
applyTheme();render();
