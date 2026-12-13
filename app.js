// ===== Pestañas de la maqueta del teléfono =====
const tabButtons = document.querySelectorAll('.phone-tab-btn');
const panels = document.querySelectorAll('.phone-panel');

function showTab(target) {
  tabButtons.forEach((b) => {
    const on = b.dataset.tab === target;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-selected', String(on));
  });
  panels.forEach((p) => {
    const on = p.id === `panel-${target}`;
    p.classList.toggle('is-active', on);
    p.hidden = !on;
  });
  document.querySelectorAll('.phone-nav [data-nav]').forEach((item) => {
    item.classList.toggle('active-nav', item.dataset.nav === target);
  });
}
tabButtons.forEach((btn) => btn.addEventListener('click', () => showTab(btn.dataset.tab)));

// ===== Video de fondo del hero (con control de pausa) =====
const heroVideo = document.getElementById('heroVideo');
const toggleBtn = document.getElementById('toggleVideoBtn');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (heroVideo && toggleBtn) {
  const setLabel = () => {
    toggleBtn.textContent = heroVideo.paused ? '▶ Reanudar fondo' : '⏸ Pausar fondo';
  };
  if (reducedMotion) {
    setLabel();
  } else {
    heroVideo.play().then(setLabel).catch(setLabel);
  }
  toggleBtn.addEventListener('click', () => {
    if (heroVideo.paused) heroVideo.play().then(setLabel).catch(setLabel);
    else { heroVideo.pause(); setLabel(); }
  });
}

// ===== Reproductor del Bosque: cambia de escena y reproduce solo al ser visible =====
const bosqueVideo = document.getElementById('bosqueVideo');
const tracks = document.querySelectorAll('.track');
let bosqueVisible = false;

function playBosque() {
  if (!bosqueVideo || reducedMotion || !bosqueVisible) return;
  bosqueVideo.play().catch(() => {});
}

tracks.forEach((track) => {
  track.addEventListener('click', () => {
    tracks.forEach((t) => {
      const on = t === track;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    document.getElementById('bosqueCat').textContent = track.dataset.cat;
    document.getElementById('bosqueTitle').textContent = track.dataset.title;
    document.getElementById('bosqueSub').textContent = track.dataset.sub;
    bosqueVideo.poster = track.dataset.poster;
    bosqueVideo.src = track.dataset.src;
    bosqueVideo.load();
    playBosque();
  });
});

if (bosqueVideo && 'IntersectionObserver' in window) {
  new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      bosqueVisible = entry.isIntersecting;
      if (bosqueVisible) playBosque();
      else bosqueVideo.pause();
    });
  }, { threshold: 0.35 }).observe(bosqueVideo);
}

// ===== Lista de espera =====
// No se muestra un "gracias" falso: el correo solo se considera enviado si realmente se envió.
const cfg = window.NUMU_CONFIG || {};
const notifyDialog = document.getElementById('notifyDialog');
const notifyForm = document.getElementById('notifyForm');
const notifyFeedback = document.getElementById('notifyFeedback');
const notifyText = document.getElementById('dialogText');
const emailInput = document.getElementById('notifyEmail');

const canCollect = Boolean(cfg.waitlistEndpoint || cfg.contactEmail);
if (!canCollect && notifyForm && notifyText) {
  notifyForm.hidden = true;
  notifyText.textContent = 'Estamos ultimando los detalles. Muy pronto podrás descargar La Casa de Numú en Google Play.';
}

document.querySelectorAll('[data-open-notify]').forEach((trigger) => {
  trigger.addEventListener('click', () => notifyDialog && notifyDialog.showModal());
});
document.getElementById('closeDialogBtn')?.addEventListener('click', () => notifyDialog.close());
notifyDialog?.addEventListener('click', (e) => { if (e.target === notifyDialog) notifyDialog.close(); });

function feedback(msg, isError = false) {
  notifyFeedback.textContent = msg;
  notifyFeedback.classList.toggle('is-error', isError);
}

notifyForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = emailInput.value.trim();
  if (!email || email.length > 254) return;
  // Campo trampa: si un bot lo rellena, se simula el éxito sin enviar nada.
  const trap = document.getElementById('notifyWebsite');
  if (trap && trap.value) { feedback('🌿 ¡Gracias! Te avisaremos cuando estemos en Google Play.'); return; }

  if (cfg.waitlistEndpoint) {
    feedback('Enviando…');
    try {
      const res = await fetch(cfg.waitlistEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, source: 'landing' })
      });
      if (!res.ok) throw new Error(String(res.status));
      feedback('🌿 ¡Gracias! Te avisaremos cuando estemos en Google Play.');
      emailInput.value = '';
    } catch {
      feedback('No pudimos registrar tu correo. Inténtalo de nuevo en unos minutos.', true);
    }
  } else if (cfg.contactEmail) {
    const subject = encodeURIComponent('Avísame cuando salga La Casa de Numú');
    const body = encodeURIComponent(`Hola, quiero que me avisen cuando La Casa de Numú esté en Google Play.\n\nMi correo: ${email}`);
    window.location.href = `mailto:${cfg.contactEmail}?subject=${subject}&body=${body}`;
    feedback('Se abrirá tu correo para enviarnos el aviso.');
  }
});

// ===== Aparición al hacer scroll =====
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('is-visible'));
}

// ===== Año del pie =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
