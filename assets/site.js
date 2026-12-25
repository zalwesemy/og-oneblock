{
const mb=document.getElementById('mb'),nav=document.getElementById('nav');
mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('on'));
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{const t=b.textContent;try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied'}catch{getSelection().selectAllChildren(b.previousElementSibling);b.textContent='Selected, now copy it'}setTimeout(()=>b.textContent=t,2000)});
const st=document.getElementById('status');
if(st)fetch('https://api.mcsrvstat.us/3/OG-OneBlock-SMP.aternos.me').then(r=>r.json()).then(d=>{
  const s=JSON.stringify([d.version,d.motd&&d.motd.clean,d.protocol&&d.protocol.name]),up=d.online&&!/offline|starting|not found/i.test(s)&&d.players&&d.players.max>0;
  st.classList.add(up?'on':'off');const n=up?d.players.online:0;
  st.lastElementChild.textContent=up?`Online now, ${n} ${n===1?'player':'players'} on the server`:'Sleeping now. Ask on Discord to start it.'}).catch(()=>{});
}
