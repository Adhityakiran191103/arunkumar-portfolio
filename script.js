// Accessible navigation, scroll feedback and lightweight portfolio interactions
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
const progress=document.querySelector('.scroll-progress');
const toast=document.querySelector('.interaction-toast');

toggle?.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded','false');
  toggle?.setAttribute('aria-label','Open navigation');
}));
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && nav?.classList.contains('open')){
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded','false');
    toggle?.focus();
  }
});
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();

// Reading progress indicator
let scrollTicking=false;
const updateScrollProgress=()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  const amount=max>0?(window.scrollY/max)*100:0;
  if(progress) progress.style.width=amount+'%';
  scrollTicking=false;
};
window.addEventListener('scroll',()=>{
  if(!scrollTicking){window.requestAnimationFrame(updateScrollProgress);scrollTicking=true;}
},{passive:true});
updateScrollProgress();

// Reveal sections gently as they enter the viewport; keep reduced-motion users comfortable.
const revealTargets=document.querySelectorAll('.section-wrap > .section-label,.hero-copy,.hero-visual,.about-grid,.skill-card,.timeline-item,.project-card,.cert-box,.languages,.contact-inner');
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  revealTargets.forEach(el=>el.classList.add('reveal'));
  document.documentElement.classList.add('reveal-ready');
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },{threshold:0.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(el=>revealObserver.observe(el));
}

// Highlight the navigation item for the section currently in view.
const navLinks=[...(nav?.querySelectorAll('a[href^="#"]')||[])];
const observedSections=navLinks.map(link=>document.querySelector(link.getAttribute('href'))).filter(Boolean);
if('IntersectionObserver' in window){
  const sectionObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        navLinks.forEach(link=>{
          if(link.getAttribute('href')==='#'+entry.target.id) link.setAttribute('aria-current','location');
          else link.removeAttribute('aria-current');
        });
      }
    });
  },{rootMargin:'-35% 0px -55% 0px'});
  observedSections.forEach(section=>sectionObserver.observe(section));
}

// Copy contact email with visible confirmation.
document.querySelector('[data-copy-email]')?.addEventListener('click',async event=>{
  const button=event.currentTarget;
  const email=button.getAttribute('data-copy-email');
  try{
    await navigator.clipboard.writeText(email);
    if(toast){toast.textContent='Email address copied';toast.classList.add('show');}
    button.innerHTML='Copied <span>✓</span>';
    window.setTimeout(()=>{toast?.classList.remove('show');button.innerHTML='Copy email address <span>⧉</span>';},2200);
  }catch{
    if(toast){toast.textContent='Please use the email link to contact Arunkumar';toast.classList.add('show');}
    window.setTimeout(()=>toast?.classList.remove('show'),2800);
  }
});


// Contact form: prepare a mailto draft; the portfolio does not claim to send or store submissions.
document.getElementById('contact-form')?.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.currentTarget;
  if(!form.reportValidity()) return;
  const data=new FormData(form);
  const subject=String(data.get('subject')||'Portfolio enquiry').trim();
  const body=[
    'Hello Arunkumar,','',
    String(data.get('message')||'').trim(),'',
    'Name: '+String(data.get('name')||'').trim(),
    'Reply email: '+String(data.get('email')||'').trim()
  ].join('\n');
  const feedback=form.querySelector('.form-feedback');
  if(feedback) feedback.textContent='Opening your email application with the enquiry details…';
  window.location.href='mailto:arunthatchina05@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
});
