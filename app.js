document.body.insertAdjacentHTML("afterbegin","<header><a class=\"brand\" href=\"index.html\"><svg width=\"36\" height=\"40\" viewBox=\"0 0 36 40\" aria-hidden=\"true\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" d=\"M18 6C3-3-1 11 5 21Q11 47 15 30Q18 18 21 30Q26 46 31 21C37 6 28 0 18 6Z\"/></svg>VitaNova Dental</a>\n<button id=\"menu\" aria-controls=\"nav\" aria-expanded=\"false\" data-en=\"Menu\">Menü</button>\n<nav id=\"nav\"><a href=\"index.html\" data-en=\"Home\">Ana sayfa</a><a href=\"doktorlar.html\" data-en=\"Dentists\">Doktorlar</a><a href=\"hizmetler.html\" data-en=\"Services\">Hizmetler</a><a href=\"iletisim.html\" data-en=\"Contact\">İletişim</a></nav>\n<button id=\"lang\" lang=\"en\" aria-label=\"English\">EN</button><button class=\"cta book\" data-en=\"Book appointment\">Randevu al</button></header>");
document.body.insertAdjacentHTML("beforeend","<dialog aria-labelledby=\"title\"><form><h2 id=\"title\" data-en=\"Plan a visit\">Randevu planla</h2>\n<p data-en=\"Demo only. No real booking is made.\">Bu bir demodur. Gerçek randevu oluşturulmaz.</p>\n<label><span data-en=\"Weekday\">Tarih (hafta içi)</span><input type=\"date\" required></label>\n<label><span data-en=\"Time\">Saat</span><select><option>09:00</option><option>11:00</option><option>14:30</option><option>16:00</option></select></label>\n<p role=\"status\"></p><button class=\"cta\" data-en=\"Preview\">Önizle</button> <button type=\"button\" id=\"close\" data-en=\"Close\">Kapat</button></form></dialog><footer data-en=\"VitaNova Dental · Student project for a fictional clinic\">VitaNova Dental · Kurgusal klinik öğrenci projesi</footer>");
const main=document.querySelector("main"), originalTitle=document.title;
const footer=document.querySelector('footer');
footer.removeAttribute('data-en');
footer.innerHTML=`
<div class="footgrid">
  <div class="identity"><p data-en="A fictional clinic created for a student project.">Öğrenci projesi için tasarlanmış kurgusal bir klinik.</p></div>
  <div><h3 data-en="Explore">Kliniği keşfet</h3>
    <a href="doktorlar.html" data-en="Our dentists">Hekimlerimiz</a>
    <a href="hizmetler.html" data-en="Services">Hizmetlerimiz</a>
    <a href="index.html#faq" data-en="FAQs">Sık sorulan sorular</a></div>
  <div><h3 data-en="Opening hours">Çalışma saatleri</h3>
    <p data-en="Monday – Friday">Pazartesi – Cuma</p><b>09.00 – 17.00</b>
    <a href="iletisim.html" data-en="Contact us">Bize ulaşın</a></div>
</div>`;
footer.querySelector('.identity').prepend(document.querySelector('header .brand').cloneNode(true));
const drawings=[
'M13 5C7 2 3 6 5 13C7 19 7 26 10 26C12 26 12 17 15 17S18 26 20 26C23 26 23 18 25 14M19 5L21 1L23 5L27 7L23 9L21 13L19 9L15 7Z',
'M3 8Q15 1 27 8L25 22Q15 28 5 22ZM3 15H7M12 15H18M23 15H27M7 12H12V18H7ZM18 12H23V18H18Z',
'M15 4A11 11 0 1 0 15.1 4M15 4Q10 10 17 10M10 14V15M20 14V15M11 19Q15 23 19 19'
];
document.querySelectorAll('#services article,.treat article').forEach((card,i)=>{
  card.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 30 30" aria-hidden="true"><path d="'+drawings[i]+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>');
});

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
  document.title=en?'VitaNova Dental | '+(main.dataset.title||'Smart Dental Clinic'):originalTitle;
  const url=new URL(location.href);
  url.searchParams.set('lang',code);
  try{history.replaceState(null,'',url)}catch{}
  document.querySelectorAll('a').forEach(a=>{
    const target=new URL(a.href);
    target.searchParams.set('lang',code);
    a.href=target.href;
  });
  const note=document.querySelector('#contact [role=status]');
  if(note)note.textContent='';
  const image=document.querySelector('.hero img');
  if(image)image.alt=en?'Dentist smiling with a young patient':'Çocuk hastasıyla gülümseyen diş hekimi';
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
const current=location.pathname.split('/').pop()||'index.html';
nav.querySelectorAll('a').forEach(a=>{
  if(a.getAttribute('href')===current){a.classList.add('active');a.setAttribute('aria-current','page')}
});

const contact=document.querySelector('#contact');
if(contact){
  const fields=Array.from(contact.querySelectorAll('input,textarea'));
  const note=contact.querySelector('[role=status]');
  contact.oninput=e=>{e.target.removeAttribute('aria-invalid');note.textContent=''};
  contact.onsubmit=e=>{
    e.preventDefault();
    const en=document.documentElement.lang==='en';
    const messages=en?['Enter at least two characters for your name.','Enter a valid email address.','Write a message of at least 10 characters.']:['Ad soyad için en az iki karakter girin.','Geçerli bir e-posta adresi girin.','Mesajınız en az 10 karakter olmalı.'];
    const bad=fields.findIndex((f,i)=>!f.validity.valid||f.value.trim().length<[2,1,10][i]);
    if(bad!==-1){
      fields[bad].setAttribute('aria-invalid','true');
      fields[bad].focus();
      note.textContent=messages[bad];
    }else note.textContent=en?'Form validated. Demo only, nothing was sent.':'Form doğrulandı. Demo olduğu için mesaj gönderilmedi.';
  };
}
if(new URLSearchParams(location.search).get('lang')==='en')lang.click();
function updateMeta(){
  const english=document.documentElement.lang==='en';
  const description=document.querySelector('meta[name="description"]');
  description.content=english?description.dataset.enDesc:description.dataset.tr;
  document.querySelector('meta[property="og:title"]').content=document.title;
  document.querySelector('meta[property="og:description"]').content=description.content;
  document.querySelector('meta[property="og:locale"]').content=english?'en_US':'tr_TR';
}
lang.addEventListener('click',updateMeta);
updateMeta();
const room=document.querySelector('#about img');
if(room){
  const localizeRoom=()=>room.alt=document.documentElement.lang==='en'?'Treatment room with a light blue dental chair':'Açık mavi diş koltuğu ve muayene odası';
  lang.addEventListener('click',localizeRoom);
  localizeRoom();
}

// Animate only once, without hiding content before the observer runs.
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal.unobserve(entry.target);
      if (motion.matches && !entry.target.contains(document.activeElement)) {
        entry.target.classList.add('revealed');
      }
    }
  }, {rootMargin:'0px 0px -5% 0px'});
  document.querySelectorAll('main > section:not(:first-child), .treat article').forEach(section=>{
    if(section.getBoundingClientRect().top >= innerHeight) reveal.observe(section);
  });
}

const staff = document.querySelector('#staff');
if (staff) {
  const track = staff.querySelector('.team');
  const cards = [...track.children];
  track.id = 'clinicians';
  staff.querySelector('h2').id = 'staff-title';
  staff.setAttribute('aria-labelledby','staff-title');
  const controls = document.createElement('div');
  controls.className = 'gallery-controls';
  controls.innerHTML = '<button type="button" aria-controls="clinicians"><span aria-hidden="true">‹</span></button><output aria-live="polite"></output><button type="button" aria-controls="clinicians"><span aria-hidden="true">›</span></button>';
  staff.append(controls);
  const [prev,next] = controls.querySelectorAll('button');
  const counter = controls.querySelector('output');
  const compact = matchMedia('(max-width: 999px)');
  const gap = () => cards[1].offsetLeft - cards[0].offsetLeft;
  const active = () => Math.max(0, Math.min(cards.length-1,Math.round(track.scrollLeft/gap())));
  function updateGallery(){
    const en = document.documentElement.lang === 'en';
    prev.setAttribute('aria-label',en?'Previous dentist':'Önceki hekim');
    next.setAttribute('aria-label',en?'Next dentist':'Sonraki hekim');
    const value = (active()+1)+' / '+cards.length;
    if(counter.value!==value) counter.value=value;
  }
  function showCard(i){
    const index = (i+cards.length)%cards.length;
    track.scrollTo({left:gap()*index,behavior:motion.matches?'smooth':'instant'});
  }
  prev.onclick=()=>showCard(active()-1);
  next.onclick=()=>showCard(active()+1);
  staff.addEventListener('keydown',event=>{
    if(!compact.matches || !['ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();
    const index=(active()+(event.key==='ArrowRight'?1:-1)+cards.length)%cards.length;
    if(track.contains(event.target))cards[index].querySelector('a').focus({preventScroll:true});
    showCard(index);
  });
  track.addEventListener('scroll',updateGallery,{passive:true});
  window.addEventListener('resize',updateGallery);
  lang.addEventListener('click',updateGallery);
  updateGallery();
}
