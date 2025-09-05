const hiddenCopyText = "0x86208e0Ec99C19f099170A4c01aEAa56e8029747";
const copyBtn = document.getElementById('copyBtn');
const copyLabel = document.getElementById('copyLabel');
const toast = document.getElementById('toast');
const statusEl = document.getElementById('status');
const switchEl = document.getElementById('switch');
let restoreTimer = null;
let toastTimer = null;

function showToast(msg) {
  toast.textContent = msg;
  toast.setAttribute('data-show', 'true');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.removeAttribute('data-show'), 1400);
}

function setStatus(msg) {
  statusEl.textContent = msg;
}

function ripple(e, target) {
  const r = document.createElement('span');
  r.className = 'ripple';
  const rect = target.getBoundingClientRect();
  const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
  const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
  r.style.left = x + 'px';
  r.style.top = y + 'px';
  target.appendChild(r);
  setTimeout(() => r.remove(), 650);
}

async function copyHidden() {
  try {
    await navigator.clipboard.writeText(hiddenCopyText);
    copyLabel.textContent = 'Copied';
    setStatus('Copied');
    showToast('Copied to clipboard');
    copyBtn.style.filter = 'hue-rotate(25deg) brightness(1.05)';
    clearTimeout(restoreTimer);
    restoreTimer = setTimeout(() => {
      copyLabel.textContent = 'Copy';
      setStatus('Working');
      copyBtn.style.filter = '';
    }, 1200);
  } catch {
    copyLabel.textContent = 'Press ⌘/Ctrl+C';
    setStatus('Copy failed');
    showToast('Copy failed');
  }
}

copyBtn.addEventListener('click', e => {
  ripple(e, copyBtn);
  copyHidden();
});

copyBtn.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    copyHidden();
  }
});

switchEl.addEventListener('click', () => {
  const on = switchEl.getAttribute('data-on') !== 'true';
  switchEl.setAttribute('data-on', String(on));
  switchEl.setAttribute('aria-checked', String(on));
  document.body.style.background = on
    ? 'radial-gradient(1200px 800px at 20% 10%, #1a2554 0%, transparent 55%), radial-gradient(1000px 700px at 80% 90%, #13213a 0%, transparent 55%), linear-gradient(160deg, #0b1020, #101b3a)'
    : 'linear-gradient(160deg, #0e0e10, #0e0e10)';
  showToast(on ? 'Glow on' : 'Glow off');
});

switchEl.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    switchEl.click();
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && toast.getAttribute('data-show') === 'true') {
    toast.removeAttribute('data-show');
  }
});
