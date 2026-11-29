// État du jeu, réglages, sauvegarde localStorage et outils
const AV=['🦊','🐪','🦅','🐢','🦁','🐘','🦉','🐬','🦎','🐝','🦔','🐇'];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rnd=a=>a[Math.random()*a.length|0];
let S={n:5,names:[],imp:1,cat:'all',und:false,timer:0,theme:'',custom:[],scores:{},used:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem('imposter-dz')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('imposter-dz',JSON.stringify(S))}catch(e){}};
let G={screen:'setup',rules:false},tick=null;
const maxImp=()=>Math.min(3,Math.max(1,Math.floor((S.n-1)/2)));
const names=()=>Array.from({length:S.n},(_,i)=>((S.names[i]||'').trim())||'Joueur '+(i+1));
function pool(){
  const cu=S.custom.map(w=>({w,c:null}));
  if(S.cat==='perso')return cu;
  if(S.cat==='all')return D.flatMap(c=>c.words.map(w=>({w,c:c.id}))).concat(cu);
  const c=D.find(x=>x.id===S.cat)||D[0];return c.words.map(w=>({w,c:c.id}));
}
