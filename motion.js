'use strict';
document.documentElement.classList.add('js-ready');
/* Original, resource-light animation layer. No external libraries or tracking. */
const english = {
 skip:'Skip to content',navStory:'Our story',navMakers:'Local makers',navValues:'Our purpose',navVisit:'Visit us',
 heroEyebrow:'LUQUILLO, PUERTO RICO',hero1:'Gifts with an',hero2:'island soul.',heroLead:'A little corner of coastal inspiration, local creativity, and thoughtful gifts.',heroCta:'Meet Sol y Sal',heroCredit:'Brand inspiration imagery · does not represent actual inventory.',scroll:'Scroll to discover',
 storyLabel:'Our story',storyHeading:'The beginning of something beautiful.',storyBody:'Sol y Sal grew from a desire to celebrate the beauty of everyday life: giving with intention, discovering special pieces, and supporting the talent born on our island.',founderLabel:'Our founder',founderBody:'Our founder’s story and photograph will be included with her approval.',
 makersLabel:'More than a shop',makers1:'Local hands.',makers2:'Unique stories.',makersBody:'A place where Puerto Rican artisans can share their work and where people who appreciate authenticity can discover local talent.',makersPoint1:'A space to build community.',makersPoint2:'A showcase for thoughtful craftsmanship.',makersCta:'Connect with Sol y Sal',sceneCaption:'Concept imagery · coastal textures',
 valuesLabel:'What inspires us',valuesHeading:'A purpose rooted here.',valuesIntro:'A proposed mission, vision, and values to review with the founder.',missionTitle:'Mission',missionText:'Offer thoughtful gifts that accompany special moments and open a space for local craft entrepreneurship.',visionTitle:'Vision',visionText:'Become a gathering place in Luquillo for people who value creativity, thoughtful gifts, and the spirit of Puerto Rico.',valuesTitle:'Values',valuesText:'Warmth, authenticity, creativity, respect for craft, and commitment to our community.',
 visitLabel:'See you soon',visitHeading:'From Luquillo, with love.',visitBody:'Interested in our space or sharing your creations? We will soon share details for visiting and connecting with Sol y Sal.',visitStatus:'Address, hours, phone, email, and social links to be confirmed.',back:'Back to the beginning',footerTagline:'Island-inspired gifts, jewelry, and everyday finds.',draft:'Design preview · Information pending approval.'
};
const languageButton=document.querySelector('#language');
const menu=document.querySelector('.menu'),nav=document.querySelector('#main-nav'),brand=document.querySelector('.brand'),footerBrand=document.querySelector('.footer-brand');
const spanish=new Map([...document.querySelectorAll('[data-i18n]')].map(el=>[el,el.textContent]));
let lang='es';
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label',lang==='es'?'Abrir menú':'Open menu');}
function setLanguage(next){lang=next;document.documentElement.lang=next;for(const [el,es] of spanish){el.textContent=next==='en'?(english[el.dataset.i18n]??es):es;}languageButton.querySelectorAll('[data-lang]').forEach(el=>el.classList.toggle('chosen',el.dataset.lang===next));languageButton.setAttribute('aria-label',next==='es'?'Switch to English':'Cambiar a español');nav.setAttribute('aria-label',next==='es'?'Navegación principal':'Main navigation');[brand,footerBrand].forEach(el=>el.setAttribute('aria-label',next==='es'?'Sol y Sal, inicio':'Sol y Sal, home'));closeMenu();try{localStorage.setItem('solysal-language',next)}catch{}requestFrame();}
languageButton.addEventListener('click',()=>setLanguage(lang==='es'?'en':'es'));
menu.addEventListener('click',()=>{if(menu.getAttribute('aria-expanded')==='true')closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label',lang==='es'?'Cerrar menú':'Close menu')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
window.addEventListener('resize',()=>{if(window.innerWidth>940)closeMenu();requestFrame()},{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}});
document.querySelector('#year').textContent=new Date().getFullYear();

const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const hero=document.querySelector('.hero'),artisan=document.querySelector('.artisan-stage'),pin=document.querySelector('.artisan-pin'),visit=document.querySelector('.visit'),meter=document.querySelector('.reading-meter');
const revealEls=[...document.querySelectorAll('.reveal')];let frame=null,observer=null;
const clamp=n=>Math.min(1,Math.max(0,n));
function requestFrame(){if(frame===null)frame=requestAnimationFrame(update)}
function update(){
 frame=null;
 if(reduce.matches)return;
 const viewport=window.innerHeight,navH=document.querySelector('.header').offsetHeight;
 const heroRect=hero.getBoundingClientRect(),artRect=artisan.getBoundingClientRect(),pinH=pin.offsetHeight,visitRect=visit.getBoundingClientRect();
 const heroProgress=clamp((navH-heroRect.top)/Math.max(heroRect.height,1));
 const artTravel=artRect.height-pinH;
 // Desktop: sticky stage progress. Mobile: regular scrolling with a gentler layer animation.
 const artProgress=artTravel>10?clamp((navH-artRect.top)/artTravel):clamp((viewport-artRect.top)/(viewport+artRect.height));
 const visitProgress=clamp((viewport-visitRect.top)/(viewport+visitRect.height));
 const readProgress=clamp(window.scrollY/Math.max(1,document.documentElement.scrollHeight-viewport));
 hero.style.setProperty('--hero-p',heroProgress.toFixed(4));
 artisan.style.setProperty('--scene-p',artProgress.toFixed(4));
 visit.style.setProperty('--visit-p',visitProgress.toFixed(4));
 meter.style.setProperty('--read-progress',readProgress.toFixed(4));
}
function setupMotion(){
 if(observer)observer.disconnect();
 if(reduce.matches){document.documentElement.classList.remove('motion-enabled');revealEls.forEach(x=>x.classList.add('revealed'));return}
 if('IntersectionObserver' in window){
  document.documentElement.classList.add('motion-enabled');
  observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target)}}},{threshold:.09,rootMargin:'0px 0px -18px 0px'});
  revealEls.filter(x=>!x.classList.contains('revealed')).forEach(x=>observer.observe(x));
 }
 requestFrame();
}
window.addEventListener('scroll',requestFrame,{passive:true});reduce.addEventListener?.('change',setupMotion);
try{if(localStorage.getItem('solysal-language')==='en')setLanguage('en')}catch{}
setupMotion();
