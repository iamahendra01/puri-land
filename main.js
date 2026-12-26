const m=document.getElementById('m'),$=s=>m.querySelector(s);
document.querySelectorAll('.card').forEach(c=>c.onclick=()=>{const [t,p,s,d]=JSON.parse(c.dataset.d);$('h3').textContent=t;$('em').textContent=p;$('small').textContent=s;
$('ul').replaceChildren(...d.map(x=>Object.assign(document.createElement('li'),{textContent:x})));m.querySelector(':scope>img').src=c.querySelector('img').src;
$('#mw').href='https://wa.me/917008586571?text='+encodeURIComponent('Hello Puriland, I want details of "'+t+'".');m.showModal()});
$('.x').onclick=()=>m.close();m.onclick=e=>{if(e.target===m)m.close()};
document.querySelectorAll('#f').forEach(f=>f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));
location.href='https://wa.me/917008586571?text='+encodeURIComponent(`Enquiry\nName: ${v.n}\nMobile: ${v.m}\nProperty: ${v.p}\nVisit date: ${v.d}\nMessage: ${v.t}`)});
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('on',x===b));
document.querySelectorAll('.card.Plot,.card.House,.card.Flat,.card.Farm').forEach(c=>c.hidden=b.dataset.f!=='All'&&!c.classList.contains(b.dataset.f))});
const mb=document.getElementById('mb'),nv=document.getElementById('nv');
mb.onclick=()=>{const o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.firstChild.className='fa-solid fa-'+(o?'xmark':'bars')};
const h=()=>{const b=document.querySelector('[data-f="'+(location.hash.slice(1)||'All')+'"]');if(b)b.click()};onhashchange=h;h();
const sh=document.createElement('div');sh.id='shade';document.body.append(sh);
const tg=mb.onclick;mb.onclick=()=>{tg();sh.classList.toggle('open',nv.classList.contains('open'))};
sh.onclick=()=>mb.click();nv.onclick=e=>{if(e.target.tagName==='A')mb.click()};
const d=document.getElementById('dec');if(d){const c=()=>document.getElementById('out').textContent=(d.value*435.6).toLocaleString('en-IN',{maximumFractionDigits:1})+' sq ft = '+(d.value/100).toLocaleString('en-IN',{maximumFractionDigits:3})+' acre';d.oninput=c;c()}