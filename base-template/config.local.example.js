/* config.local.example.js — COMMITTED template.
 *
 * Copy this to `config.local.js` (same folder) and fill in real values.
 * `config.local.js` is git-ignored. Never commit keys.
 *
 * The HTML file loads this as:
 *   <script src="./config.local.js"></script>
 * before `main.js`, which reads `window.RALONG_CONFIG`.
 */

window.RALONG_CONFIG = {
  clinic: {
    slug: 'SLUG_HERE',                         // e.g. 'siari-ramzi'
    name: 'NOM DU CABINET',                    // displayed name
    doctor: 'Dr. PRENOM NOM',
    specialty: 'Spécialité',                    // e.g. 'Dentiste', 'Gynécologue'
    city: 'Ville',                              // e.g. 'Mila'
    phoneDisplay: '0XXX XX XX XX',              // displayed format
    phoneTel: '+213XXXXXXXXX',                  // tel: link format, with +213
    email: 'contact@domain.tld',                // to_email for EmailJS
    address: 'Adresse complète, Ville',
    mapsUrl: 'https://www.google.com/maps/?q=...',
    mapsEmbedSrc: 'https://www.google.com/maps/embed?pb=...'
  },

  emailjs: {
    publicKey: 'PUBLIC_KEY_HERE',               // visible in browser — OK, Allowed Domains is the real guard
    serviceId: 'service_SLUG_HERE',             // one service per clinic
    templateId: 'template_SLUG_HERE'            // one template per clinic
  },

  callmebot: {
    phone: '213XXXXXXXXX',                      // doctor's WhatsApp, digits only, no + no spaces
    apiKey: 'CALLMEBOT_KEY_HERE'                // doctor's personal key
  },

  recaptcha: {
    siteKey: ''                                  // leave empty to disable; set to enable reCAPTCHA v2
  },

  appsScript: {
    webhookUrl: ''                               // optional Tier-2 webhook to per-clinic Google Sheet
  },

  // Anti-bot tuning
  minFormFillMs: 3500,

  // Opening hours — 0=Sunday, 6=Saturday. null = closed.
  // Simple form: ["HH:MM","HH:MM"].
  // Split day: { morning: ["09:00","12:00"], afternoon: ["14:00","18:00"] }.
  hours: {
    0: null,
    1: ['08:00', '17:00'],
    2: ['08:00', '17:00'],
    3: ['08:00', '17:00'],
    4: ['08:00', '17:00'],
    5: null,
    6: ['08:00', '13:00']
  },

  // Optional Ramadan override, same shape.
  hoursRamadan: null
};
