const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const EMAIL='ekweowona@gmail.com';
// Ajoutez un projet ici : images attendues dans assets/img/<id>-1.webp, -2, -3
const P=[
['atlas','Atlas Athletic Club','Vitrine','#ea580c','atlas-athletic-club','Donner envie d’essayer une salle de sport.','Accroche, planning filtrable, abonnements et séance d’essai.'],
['mbarga','Cabinet Mbarga & Associés','Vitrine','#047857','cabinet-mbarga-associes','Rassurer avant une démarche juridique.','Domaines d’expertise, honoraires affichés et réservation de créneau via WhatsApp.'],
['lea','Léa Ndzana, peintre','Vitrine','#1d4ed8','lea-ndzana-peintre','Faire découvrir et commander des toiles.','Galerie filtrable, tarifs et demande de devis.'],
['routelle','Routelle','Produit SaaS','#2563eb','routelle','Expliquer un logiciel de tournées de livraison.','Parcours problème, solution, tarifs, FAQ et démonstration.'],
['verane','Atelier Vérane','Vitrine','#059669','v-rane','Montrer la rigueur d’un cabinet d’architecture.','Mise en page inspirée du plan, offres et prise de consultation.'],
['pilon','Pilon','Commerce','#c2410c','pilon-coffee-roasters','Vendre un café fraîchement torréfié.','Catalogue, panier et suivi de commande illustré.'],
['selvage','Selvage Studio','Page de lancement','#be3a14','selvage-studio','Convertir des marques de mode en rendez-vous.','Services, tarifs et calendrier de réservation.']];
const url=p=>`https://${p[4]}.samylarson36.workers.dev/`,img=(p,i)=>`<img src="assets/img/${p[0]}-${i}.webp" loading="lazy" alt="${p[1]}, capture mobile ${i}">`;
$('#grid').innerHTML=P.map((p,i)=>`<button class="work" data-i="${i}" data-c="${p[2]}" style="--a:${p[3]}"><div class="shot">${img(p,1)}</div><div><h3>${p[1]}</h3><p>${p[2]} · Explorer le projet</p></div></button>`).join('');
$('#filters').innerHTML=['Tous',...new Set(P.map(p=>p[2]))].map((c,i)=>`<button class="${i?'':'on'}">${c}</button>`).join('');
$('#filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#filters button').forEach(x=>x.classList.toggle('on',x==b));$$('.work').forEach(w=>w.hidden=b.textContent!='Tous'&&w.dataset.c!=b.textContent)};
const open=i=>{const p=P[i],d=$('#case');d.innerHTML=`<button class="x">Fermer</button><h2>${p[1]}</h2><h3>Problématique</h3><p>${p[5]}</p><h3>Solution</h3><p>${p[6]}</p><h3>Mon rôle et l’état</h3><p>Exercice personnel en HTML, CSS et JavaScript, en ligne sous forme de démonstration.</p><div class="reel">${[1,2,3].map(n=>img(p,n)).join('')}</div><a class="btn" href="${url(p)}" target="_blank" rel="noopener">Ouvrir le site</a>`;d.querySelector('.x').onclick=()=>d.close();d.showModal()};
$('#grid').onclick=e=>{const w=e.target.closest('.work');if(w)open(w.dataset.i)};
const T=['HTML5','CSS3','JavaScript','React','Bootstrap','Python','C','SQL','PostgreSQL','Node.js','Git','Docker'];
$('#tech').innerHTML=[...T,...T].map(t=>`<span>${t}</span>`).join('');
$('#skills').innerHTML=[['Front-end','HTML / CSS : avancé. JavaScript, React, Bootstrap : intermédiaire.'],['Programmation','Python et C : intermédiaire.'],['Back-end et données','SQL : débutant. Node.js et PostgreSQL : déjà pratiqués.'],['Outils','Git et GitHub : intermédiaire. Docker : déjà pratiqué.'],['IA et Big Data','Notions de base, en cours d’approfondissement.'],['Langues','Français : langue maternelle. Anglais : avancé.']].map(s=>`<article><h3>${s[0]}</h3><p>${s[1]}</p></article>`).join('');
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),3500)};
$('#copy').onclick=()=>navigator.clipboard.writeText(EMAIL).then(()=>toast('Adresse copiée')).catch(()=>toast(EMAIL));
$$('[data-s]').forEach(a=>a.onclick=()=>$('#type').value=a.dataset.s);
$('#form').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));if(f.site)return;const body=Object.entries(f).filter(x=>x[0]!='site'&&x[1]).map(x=>x.join(' : ')).join('\n');location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Projet : '+f.type)}&body=${encodeURIComponent(body)}`;toast('Envoyez le message depuis votre messagerie')};
$('#theme').onclick=e=>{const go=()=>{const t=root.dataset.theme=='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.theme=t}catch(x){}};document.startViewTransition&&!calm?document.startViewTransition(go):go()};
const menu=o=>{$('#nav').classList.toggle('open',o);$('#burger').setAttribute('aria-expanded',o)};
$('#burger').onclick=()=>menu(!$('#nav').classList.contains('open'));$('#nav').onclick=()=>menu(false);
const C=[...P.map((p,i)=>[p[1],()=>open(i)]),...$$('#nav a').map(a=>[a.textContent,()=>location.hash=a.hash]),['Télécharger le CV',()=>{const a=document.createElement('a');a.href='docs/CV.pdf';a.download='';a.click()}],['Changer de thème',()=>$('#theme').click()]];
const list=()=>{const q=$('#q').value.toLowerCase();$('#res').replaceChildren(...C.filter(c=>c[0].toLowerCase().includes(q)).map(c=>{const li=document.createElement('li'),b=document.createElement('button');b.textContent=c[0];b.onclick=()=>{$('#pal').close();c[1]()};li.append(b);return li}))};
const pal=()=>{if($('dialog[open]'))return;$('#q').value='';list();$('#pal').showModal()};
$('#k').onclick=pal;$('#q').oninput=list;$('#q').onkeydown=e=>{if(e.key=='Enter')$('#res button')?.click()};
$('#pal').onclick=e=>{if(e.target==$('#pal'))$('#pal').close()};
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='k'){e.preventDefault();pal()}});
addEventListener('scroll',()=>{$('#bar').style.transform=`scaleX(${scrollY/(root.scrollHeight-innerHeight)})`},{passive:true});
const spy=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&$$('#nav a').forEach(a=>a.classList.toggle('on',a.hash=='#'+e.target.id))),{rootMargin:'-45% 0px -50%'});$$('section[id]').forEach(s=>spy.observe(s));
root.classList.add('js');const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}));$$('h2,.time li,.services article').forEach(el=>{el.classList.add('rv');rv.observe(el)});
addEventListener('pointermove',e=>{const s=document.body.style;s.setProperty('--x',e.clientX+'px');s.setProperty('--y',e.clientY+'px');const a=e.target.closest('article');if(a){const r=a.getBoundingClientRect();a.style.setProperty('--mx',e.clientX-r.left+'px');a.style.setProperty('--my',e.clientY-r.top+'px')}});
const W=['Développement web','Interfaces React','Sites vitrines','IA (en apprentissage)','Big Data (en apprentissage)'];let w=0;if(!calm)setInterval(()=>$('#word').textContent=W[++w%W.length],2200);
const clock=()=>$('#clock').textContent=new Date().toLocaleTimeString('fr-FR',{timeZone:'Africa/Douala',hour:'2-digit',minute:'2-digit'});clock();setInterval(clock,15000);$('#year').textContent=new Date().getFullYear();
try{sessionStorage.seen=1}catch(e){}
const cv=$('#net'),g=cv.getContext('2d');if(!calm&&innerWidth>860){let W2,H,N;const size=()=>{W2=cv.width=innerWidth;H=cv.height=innerHeight;N=Array.from({length:55},()=>[Math.random()*W2,Math.random()*H,Math.random()-.5,Math.random()-.5])};size();addEventListener('resize',size);
(function draw(){g.clearRect(0,0,W2,H);g.fillStyle='#06b6d4';N.forEach((n,i)=>{n[0]=(n[0]+n[2]*.3+W2)%W2;n[1]=(n[1]+n[3]*.3+H)%H;g.fillRect(n[0],n[1],2,2);N.slice(i+1).forEach(m=>{const d=Math.hypot(n[0]-m[0],n[1]-m[1]);if(d<130){g.strokeStyle=`rgba(139,92,246,${1-d/130})`;g.beginPath();g.moveTo(n[0],n[1]);g.lineTo(m[0],m[1]);g.stroke()}})});requestAnimationFrame(draw)})()}
