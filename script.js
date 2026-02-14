/* ===========================
   شفافية النافبار عند التمرير
=========================== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if(window.scrollY>50){ navbar.classList.add('scrolled'); }
    else{ navbar.classList.remove('scrolled'); }
});

/* ===========================
   إعداد الشرائح مع الكتابة سريعًا
=========================== */
const slides = document.querySelectorAll('.hero-slider .slide');
const indicators = document.querySelectorAll('.slide-indicator');
let currentSlide = 0;

function typeWriter(element, text, speed=15, callback){
    element.textContent = "";
    let i = 0;
    function typing(){
        if(i < text.length){
            element.textContent += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        } else { if(callback) callback(); }
    }
    typing();
}

function showSlide(slideIndex){
    slides.forEach((s,i)=>{
        s.classList.remove('active');
        indicators[i].classList.remove('active');
    });

    const slide = slides[slideIndex];
    slide.classList.add('active');
    indicators[slideIndex].classList.add('active');

    const title = slide.querySelector('h1');
    const desc = slide.querySelector('p');

   typeWriter(title, title.getAttribute('data-text') || title.textContent, 140, ()=>{
    typeWriter(desc, desc.getAttribute('data-text') || desc.textContent, 80, ()=>{

            setTimeout(()=>{
                currentSlide = (currentSlide + 1) % slides.length;
                showSlide(currentSlide);
            }, 800);
        });
    });
}

window.addEventListener('load', ()=>{ showSlide(currentSlide); });
// cars
  // تأثيرات تفاعلية للبطاقات   // تأثيرات تفاعلية للبطاقات
   // تأثيرات تفاعلية للبطاقات
        document.addEventListener('DOMContentLoaded', function() {
            const cards = document.querySelectorAll('.service-card');
            
            cards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-10px)';
                    this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.15)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                    this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
                });
            });
        });
        // card2
        // سكربت بسيط لتأثير زر الرجوع للأعلى لاحقاً
document.addEventListener("DOMContentLoaded", () => {
  console.log("صفحة التشطيب والديكور جاهزة للعمل ✅");
});
// about our
// about.js - بسيط: عداد أرقام عند الظهور وanimation خفيف للـ CTA
document.addEventListener('DOMContentLoaded', function () {
  // COUNTERS
  const counters = document.querySelectorAll('.about-stats .num');
  const options = { root: null, threshold: 0.4 };

  function animateCount(el, target) {
    let start = 0;
    const duration = 3000;
    const stepTime = Math.max(20, Math.floor(duration / target));
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const value = Math.floor(progress * target);
      el.textContent = value;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        counters.forEach(c => {
          const t = +c.getAttribute('data-target') || 0;
          animateCount(c, t);
        });
        obs.disconnect();
      }
    });
  }, options);

  if (counters.length) observer.observe(document.querySelector('.about-stats'));

  // CTA hover micro animation
  const ctas = document.querySelectorAll('.btn.primary');
  ctas.forEach(b => {
    b.addEventListener('mouseenter', ()=> b.style.transform = 'translateY(-4px) scale(1.02)');
    b.addEventListener('mouseleave', ()=> b.style.transform = 'translateY(0) scale(1)');
  });
});
// projects
const cards = document.querySelectorAll(".project-card");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.3 });

cards.forEach(card => observer.observe(card));
// kkk
const statCards = document.querySelectorAll(".stat-card");

const observerr = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.3 });

statCards.forEach(card => observer.observe(card));

const statCardss = document.querySelectorAll('.stat-card');

const observerrr = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // عد الأرقام
      const num = entry.target.querySelector('.num');
      const target = +num.getAttribute('data-target');
      let count = 0;
      const increment = target / 100; // التحكم بسرعة العد

      const updateCount = () => {
        if (count < target) {
          count += increment;
          num.innerText = Math.ceil(count);
          setTimeout(updateCount, 25);
        } else {
          num.innerText = target;
        }
      };
      updateCount();

      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statCards.forEach(card => observer.observe(card));


document.addEventListener("DOMContentLoaded", () => {
  const statCards = document.querySelectorAll('.stat-card');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        const num = entry.target.querySelector('.num');
        const target = +num.getAttribute('data-target');
        let count = 0;
        const increment = Math.ceil(target / 100); // سرعة العد

        const updateCount = () => {
          count += increment;
          if (count < target) {
            num.innerText = count;
            requestAnimationFrame(updateCount);
          } else {
            num.innerText = target;
          }
        };
        updateCount();

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statCards.forEach(card => observer.observe(card));
});
