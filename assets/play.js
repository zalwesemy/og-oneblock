{
const q=document.getElementById('q'),ps=[...document.querySelectorAll('#cm p')],extra={'/invite':'friend team share','/trust':'friend help build','/accept':'friend team','/visit':'friend island','/ob':'home island','/shop':'money buy sell','/ranks':'role','/crates':'crate','/team':'friend'};
q.oninput=()=>{const w=q.value.trim().toLowerCase();let n=0;ps.forEach(p=>{const t=(p.textContent+' '+(extra[p.firstChild.textContent]||'')).toLowerCase(),ok=t.includes(w);p.hidden=!ok;n+=ok});document.getElementById('none').hidden=n>0};
}
