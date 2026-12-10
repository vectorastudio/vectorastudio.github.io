{
const WA = 'https://wa.me/923036984551?text=' + encodeURIComponent('Hi Muhammad, I found Vectora Studio online and want to discuss a project.');
const WA_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.6L3 29l7-2.1c1.8 1 3.9 1.6 6 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.2 1.2-4-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7C5.3 9.8 10.1 5 16 5s10.7 4.8 10.7 10.6S21.9 26.2 16 26.2zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.4 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4z"/></svg>';
const pages = [['index.html','Home'],['portfolio.html','Portfolio'],['services.html','Services'],['about.html','About us'],['contact.html','Contact']];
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
    <div><h3>Contact</h3><a href="${WA}" target="_blank" rel="noopener">WhatsApp: +92 303 6984551</a><a href="mailto:vectorastudio55@gmail.com">vectorastudio55@gmail.com</a><span class="soft">Lahore, Pakistan · Remote for USA, UK &amp; Europe</span></div>
    <div><h3>Find us</h3><a href="https://www.behance.net/vectorastudio" target="_blank" rel="noopener">Behance</a><a href="https://www.upwork.com/freelancers/muhammad50" target="_blank" rel="noopener">Upwork</a><a href="https://www.linkedin.com/in/muhammad-vectora/" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.linkedin.com/company/vectorastudio/" target="_blank" rel="noopener">LinkedIn page</a></div>
    <small>© ${new Date().getFullYear()} Vectora Studio. All rights reserved.</small></div>`;
}

const fl = document.createElement('a');
fl.className = 'float'; fl.href = WA; fl.target = '_blank'; fl.rel = 'noopener';
fl.setAttribute('aria-label', 'Chat on WhatsApp'); fl.style.color = '#fff'; fl.innerHTML = WA_ICON;
document.body.appendChild(fl);
document.querySelectorAll('[data-wa]').forEach(a => { a.href = WA; a.target = '_blank'; a.rel = 'noopener'; a.insertAdjacentHTML('afterbegin', WA_ICON); });

// portfolio
const WORK = [
  ['vec','vec-01','Dragon esports logo, raster to vector'],['vec','vec-02','Blast Lab logo redraw'],['vec','vec-03','Raices Hispanas mascot redraw'],['vec','vec-04','Sieggy badge, rebuilt in vector'],['vec','vec-05','The Swing Refinery emblem'],['vec','vec-06','Matrix Automotive logo redraw'],['vec','vec-07','Coat of arms, hand traced'],['vec','vec-08','Elite Transport truck logo'],
  ['trace','trace-01','Photo to vector illustration'],['trace','trace-02','Looney Dunes patch'],['trace','trace-03','Beach Weekend Coffee badge'],['trace','trace-05','Packaging art traced to vector'],['trace','trace-06','British Virgin Islands crest'],['trace','trace-08','Short Haul truck emblem'],
  ['logo','logo-01','Built 4 This fitness mascot'],['logo','logo-02','True Grit wordmark'],['logo','logo-03','Contract Supply logo'],['logo','logo-05','Bull mark brand system'],['logo','logo-07','JDH Logistics logo'],['logo','logo-08','Metrica logo'],
  ['brand','brand-01','Movalt brand identity'],['brand','brand-03','Chicky Bunch brand identity'],['brand','brand-04','Buildify brand identity'],['brand','brand-06','Catco brand identity'],
  ['pack','pack-01','Gummies bottle label'],['pack','pack-02','Probiotic supplement range'],['pack','pack-07','Keto gummies packaging'],['pack','pack-08','CBD gummies label'],
  ['tee','tee-01','Basketball skeleton tee'],['tee','tee-02','Comic hero tee art'],['tee','tee-05','Muscle car illustration'],['tee','tee-06','GTR R35 tee graphic'],
  ['portrait','portrait-01','Vector portrait'],['portrait','portrait-02','Caricature portrait'],['portrait','portrait-04','Astronaut portrait'],['portrait','portrait-05','Detailed vector portrait'],
  ['line','line-01','Sports car line art'],['line','line-03','Motorcycle line art'],['line','line-05','Geometric lion line art'],['line','line-08','SUV line art'],
  ['print','card-03','Stationery set'],['print','card-05','Business card design'],['print','card-06','Auto business cards'],['print','card-08','Corporate business cards'],['print','flyer-01','Tri-fold brochure'],['print','flyer-02','Promo flyers'],['print','flyer-06','Relocation flyer'],['print','flyer-07','Real estate flyer']
];
const CATS = {all:'All work',vec:'Vectorize / redraw',trace:'Vector tracing',logo:'Logo design',brand:'Brand identity',pack:'Packaging',tee:'T-shirt art',portrait:'Portraits',line:'Line art',print:'Print & stationery'};
const COVER = {vec:'vec-01',trace:'trace-03',logo:'logo-01',brand:'brand-04',pack:'pack-02',tee:'tee-06',portrait:'portrait-02',line:'line-03',print:'card-06'};
const keys = Object.keys(CATS).filter(k => k !== 'all');
const count = k => WORK.filter(w => w[0] === k).length;
const tile = w => `<button class="tile" data-src="img/${w[1]}.jpg" data-cap="${w[2]}"><img loading="lazy" src="img/${w[1]}.jpg" alt="${w[2]}"><span>${w[2]}</span></button>`;

const cats = document.getElementById('cats');
if (cats) cats.innerHTML = keys.map(k => `<a class="cat" href="portfolio.html#${k}"><img loading="lazy" src="img/${COVER[k]}.jpg" alt=""><span><b>${CATS[k]}</b><small>${count(k)} projects →</small></span></a>`).join('');

const secs = document.getElementById('sections');
if (secs) {
  document.getElementById('jump').innerHTML = keys.map(k => `<a href="#${k}">${CATS[k]}</a>`).join('');
  secs.innerHTML = keys.map(k => `<section class="cat-sec" id="${k}"><h2>${CATS[k]}</h2><div class="tiles">${WORK.filter(w => w[0] === k).map(tile).join('')}</div></section>`).join('');
  const lb = document.createElement('div');
  lb.className = 'lb'; lb.setAttribute('role','dialog'); lb.setAttribute('aria-label','Image preview');
  lb.innerHTML = '<button aria-label="Close">×</button><div><img alt=""><p></p></div>';
  document.body.appendChild(lb);
  const close = () => lb.classList.remove('open');
  secs.addEventListener('click', e => { const t = e.target.closest('.tile'); if (!t) return; lb.querySelector('img').src = t.dataset.src; lb.querySelector('p').textContent = t.dataset.cap; lb.classList.add('open'); lb.querySelector('button').focus(); });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'BUTTON') close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}
}
