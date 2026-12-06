// Rendu des écrans (réglages, attente, révélation, jeu, vote, résultat)
function render(){
  const a=document.getElementById('app');
  const bar=`<div class="zl"></div>`;
  let h='';
  if(G.screen==='setup')h=setup();
  else if(G.screen==='wait')h=wait();
  else if(G.screen==='play')h=play();
  else if(G.screen==='vote')h=vote();
  else if(G.screen==='result')h=result();
  a.innerHTML=(G.screen==='setup'||G.screen==='play'||G.screen==='vote'||G.screen==='result'?bar:'')+h+(G.rules?rules():'');
}
function setup(){
  const nm=Array.from({length:S.n},(_,i)=>`<div class="pl"><span class="av">${AV[i]}</span><input type="text" data-name="${i}" maxlength="14" placeholder="Joueur ${i+1}" value="${esc(S.names[i]||'')}"></div>`).join('');
  const cats=[['all','🎲 Tout mélanger']].concat(D.map(c=>[c.id,c.title])).concat(S.custom.length?[['perso','✍️ Mes mots ('+S.custom.length+')']]:[]);
  return `<div class="row sp"><div><h1>Imposter Darija</h1><p class="sub">Chkoun howa l’imposter ? 🕵️</p></div>
  <div class="row"><button class="ib" data-a="theme" aria-label="Thème">🌗</button><button class="ib" data-a="rules" aria-label="Règles">?</button></div></div>
  <h2>Joueurs</h2>
  <div class="row sp mt" style="margin-top:0"><button class="ib" data-a="n-">−</button><b style="font-size:22px">${S.n} joueurs</b><button class="ib" data-a="n+">+</button></div>
  <div class="mt">${nm}</div>
  <h2>Imposteurs</h2>
  <div class="chips">${[1,2,3].filter(x=>x<=maxImp()).map(x=>`<button class="chip ${S.imp===x?'on':''}" data-a="imp" data-v="${x}">${x} imposteur${x>1?'s':''}</button>`).join('')}</div>
  <h2>Catégorie</h2>
  <div class="chips">${cats.map(c=>`<button class="chip ${S.cat===c[0]?'on':''} ar" data-a="cat" data-v="${c[0]}">${esc(c[1])}</button>`).join('')}</div>
  <h2>Mode</h2>
  <div class="chips"><button class="chip ${!S.und?'on':''}" data-a="und" data-v="0">Classique</button><button class="chip ${S.und?'on':''}" data-a="und" data-v="1">Undercover (mot proche)</button></div>
  <h2>Minuteur de discussion</h2>
  <div class="chips">${[[0,'Sans'],[60,'1 min'],[120,'2 min'],[180,'3 min'],[300,'5 min']].map(t=>`<button class="chip ${S.timer===t[0]?'on':''}" data-a="timer" data-v="${t[0]}">${t[1]}</button>`).join('')}</div>
  <h2>Ajouter un mot perso</h2>
  <div class="row"><input type="text" id="cw" class="ar" maxlength="30" placeholder="مثال: عصير لافوكا"><button class="btn sm em" data-a="addw">Zid</button></div>
  ${S.custom.length?`<div class="chips mt">${S.custom.map((w,i)=>`<button class="chip ar" data-a="delw" data-v="${i}">${esc(w)} ✕</button>`).join('')}</div>`:''}
  <div class="mt" style="margin-top:22px"><button class="btn" data-a="go">Bda l’jeu 🎬</button></div>
  ${Object.keys(S.scores).length?`<p class="c tag mt"><button class="chip" data-a="resetsc">Remettre les scores à zéro</button></p>`:''}`;
}
function wait(){
  const i=G.i,n=G.nm[i];
  if(!G.rev)return `<div class="full">
    <span class="badge">Joueur ${i+1} / ${G.nm.length}</span>
    <div class="big">${AV[i]}</div>
    <div><div class="sub">3ti tilifoun l</div><div class="nm">${esc(n)}</div></div>
    <p class="sub" style="font-size:19px">L’ba9i ysdou 3inihom ! 🙈</p>
    <button class="btn" data-a="show">Ana howa ${esc(n)} — Chouf rassi</button></div>`;
  const imp=G.imps.includes(i),last=i===G.nm.length-1;
  const body=imp&&!G.w2?`<div class="big">🕵️</div><div class="imp">Nta howa l’Imposter !</div><div class="sub">Ma 3andek ta mot. Sma3 mzyan w kdeb b dkaa.</div>`
   :`<div class="sub">L’mot dyalek</div><div class="word">${esc(imp?G.w2:G.word)}</div><div class="sub">3ti indice b Darija, bla ma t7re9 l’mot.</div>`;
  return `<div class="row sp" style="margin-bottom:8px"><span class="badge">Joueur ${i+1} / ${G.nm.length}</span><button class="btn sm ghost" data-a="hide">Masquer vite 🙈</button></div>
   <div class="full"><div class="secret">${body}</div>
   <button class="btn em" data-a="next">${last?'Khbbi w bda l’jeu':'Khbbi w dwez l li morah'}</button></div>`;
}
function play(){
  const m=Math.floor(G.t/60),s=String(G.t%60).padStart(2,'0');
  return `<div class="c"><h2>Dour dyal l’indices</h2>
  <div class="card mt"><div class="sub">Li ybda</div><div class="nm">${AV[G.start]} ${esc(G.nm[G.start])}</div>
  <p class="sub">Kol wa7ed y3ti indice b Darija, 3la l’mdar dyal l’9ra2a (sens horaire). Ma t9olch l’mot !</p></div>
  ${S.timer?`<div class="tm mt" id="tm">${m}:${s}</div><button class="btn ghost sm" data-a="tm">${G.run?'Pause':'Start'}</button>`:''}
  <div class="mt"><button class="btn" data-a="vote">Bda l’vote 🗳️</button></div></div>`;
}
function vote(){
  return `<h2 class="c">Chkoun l’imposter ?</h2><p class="sub c">Ittafqou w khtar ${S.imp} joueur${S.imp>1?'s':''} (${G.sus.length}/${S.imp})</p>
  ${G.nm.map((n,i)=>`<button class="sus ${G.sus.includes(i)?'on':''}" data-a="sus" data-v="${i}"><span style="font-size:26px">${AV[i]}</span>${esc(n)}</button>`).join('')}
  <div class="mt"><button class="btn" data-a="res" ${G.sus.length!==S.imp?'disabled style="opacity:.5"':''}>Kechf l’7a9i9a 🥁</button></div>`;
}
function result(){
  if(!G.step)return `<div class="full"><div class="big">🥁</div><h2>Wach tfahmtou ?</h2><button class="btn" data-a="rev">Chouf chkoun kan l’imposter</button></div>`;
  const caught=G.caught;
  const sc=G.nm.map((n,i)=>[n,S.scores[n]||0]).sort((a,b)=>b[1]-a[1]);
  return `<div class="c"><div class="big">${caught?'🎉':'😈'}</div>
  <h2 class="${caught?'win':'lose'}">${caught?'Mrehba ! L’citoyens rb7ou':'L’imposter rb7 !'}</h2>
  <div class="card"><div class="sub">L’imposter${G.imps.length>1?'s':''}</div>
  <div class="nm">${G.imps.map(i=>AV[i]+' '+esc(G.nm[i])).join('<br>')}</div>
  <div class="sub mt">L’mot sri</div><div class="word">${esc(G.word)}</div>
  ${G.w2?`<div class="sub">L’mot dyal l’imposter</div><div class="word" style="font-size:28px;color:var(--pri)">${esc(G.w2)}</div>`:''}</div>
  <h2>Score</h2><div class="card" style="text-align:start">${sc.map(s=>`<div class="row sp"><span>${esc(s[0])}</span><b>${s[1]}</b></div>`).join('')}</div>
  <div class="mt"><button class="btn" data-a="go">Manche jdida 🔁</button></div>
  <div class="mt" style="margin-top:10px"><button class="btn ghost" data-a="home">Paramètres</button></div></div>`;
}
function rules(){return `<div class="modal" data-a="close"><div class="c" style="text-align:start" onclick="event.stopPropagation()"><h2 style="margin-top:0">Règles rapides 📜</h2><ol>
<li>Le téléphone passe de main en main : chacun découvre son mot en secret.</li>
<li>Les citoyens ont le même mot en Darija. L’imposter n’a rien (ou un mot proche en mode Undercover).</li>
<li>À tour de rôle, donnez un indice : assez clair pour les amis, assez flou pour l’imposter. Pas de 7re9 dyal l’mot !</li>
<li>Discutez, puis votez. Imposter trouvé : +1 pour chaque citoyen. Imposter libre : +2 pour lui. L’imposter qui ment bien mérite un thé. 🍵</li></ol>
<button class="btn" data-a="close">Safi, fhemt</button></div></div>`}
