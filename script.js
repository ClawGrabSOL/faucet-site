// USDC HYDRANT — captcha + claim + countdown + copy
(function () {
  const STORAGE_KEY = 'usdc_hydrant_claims_v1';
  const CYCLE_MS = 30 * 60 * 1000; // refill every 30 minutes (visual)
  const DONATION_ADDR = '3uTjt1xLhrCjvrinuyBeMxFsAtKjNaX6xSHJH68ZJNiy';

  // ---------- helpers ----------
  function showToast(text) {
    let el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function loadClaims() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch (_) { return []; }
  }
  function saveClaims(arr) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr.slice(-50)));
  }

  // Loose check for a Solana address (base58, 32–44 chars, no 0OIl)
  function looksLikeSolAddress(s) {
    if (!s) return false;
    s = s.trim();
    if (s.length < 32 || s.length > 44) return false;
    return /^[1-9A-HJ-NP-Za-km-z]+$/.test(s);
  }

  // ---------- captcha ----------
  let captchaAnswer = 0;
  function newCaptcha() {
    const a = 1 + Math.floor(Math.random() * 9);
    const b = 1 + Math.floor(Math.random() * 9);
    captchaAnswer = a + b;
    const q = document.getElementById('captchaQ');
    if (q) q.textContent = a + ' + ' + b;
    const inp = document.getElementById('captcha');
    if (inp) inp.value = '';
  }

  // ---------- claim ----------
  function handleClaim() {
    const captchaInput = document.getElementById('captcha');
    const addrInput = document.getElementById('address');
    if (!captchaInput || !addrInput) return;

    const given = parseInt(captchaInput.value, 10);
    if (isNaN(given) || given !== captchaAnswer) {
      showToast('Captcha is wrong. Try again.');
      newCaptcha();
      shakeHydrant();
      return;
    }

    const addr = addrInput.value.trim();
    if (!looksLikeSolAddress(addr)) {
      showToast('That doesn\u2019t look like a Solana address.');
      shakeHydrant();
      return;
    }

    // Local-only "claim" record — there's no server, this is a static site.
    const claims = loadClaims();
    claims.push({ addr, ts: Date.now() });
    saveClaims(claims);

    crackHydrant();
    showToast('Hydrant cracked \u2014 $5 USDC queued for ' + shortAddr(addr));
    newCaptcha();
    addrInput.value = '';
  }

  function shortAddr(a) {
    if (!a || a.length <= 12) return a;
    return a.slice(0, 5) + '\u2026' + a.slice(-4);
  }

  // ---------- hydrant animation ----------
  function crackHydrant() {
    const stage = document.querySelector('.hydrant-stage');
    const btn = document.getElementById('hydrantBtn');
    if (stage) {
      stage.classList.remove('cracking');
      // force reflow so the animation can replay
      void stage.offsetWidth;
      stage.classList.add('cracking');
      setTimeout(() => stage.classList.remove('cracking'), 2400);
    }
    if (btn) {
      btn.classList.remove('cracking');
      void btn.offsetWidth;
      btn.classList.add('cracking');
      setTimeout(() => btn.classList.remove('cracking'), 2400);
    }
    spawnGusher();
  }
  function shakeHydrant() {
    const stage = document.querySelector('.hydrant-stage');
    if (!stage) return;
    stage.classList.remove('shake');
    void stage.offsetWidth;
    stage.classList.add('shake');
    setTimeout(() => stage.classList.remove('shake'), 500);
  }
  function spawnGusher() {
    const stage = document.querySelector('.hydrant-stage');
    if (!stage) return;
    for (let i = 0; i < 14; i++) {
      const d = document.createElement('span');
      d.className = 'gush';
      d.style.left = (45 + Math.random() * 10) + '%';
      d.style.animationDelay = (Math.random() * 0.4) + 's';
      d.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
      d.style.setProperty('--dy', (60 + Math.random() * 80) + 'px');
      stage.appendChild(d);
      setTimeout(() => d.remove(), 1800);
    }
  }

  // ---------- countdown (visual refill timer, 30-min cycle) ----------
  function updateCountdown() {
    const el = document.getElementById('nextDrip');
    if (!el) return;
    const now = new Date();
    const minsIntoCycle = now.getMinutes() % 30;
    const ms =
      (30 - minsIntoCycle) * 60 * 1000 -
      now.getSeconds() * 1000 -
      now.getMilliseconds();
    const total = ms <= 0 ? CYCLE_MS : ms;
    const m = Math.floor(total / 60000);
    const s = Math.floor((total % 60000) / 1000);
    el.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  // ---------- copy donation address ----------
  function setupCopy() {
    const btn = document.getElementById('copyAddrBtn');
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy') || DONATION_ADDR;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Donation address copied');
      } catch (_) {
        // fallback
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast('Donation address copied'); }
        catch (e) { showToast('Copy failed — copy it manually'); }
        ta.remove();
      }
    });
  }

  // ---------- wire up ----------
  document.addEventListener('DOMContentLoaded', () => {
    newCaptcha();
    setupCopy();

    const btn = document.getElementById('hydrantBtn');
    if (btn) btn.addEventListener('click', handleClaim);

    const heroHydrant = document.getElementById('hydrantHero');
    if (heroHydrant) {
      heroHydrant.addEventListener('click', () => {
        const claim = document.getElementById('claim');
        if (claim) claim.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const form = document.getElementById('claimForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        handleClaim();
      });
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  });
})();
