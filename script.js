// $FAUCET — drop box + countdown
(function () {
  const STORAGE_KEY = 'faucet_queue_v1';
  const CYCLE_MS = 5 * 60 * 1000; // 5 minutes

  function loadQueue() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (_) {
      return [];
    }
  }
  function saveQueue(q) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(q.slice(-25)));
  }

  function shortCa(ca) {
    if (!ca) return '';
    if (ca.length <= 14) return ca;
    return ca.slice(0, 6) + '…' + ca.slice(-6);
  }

  function timeAgo(ts) {
    const s = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (s < 60) return s + 's ago';
    const m = Math.floor(s / 60);
    if (m < 60) return m + 'm ago';
    const h = Math.floor(m / 60);
    return h + 'h ago';
  }

  function renderQueue() {
    const list = document.getElementById('queueList');
    if (!list) return;
    const q = loadQueue();
    if (q.length === 0) {
      list.innerHTML = '<li class="queue-empty">No CAs dropped yet. Be the first to fill the faucet.</li>';
      return;
    }
    list.innerHTML = '';
    [...q].reverse().forEach((entry, idx) => {
      const li = document.createElement('li');
      const num = String(q.length - idx).padStart(2, '0');
      li.innerHTML =
        '<span class="q-idx">#' + num + '</span>' +
        '<span class="q-ca">' + escapeHtml(shortCa(entry.ca)) + '</span>' +
        '<span class="q-time">' + timeAgo(entry.ts) + '</span>';
      list.appendChild(li);
    });
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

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
    el._t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  // Submit handler
  const form = document.getElementById('dropForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ca = document.getElementById('ca').value.trim();
      if (!ca || ca.length < 16) {
        showToast('Please paste a valid contract address.');
        return;
      }
      const q = loadQueue();
      q.push({ ca, ts: Date.now() });
      saveQueue(q);
      form.reset();
      renderQueue();
      showToast('CA dropped into the faucet ✓');
    });
  }

  // Countdown to next 5-minute drip (aligned to wall clock)
  function updateCountdown() {
    const el = document.getElementById('nextDrip');
    if (!el) return;
    const now = new Date();
    const ms =
      (5 - (now.getMinutes() % 5)) * 60 * 1000 -
      now.getSeconds() * 1000 -
      now.getMilliseconds();
    const total = ms <= 0 ? CYCLE_MS : ms;
    const m = Math.floor(total / 60000);
    const s = Math.floor((total % 60000) / 1000);
    el.textContent =
      String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  renderQueue();
  updateCountdown();
  setInterval(updateCountdown, 1000);
  setInterval(renderQueue, 30000); // refresh "time ago"
})();
