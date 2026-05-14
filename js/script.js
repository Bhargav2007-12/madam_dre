/* ============================================================
   THE JOURNEY — Global Script
   Pure Vanilla JavaScript, no frameworks
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================
     PAGE TRANSITION
  ============================ */
  const overlay = document.getElementById('pageOverlay');
  if (overlay) {
    // Fade the overlay out on load (page appear effect)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        overlay.classList.add('fade-out');
      });
    });

    // Intercept all internal navigation links
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') ||
          href.startsWith('//') || href.startsWith('mailto') || href.startsWith('tel')) return;

      link.addEventListener('click', e => {
        e.preventDefault();
        const target = link.getAttribute('href');
        overlay.classList.remove('fade-out');
        setTimeout(() => { window.location.href = target; }, 720);
      });
    });
  }

  /* ============================
     NAVBAR SCROLL EFFECT
  ============================ */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const handleScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* ============================
     MOBILE MENU
  ============================ */
  const navToggle = document.getElementById('navToggle');
  const navMenu   = document.getElementById('navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    // Close on nav item click (handled by transition interceptor)
    navMenu.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ============================
     ACTIVE NAV ITEM
  ============================ */
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-item').forEach(item => {
    const href = item.getAttribute('href');
    if (href === currentFile || (currentFile === '' && href === 'index.html')) {
      item.classList.add('active');
    }
  });
  document.querySelectorAll('.footer-nav-item').forEach(item => {
    const href = item.getAttribute('href');
    if (href === currentFile || (currentFile === '' && href === 'index.html')) {
      item.classList.add('current');
    }
  });

  /* ============================
     SCROLL REVEAL
  ============================ */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (revealEls.length) {
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => revealObs.observe(el));
  }

  /* ============================
     LAZY IMAGE LOAD FADE-IN
  ============================ */
  document.querySelectorAll('img').forEach(img => {
    if (img.complete && img.naturalWidth > 0) {
      img.classList.add('img-loaded');
    } else {
      img.addEventListener('load',  () => img.classList.add('img-loaded'));
      img.addEventListener('error', () => img.classList.add('img-loaded'));
    }
  });

  /* ============================
     PAGE-SPECIFIC INITIALISATION
  ============================ */
  const body = document.body;

  if (body.classList.contains('page-midnight')) {
    initStarCanvas('starCanvas');
    addMoonGlow();
  }
  if (body.classList.contains('page-santa')) {
    initSnowCanvas('snowCanvas');
  }
  if (body.classList.contains('page-ferris')) {
    initFloatingLights('lightsCanvas');
  }
  if (body.classList.contains('page-gaya')) {
    initParallax();
  }
  if (body.classList.contains('page-kedarnath')) {
    initClouds();
    initParallax();
  }
  if (body.classList.contains('page-shirdi')) {
    initAmbientOrbs();
  }

}); // end DOMContentLoaded


/* ============================================================
   STAR CANVAS  — Page 1 (Midnight)
============================================================ */
function initStarCanvas(id) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const resize = () => {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const stars = Array.from({ length: 240 }, () => ({
    x:     Math.random() * canvas.width,
    y:     Math.random() * canvas.height,
    r:     Math.random() * 1.6 + 0.3,
    alpha: Math.random(),
    speed: Math.random() * 0.007 + 0.003,
    dir:   Math.random() > 0.5 ? 1 : -1,
    gold:  Math.random() > 0.82,
  }));

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.alpha += s.speed * s.dir;
      if (s.alpha >= 1)  { s.alpha = 1; s.dir = -1; }
      if (s.alpha <= 0)  { s.alpha = 0; s.dir =  1; }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.gold
        ? `rgba(252, 211, 77, ${s.alpha})`
        : `rgba(255, 255, 255, ${s.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  draw();
}

function addMoonGlow() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const moon = document.createElement('div');
  moon.setAttribute('aria-hidden', 'true');
  moon.style.cssText = `
    position:absolute; top:14%; right:11%;
    width:72px; height:72px; border-radius:50%;
    background: radial-gradient(circle, rgba(255,240,160,0.95) 0%, rgba(252,211,77,0.4) 45%, transparent 70%);
    box-shadow: 0 0 56px rgba(252,211,77,0.55), 0 0 110px rgba(252,211,77,0.2);
    animation: float-gentle 9s ease-in-out infinite;
    z-index:2; pointer-events:none;
  `;
  hero.appendChild(moon);
}


/* ============================================================
   SNOWFALL CANVAS  — Page 2 (Santa)
============================================================ */
function initSnowCanvas(id) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const resize = () => {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const flakes = Array.from({ length: 190 }, () => ({
    x:          Math.random() * canvas.width,
    y:          Math.random() * canvas.height,
    r:          Math.random() * 3.2 + 0.8,
    speed:      Math.random() * 1.1 + 0.35,
    wind:       Math.random() * 0.5 - 0.25,
    wobble:     Math.random() * Math.PI * 2,
    wobbleSpd:  Math.random() * 0.025,
    alpha:      Math.random() * 0.5 + 0.35,
  }));

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    flakes.forEach(f => {
      f.wobble += f.wobbleSpd;
      f.x += f.wind + Math.sin(f.wobble) * 0.3;
      f.y += f.speed;
      if (f.y > canvas.height + 8) { f.y = -8; f.x = Math.random() * canvas.width; }
      if (f.x > canvas.width + 8)  f.x = -8;
      if (f.x < -8)                 f.x = canvas.width + 8;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  draw();
}


/* ============================================================
   FLOATING LIGHTS CANVAS  — Page 3 (Ferris)
============================================================ */
function initFloatingLights(id) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const resize = () => {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const palette = [
    [34, 211, 238],   // cyan
    [232, 121, 249],  // fuchsia
    [251, 191, 36],   // amber
    [168, 85, 247],   // violet
    [244, 114, 182],  // pink
    [74, 222, 128],   // green
  ];

  const orbs = Array.from({ length: 38 }, () => ({
    x:      Math.random() * canvas.width,
    y:      Math.random() * canvas.height,
    r:      Math.random() * 4.5 + 1.5,
    color:  palette[Math.floor(Math.random() * palette.length)],
    vx:     (Math.random() - 0.5) * 0.55,
    vy:     (Math.random() - 0.5) * 0.55,
    alpha:  Math.random() * 0.55 + 0.3,
  }));

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    orbs.forEach(o => {
      o.x += o.vx;
      o.y += o.vy;
      if (o.x < 0 || o.x > canvas.width)  o.vx *= -1;
      if (o.y < 0 || o.y > canvas.height) o.vy *= -1;

      const [r, g, b] = o.color;
      const grd = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r * 9);
      grd.addColorStop(0,   `rgba(${r},${g},${b},${o.alpha})`);
      grd.addColorStop(0.35,`rgba(${r},${g},${b},${o.alpha * 0.28})`);
      grd.addColorStop(1,   `rgba(${r},${g},${b},0)`);
      ctx.beginPath();
      ctx.arc(o.x, o.y, o.r * 9, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  draw();
}


/* ============================================================
   PARALLAX HERO  — Page 4 & 5
============================================================ */
function initParallax() {
  const heroBg = document.querySelector('.parallax-bg');
  if (!heroBg) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.pageYOffset;
        heroBg.style.transform = `scale(1.1) translateY(${y * 0.22}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}


/* ============================================================
   MOVING CLOUDS  — Page 5 (Kedarnath)
============================================================ */
function initClouds() {
  const layer = document.querySelector('.clouds-layer');
  if (!layer) return;
  for (let i = 0; i < 9; i++) {
    const el = document.createElement('div');
    el.className = 'cloud-el';
    const w   = 130 + Math.random() * 280;
    const h   = w * (0.3 + Math.random() * 0.2);
    const top = 4 + Math.random() * 68;
    const dur = 28 + Math.random() * 32;
    const del = -(Math.random() * dur);
    const op  = 0.04 + Math.random() * 0.1;
    el.style.cssText = `
      width:${w}px; height:${h}px; top:${top}%;
      opacity:${op}; animation-duration:${dur}s; animation-delay:${del}s;
    `;
    layer.appendChild(el);
  }
}


/* ============================================================
   AMBIENT GLOW ORBS  — Page 6 (Shirdi)
============================================================ */
function initAmbientOrbs() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const config = [
    { top: '18%', left: '8%',  size: 320, rgb: '251,146,60',  op: 0.13, dur: 8  },
    { top: '58%', right: '6%', size: 260, rgb: '250,204,21',  op: 0.11, dur: 11 },
    { top: '38%', left: '48%', size: 420, rgb: '234,88,12',   op: 0.07, dur: 13 },
  ];

  config.forEach((cfg, i) => {
    const orb = document.createElement('div');
    orb.className = 'ambient-orb';
    orb.setAttribute('aria-hidden', 'true');
    orb.style.cssText = `
      top:${cfg.top};
      ${cfg.left  ? `left:${cfg.left};`   : ''}
      ${cfg.right ? `right:${cfg.right};` : ''}
      width:${cfg.size}px; height:${cfg.size}px;
      background: radial-gradient(circle, rgba(${cfg.rgb},${cfg.op}) 0%, transparent 70%);
      animation-duration:${cfg.dur}s;
      animation-delay:${-i * 2.5}s;
      z-index:2; pointer-events:none;
    `;
    hero.appendChild(orb);
  });
}
