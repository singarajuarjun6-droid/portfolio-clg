// Basic utilities
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

// Year
$('#year').textContent = new Date().getFullYear();

// Theme toggle with localStorage
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const THEME_KEY = 'arjun-theme';
const applyTheme = (mode) => {
  if (mode === 'light') {
    document.documentElement.style.setProperty('--bg', '#f7fafc');
    document.documentElement.style.setProperty('--bg-elev', '#ffffff');
    document.documentElement.style.setProperty('--panel', '#ffffff');
    document.documentElement.style.setProperty('--panel-2', '#f7fafc');
    document.documentElement.style.setProperty('--text', '#0b1220');
    document.documentElement.style.setProperty('--muted', '#4b5563');
    document.documentElement.style.setProperty('--border', '#e5e7eb');
  } else {
    document.documentElement.style.removeProperty('--bg');
    document.documentElement.style.removeProperty('--bg-elev');
    document.documentElement.style.removeProperty('--panel');
    document.documentElement.style.removeProperty('--panel-2');
    document.documentElement.style.removeProperty('--text');
    document.documentElement.style.removeProperty('--muted');
    document.documentElement.style.removeProperty('--border');
  }
};
const initTheme = () => {
  const stored = localStorage.getItem(THEME_KEY);
  const mode = stored || (prefersDark ? 'dark' : 'dark');
  applyTheme(mode);
  const btn = $('#themeToggle');
  btn.textContent = mode === 'light' ? '</>' : '/* */';
  btn.addEventListener('click', () => {
    const current = btn.textContent === '</>' ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
    btn.textContent = next === 'light' ? '</>' : '/* */';
    localStorage.setItem(THEME_KEY, next);
  });
};
initTheme();

// Smooth scroll nav
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  });
});

// Keyboard shortcuts: g h p c
const keymap = {
  g: '#projects',
  h: '#about',
  p: '#projects',
  c: '#contact',
};
window.addEventListener('keydown', (e) => {
  // ignore if typing in input/textarea
  const t = e.target;
  const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
  if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
  const sel = keymap[e.key.toLowerCase()];
  if (sel) {
    const el = $(sel);
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }
});

// Copy email
const copyBtn = $('#copyEmail');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'copied!';
      copyBtn.classList.add('primary');
      setTimeout(() => {
        copyBtn.textContent = 'copy email';
        copyBtn.classList.remove('primary');
      }, 1400);
    } catch (e) {
      window.location.href = `mailto:${email}`; // fallback
    }
  });
}

// Typewriter effect
const messages = [
  'hi, i\'m arjun',
  '2nd year cse student',
  'i build fast, modern websites',
];
const typewriterEl = document.getElementById('typewriter');
let msgIndex = 0, charIndex = 0, deleting = false;
const TYPE_MS = 55;
const PAUSE_MS = 900;
function tick() {
  const msg = messages[msgIndex];
  if (!deleting) {
    charIndex++;
    typewriterEl.textContent = msg.slice(0, charIndex);
    if (charIndex === msg.length) {
      deleting = true;
      setTimeout(tick, PAUSE_MS);
      return;
    }
  } else {
    charIndex--;
    typewriterEl.textContent = msg.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      msgIndex = (msgIndex + 1) % messages.length;
    }
  }
  setTimeout(tick, deleting ? TYPE_MS * 0.5 : TYPE_MS);
}
if (typewriterEl) {
  if (prefersReducedMotion) {
    typewriterEl.textContent = messages[0];
    const cursor = document.querySelector('.cursor');
    if (cursor) cursor.style.display = 'none';
  } else {
    tick();
  }
}
