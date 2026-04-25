/* config.local.example.js — COMMITTED template.
 * Identical shape to base-template/config.local.example.js.
 * Kept here too so each client folder is self-documenting.
 */

window.RALONG_CONFIG = {
  clinic: {
    slug: 'SLUG_HERE',
    name: 'NOM DU CABINET',
    doctor: 'Dr. PRENOM NOM',
    specialty: '',
    city: '',
    phoneDisplay: '',
    phoneTel: '',
    email: '',
    address: '',
    mapsUrl: '',
    mapsEmbedSrc: ''
  },
  emailjs: {
    publicKey: '',
    serviceId: 'service_SLUG_HERE',
    templateId: 'template_SLUG_HERE'
  },
  callmebot: {
    phone: '',
    apiKey: ''
  },
  recaptcha: {
    siteKey: ''
  },
  appsScript: {
    webhookUrl: ''
  },
  minFormFillMs: 3500,
  hours: {
    0: null,
    1: ['08:00', '17:00'],
    2: ['08:00', '17:00'],
    3: ['08:00', '17:00'],
    4: ['08:00', '17:00'],
    5: null,
    6: ['08:00', '13:00']
  },
  hoursRamadan: null
};
