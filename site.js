{
const WA = 'https://wa.me/923036984551?text=' + encodeURIComponent('Hi Muhammad, I found Vectora Studio online and want to discuss a project.');
const WA_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.6L3 29l7-2.1c1.8 1 3.9 1.6 6 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.2 1.2-4-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7C5.3 9.8 10.1 5 16 5s10.7 4.8 10.7 10.6S21.9 26.2 16 26.2zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.4 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4z"/></svg>';
const pages = [['index.html','Home'],['portfolio.html','Portfolio'],['services.html','Services'],['pricing.html','Pricing'],['about.html','About us'],['contact.html','Contact']];
const here = location.pathname.split('/').pop() || 'index.html';

const top = document.getElementById('top');
if (top) {
  top.className = 'top';
  top.innerHTML = `<div class="wrap">
    <a class="brand" href="index.html"><img src="logo.jpg" alt="">Vectora <b>Studio</b></a>
    <button class="menu" aria-label="Menu" aria-expanded="false">☰</button>
    <nav class="nav">${pages.map(([h,t]) => `<a href="${h}"${h===here?' aria-current="page"':''}>${t}</a>`).join('')}</nav>
    <a class="btn btn-wa" href="${WA}" target="_blank" rel="noopener">${WA_ICON}WhatsApp</a></div>`;
  const m = top.querySelector('.menu'), n = top.querySelector('.nav');
  m.addEventListener('click', () => { const o = n.classList.toggle('open'); m.setAttribute('aria-expanded', o); });
}

const foot = document.getElementById('foot');
if (foot) {
  foot.className = 'foot';
  foot.innerHTML = `<div class="wrap">
    <div><a class="brand" href="index.html"><img src="logo.jpg" alt="">Vectora <b>Studio</b></a>
      <p class="soft" style="margin-top:10px">From pixels to perfection. Hand-redrawn vector files and print-ready artwork for print shops, agencies and brands.</p></div>
    <div><h3>Pages</h3>${pages.map(([h,t]) => `<a href="${h}">${t}</a>`).join('')}<a href="book.html">Book a free consultation</a></div>
    <div><h3>Contact</h3><a href="tel:+923036984551">Phone: +92 303 6984551</a><a href="${WA}" target="_blank" rel="noopener">WhatsApp: +92 303 6984551</a><a href="mailto:vectorastudio55@gmail.com">vectorastudio55@gmail.com</a><span class="soft">Lahore, Pakistan · Remote for USA, UK &amp; Europe</span></div>
    <div><h3>Find us</h3><a href="https://www.behance.net/vectorastudio" target="_blank" rel="noopener">Behance</a><a href="https://www.upwork.com/freelancers/muhammad50" target="_blank" rel="noopener">Upwork</a><a href="https://www.linkedin.com/in/muhammad-vectora/" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.linkedin.com/company/vectorastudio/" target="_blank" rel="noopener">LinkedIn page</a></div>
    <small>© ${new Date().getFullYear()} Vectora Studio. All rights reserved.</small></div>`;
}

const fl = document.createElement('a');
fl.className = 'float'; fl.href = WA; fl.target = '_blank'; fl.rel = 'noopener';
fl.setAttribute('aria-label', 'Chat on WhatsApp'); fl.style.color = '#fff'; fl.innerHTML = WA_ICON;
document.body.appendChild(fl);
document.querySelectorAll('[data-wa]').forEach(a => { a.href = WA; a.target = '_blank'; a.rel = 'noopener'; a.insertAdjacentHTML('afterbegin', WA_ICON); });

// portfolio: every project comes from behance.net/vectorastudio
const BE = 'https://www.behance.net/gallery/';
const P = [
 ['01','Vector Tracing & Logo Vectorization','trace',32,'259097719'],
 ['09','Minimal Logo Redesigns','logo',16,'259657745'],['10','Minimal Logo Redesigns Vol. 2','logo',16,'259662965'],['21','Mascot Logo Redesigns','logo',16,'259717363'],
 ['11','Brand Guidelines: 20 Visual Identities','brand',16,'259667875'],
 ['08','Vehicle Wraps','large',10,'259653397'],['02','Trade Show Booths & Exhibitions','large',12,'259652987'],['03','Storefront & Wayfinding Signage','large',10,'259653065'],['06','Outdoor Banners','large',10,'259653371'],['05','Interior Graphics & Decor','large',10,'259653273'],['15','Print, Signage & Exhibition Studies','large',7,'259681543'],
 ['04','Print Design Concepts','print',10,'259653247'],['07','Catalogue Design','print',10,'259653395'],['20','Business Card Redesigns','print',15,'259706153'],['24','Flyers, Brochures & Price Lists','print',16,'259718763'],['23','Menu Design','print',16,'259718615'],['22','Poster Design','print',13,'259718523'],
 ['12','Label & Packaging Redesigns','pack',16,'259668993'],['16','T-shirt & Merchandise','pack',16,'259684517'],['13','Print & Apparel Studies','pack',6,'259670715'],
 ['33','Vector Portraits','illus',16,'259744739'],['28','Character Illustration','illus',16,'259728507'],['26','Brand Illustration & Campaign Art','illus',15,'259728393'],['30','Isometric Illustration','illus',16,'259744595'],['31','Line Art: Architecture & Products','illus',16,'259744673'],['27','CNC & Laser Cutting Linework','illus',16,'259728447'],['32','Illustrated Maps','illus',16,'259744687'],['29','Infographic Illustration','illus',16,'259744537'],['14','Digital, Portrait & Technical Studies','illus',7,'259671149'],
 ['17','Social Media Campaigns','digital',16,'259689071'],['18','Social Media Covers','digital',13,'259691127'],['34','Website Design','digital',16,'259744779'],['35','Website Hero Illustration','digital',16,'259744781'],['25','Photo Editing & Retouching','digital',15,'259727833']
];
const CATS = {trace:'Vector tracing',logo:'Logo design',brand:'Brand identity',large:'Large-format & signage',print:'Print design',pack:'Packaging & apparel',illus:'Illustration',digital:'Social, web & photo'};
const COVER = {trace:'work/t01.jpg',logo:'img/cat-logo.jpg',brand:'work/t10.jpg',large:'work/t06.jpg',print:'img/cat-print.jpg',pack:'img/cat-pack.jpg',illus:'img/cat-illus.jpg',digital:'work/t17.jpg'};
const keys = Object.keys(CATS);
const byCat = k => P.filter(p => p[2] === k);
const pad = n => String(n).padStart(2,'0');

const cats = document.getElementById('cats');
if (cats) cats.innerHTML = keys.map(k => `<a class="cat" href="portfolio.html#${k}"><img loading="lazy" src="${COVER[k]}" alt=""><span><b>${CATS[k]}</b><small>${byCat(k).length} project${byCat(k).length>1?'s':''} →</small></span></a>`).join('');

const secs = document.getElementById('sections');
if (secs) {
  document.getElementById('jump').innerHTML = keys.map(k => `<a href="#${k}">${CATS[k]}</a>`).join('');
  secs.innerHTML = keys.map(k => `<section class="cat-sec" id="${k}"><h2>${CATS[k]}</h2><div class="tiles">${byCat(k).map(p => `<button class="tile" data-p="${p[0]}"><img loading="lazy" src="work/t${p[0]}.jpg" alt="${p[1]}"><span>${p[1]}<small>${p[3]} images</small></span></button>`).join('')}</div></section>`).join('');
  const lb = document.createElement('div');
  lb.className = 'lb'; lb.setAttribute('role','dialog'); lb.setAttribute('aria-label','Project gallery');
  lb.innerHTML = '<button class="x" aria-label="Close">×</button><button class="nav-b prev" aria-label="Previous">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="nav-b next" aria-label="Next">›</button>';
  document.body.appendChild(lb);
  let cur = null, i = 1;
  const show = () => { lb.querySelector('img').src = `work/p${cur[0]}-${pad(i)}.jpg`; lb.querySelector('figcaption').innerHTML = `${cur[1]} · ${i} / ${cur[3]} · <a href="${BE}${cur[4]}" target="_blank" rel="noopener">View on Behance</a>`; };
  const step = d => { i = (i - 1 + d + cur[3]) % cur[3] + 1; show(); };
  const close = () => { lb.classList.remove('open'); cur = null; };
  secs.addEventListener('click', e => { const t = e.target.closest('.tile'); if (!t) return; cur = P.find(p => p[0] === t.dataset.p); i = 1; show(); lb.classList.add('open'); lb.querySelector('.x').focus(); });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('x')) close(); else if (e.target.classList.contains('prev')) step(-1); else if (e.target.classList.contains('next')) step(1); });
  document.addEventListener('keydown', e => { if (!cur) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
}
}
