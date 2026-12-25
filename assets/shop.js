{
const P=['Meadow','Forest','Verdant Valley','Permafrost','Haunted Rainforest','Caveran','Mossy Caves','Deep Caveran','Sulfur Caves','Mangrove Swamp','Ocean','Atlantis','Red Desert','Jungle Dungeons','Blazing Forest','Soulflow Delta','Nether Keep','Colosseum','Buried Chamber','Ancient City','Stronghold','The End'];
const $=i=>document.getElementById(i),m=v=>v==null?'-':'$'+v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
$('ph').innerHTML='<option value="99">All phases</option>'+P.map((p,i)=>`<option value="${i}">${i+1}. ${p}</option>`).join('');
let D,show=60;
const cell=(tr,c,t)=>{const e=tr.insertCell();e.className=c;e.textContent=t;return e};
function draw(){
  const q=$('q').value.trim().toLowerCase(),c=$('cat').value,ph=+$('ph').value,s=$('so').value;
  const L=D.items.filter(x=>x[2]<=ph&&(c===''||x[1]==c)&&x[0].toLowerCase().includes(q)).sort({p:(a,b)=>a[2]-b[2]||a[0].localeCompare(b[0]),n:(a,b)=>a[0].localeCompare(b[0]),b:(a,b)=>a[3]-b[3],s:(a,b)=>(b[4]??-1)-(a[4]??-1)}[s]);
  const tb=$('tb');tb.textContent='';
  for(const x of L.slice(0,show)){const tr=tb.insertRow(),a=cell(tr,'','');const b=document.createElement('b'),sm=document.createElement('small'),mo=document.createElement('span');b.textContent=x[0];sm.textContent=D.cats[x[1]];mo.className='m';mo.textContent=', '+P[x[2]];sm.append(mo);a.append(b,sm);cell(tr,'ph',`${x[2]+1}. ${P[x[2]]}`);cell(tr,'n buy',m(x[3]));cell(tr,'n',m(x[4]))}
  $('cnt').textContent=L.length?`${L.length.toLocaleString('en-US')} items`:'Nothing found. Try another word or a later phase.';$('more').hidden=L.length<=show;
}
fetch('assets/shop.json').then(r=>r.json()).then(d=>{D=d;$('cat').insertAdjacentHTML('beforeend',d.cats.map((c,i)=>`<option value="${i}">${c}</option>`).join(''));for(const i of['q','cat','ph','so'])$(i).oninput=()=>{show=60;draw()};$('more').onclick=()=>{show+=120;draw()};draw()}).catch(()=>$('cnt').textContent='The prices did not load. Please refresh the page.');
}
