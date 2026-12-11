{
const WA = 'https://wa.me/923036984551?text=' + encodeURIComponent('Hi Muhammad, I found Vectora Studio online and want to discuss a project.');
const WA_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.6L3 29l7-2.1c1.8 1 3.9 1.6 6 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.2 1.2-4-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7C5.3 9.8 10.1 5 16 5s10.7 4.8 10.7 10.6S21.9 26.2 16 26.2zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.4 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4z"/></svg>';
const pages = [['index.html','Home'],['portfolio.html','Portfolio'],['services.html','Services'],['blog.html','Blog'],['about.html','About us'],['contact.html','Contact']];
const here = location.pathname.split('/').pop() || 'index.html';

const top = document.getElementById('top');
if (top) {
  top.className = 'top';
  top.innerHTML = `<div class="wrap">
    <a class="brand" href="index.html"><img src="logo.jpg" alt="">Vectora <b>Studio</b></a>
    <button class="menu" aria-label="Menu" aria-expanded="false">☰</button>
    <nav class="nav">${pages.filter(([h]) => h !== 'index.html').map(([h,t]) => `<a href="${h}"${h===here?' aria-current="page"':''}>${t.replace('About us','About')}</a>`).join('')}<a class="nav-q" href="#quote" data-quote>Get a quote</a></nav>
    <div class="top-cta"><a class="btn btn-dark hq" href="#quote" data-quote>Get a quote</a><a class="wa-ic" href="${WA}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${WA_ICON}</a></div></div>`;
  const m = top.querySelector('.menu'), n = top.querySelector('.nav');
  m.addEventListener('click', () => { const o = n.classList.toggle('open'); m.setAttribute('aria-expanded', o); });
}

const foot = document.getElementById('foot');
if (foot) {
  foot.className = 'foot';
  foot.innerHTML = `<div class="wrap">
    <div><a class="brand" href="index.html"><img src="logo.jpg" alt="">Vectora <b>Studio</b></a>
      <p class="soft" style="margin-top:10px">From pixels to perfection. Hand-redrawn vector files and print-ready artwork for print shops, agencies and brands.</p></div>
    <div><h3>Pages</h3>${pages.map(([h,t]) => `<a href="${h}">${t}</a>`).join('')}<a href="book.html">Book a free consultation</a><a href="privacy.html">Privacy policy</a></div>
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
 ['33','Vector Portraits','illus',16,'259744739'],['28','Character Illustration','illus',13,'259728507'],['26','Brand Illustration & Campaign Art','illus',15,'259728393'],['30','Isometric Illustration','illus',16,'259744595'],['31','Line Art: Architecture & Products','illus',16,'259744673'],['27','CNC & Laser Cutting Linework','illus',16,'259728447'],['32','Illustrated Maps','illus',16,'259744687'],['29','Infographic Illustration','illus',16,'259744537'],
 ['17','Social Media Campaigns','digital',16,'259689071'],['34','Website Design','digital',16,'259744779'],['35','Website Hero Illustration','digital',16,'259744781']
];
const CATS = {trace:'Vector tracing',logo:'Logo design',brand:'Brand identity',large:'Large-format & signage',print:'Print design',pack:'Packaging & apparel',illus:'Illustration',digital:'Social, web & photo'};
const COVER = {trace:'img/cat-trace.jpg',logo:'img/cat-logo3.jpg',brand:'work/t10.jpg',large:'work/t06.jpg',print:'img/cat-print.jpg',pack:'work/t16.jpg',illus:'img/cat-illus2.jpg',digital:'work/t17.jpg'};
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

// "Get a quote" wizard: pick services, then details, then it opens WhatsApp with the request
{
const QS = [
  ['trace','Vector tracing & redraw','Turn any logo or image into a clean vector',['Logo vectorization','Photo or image to vector','Low-quality logo redraw','AI art to vector','Embroidery-ready file','Screen print separations','Laser / CNC cut file']],
  ['brand','Logo & branding','Logos and brand identity',['New logo design','Mascot logo','Logo redesign','Brand identity & guidelines','Business cards & stationery']],
  ['web','Website design & development','New sites, redesigns and stores',[
    ['Project type',['New website','Website redesign','Clone or copy a website','Landing page','Online store (e-commerce)','Fix or update my website','Ongoing maintenance']],
    ['Platform',['WordPress','Wix','GoHighLevel (GHL)','Shopify','Webflow','Squarespace','Custom code (HTML, React…)','Not sure, advise me']],
    ['What you need',['Design only (Figma / mockup)','Front-end only','Full website (front-end + back-end)','Back-end / database / API','Payment and booking setup','SEO and speed setup']],
    ['Number of pages',['1 page','2–5 pages','6–10 pages','10+ pages']]
  ]],
  ['graphic','Graphic & print design','Print-ready marketing material',['Flyer or brochure','Menu design','Poster','Catalogue','Packaging & labels','T-shirt & merchandise']],
  ['large','Large-format & signage','Big prints that sell',['Banner','Storefront or wayfinding sign','Vehicle wrap','Trade show booth','Wall or interior graphics']],
  ['illus','Illustration','Custom vector illustration',['Vector portrait','Character or mascot','Isometric illustration','Line art','Illustrated map','Infographic']],
  ['social','Social media management','Monthly posts and page management for brands',[
    ['What you need',['Full page management','Post and story design only','Content calendar and planning','Captions and hashtags','Reels and short video editing','Profile and cover design']],
    ['Platforms',['Instagram','Facebook','LinkedIn','TikTok','X (Twitter)','Pinterest']],
    ['Posts per month',['8 posts','12 posts','20 posts','30 posts','Not sure yet']]
  ]],
  ['plan','Monthly design support','For print shops and agencies',['Regular tracing & artwork','Dedicated designer']]
];
const WA_NUM = '923036984551';
const m = document.createElement('div');
m.className = 'qz'; m.setAttribute('role','dialog'); m.setAttribute('aria-modal','true'); m.setAttribute('aria-labelledby','qz-t');
m.innerHTML = `<div class="qz-box">
  <button class="qz-x" type="button" aria-label="Close">×</button>
  <ol class="qz-steps"><li class="on">Services</li><li>Details</li><li>Contact</li></ol>
  <div class="qz-p" data-s="1"><h2 id="qz-t">What do you need?</h2><p class="soft">Pick one or more.</p>
    <div class="qz-main">${QS.map(q=>`<button type="button" class="qz-card" data-k="${q[0]}" aria-pressed="false"><b>${q[1]}</b><small>${q[2]}</small></button>`).join('')}</div></div>
  <div class="qz-p" data-s="2" hidden><h2>Choose the work</h2><p class="soft">Select everything you need. You can pick more than one.</p><div class="qz-subs"></div></div>
  <div class="qz-p" data-s="3" hidden><h2>Your details</h2><p class="soft">We reply with a quote within an hour.</p>
    <form class="qz-f" novalidate>
      <label>Full name *<input name="name" autocomplete="name" required></label>
      <label>Email *<input name="email" type="email" autocomplete="email" required></label>
      <label>WhatsApp or phone<input name="phone" type="tel" autocomplete="tel" placeholder="+1 555 123 4567"></label>
      <label>Company<input name="company" autocomplete="organization"></label>
      <label class="full">When do you need it?<select name="when"><option>As soon as possible</option><option>This week</option><option>This month</option><option>Flexible</option></select></label>
      <label class="full">Project details<textarea name="msg" rows="3" placeholder="Sizes, colours, where it will be used, links to files…"></textarea></label>
    </form></div>
  <p class="qz-err" role="alert"></p>
  <div class="qz-nav"><button type="button" class="btn btn-ghost qz-back" hidden>Back</button><span class="qz-count soft"></span><button type="button" class="btn btn-dark qz-next">Next</button></div>
</div>`;
document.body.appendChild(m);
let step = 1; const main = new Set(); const subs = new Set();
const $ = s => m.querySelector(s), err = $('.qz-err');
const render = () => {
  m.querySelectorAll('.qz-p').forEach(p => p.hidden = +p.dataset.s !== step);
  m.querySelectorAll('.qz-steps li').forEach((li,i) => { li.classList.toggle('on', i < step); });
  $('.qz-back').hidden = step === 1;
  $('.qz-next').innerHTML = step === 3 ? WA_ICON + 'Send on WhatsApp' : 'Next';
  $('.qz-next').classList.toggle('btn-wa', step === 3); $('.qz-next').classList.toggle('btn-dark', step !== 3);
  const n = step === 1 ? main.size : subs.size;
  $('.qz-count').textContent = step < 3 && n ? `${n} selected` : '';
  err.textContent = '';
  if (step === 2) {
    const chips = (q, list, g) => `<div class="qz-chips">${list.map(s => { const v = q[1]+': '+(g ? g+' | ' : '')+s; return `<button type="button" class="qz-chip" data-v="${v}" aria-pressed="${subs.has(v)}">${s}</button>`; }).join('')}</div>`;
    $('.qz-subs').innerHTML = QS.filter(q => main.has(q[0])).map(q => `<fieldset><legend>${q[1]}</legend>${Array.isArray(q[3][0]) ? q[3].map(([g,list]) => `<p class="qz-g">${g}</p>${chips(q,list,g)}`).join('') : chips(q,q[3])}</fieldset>`).join('');
  }
};
const open = (pre) => { step = 1; if (pre) { main.add(pre); m.querySelector(`.qz-card[data-k="${pre}"]`)?.setAttribute('aria-pressed','true'); } render(); m.classList.add('open'); document.body.style.overflow='hidden'; $('.qz-x').focus(); };
const close = () => { m.classList.remove('open'); document.body.style.overflow=''; };
m.addEventListener('click', e => {
  if (e.target === m || e.target.closest('.qz-x')) return close();
  const c = e.target.closest('.qz-card');
  if (c) { const k = c.dataset.k; main.has(k) ? main.delete(k) : main.add(k); c.setAttribute('aria-pressed', main.has(k)); [...subs].forEach(v => { if (!QS.some(q => main.has(q[0]) && v.startsWith(q[1]+': '))) subs.delete(v); }); render(); return; }
  const ch = e.target.closest('.qz-chip');
  if (ch) { const v = ch.dataset.v; subs.has(v) ? subs.delete(v) : subs.add(v); ch.setAttribute('aria-pressed', subs.has(v)); $('.qz-count').textContent = subs.size ? `${subs.size} selected` : ''; err.textContent=''; return; }
  if (e.target.closest('.qz-back')) { step--; render(); return; }
  if (e.target.closest('.qz-next')) {
    if (step === 1 && !main.size) { err.textContent = 'Please choose at least one service.'; return; }
    if (step === 2 && !QS.filter(q => main.has(q[0])).every(q => [...subs].some(v => v.startsWith(q[1]+': ')))) { err.textContent = 'Please pick at least one option in each service.'; return; }
    if (step < 3) { step++; render(); return; }
    const f = $('.qz-f'), d = Object.fromEntries(new FormData(f));
    if (!d.name.trim()) { err.textContent = 'Please enter your name.'; f.name.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) { err.textContent = 'Please enter a valid email.'; f.email.focus(); return; }
    const lines = ['Hi Vectora Studio, I would like a quote.', '', '*Services*'];
    QS.filter(q => main.has(q[0])).forEach(q => {
      const picked = [...subs].filter(v => v.startsWith(q[1]+': ')).map(v => v.slice(q[1].length+2));
      if (Array.isArray(q[3][0])) { lines.push(`• ${q[1]}`); q[3].forEach(([g]) => { const p = picked.filter(v => v.startsWith(g+' | ')).map(v => v.slice(g.length+3)); if (p.length) lines.push(`   - ${g}: ${p.join(', ')}`); }); }
      else lines.push(`• ${q[1]}: ${picked.join(', ')}`);
    });
    lines.push('', `*Timeline:* ${d.when}`);
    if (d.msg.trim()) lines.push(`*Details:* ${d.msg.trim()}`);
    lines.push('', `*Name:* ${d.name.trim()}`, `*Email:* ${d.email.trim()}`);
    if (d.phone.trim()) lines.push(`*Phone:* ${d.phone.trim()}`);
    if (d.company.trim()) lines.push(`*Company:* ${d.company.trim()}`);
    window.open('https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    m.querySelector('.qz-box').innerHTML = `<button class="qz-x" type="button" aria-label="Close">×</button><div class="qz-done"><div class="ok">✓</div><h2>Almost done</h2><p class="soft">WhatsApp has opened with your request. Press <b>send</b> there and we will reply within an hour.</p><p class="soft">No WhatsApp? <a href="mailto:vectorastudio55@gmail.com?subject=${encodeURIComponent('Quote request')}&body=${encodeURIComponent(lines.join('\n'))}">Send it by email instead</a>.</p></div>`;
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('open')) close(); });
document.addEventListener('click', e => { const t = e.target.closest('[data-quote]'); if (!t) return; e.preventDefault(); open(t.dataset.quote || ''); });
}
