/* Bouton de choix du fond. Retirer sa balise <script> annule tout. */
(()=>{
const T={ // nom: fond, carte, texte, texte discret, accent, bordure
 cap:['Nuit du Cap','#0b1630','#14234a','#f4efe6','#aab4cc','#ff9f43','#ff9f4340'],
 or:['Or et obsidienne','#050505','#111111','#f5f0e4','#a9a294','#d4af5a','#d4af5a38'],
 hack:['Terminal vert','#020703','#08140b','#d8ffe0','#86b391','#3dff7a','#3dff7a38'],
 clair:['Clair','#f7f4ee','#ffffff','#17202a','#566270','#8a5a00','#17202a22']};
const css=document.createElement('style');
css.textContent=Object.entries(T).map(([k,[,bg,card,tx,mut,ac,bd]])=>
 `html:root[data-bg="${k}"]{--bg:${bg};--card:${card};--tx:${tx};--mut:${mut};--ac:${ac};--or:${ac};--bd:${bd};color-scheme:${k=='clair'?'light':'dark'}}html[data-bg="${k}"] body{background:${bg};color:${tx}}`).join('')+
 '#bgs{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:50;font:14px system-ui;padding:10px 12px;border-radius:999px;border:1px solid #888;background:#111;color:#fff}';
document.head.append(css);
const s=document.createElement('select');s.id='bgs';s.setAttribute('aria-label','Choisir le fond du site');
s.add(new Option('🎨 Fond original',''));
for(const k in T)s.add(new Option('🎨 '+T[k][0],k));
const set=k=>{if(Object.hasOwn(T,k))document.documentElement.dataset.bg=k;else delete document.documentElement.dataset.bg;
 s.value=Object.hasOwn(T,k)?k:''};
s.onchange=()=>{set(s.value);try{localStorage.setItem('bg',s.value)}catch(e){}};
document.body.append(s);
try{set(localStorage.getItem('bg')||'')}catch(e){}
})();
