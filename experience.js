/* Couche visuelle 3D : retirer la balise <script> de index.html annule tout. */
(()=>{
const root=document.documentElement, hero=document.querySelector('header.hero');
if(!hero)return;
if(!root.dataset.theme)root.dataset.theme='dark';
const css=document.createElement('style');
css.textContent=`
:root[data-theme="dark"]{--bg:#08090d;--card:#12141bcc;--tx:#f1eee7;--mut:#a7a6ad;--ac:#d6b36a;--bd:#d6b36a30}
:root[data-theme="dark"] .cta:not(.o){background:linear-gradient(120deg,#f1d79b,#b98d3f);color:#111}
h1,h2{font-family:'Syne',system-ui,sans-serif;letter-spacing:-.02em}
h2{font-size:clamp(1.8rem,4vw,2.6rem)}
.hero{position:relative;overflow:hidden;min-height:88svh;display:flex;align-items:center;isolation:isolate}
.hero>.w{width:100%;position:relative}
.hero h1{font-size:clamp(2.3rem,7vw,4.6rem);max-width:12em}
.hero h1 span{color:var(--ac);display:block}
.hero canvas{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
.g .c{backdrop-filter:blur(8px);transition:transform .25s,border-color .25s}
.g .c:hover{border-color:var(--ac)}
@media(max-width:700px){.hero canvas{opacity:.45}}
@media(prefers-reduced-motion:reduce){.g .c{transition:none}}`;
document.head.append(css);
const font=document.createElement('link');font.rel='stylesheet';
font.href='https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap';
document.head.append(font);

if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;

if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.g .c').forEach(c=>{
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.transform=`perspective(700px) rotateX(${-y*8}deg) rotateY(${x*8}deg)`});
  c.addEventListener('pointerleave',()=>c.style.transform='');
});

const s=document.createElement('script');
s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
s.onload=()=>{
  const T=THREE;let r;
  try{r=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
  r.setPixelRatio(Math.min(devicePixelRatio,1.5));hero.prepend(r.domElement);
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,100);cam.position.z=9;
  const obj=new T.Group();sc.add(obj);
  obj.add(new T.Mesh(new T.IcosahedronGeometry(1.5,0),new T.MeshStandardMaterial({color:0x1b1e28,metalness:.8,roughness:.25,flatShading:true})));
  obj.add(new T.Mesh(new T.IcosahedronGeometry(1.9,1),new T.MeshBasicMaterial({color:0xd6b36a,wireframe:true,transparent:true,opacity:.25})));
  const rings=[2.5,3].map((n,i)=>{const m=new T.Mesh(new T.TorusGeometry(n,.015,8,120),new T.MeshBasicMaterial({color:i?0x45d6e8:0xd6b36a}));m.rotation.x=1.2+i*.5;obj.add(m);return m});
  const p=new Float32Array(1500).map(()=>(Math.random()-.5)*18);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));
  const dust=new T.Points(g,new T.PointsMaterial({color:0x8fb9c9,size:.03}));sc.add(dust);
  const gold=new T.PointLight(0xffd28a,2.2);gold.position.set(5,4,5);
  const cyan=new T.PointLight(0x45d6e8,1.4);cyan.position.set(-5,-3,3);
  sc.add(gold,cyan,new T.AmbientLight(0x404050));
  const size=()=>{const w=hero.clientWidth,h=hero.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();obj.position.x=w>700?2.8:0};
  new ResizeObserver(size).observe(hero);size();
  let mx=0,my=0,visible=true,id=0;
  addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
  const loop=t=>{obj.rotation.y=t*.00025;obj.rotation.x=my*.5;rings[0].rotation.z=t*.0004;rings[1].rotation.z=-t*.0003;dust.rotation.y=t*.00003;
    cam.position.x+=(mx*1.2-cam.position.x)*.04;cam.lookAt(0,0,0);r.render(sc,cam);id=visible?requestAnimationFrame(loop):0};
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!id)id=requestAnimationFrame(loop)}).observe(hero);
};
document.head.append(s);
})();
