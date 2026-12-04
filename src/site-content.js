// Textes du site modifiables depuis l'admin (Menu > Réglages), stockés dans
// settings.site. Tout champ jamais enregistré reprend la valeur ci-dessous.
export const OLD_BANNER = '/images/hero-100-livraison.jpg';

export const SITE_DEFAULTS = {
 hero: { enabled: true, image: '/images/hero-livraison-telephone.jpg' },
 welcome: { enabled: true },
 delivery: { delay: '30–45 min' },
 about: {
  kicker: 'NOTRE HISTOIRE',
  title: "L'APPEL DES SAVEURS",
  lead: "Imaginez une pâte fine et croustillante, tout juste sortie du four, qui craque sous la première bouchée. La chaleur du fromage fondu qui s'étire, le parfum des herbes qui remonte avant même que vous ayez goûté. C'est ça, l'expérience Panozzo & Pizza signée Mondi Food.",
  text1: "Mondi Food, c'est une dark kitchen basée à Vannes, entièrement tournée vers la livraison. Pas de salle, pas de comptoir — juste une cuisine qui prépare, avec soin, des plats généreux pensés pour voyager chauds jusqu'à chez vous.",
  text2: "Chaque plat est pensé pour réveiller les papilles : des garnitures généreuses, des saveurs qui claquent, un équilibre entre le croustillant et le fondant. Fermez les yeux, imaginez le carton qui s'ouvre, la vapeur qui s'échappe, cette odeur qui remplit la pièce... et cette première bouchée qui vous fait dire « encore un peu ».",
  point1Title: 'Pensée pour la livraison',
  point1Sub: 'Pas un restaurant classique adapté après coup',
  point2Title: 'Recettes maison',
  point2Sub: 'Préparées avec soin, ingrédients frais',
  point3Title: 'Vannes et environs',
  point3Sub: '',
  hours: '',
  address: '',
 },
 contact: { phone: '+33 7 48 54 52 95', whatsapp: '+33 7 48 54 52 95' },
};

export function siteContent(catalog) {
 const saved = catalog?.settings?.site || {};
 const out = {};
 for (const k of Object.keys(SITE_DEFAULTS)) out[k] = { ...SITE_DEFAULTS[k], ...(saved[k] || {}) };
 return out;
}

export function esc(v) {
 return String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// "07 48 …" ou "+33 7 48 …" -> "33748…" (format attendu par wa.me et tel:+)
function intlDigits(v) {
 const d = String(v || '').replace(/\D/g, '');
 if (d.startsWith('00')) return d.slice(2);
 if (d.startsWith('0')) return '33' + d.slice(1);
 return d;
}

export function contactInfo(catalog) {
 const c = siteContent(catalog).contact;
 return { phone: esc(c.phone), phoneHref: '+' + intlDigits(c.phone), whatsappLabel: esc(c.whatsapp), whatsapp: intlDigits(c.whatsapp) };
}
