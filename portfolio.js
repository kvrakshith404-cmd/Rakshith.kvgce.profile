// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
if(navToggle){
  navToggle.addEventListener('click', ()=>{
    mainNav.classList.toggle('open');
    navToggle.classList.toggle('open');
  });
}

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const href = a.getAttribute('href');
    if(href.length>1){
      e.preventDefault();
      const el = document.querySelector(href);
      if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
      // close mobile nav if open
      if(mainNav && mainNav.classList.contains('open')){
        mainNav.classList.remove('open');
        navToggle.classList.remove('open');
      }
    }
  });
});

// Simple contact form feedback (only send when all required fields are valid)
const sendBtn = document.getElementById('sendBtn');
if(sendBtn){
  sendBtn.addEventListener('click', (e)=>{
    // Find the nearest form (fallback to .contact-form)
    const form = sendBtn.closest('form') || document.querySelector('.contact-form');
    if (!form) return;

    // Use HTML5 constraint validation. If invalid, show native UI and do not proceed.
    if (!form.checkValidity()){
      // reportValidity will display validation messages in supported browsers
      if (typeof form.reportValidity === 'function') {
        form.reportValidity();
      }
      return;
    }

    // If a data-endpoint is configured on the form, POST to it (e.g., Formspree).
    const endpoint = (form.dataset && form.dataset.endpoint) ? form.dataset.endpoint.trim() : '';

    const name = (form.querySelector('input[name="name"]')||{}).value || '';
    const fromEmail = (form.querySelector('input[name="email"]')||{}).value || '';
    const message = (form.querySelector('textarea[name="message"]')||{}).value || '';

    const simulateSuccess = (text)=>{
      sendBtn.disabled = true;
      const prevText = sendBtn.textContent;
      sendBtn.textContent = text;
      setTimeout(()=>{
        sendBtn.textContent = 'Sent ✓';
        sendBtn.classList.add('sent');
        setTimeout(()=>{
          sendBtn.disabled = false;
          sendBtn.textContent = prevText || 'Send';
          sendBtn.classList.remove('sent');
        },2000);
      },900);
    };

    if (endpoint){
      // POST the form as FormData. Many services (Formspree, netlify, etc.) accept form-encoded POSTs.
      simulateSuccess('Sending...');
      fetch(endpoint, {method: 'POST', body: new FormData(form)})
        .then(res => {
          if (res.ok) {
            // success: clear form
            try{ form.reset(); }catch(e){}
            return;
          }
          return Promise.reject(res);
        })
        .catch(()=>{
          // On error fallback to mailto behavior
          const recipient = 'kvrakshith404@gmail.com';
          const subject = `Portfolio message from ${name || fromEmail || 'visitor'}`;
          const body = `Name: ${name}\nEmail: ${fromEmail}\n\nMessage:\n${message}`;
          const mailto = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
          try{ window.location.href = mailto; }catch(e){ window.open(mailto, '_blank'); }
        });
    } else {
      // No endpoint configured: fallback to mailto
      const recipient = 'kvrakshith404@gmail.com';
      const subject = `Portfolio message from ${name || fromEmail || 'visitor'}`;
      const body = `Name: ${name}\nEmail: ${fromEmail}\n\nMessage:\n${message}`;
      const mailto = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      try{ window.location.href = mailto; }catch(e){ window.open(mailto, '_blank'); }
      simulateSuccess('Opening mail client...');
    }
  });
}

// Simple reveal on scroll
// Simple reveal on scroll (legacy) — keep for broad compatibility
const reveal = ()=>{
  document.querySelectorAll('main section, .hero, footer').forEach((el, i)=>{
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight - 80){
      el.style.opacity = 1;
      el.style.transform = 'none';
    }
  });
};
window.addEventListener('scroll', reveal);
window.addEventListener('load', ()=>{ reveal(); pageLoadReveal(); });

// IntersectionObserver-based slide-in animation for cards and skills
const observerOptions = {root:null,rootMargin:'0px',threshold:0.14};
const slideObserver = ('IntersectionObserver' in window) ? new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      slideObserver.unobserve(entry.target);
    }
  });
}, observerOptions) : null;

if(slideObserver){
  // observe project cards, achievement cards and skill items
  document.querySelectorAll('.project, .achievement-card, .skill').forEach((el, idx)=>{
    // add a small stagger by setting transition delay
    el.style.transitionDelay = (idx * 40) + 'ms';
    el.classList.add('slide-up');
    slideObserver.observe(el);
  });
}

// Staggered page-load reveal (respects reduced-motion)
function pageLoadReveal(){
  // If user prefers reduced motion, reveal everything instantly
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.querySelectorAll('.hero, main section, footer, .project, .achievement-card, .skill').forEach(el=>{
      el.classList.add('in-view');
      el.style.transitionDelay = '';
    });
    return;
  }

  const sequence = [];
  const hero = document.querySelector('.hero');
  if (hero) sequence.push(hero);
  document.querySelectorAll('main section').forEach(s=> sequence.push(s));
  // include individual cards for a nicer stagger
  document.querySelectorAll('.projects-grid .project, .achievements-grid .achievement-card, .skill-grid .skill').forEach(el=> sequence.push(el));
  const footerEl = document.querySelector('footer');
  if (footerEl) sequence.push(footerEl);

  sequence.forEach((el, i)=>{
    if(!el) return;
    // apply slide helper then stagger
    el.classList.add('slide-up');
    el.style.transitionDelay = (i * 80) + 'ms';
    // force reflow then trigger
    void el.offsetWidth;
    el.classList.add('in-view');
  });
}

// Toggle glow on avatar when clicked or activated via keyboard
const heroAvatar = document.getElementById('heroAvatar');
if (heroAvatar) {
  const toggleGlow = () => heroAvatar.classList.toggle('glow');
  heroAvatar.addEventListener('click', toggleGlow);
  heroAvatar.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleGlow();
    }
  });
}

// Open LinkedIn profile from contact button
// LinkedIn link now uses a direct anchor in the HTML; no JS required.
// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
  const navToggle = document.getElementById('navToggle');
  const navList = document.querySelector('.nav-list');
  
  if (navToggle && navList) {
    navToggle.addEventListener('click', function() {
      navList.classList.toggle('active');
    });
  }
});