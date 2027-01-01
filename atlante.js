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
 ['Otto borghi in dieci città',['citta.pdf','PDF · 14 MB'],['citta.zip','10 fascicoli · ZIP'],['centri.csv','Centri e distanze · CSV']],
 ['Central Park e monumenti',['parco.pdf','Orizzontale · PDF'],['quadrato.pdf','Quadrato · PDF'],['giza.pdf','Monumenti · PDF'],['parco.zip','Tutti e tre · ZIP']],
 ['Tra laghi e mare',['italia.pdf','PDF'],['italia.zip','8 JPG · ZIP']],
 ['Profili internazionali',['mondo.pdf','PDF'],['mondo.zip','8 JPG · ZIP']],
 ['Profili e paesaggi',['profili.pdf','PDF'],['profili.zip','24 JPG · ZIP']],
 ['Genova e Lingueglietta',['genova.pdf','6 prove di stampa · PDF']],
 ['Otto borghi in otto città · prima edizione',['prima.pdf','PDF · 7,7 MB'],['prima.zip','8 fascicoli · ZIP']],
 ['Prove e panoramiche',['prove.zip','13 PNG · ZIP'],['anteprime.zip','14 immagini · ZIP']]
];
const imagePath = (key,n) => 'tavole/'+key+'/'+String(n+1).padStart(3,'0')+'.webp';
const village = $('borgo'), city = $('citta'), reader = $('reader');
function options(node, names){
 names.forEach((name,n)=>node.add(new Option(name,n)));
}
options(village,dati.borghi);
options(city,dati.citta);
let finish = 0;
const selected = () => (city.selectedIndex*8+village.selectedIndex)*5+finish;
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
 const i=selected(), c=city.selectedIndex, v=village.selectedIndex;
 const src=imagePath('citta',i);
 const place=dati.luoghi[c*8+v];
 $('borgotit').textContent=dati.borghi[v];
 $('borgotit').classList.toggle('long',v===4);
 $('cittatit').textContent='a '+dati.citta[c];
 $('spot').textContent=place;
 $('finish').textContent=finishes[finish];
 swatches.forEach((btn,f)=>btn.setAttribute('aria-pressed',String(f===finish)));
 $('map').src=src;
 $('map').alt=groups.citta[3](i)+' · '+place;
 $('save').href=src;
 $('save').download=groups.citta[3](i).replaceAll(' · ','-').replaceAll(' ','-')+'.webp';
 $('pdf').href='stampe/citta.pdf#page='+(i+c+3);
 if(write){
  const u=new URL(location.href);
  u.searchParams.set('tavola',i+1);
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
const requested=Number(new URLSearchParams(location.search).get('tavola'));
selectIndex(Number.isInteger(requested)&&requested>=1&&requested<=400?requested-1:0);
city.onchange=village.onchange=()=>showMap();
document.querySelectorAll('[data-move]').forEach(btn=>btn.onclick=()=>{
 city.selectedIndex=(city.selectedIndex+Number(btn.dataset.move)+10)%10;
 showMap();
});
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
 $('original').download=current+'-'+(page+1)+'.webp';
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
$('enlarge').onclick=$('open').onclick=()=>openBook('citta',selected());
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
