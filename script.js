/* =====================================================================
   Asif & Sayma — Royal Wedding Invitation Scripts
   Pure Vanilla JavaScript (Zero Dependencies)
   ===================================================================== */

(function redirectAndroidInAppToChrome() {
  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const isInAppBrowser = /\bwv\b|FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Messenger|Line\/|MicroMessenger|Snapchat/i.test(ua);

  if (isAndroid && isInAppBrowser && location.protocol.startsWith('http')) {
    if (sessionStorage.getItem('chrome_intent_tried')) return;
    sessionStorage.setItem('chrome_intent_tried', '1');

    const scheme = location.protocol.replace(':', '');
    const pathAndQuery = `${location.host}${location.pathname}${location.search}${location.hash}`;
    const fallback = encodeURIComponent(location.href);
    window.location.replace(
      `intent://${pathAndQuery}#Intent;scheme=${scheme};package=com.android.chrome;S.browser_fallback_url=${fallback};end`
    );
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  initAutoPreloader();
  buildTopGarlands();
  initAmbientPetalsAndSparkles();
  initCountdownTimer();
});

/**
 * 1. Automatic Opening Preloader Sequence (Runs on every page refresh)
 *    Step 1: Royal invitation envelope & card opens automatically
 *    Step 2: Grand Bangladeshi wedding gate parts open to reveal website
 */
function initAutoPreloader() {
  const stage = document.getElementById('preloader-stage');
  if (!stage) return;

  document.body.style.overflow = 'hidden';

  setTimeout(() => {
    stage.classList.add('card-open');
  }, 350);

  setTimeout(() => {
    stage.classList.add('card-fade-out');
  }, 2200);

  setTimeout(() => {
    stage.classList.add('gates-open');
  }, 2650);

  setTimeout(() => {
    stage.classList.add('preloader-done');
    document.body.style.overflow = '';
    initAutoScroll();
  }, 4100);
}

/**
 * 1b. Very Slow Auto-Scroll After Preloader (Stops Immediately on User Scroll)
 */
function initAutoScroll() {
  let active = true;
  let accumY = window.scrollY;
  const speedPerFrame = 0.45; // ~27px/sec at 60fps

  function stopAutoScroll() {
    if (!active) return;
    active = false;
    window.removeEventListener('wheel', stopAutoScroll);
    window.removeEventListener('touchstart', stopAutoScroll);
    window.removeEventListener('touchmove', stopAutoScroll);
    window.removeEventListener('mousedown', onMouseDown);
    window.removeEventListener('keydown', onKeyDown);
  }

  function onMouseDown(e) {
    // Stop if user clicks scrollbar or drags
    if (e.clientX >= document.documentElement.clientWidth - 20) {
      stopAutoScroll();
    }
  }

  function onKeyDown(e) {
    const keys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '];
    if (keys.includes(e.key)) {
      stopAutoScroll();
    }
  }

  window.addEventListener('wheel', stopAutoScroll, { passive: true });
  window.addEventListener('touchstart', stopAutoScroll, { passive: true });
  window.addEventListener('touchmove', stopAutoScroll, { passive: true });
  window.addEventListener('mousedown', onMouseDown, { passive: true });
  window.addEventListener('keydown', onKeyDown);

  function step() {
    if (!active) return;

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY >= maxScroll - 1) {
      stopAutoScroll();
      return;
    }

    // If external scroll jumped, user scrolled
    if (Math.abs(window.scrollY - accumY) > 6) {
      stopAutoScroll();
      return;
    }

    accumY += speedPerFrame;
    window.scrollTo(0, Math.round(accumY));
    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

/**
 * 2. Build Swaying Hanging Marigold & Rose Garlands Across the Top Arch
 */
function buildTopGarlands() {
  const row = document.getElementById('top-garland-row');
  if (!row) return;

  const count = window.innerWidth < 640 ? 14 : 26;
  for (let i = 0; i < count; i++) {
    const strand = document.createElement('div');
    strand.className = 'garland-strand';
    strand.style.animationDelay = `${(i % 5) * -0.45}s`;

    const flowerCount = (i % 3) + 2;
    for (let j = 0; j < flowerCount; j++) {
      const flower = document.createElement('span');
      flower.className = (i + j) % 2 === 0 ? 'flower-marigold' : 'flower-rose';
      strand.appendChild(flower);
    }
    row.appendChild(strand);
  }
}

/**
 * 3. Continuous 60fps Floating Rose Petals & Golden Sparkles (Canvas)
 */
function initAmbientPetalsAndSparkles() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const petalCount = width < 640 ? 16 : 28;
  const sparkleCount = width < 640 ? 14 : 24;

  const petals = Array.from({ length: petalCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: 5 + Math.random() * 6,
    speedY: 0.6 + Math.random() * 0.9,
    speedX: (Math.random() - 0.5) * 0.6,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.03,
    color: Math.random() > 0.35 ? 'rgba(225, 29, 72, 0.55)' : 'rgba(249, 115, 22, 0.55)',
  }));

  const sparkles = Array.from({ length: sparkleCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 1 + Math.random() * 1.8,
    alpha: Math.random(),
    delta: 0.01 + Math.random() * 0.02,
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw floating rose & marigold petals
    for (const p of petals) {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.angle) * 0.35;
      p.angle += p.spin;

      if (p.y > height + 20) {
        p.y = -15;
        p.x = Math.random() * width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Draw ambient golden sparkles
    for (const s of sparkles) {
      s.alpha += s.delta;
      if (s.alpha >= 1 || s.alpha <= 0.1) s.delta *= -1;

      ctx.fillStyle = `rgba(212, 175, 55, ${s.alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}

/**
 * 4. Live Countdown Timer to 17 December 2026
 */
function initCountdownTimer() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-minutes');
  const secsEl = document.getElementById('cd-seconds');
  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const targetDate = new Date('2026-12-17T18:00:00+06:00').getTime();

  function update() {
    const now = Date.now();
    const diff = targetDate - now;

    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(minutes).padStart(2, '0');
    secsEl.textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}
