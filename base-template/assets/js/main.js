/* base-template/assets/js/main.js
 * Reads configuration from window.RALONG_CONFIG (populated by config.local.js).
 * No hardcoded clinic data, no secrets in this file.
 *
 * Handles:
 *   1. Language toggle (FR/AR) with RTL switch + localStorage persistence.
 *   2. Testimonial slider.
 *   3. FAQ accordion.
 *   4. Horaires table + live open/closed clock.
 *   5. Form submission: honeypot, submit-time guard, EmailJS, Callmebot, optional Apps Script webhook.
 */
(function () {
  'use strict';

  const CFG = window.RALONG_CONFIG;
  if (!CFG) {
    console.error('[Ralong] window.RALONG_CONFIG missing — did config.local.js load?');
    return;
  }

  // -----------------------------
  // 1. Language toggle
  // -----------------------------
  const LANG_KEY = 'hc_lang';
  const DEFAULT_LANG = 'fr';
  const SUPPORTED = ['fr', 'ar'];

  function getLang() {
    const saved = localStorage.getItem(LANG_KEY);
    return SUPPORTED.includes(saved) ? saved : DEFAULT_LANG;
  }

  function applyLang(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-fr][data-ar]').forEach(el => {
      const val = el.getAttribute('data-' + lang);
      if (val != null) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = val;
        } else {
          el.textContent = val;
        }
      }
    });

    document.querySelectorAll('.lang-toggle button').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
  }

  function initLangToggle() {
    document.querySelectorAll('.lang-toggle button').forEach(b => {
      b.addEventListener('click', () => {
        const lang = b.dataset.lang;
        if (!SUPPORTED.includes(lang)) return;
        localStorage.setItem(LANG_KEY, lang);
        applyLang(lang);
      });
    });
    applyLang(getLang());
  }

  // -----------------------------
  // 2. Testimonial slider
  // -----------------------------
  function initTestimonials() {
    const slides = document.querySelectorAll('.testimonial');
    const dotsWrap = document.querySelector('.testimonial-dots');
    if (!slides.length || !dotsWrap) return;

    let idx = 0;
    dotsWrap.innerHTML = '';
    slides.forEach((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Témoignage ' + (i + 1));
      b.addEventListener('click', () => show(i));
      dotsWrap.appendChild(b);
    });

    function show(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach((s, j) => s.classList.toggle('active', j === idx));
      dotsWrap.querySelectorAll('button').forEach((b, j) => b.classList.toggle('active', j === idx));
    }
    show(0);
    setInterval(() => show(idx + 1), 7000);
  }

  // -----------------------------
  // 3. FAQ accordion
  // -----------------------------
  function initFaq() {
    document.querySelectorAll('.faq-item').forEach(item => {
      const q = item.querySelector('.faq-question');
      if (!q) return;
      q.addEventListener('click', () => item.classList.toggle('open'));
    });
  }

  // -----------------------------
  // 4. Horaires + clock
  // -----------------------------
  const DAY_NAMES_FR = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
  const DAY_NAMES_AR = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];

  function rangeLabel(slot, lang) {
    if (slot === null || slot === undefined) {
      return lang === 'ar' ? 'مغلق' : 'Fermé';
    }
    if (Array.isArray(slot)) return slot[0] + ' — ' + slot[1];
    if (slot.morning && slot.afternoon) {
      return slot.morning[0] + '–' + slot.morning[1] + ' / ' + slot.afternoon[0] + '–' + slot.afternoon[1];
    }
    return '';
  }

  function isOpenNow(slot, now) {
    if (!slot) return false;
    const hhmm = now.getHours() * 60 + now.getMinutes();
    function within(pair) {
      const [o, c] = pair.map(t => { const [h,m] = t.split(':').map(Number); return h*60+m; });
      return hhmm >= o && hhmm < c;
    }
    if (Array.isArray(slot)) return within(slot);
    if (slot.morning && within(slot.morning)) return true;
    if (slot.afternoon && within(slot.afternoon)) return true;
    return false;
  }

  function renderHours() {
    const tbody = document.querySelector('.hours-table tbody');
    const status = document.querySelector('.clock-status');
    if (!tbody) return;
    const lang = getLang();
    const now = new Date();
    const today = now.getDay();
    const names = lang === 'ar' ? DAY_NAMES_AR : DAY_NAMES_FR;
    const hours = CFG.hours || {};

    tbody.innerHTML = '';
    for (let i = 0; i < 7; i++) {
      const tr = document.createElement('tr');
      if (i === today) tr.classList.add('today');
      tr.innerHTML = '<td>' + names[i] + '</td><td>' + rangeLabel(hours[i], lang) + '</td>';
      tbody.appendChild(tr);
    }

    if (status) {
      const open = isOpenNow(hours[today], now);
      status.classList.toggle('open', open);
      status.classList.toggle('closed', !open);
      status.textContent = open
        ? (lang === 'ar' ? 'مفتوح الآن' : 'Ouvert maintenant')
        : (lang === 'ar' ? 'مغلق الآن' : 'Fermé en ce moment');
    }
  }

  // -----------------------------
  // 5. Form submission
  // -----------------------------
  function initForm() {
    const form = document.querySelector('#appointment-form');
    if (!form) return;

    const startInput = form.querySelector('input[name="fform-start"]');
    if (startInput) startInput.value = Date.now().toString();

    if (CFG.emailjs && CFG.emailjs.publicKey && window.emailjs) {
      window.emailjs.init({ publicKey: CFG.emailjs.publicKey });
    }

    const statusEl = form.querySelector('.form-status');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const lang = getLang();

      // honeypot
      const hp = form.querySelector('input[name="fwebsite"]');
      if (hp && hp.value) {
        // silent — bots don't need to know
        return;
      }

      // submit-time guard
      const start = parseInt(startInput && startInput.value || '0', 10);
      const elapsed = Date.now() - start;
      const minMs = CFG.minFormFillMs || 3500;
      if (elapsed < minMs) {
        setStatus('err', lang === 'ar' ? 'جرّب مرة أخرى.' : 'Veuillez réessayer.');
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      const prenom = (data.prenom || '').trim();
      const nom = (data.nom || '').trim();
      const tel = (data.tel || '').trim();
      const svc = data.service || '';
      const dateStr = data.date || '';
      const heure = data.heure || '';

      if (!prenom || !nom || !tel) {
        setStatus('err', lang === 'ar' ? 'الحقول مطلوبة.' : 'Champs obligatoires manquants.');
        return;
      }

      setStatus('', lang === 'ar' ? 'جارٍ الإرسال...' : 'Envoi en cours...');

      const payload = {
        to_email: CFG.clinic.email,
        reply_to: tel,
        subject: '[RDV] ' + prenom + ' ' + nom + ' - ' + svc + ' - ' + dateStr,
        patient_name: prenom + ' ' + nom,
        patient_tel: tel,
        service: svc,
        date_rdv: dateStr,
        heure_rdv: heure,
        message: data.message || ''
      };

      try {
        if (!window.emailjs || !CFG.emailjs.serviceId || !CFG.emailjs.templateId) {
          throw new Error('EmailJS not configured');
        }
        await window.emailjs.send(CFG.emailjs.serviceId, CFG.emailjs.templateId, payload);

        // Fire-and-forget: Callmebot
        if (CFG.callmebot && CFG.callmebot.phone && CFG.callmebot.apiKey) {
          const txt = 'Nouveau RDV: ' + prenom + ' ' + nom + ' - ' + tel + ' - ' + svc + ' le ' + dateStr;
          fetch('https://api.callmebot.com/whatsapp.php?phone=' + CFG.callmebot.phone +
                '&text=' + encodeURIComponent(txt) +
                '&apikey=' + CFG.callmebot.apiKey)
            .catch(() => {});
        }

        // Fire-and-forget: Apps Script webhook
        if (CFG.appsScript && CFG.appsScript.webhookUrl) {
          fetch(CFG.appsScript.webhookUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          }).catch(() => {});
        }

        setStatus('ok', lang === 'ar'
          ? 'تم استلام طلبك. سنتصل بك قريباً.'
          : 'Demande reçue. Nous vous contacterons bientôt.');
        form.reset();
        if (startInput) startInput.value = Date.now().toString();
      } catch (err) {
        console.error('[Ralong] form error', err);
        setStatus('err', lang === 'ar'
          ? 'حدث خطأ. اتصل بنا مباشرة.'
          : 'Erreur. Veuillez nous appeler directement.');
      }
    });

    function setStatus(kind, msg) {
      if (!statusEl) return;
      statusEl.className = 'form-status' + (kind ? ' ' + kind : '');
      statusEl.textContent = msg;
    }
  }

  // -----------------------------
  // Boot
  // -----------------------------
  document.addEventListener('DOMContentLoaded', () => {
    initLangToggle();
    initTestimonials();
    initFaq();
    renderHours();
    initForm();

    // Re-render hours when language changes
    document.querySelectorAll('.lang-toggle button').forEach(b => {
      b.addEventListener('click', () => setTimeout(renderHours, 0));
    });

    // Refresh open/closed status every minute
    setInterval(renderHours, 60 * 1000);
  });
})();
