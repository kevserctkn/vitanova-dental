const menu=document.querySelector('#menu');
const nav=document.querySelector('#nav');
const lang=document.querySelector('#lang');
function toggle(open){
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=()=>toggle(false);
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && nav.classList.contains('open')){toggle(false);menu.focus()}
});
const labels=document.querySelectorAll('[data-en]');
labels.forEach(el=>el.dataset.tr=el.textContent);
lang.onclick=()=>{
  const en=document.documentElement.lang==='tr';
  const code=en?'en':'tr';
  document.documentElement.lang=code;
  labels.forEach(el=>el.textContent=el.dataset[code]);
  lang.textContent=en?'TR':'EN';
  lang.lang=en?'tr':'en';
  lang.setAttribute('aria-label',en?'Türkçe':'English');
  document.title='VitaNova Dental | '+(en?'Smart Dental Clinic':'Akıllı Diş Kliniği');
};
