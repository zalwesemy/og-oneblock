{
const mb=document.getElementById('mb'),nav=document.getElementById('nav');
mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('on'));
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{const t=b.textContent;try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied'}catch{getSelection().selectAllChildren(b.previousElementSibling);b.textContent='Selected, now copy it'}setTimeout(()=>b.textContent=t,2000)});
}
