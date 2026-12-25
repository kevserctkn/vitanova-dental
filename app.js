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
const dialog=document.querySelector('dialog');
const date=dialog.querySelector('input');
const statusLine=dialog.querySelector('[role=status]');
const now=new Date();
date.min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
document.querySelectorAll('.book').forEach(button=>button.onclick=()=>{
  toggle(false);
  statusLine.textContent='';
  dialog.showModal();
});
document.querySelector('#close').onclick=()=>dialog.close();
date.oninput=()=>statusLine.textContent='';
dialog.querySelector('select').onchange=date.oninput;
dialog.querySelector('form').onsubmit=event=>{
  event.preventDefault();
  const day=new Date(date.value+'T12:00:00');
  const en=document.documentElement.lang==='en';
  statusLine.textContent=[0,6].includes(day.getDay())?
    (en?'Choose a weekday.':'Lütfen hafta içi bir gün seçin.'):
    (en?'Selected time — ':'Seçiminiz — ')+day.toLocaleDateString(en?'en-GB':'tr-TR',{dateStyle:'long'})+' · '+dialog.querySelector('select').value;
};
lang.addEventListener('click',()=>{
  document.querySelector('img').alt=document.documentElement.lang==='en'?'Dentist smiling with a young patient':'Çocuk hastasıyla gülümseyen diş hekimi';
});
document.querySelectorAll('article').forEach(card=>card.prepend(document.querySelector('.brand svg').cloneNode(true)));
function highlight(){
  nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash===(location.hash||'#home')));
}
window.addEventListener('hashchange',highlight);
highlight();
