'use strict';
const $ = id => document.getElementById(id);
const finishes = ['China','Incisione','Carta nautica','Cinque moduli','Notturno'];
const monuments = ['Piramidi di Giza','Piramide di Cheope','Colosseo','Reggia di Caserta','San Pietro','Torre Eiffel','Taj Mahal','Angkor Wat'];
const trials = ['Genova e San Lorenzo al Mare','Genova e Lingueglietta','Gerusalemme e Lingueglietta','Gerusalemme e Lingueglietta · 4 km','New York e Imperia','New York e Lingueglietta','New York e Lingueglietta · dettaglio','Roma e Genova','Grigio e corallo','Due inchiostri','Disegno quotato','Notturna','Roma e Genova · panoramica'];
const groups = {
  citta:['Otto borghi in dieci città',400,'L’atlante completo, in cinque finiture.',i => dati.borghi[Math.floor(i/5)%8]+' · '+dati.citta[Math.floor(i/40)]+' · '+finishes[i%5]],
  parco:['Central Park',5,'Otto borghi affiancati sul Reservoir di New York.',i=>finishes[i]],
  quadrato:['Central Park in quadrato',5,'La serie completa nel formato 60 × 60 cm.',i=>finishes[i]],
  giza:['Piramidi e monumenti',8,'Da Giza ad Angkor Wat, passando per Roma.',i=>monuments[i]],
  italia:['Tra laghi e mare',8,'Bellagio, Sirmione e Ortigia.',i=>dati.borghi[i]],
  mondo:['Profili internazionali',8,'Santorini, Mont-Saint-Michel e Niagara.',i=>dati.borghi[i]],
  profili:['Profili e paesaggi',24,'Sagome, paesaggi d’acqua e isole.',i=>dati.borghi[Math.floor(i/3)]+' · '+['Profili','Paesaggi d’acqua','Quattro isole'][i%3]],
  genova:['Il Porto Antico',6,'Lingueglietta a Genova, dall’originale alle cinque prove di stampa.',i=>['Originale',...finishes][i]],
  prima:['La prima edizione',8,'Una tavola per città. Tutte le 320 tavole sono nel PDF.',i=>'Lingueglietta · '+dati.citta[i]],
  prove:['I primi confronti',13,'Gli esperimenti con Genova, Gerusalemme, Roma e New York.',i=>trials[i]],
  anteprime:['Studi e dettagli',dati.anteprime.length,'Panoramiche, prove di centratura e dettagli.',i=>dati.anteprime[i]]
};
const files = [
 ['Un borgo e dodici monumenti · 480 tavole',['monumenti-singoli.zip','12 PDF · ZIP']],
 ['Un borgo e quattordici paesaggi · 560 tavole',['paesaggi-singoli.zip','14 PDF · ZIP']],
 ['Otto borghi e dodici monumenti · 120 tavole',['monumenti-otto.zip','12 PDF · ZIP']],
 ['Otto borghi e quattordici paesaggi · 140 tavole',['paesaggi-otto.zip','14 PDF · ZIP']],
 ['Otto borghi affiancati · 10 città, 5 finiture, 2 formati',['otto-borghi.zip','10 PDF · ZIP']],
 ['Otto borghi in dieci città',['citta.pdf','PDF · 14 MB'],['citta.zip','10 fascicoli · ZIP'],['centri.csv','Centri e distanze · CSV']],
 ['Central Park e monumenti',['parco.pdf','Orizzontale · PDF'],['quadrato.pdf','Quadrato · PDF'],['giza.pdf','Monumenti · PDF'],['parco.zip','Tutti e tre · ZIP']],
 ['Tra laghi e mare',['italia.pdf','PDF'],['italia.zip','8 JPG · ZIP']],
 ['Profili internazionali',['mondo.pdf','PDF'],['mondo.zip','8 JPG · ZIP']],
 ['Profili e paesaggi',['profili.pdf','PDF'],['profili.zip','24 JPG · ZIP']],
 ['Genova e Lingueglietta',['genova.pdf','6 prove di stampa · PDF']],
 ['Otto borghi in otto città · prima edizione',['prima.pdf','PDF · 7,7 MB'],['prima.zip','8 fascicoli · ZIP']],
 ['Prove e panoramiche',['prove.zip','13 PNG · ZIP'],['anteprime.zip','14 immagini · ZIP']]
];
const sharedPlaces = ['Porto Antico','Central Park','Ansa della Moscova','Lago Kunming','Bois de Boulogne','Kensington Gardens','Villa Doria Pamphilj','Laguna di Venezia','Tiergarten','Tidal Basin'];
const subject=$('soggetto');
const categories=document.querySelectorAll('[data-category]');
const lastSubject={monumenti:0,paesaggi:0};
let category='citta';
const activeSubject=()=>soggetti[category]?.[subject.selectedIndex];
const sheetSlug=()=>activeSubject()?.slug ?? dati.citta[city.selectedIndex].toLowerCase().replaceAll(' ','-');
const sheetName=()=>activeSubject()?.name ?? dati.citta[city.selectedIndex];
const perSubject = key => key==='otto'||key==='singoli';
const imagePath = (key,n) => perSubject(key)
 ? 'tavole/'+key+'/'+sheetSlug()+'-'+(n+1)+'.webp'
 : 'tavole/'+key+'/'+String(n+1).padStart(3,'0')+'.webp';
const village = $('borgo'), city = $('citta'), reader = $('reader');
const format = $('formato'), atlas = $('atlante'), singleDescription=$('description').textContent;
let together=false;
const villageSlugs=dati.borghi.map(name=>name.toLowerCase().replaceAll(' ','-'));
function selection(){
 if(together)return ['otto',format.selectedIndex*5+finish];
 const index=village.selectedIndex*5+finish;
 return category==='citta'?['citta',city.selectedIndex*40+index]:['singoli',index];
}
groups.otto=['Otto borghi affiancati',10,'',n=>sheetName()+' · '+finishes[n%5]+' · '+format.options[Math.floor(n/5)].text];
groups.singoli=['Un borgo alla volta',40,'',n=>dati.borghi[Math.floor(n/5)]+' · '+sheetName()+' · '+finishes[n%5]];
function options(node, names){
 names.forEach((name,n)=>node.add(new Option(name,n)));
}
options(village,dati.borghi);
options(city,dati.citta);
function setCategory(next){
 if(category!=='citta')lastSubject[category]=subject.selectedIndex;
 category=next;
 const isCity=category==='citta';
 subject.replaceChildren();
 if(!isCity){
  options(subject,soggetti[category].map(item=>item.name));
  subject.selectedIndex=lastSubject[category];
 }
 $('subject-label').textContent=category==='monumenti'?'Monumento':'Paesaggio';
 $('subject-choice').hidden=isCity;
 $('city-choice').hidden=!isCity;
 atlas.classList.toggle('subject',!isCity);
 swatches.forEach((button,i)=>{
  const prefix=isCity?'f':category+'-';
  button.querySelector('img').src='copertine/'+prefix+i+'.webp';
 });
 categories.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.category===category)));
 document.querySelectorAll('[data-move]').forEach(btn=>{
  const next=Number(btn.dataset.move)>0;
  btn.setAttribute('aria-label',isCity?(next?'Città successiva':'Città precedente'):(next?'Soggetto successivo':'Soggetto precedente'));
 });
}
let finish = 0;
const swatches=finishes.map((title,i)=>{
 const b=document.createElement('button');
 b.title=title;
 b.setAttribute('aria-label',title);
 b.innerHTML='<img alt="" width="50" height="50" src="copertine/f'+i+'.webp">';
 b.onclick=()=>{finish=i;showMap()};
 $('finishes').append(b);
 return b;
});
function showMap(write=true){
 const c=city.selectedIndex, v=village.selectedIndex;
 const [key,index]=selection();
 const src=imagePath(key,index);
 const item=activeSubject();
 const place=item?.place ?? (together?sharedPlaces[c]:dati.luoghi[c*8+v]);
 const caption=groups[key][3](index);
 $('single').setAttribute('aria-pressed',String(!together));
 $('together').setAttribute('aria-pressed',String(together));
 $('village-choice').hidden=together;
 $('format-choice').hidden=!together;
 atlas.classList.toggle('group',together);
 atlas.classList.toggle('square',together&&format.selectedIndex===1);
 atlas.classList.toggle('pair',!together&&item?.diameter===600);
 let description=together?'Lo stesso scorcio di città per tutti e otto i borghi. Ogni ritaglio rosso ha un diametro di 600 metri.':singleDescription;
 if(item&&together)description=item.diameter===600
  ?'Al centro la sagoma del monumento, intorno gli otto borghi in rosso. Ogni cerchio misura 600 metri di diametro.'
  :'Otto borghi in rosso sulla stessa inquadratura. Ogni ritaglio del borgo misura 600 metri di diametro.';
 if(item&&!together)description=item.diameter===600
  ?'A sinistra il monumento, a destra il borgo in rosso. I due cerchi hanno lo stesso diametro di 600 metri.'
  :'Il borgo in rosso è al centro, alla stessa scala del paesaggio. Il suo ritaglio misura 600 metri di diametro.';
 $('description').textContent=description;
 $('borgotit').textContent=together?'Otto borghi':dati.borghi[v];
 $('borgotit').classList.toggle('long',!together&&v===4);
 $('cittatit').textContent=item?.title ?? 'a '+dati.citta[c];
 $('cittatit').classList.toggle('extended',Boolean(item&&item.title.length>16));
 $('spot').textContent=place;
 const diameter=item?.diameter ?? 3000;
 $('scale').textContent='Ø '+(diameter<1000?diameter+' m':(diameter/1000).toLocaleString('it-IT')+' km');
 $('finish').textContent=finishes[finish];
 swatches.forEach((btn,f)=>btn.setAttribute('aria-pressed',String(f===finish)));
 $('map').src=src;
 $('map').alt=caption+' · '+place+(together?' · '+dati.borghi.join(', '):'');
 $('save').href=src;
 $('save').download=(together?'Otto-borghi-':'')+caption.replaceAll(' · ','-').replaceAll(' ','-')+'.webp';
 $('pdf').href=perSubject(key)?'stampe/'+key+'/'+sheetSlug()+'.pdf#page='+(index+1):'stampe/citta.pdf#page='+(index+c+3);
 if(write){
  const u=new URL(location.href);
  for(const param of ['tavola','otto','soggetto','finitura','formato','borgo'])u.searchParams.delete(param);
  if(item){
   u.searchParams.set('soggetto',item.slug);
   u.searchParams.set('finitura',finish+1);
   if(together)u.searchParams.set('formato',format.value);
   else u.searchParams.set('borgo',villageSlugs[v]);
  }else u.searchParams.set(together?'otto':'tavola',together?c*10+index+1:index+1);
  u.hash='atlante';
  history.replaceState(null,'',u);
 }
}
function selectIndex(n){
 city.selectedIndex=Math.floor(n/40);
 village.selectedIndex=Math.floor(n/5)%8;
 finish=n%5;
 showMap(false);
}
const params=new URLSearchParams(location.search);
const requested=Number(params.get('tavola')), eight=Number(params.get('otto'));
const initialCategory=Object.keys(soggetti).find(k=>soggetti[k].some(item=>item.slug===params.get('soggetto')));
if(initialCategory){
 setCategory(initialCategory);
 subject.selectedIndex=soggetti[category].findIndex(item=>item.slug===params.get('soggetto'));
 const requestedVillage=villageSlugs.indexOf(params.get('borgo'));
 together=requestedVillage<0;
 if(!together)village.selectedIndex=requestedVillage;
 format.selectedIndex=params.get('formato')==='quadrato'?1:0;
 const requestedFinish=Number(params.get('finitura'));
 finish=Number.isInteger(requestedFinish)&&requestedFinish>=1&&requestedFinish<=5?requestedFinish-1:0;
 showMap(false);
}else if(Number.isInteger(eight)&&eight>=1&&eight<=100){
 together=true;
 format.selectedIndex=Math.floor((eight-1)%10/5);
 selectIndex(Math.floor((eight-1)/10)*40+(eight-1)%5);
}else selectIndex(Number.isInteger(requested)&&requested>=1&&requested<=400?requested-1:0);
categories.forEach(btn=>btn.onclick=()=>{setCategory(btn.dataset.category);showMap()});
$('single').onclick=()=>{together=false;showMap()};
$('together').onclick=()=>{together=true;showMap()};
subject.onchange=city.onchange=village.onchange=format.onchange=()=>showMap();
document.querySelectorAll('[data-move]').forEach(btn=>btn.onclick=()=>{
 const selector=category==='citta'?city:subject;
 selector.selectedIndex=(selector.selectedIndex+Number(btn.dataset.move)+selector.length)%selector.length;
 showMap();
});
const eightCard=document.createElement('a');
eightCard.className='collection';
eightCard.href='?otto=1#atlante';
eightCard.innerHTML='<div class="cover"><img loading="lazy" src="copertine/otto.webp" alt=""></div><h3>Otto borghi affiancati<span aria-hidden="true">↗</span></h3><p>100 tavole · Scegli città, finitura e formato.</p>';
$('shelves').append(eightCard);
for(const [id,title,slug] of [['monumenti','Borghi e monumenti','colosseo'],['paesaggi','Borghi e paesaggi','monticchio']]){
 const card=document.createElement('a');
 card.className='collection';
 card.href='?soggetto='+slug+'#atlante';
 card.innerHTML='<div class="cover"><img loading="lazy" src="copertine/'+id+'-otto.webp" alt=""></div><h3>'+title+'<span aria-hidden="true">↗</span></h3><p>'+soggetti[id].length*50+' tavole · Un borgo o tutti e otto, in cinque finiture.</p>';
 $('shelves').append(card);
}
for(const k of ['parco','giza','italia','mondo','profili','quadrato','genova','prima','prove','anteprime','citta']){
 const [title,count,summary]=groups[k];
 const card=document.createElement('button');
 card.className='collection';
 card.innerHTML='<div class="cover"><img loading="lazy" src="copertine/'+k+'.webp" alt=""></div><h3>'+title+'<span aria-hidden="true">↗</span></h3><p>'+count+' tavole · '+summary+'</p>';
 card.onclick=()=>openBook(k,0);
 $('shelves').append(card);
}
for(const [title,...links] of files){
 const row=document.createElement('div');
 row.className='row';
 row.innerHTML='<b>'+title+'</b><div class="links"></div>';
 for(const [href,label] of links){
  const a=document.createElement('a');
  a.href='stampe/'+href;
  a.download=href;
  a.textContent=label+' ↓';
  row.lastElementChild.append(a);
 }
 $('downloads').append(row);
}
let current, page;
function showPage(){
 const [title,count,,label]=groups[current];
 const name=label(page);
 $('series').textContent=title;
 $('caption').textContent=name;
 $('sheet').alt=name;
 $('sheet').src=imagePath(current,page);
 $('original').href=imagePath(current,page);
 $('original').download=current+'-'+(perSubject(current)?sheetSlug()+'-':'')+(page+1)+'.webp';
 $('scroll').classList.toggle('eight',current==='otto');
 $('number').textContent=(page+1)+' / '+count;
 $('scroll').classList.remove('detail');
 $('magnify').textContent='Ingrandisci';
 $('scroll').scrollTo(0,0);
}
function openBook(k,n){
 current=k;
 page=n;
 showPage();
 reader.showModal();
}
function move(delta){
 const count=groups[current][1];
 page=(page+delta+count)%count;
 showPage();
}
$('enlarge').onclick=$('open').onclick=()=>openBook(...selection());
$('close').onclick=()=>reader.close();
$('back').onclick=()=>move(-1);
$('next').onclick=()=>move(1);
$('magnify').onclick=$('sheet').onclick=()=>{
 const box=$('scroll');
 const large=box.classList.toggle('detail');
 $('magnify').textContent=large?'Riduci':'Ingrandisci';
 if(large)box.scrollTo((box.scrollWidth-box.clientWidth)/2,(box.scrollHeight-box.clientHeight)/2);
};
reader.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();move(e.key==='ArrowRight'?1:-1);
 }
};
let start;
$('scroll').addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
$('scroll').addEventListener('touchend',e=>{
 if(!start||$('scroll').classList.contains('detail'))return;
 const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
 if(Math.abs(dx)>55&&Math.abs(dx)>1.5*Math.abs(dy))move(dx<0?1:-1);
 start=null;
},{passive:true});
