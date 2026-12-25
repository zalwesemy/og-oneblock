{
const $=i=>document.getElementById(i);
// name, top colour, side colour, speckle
const P=[['Meadow','#66b53f','#8a6040','#5a9e36'],['Forest','#3f8a35','#6b4a2e','#2f6d28'],['Verdant Valley','#f3a6c8','#8a5a63','#e27fae'],['Permafrost','#f2fbff','#8fc7ea','#cfeaf8'],['Haunted Rainforest','#b9bdb4','#6a625c','#8f948b'],['Caveran','#9a9a9a','#7a7a7a','#c98a5b'],['Mossy Caves','#6f8d3a','#7f8278','#a678d8'],['Deep Caveran','#55565e','#41424a','#58d6d0'],['Sulfur Caves','#e6d445','#b59a2c','#c4402f'],['Mangrove Swamp','#5a4a45','#7c3b30','#6f9a45'],['Ocean','#4f9f97','#33766f','#a8e6da'],['Atlantis','#f07fa8','#dfca8d','#f6d34a'],['Red Desert','#d9793a','#b85f2b','#e99a5c'],['Jungle Dungeons','#5c9b2f','#6f7a55','#8dc04a'],['Blazing Forest','#b3202a','#6e2a33','#e2543a'],['Soulflow Delta','#4fc3c9','#4b382d','#2f8d95'],['Nether Keep','#7a2b2b','#4a1a1f','#e0a23a'],['Colosseum','#e8e2da','#c9b8d6','#a57cc4'],['Buried Chamber','#c99a5e','#94663f','#e7c07a'],['Ancient City','#1f3b45','#152a32','#2fd0c8'],['Stronghold','#7f8478','#666b60','#59703f'],['The End','#e9e9a8','#c9cb86','#7d4a9e']];
const mix=(c,k)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(c.slice(i,i+2),16)*k))).toString(16).padStart(2,'0')).join('');
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function cube(p,cx,cy,s,n){
  const r=rnd(P.indexOf(p)*97+31),a=s*.866,b=s*.5;let o='';
  const f=(x,y,ux,uy,vx,vy,base,k)=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const q=r(),grass=k<1&&j<(q>.5?2:1)*n/8,c=mix(grass?p[1]:q>.86?p[3]:base,k*(.93+r()*.13)),X=x+(ux*i+vx*j)/n,Y=y+(uy*i+vy*j)/n,g=(d,e)=>`${(X+(ux*d+vx*e)*1.04/n).toFixed(1)},${(Y+(uy*d+vy*e)*1.04/n).toFixed(1)}`;
    o+=`<path fill="${c}" d="M${g(0,0)}L${g(1,0)}L${g(1,1)}L${g(0,1)}z"/>`}};
  f(cx,cy-s,a,b,-a,b,p[1],1);f(cx-a,cy-b,a,b,0,s,p[2],.94);f(cx,cy,a,-b,0,s,p[2],.7);return o}
const isle=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path fill="#7a5638" d="M8 14h84v14H78v12H62v12H40V40H22V28H8z"/><path fill="#5b3f2a" d="M56 14h36v14H78v12H62v12h-6z"/><path fill="#5fb33c" d="M0 0h100v16H0z"/><path fill="#6b4a2e" d="M46-26h9v28h-9z"/><path fill="#3f8a35" d="M28-58h46v34H28z"/><path fill="#57a848" d="M28-58h30v18H28z"/></g>`;
let cur=0,busy=false;const slow=matchMedia('(prefers-reduced-motion:reduce)').matches;
const star=[[40,60],[120,20],[210,50],[470,40],[520,150],[30,300],[90,400],[500,420],[430,90],[548,300]].map(([x,y])=>`<rect x="${x}" y="${y}" width="10" height="10" fill="#fff3d6"/>`).join('');
$('scene').innerHTML=star+isle(38,205,.62)+isle(462,300,.72)+'<ellipse cx="280" cy="436" rx="120" ry="14" fill="#120630" opacity=".45"/><g id="cube"></g><g id="bits"></g>';
function show(i){cur=i;const p=P[i];$('cube').innerHTML=cube(p,280,232,158,8);$('pn').textContent=p[0];$('pc').textContent=`Phase ${i+1} of 22. `+(i===21?'Break it to start again.':'Click the block to break it.');document.querySelectorAll('#list button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i))}
$('block').onclick=()=>{if(busy)return;const nx=(cur+1)%22,p=P[cur];if(slow)return show(nx);busy=true;
  $('bits').innerHTML=Array.from({length:22},(_,i)=>`<rect x="${200+Math.random()*160}" y="${130+Math.random()*180}" width="18" height="18" fill="${p[1+i%3]}"/>`).join('');
  [...$('bits').children].forEach(b=>b.animate([{transform:'none',opacity:1},{transform:`translate(${(Math.random()-.5)*300}px,${120+Math.random()*160}px)`,opacity:0}],{duration:620,easing:'cubic-bezier(.3,0,.8,.6)',fill:'forwards'}));
  show(nx);setTimeout(()=>{$('bits').innerHTML='';busy=false},640)};
$('list').innerHTML=P.map((p,i)=>`<button data-i="${i}"><svg viewBox="0 0 36 40" aria-hidden="true">${cube(p,18,20,20,3)}</svg>${p[0]}</button>`).join('');
$('list').onclick=e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);document.querySelector('.hero').scrollIntoView()}};
show(0);
}
