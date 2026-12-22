import type { GuideDefinition, GuideSection } from "@/lib/guide-types";
import type { GuideKey } from "@/lib/guide-slugs";

// Compléments proposés pour relecture juridique avant publication.
const additions: Partial<Record<GuideKey, { fr: GuideSection; ar: GuideSection; related: GuideKey[] }>> = {
  leaseTermination: {
    related: ["commercialEviction", "agriculturalLease"],
    fr: { id: "loyers-impayes-revision", title: "Loyers impayés, absence d'écrit et révision du loyer", paragraphs: ["En cas de loyers contestés, comparez les montants demandés aux quittances, virements, reçus et échanges. Distinguez les sommes payées, dues selon une partie et contestées ; ne déduisez pas une faute de la seule réclamation.", "Sans exemplaire écrit, les justificatifs d'occupation et de paiement peuvent aider à établir les faits ; leur valeur dépend du dossier. Pour une demande de révision du loyer, examinez les clauses, les changements précédents et les notifications, puis vérifiez les conditions et délais du régime applicable.", "Un local d'habitation, un local commercial et une terre agricole ne relèvent pas nécessairement du même régime. La restitution du local et les mesures éventuelles exigent le respect des procédures applicables."] },
    ar: { id: "loyers-impayes-revision", title: "إثبات التماطل في أداء الكراء ومراجعة السومة", paragraphs: ["عند الاختلاف حول الوجيبة، تقارن المطالب بالوصولات والتحويلات والمراسلات، مع التمييز بين المبالغ المؤداة والمتنازع بشأنها دون افتراض ثبوت التماطل بمجرد المطالبة.", "عند غياب نسخة مكتوبة قد تساعد وثائق الشغل والأداء على فحص العلاقة، وتقدر قيمتها بحسب الملف. وفي طلب مراجعة السومة تفحص بنود العقد والمراجعات السابقة والتبليغات وشروط وآجال النظام المطبق.", "لا تخضع بالضرورة المحلات السكنية والتجارية والأراضي الفلاحية للنظام نفسه، ويجب احترام الإجراءات المطبقة قبل استرجاع المحل."] },
  },
  inheritance: {
    related: ["inheritanceActDispute", "indivision"],
    fr: { id: "heritier-actes-avant-partage", title: "Actes d'un héritier avant le partage", paragraphs: ["Un héritier peut occuper un bien, percevoir des revenus ou signer un acte avant le partage. Il faut identifier précisément l'acte, les droits en cause et les autres personnes concernées avant d'en apprécier les effets.", "Rassemblez l'acte d'hérédité, les titres, contrats, revenus et échanges. La vente d'une quote-part et la vente du bien entier soulèvent des questions distinctes, abordées dans le guide sur l'indivision."] },
    ar: { id: "heritier-actes-avant-partage", title: "تصرف أحد الورثة في التركة قبل قسمتها", paragraphs: ["قد يشغل أحد الورثة العقار أو يحصل على غلته أو يبرم تصرفاً قبل القسمة. يجب تحديد التصرف والحقوق والأشخاص المعنيين قبل تقدير آثاره.", "تجمع الإراثة والرسوم والعقود ووثائق الغلة والمراسلات. ويختلف تفويت حصة مشاعة عن بيع العقار كله، كما يوضح دليل الشياع."] },
  },
  indivision: {
    related: ["agriculturalLease"],
    fr: { id: "division-terre-agricole", title: "Diviser une terre agricole en indivision", paragraphs: ["Le partage d'une exploitation demande de vérifier la nature et le statut de la terre, les droits indivis, le plan et les contraintes applicables au morcellement ou à l'exploitation.", "Un accord entre héritiers ne permet pas à lui seul de conclure que toute division envisagée est réalisable. Les documents fonciers et les règles propres à la parcelle doivent être examinés avant de choisir une solution."] },
    ar: { id: "division-terre-agricole", title: "تقسيم الأراضي الفلاحية المملوكة على الشياع", paragraphs: ["تقتضي قسمة الاستغلالية التحقق من طبيعة الأرض ووضعها وحقوق الشركاء والتصميم والقيود المطبقة على التجزئة أو الاستغلال.", "لا يكفي اتفاق الورثة وحده للجزم بإمكان كل تقسيم مقترح؛ تفحص الوثائق العقارية والقواعد الخاصة بالقطعة قبل اختيار الحل."] },
  },
  "tax-dispute": {
    related: ["taxPrescription"],
    fr: { id: "rectification-et-prescription", title: "Rectification et prescription : deux questions à distinguer", paragraphs: ["Comparez les motifs de rectification aux déclarations et aux pièces justificatives, point par point. Conservez l'avis, son enveloppe et les preuves de réception pour identifier la procédure et les délais de réponse.", "La prescription de l'établissement ou du recouvrement constitue une question distincte : l'impôt, l'exercice et les actes intervenus doivent être analysés avant toute conclusion. Le guide consacré à la prescription détaille les pièces à réunir."] },
    ar: { id: "rectification-et-prescription", title: "التصحيح والتقادم الضريبي: مسألتان مختلفتان", paragraphs: ["تقارن أسباب التصحيح بالتصريحات والوثائق المثبتة بنداً بنداً. يحتفظ بالإشعار وظرفه وإثبات التوصل لتحديد المسطرة وأجل الجواب.", "يختلف تقادم فرض الضريبة أو تحصيلها عن مناقشة التصحيح؛ تفحص الضريبة والسنة والإجراءات المتخذة قبل استنتاج التقادم. ويوضح الدليل المخصص الوثائق المفيدة."] },
  },
};

export function enrichDisputes(base: Record<GuideKey, GuideDefinition>): Record<GuideKey, GuideDefinition> {
  const result = { ...base };
  for (const [rawKey, addition] of Object.entries(additions)) {
    if (!addition) continue;
    const key = rawKey as GuideKey;
    const guide = base[key];
    result[key] = {
      ...guide, authorVerified: false, updatedAt: "2026-12-21",
      relatedGuides: [...new Set([...(guide.relatedGuides ?? []), ...addition.related])],
      content: {
        fr: { ...guide.content.fr, sections: [...guide.content.fr.sections, addition.fr] },
        ar: { ...guide.content.ar, sections: [...guide.content.ar.sections, addition.ar] },
      },
    };
  }
  return result;
}
