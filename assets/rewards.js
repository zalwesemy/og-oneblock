{
const T=[...document.querySelectorAll('[role=tab]')],go=t=>T.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});
T.forEach((t,i)=>{t.onclick=()=>go(t);t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=T[(i+d+T.length)%T.length];go(n);n.focus()}}});go(T[5]);
}
