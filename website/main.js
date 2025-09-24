// Requires GSAP + ScrollTrigger loaded in index.html
const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Sticky header */
const header = $('.site-header');
window.addEventListener('scroll', () => header.classList.toggle('solid', window.scrollY > 40));

/* Back to top */
const back = $('#back-to-top');
window.addEventListener('scroll', () => back.style.display = window.scrollY > 600 ? 'block' : 'none');
back?.addEventListener('click', () => window.scrollTo({
  top: 0,
  behavior: 'smooth'
}));

/* GSAP Animations */
if (!prefersReduced) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none none"
      },
      opacity: 0,
      y: 40,
      duration: .8,
      ease: "power3.out"
    });
  });

  gsap.from(".hero .headline", {
    opacity: 0,
    y: -40,
    duration: 1
  });
  gsap.from(".hero .subhead", {
    opacity: 0,
    y: 20,
    duration: 1,
    delay: .3
  });
  gsap.from(".hero-ctas .btn", {
    opacity: 0,
    y: 20,
    duration: .6,
    delay: .6,
    stagger: .2,
    ease: "back.out(1.7)"
  });

  /* GSAP Parallax Effects */
  gsap.to(".hero-media img", {
    yPercent: 20,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.to(".campus-map svg", {
    yPercent: -10,
    ease: "none",
    scrollTrigger: {
      trigger: "#campus",
      start: "top bottom",
      end: "bottom top",
      scrub: true
    }
  });

  // Funding bars
  const bars = $$('.bar');
  const max = Math.max(...bars.map(b => +b.dataset.value || 100));
  bars.forEach((bar, i) => {
    const targetW = (+bar.dataset.value / max) * 480;
    gsap.fromTo(bar, {
      width: 0
    }, {
      width: targetW,
      scrollTrigger: {
        trigger: '#funding-chart',
        start: "top 80%",
        once: true
      },
      duration: 1,
      delay: i * .2,
      ease: "power2.out"
    });
  });

  // Counters
  $$('.count').forEach(el => {
    const target = +el.dataset.target;
    gsap.fromTo(el, {
      innerText: 0
    }, {
      innerText: target,
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
        once: true
      },
      duration: 2,
      snap: {
        innerText: 1
      },
      ease: "power1.out",
      onUpdate: () => el.innerText = Math.floor(el.innerText)
    });
  });
} else {
  // Fallback for reduced motion
  $$('.reveal').forEach(el => el.style.opacity = 1);
  $$('.count').forEach(el => el.innerText = el.dataset.target);
}

/* Campus hotspots */
const campusData = {
  football: {
    title: 'Football Hub',
    body: 'Training, recovery and tactics.',
    img: 'assets/img/hotspot-football.jpg'
  },
  academic: {
    title: 'Academic Center',
    body: 'Modern classrooms for learning.',
    img: 'assets/img/hotspot-academic.jpg'
  },
  residence: {
    title: 'Residence Hall',
    body: 'Safe, comfortable dorms.',
    img: 'assets/img/hotspot-residence.jpg'
  }
};
$$('.hotspot').forEach(h => {
  const act = () => {
    const d = campusData[h.dataset.key];
    $('#campus-info-title').textContent = d.title;
    $('#campus-info-body').textContent = d.body;
    $('#campus-info-img').src = d.img;
  };
  ['mouseenter', 'focus', 'click', 'touchstart'].forEach(ev => h.addEventListener(ev, act));
});

/* GSAP Testimonial Slider */
const slider = $('#testimonial-slider');
const slides = slider ? Array.from(slider.children) : [];
let current = 0,
  auto;
const updateSlide = () => {
  gsap.to(slides, {
    opacity: 0,
    duration: 0.5
  });
  gsap.to(slides[current], {
    opacity: 1,
    duration: 0.5
  });
};
const goTo = (index) => {
  current = (index + slides.length) % slides.length;
  updateSlide();
};
const next = () => goTo(current + 1);
const prev = () => goTo(current - 1);
const startAuto = () => {
  if (slides.length > 1) {
    auto = setInterval(next, 5000);
  }
};
const stopAuto = () => clearInterval(auto);
$('#next-slide')?.addEventListener('click', () => {
  stopAuto();
  next();
  startAuto();
});
$('#prev-slide')?.addEventListener('click', () => {
  stopAuto();
  prev();
  startAuto();
});

if (slides.length) {
  goTo(0);
  startAuto();
  slides.forEach(slide => slide.addEventListener('mouseenter', stopAuto));
  slides.forEach(slide => slide.addEventListener('mouseleave', startAuto));
}

// Year in footer
const yearEl = $('#year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}