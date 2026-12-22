import type { Locale } from "@/lib/i18n";

export const guideSlugPairs = [
  { key: "inheritanceActDispute", fr: "contester-acte-heredite-maroc", ar: "الطعن-في-شهادة-الإراثة-بالمغرب" },
  { key: "mortgageRelease", fr: "mainlevee-hypotheque-logement-economique-maroc", ar: "مشاكل-رفع-الرهن-عن-السكن-الاقتصادي" },
  { key: "demolitionDecision", fr: "decision-demolition-construction-maroc", ar: "قرار-هدم-البناء-بالمغرب" },
  { key: "easement", fr: "servitude-droit-passage-maroc", ar: "حق-الارتفاق-وحق-المرور-بالمغرب" },
  { key: "agriculturalLease", fr: "bail-terre-agricole-maroc", ar: "كراء-الأراضي-الفلاحية-بالمغرب" },
  { key: "taxPrescription", fr: "prescription-fiscale-maroc", ar: "التقادم-الضريبي-بالمغرب" },
  { key: "commercialEviction", fr: "eviction-bail-commercial-besoin-maroc", ar: "الإفراغ-للاحتياج-في-الكراء-التجاري" },
  { key: "offPlanSale", fr: "vente-immobilier-en-cours-construction-maroc", ar: "بيع-العقار-في-طور-الإنجاز-بالمغرب" },
  { key: "neighbourDamage", fr: "trouble-voisinage-dommages-maroc", ar: "الضرر-من-الجار-بالمغرب" },
  { key: "donation", fr: "donation-immobiliere-maroc-revocation", ar: "الهبة-العقارية-والرجوع-فيها-بالمغرب" },
  { key: "leaseTermination", fr: "resiliation-bail-location-maroc", ar: "فسخ-عقد-الكراء-بالمغرب" },
  { key: "mandatoryBequest", fr: "legs-obligatoire-wassiya-wajiba-maroc", ar: "الوصية-الواجبة-في-المغرب" },
  { key: "hiddenDefects", fr: "vice-cache-achat-immobilier-maroc", ar: "العيوب-الخفية-في-بيع-العقار-بالمغرب" },
  { key: "condominium", fr: "litiges-copropriete-syndic-maroc", ar: "نزاعات-الملكية-المشتركة-بالمغرب" },
  { key: "immatriculation", fr: "titre-foncier-conservation-fonciere-maroc", ar: "التحفيظ-العقاري-في-المغرب" },
  { key: "expropriation", fr: "expropriation-indemnisation-maroc", ar: "نزع-الملكية-والتعويض" },
  { key: "opposition", fr: "opposition-immatriculation-fonciere-maroc", ar: "التعرض-على-مطلب-التحفيظ" },
  { key: "agrarianReform", fr: "terres-cooperatives-reforme-agraire-maroc", ar: "أراضي-تعاونيات-الإصلاح-الزراعي" },
  { key: "indivision", fr: "sortie-indivision-maroc", ar: "الخروج-من-الشياع-في-القانون-المغربي" },
  { key: "melkiya", fr: "melkiya-terrain-non-titre-maroc", ar: "العقار-غير-المحفظ-ورسم-الملكية" },
  { key: "agricultural-registration", fr: "immatriculation-terrain-agricole-maroc", ar: "تحفيظ-أرض-فلاحية-بالمغرب" },
  { key: "tax-dispute", fr: "controle-fiscal-contestation-maroc", ar: "المراقبة-والمنازعات-الضريبية" },
  { key: "inheritance", fr: "heritage-succession-maroc", ar: "الإرث-وتصفية-التركة-في-المغرب" },
  { key: "caveat", fr: "prenotation-titre-foncier-maroc", ar: "التقييد-الاحتياطي-على-الرسم-العقاري" },
  { key: "shufaa", fr: "droit-chafaa-preemption-maroc", ar: "الشفعة-في-القانون-المغربي" },
  { key: "dispossession", fr: "depossession-occupation-terrain-maroc", ar: "انتزاع-عقار-من-حيازة-الغير" },
  { key: "encroachment", fr: "empietement-terrain-autrui-maroc", ar: "الترامي-على-ملك-الغير-في-المغرب" },
  { key: "sale-others-property", fr: "vente-bien-autrui-maroc", ar: "بيع-ملك-الغير-في-القانون-المغربي" },
  { key: "ownership-claim", fr: "action-revendication-propriete-maroc", ar: "دعوى-الاستحقاق-في-القانون-المغربي" },
  { key: "property-certificate", fr: "certificat-propriete-conservation-fonciere-maroc", ar: "شهادة-الملكية-العقارية-وحماية-الرسم-العقاري" },
  { key: "conservatory-seizure", fr: "saisie-conservatoire-immobiliere-mainlevee-maroc", ar: "الحجز-التحفظي-على-العقار-ورفعه-بالمغرب" },
  { key: "soulaliyate", fr: "terres-soulaliyates-ayants-droit-conseil-tutelle-maroc", ar: "الاراضي-السلالية-لوائح-ذوي-الحقوق-مجلس-الوصاية" },
  { key: "preliminarySale", fr: "compromis-vente-immobilier-retractation-acompte-maroc", ar: "الوعد-بالبيع-العقاري-التراجع-استرجاع-العربون" },
  { key: "realEstateTax", fr: "taxe-profits-immobiliers-tpi-redressement-fiscal-maroc", ar: "الضريبة-على-الارباح-العقارية-الاعفاء-المراجعة-الضريبية" },
  { key: "judicialAuction", fr: "vente-encheres-judiciaires-suspension-saisie-maroc", ar: "البيع-بالمزاد-العلني-للعقار-وقف-البيع-صعوبة-التنفيذ" },
] as const;

export type GuideKey = (typeof guideSlugPairs)[number]["key"];

export function guideHubPath(locale: Locale) {
  return `/${locale}/guides`;
}

export function getGuideSlug(locale: Locale, key: GuideKey) {
  return guideSlugPairs.find((pair) => pair.key === key)?.[locale];
}

export function getGuidePath(locale: Locale, key: GuideKey) {
  const slug = getGuideSlug(locale, key);
  return slug ? `/${locale}/guides/${slug}` : guideHubPath(locale);
}

export function getAlternateGuidePath(pathname: string, locale: Locale) {
  const decoded = decodeURIComponent(pathname);
  if (decoded === `/${locale}/guides`) return `/${locale === "fr" ? "ar" : "fr"}/guides`;
  const currentPrefix = `/${locale}/guides/`;
  if (!decoded.startsWith(currentPrefix)) return null;
  const slug = decoded.slice(currentPrefix.length);
  const pair = guideSlugPairs.find((item) => item[locale] === slug);
  if (!pair) return null;
  const other = locale === "fr" ? "ar" : "fr";
  return `/${other}/guides/${pair[other]}`;
}
