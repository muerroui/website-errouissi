import type { ServicePageDefinition } from "@/lib/service-page-types";

// Présentation préparée pour relecture de l'avocat avant publication.
export const litigesLocatifsPage: ServicePageDefinition = {
  key: "litigesLocatifs", index: "06", content: {
    fr: {
      slug: "avocat-litiges-locatifs-mohammedia", seo: { title: "Avocat litiges locatifs à Mohammedia | Errouissi", description: "Bail, loyers contestés, résiliation ou restitution du local : présentez votre dossier au cabinet Errouissi à Mohammedia." },
      eyebrow: "Baux · Loyers · Litiges", h1: "Avocat pour les litiges locatifs à Mohammedia", lead: "Le cabinet examine les désaccords entre bailleurs et locataires concernant les baux et l'occupation des locaux.",
      summary: ["Un différend peut concerner des loyers, la fin du bail, l'état du local ou sa restitution. L'analyse commence par le contrat, l'usage des lieux et les échanges entre les parties.", "Depuis Mohammedia, le cabinet étudie le dossier et les options adaptées à sa situation, amiables ou judiciaires. Les règles applicables varient notamment selon la nature du bail."],
      servicesTitle: "Questions locatives examinées", servicesIntro: "Chaque intervention dépend des pièces disponibles et des faits du dossier.", services: [
        { title: "Loyers et sommes contestées", text: "Lecture du contrat, des paiements, décomptes et échanges relatifs aux montants en discussion." },
        { title: "Fin du bail et restitution", text: "Examen des demandes de résiliation, notifications, occupation et restitution du local." },
        { title: "Baux d'habitation, professionnels ou commerciaux", text: "Identification de l'usage du local et des règles applicables à la relation entre les parties." },
        { title: "Négociation et procédure", text: "Étude d'une solution amiable ou d'une démarche judiciaire selon la situation et les documents." },
      ], processTitle: "Préparer l'analyse du dossier", processIntro: "Le cabinet examine la chronologie et les pièces avant de présenter les options ; aucune issue n'est garantie.", process: [
        { title: "Identifier le bail", text: "Contrat, usage du local, parties et éventuels avenants." }, { title: "Reconstituer le désaccord", text: "Paiements, notifications, demandes et réponses." }, { title: "Étudier les démarches", text: "Analyse des règles et des options adaptées au dossier." },
      ], faqTitle: "Questions sur les litiges locatifs", faqIntro: "Ces réponses sont générales et ne remplacent pas l'étude des documents.", faqs: [
        { question: "Que préparer pour une consultation ?", answer: "Le contrat, les preuves de paiement, les courriers, notifications et éléments relatifs à l'occupation permettent de comprendre la situation." },
        { question: "Que faire si le bail écrit n'est pas disponible ?", answer: "Les justificatifs d'occupation, de paiement et les échanges peuvent être examinés avec les autres éléments du dossier." },
        { question: "Les règles sont-elles identiques pour tous les locaux ?", answer: "Non. L'usage du local et les circonstances du contrat influencent le régime applicable." },
      ], related: [{ key: "immobilier", label: "Droit immobilier" }, { key: "foncierRural", label: "Foncier rural" }], ctaTitle: "Un différend concernant un bail ?", ctaText: "Contactez le cabinet à Mohammedia avec les documents disponibles pour examiner votre situation.",
    },
    ar: {
      slug: "نزاعات-الكراء", seo: { title: "محامٍ في نزاعات الكراء بالمحمدية | الرويسي", description: "نزاع حول عقد الكراء أو الوجيبة أو إنهاء العقد؟ اعرضوا الملف على مكتب الأستاذ الرويسي بالمحمدية." },
      eyebrow: "الكراء · الوجيبة · النزاعات", h1: "محامٍ في نزاعات الكراء بالمحمدية", lead: "يدرس المكتب الخلافات بين المكري والمكتري بشأن عقود الكراء وشغل المحلات.",
      summary: ["قد يتعلق الخلاف بالوجيبة أو انتهاء العقد أو حالة المحل وتسليمه. تبدأ الدراسة بفحص العقد واستعمال المحل والمراسلات بين الأطراف.", "يدرس المكتب بالمحمدية الملف والخيارات الملائمة، الودية أو القضائية. وتختلف القواعد المطبقة بحسب طبيعة الكراء وظروفه."],
      servicesTitle: "مسائل الكراء التي يدرسها المكتب", servicesIntro: "يتحدد التدخل بحسب الوقائع والوثائق المتاحة.", services: [
        { title: "الوجيبة والمبالغ المتنازع عليها", text: "دراسة العقد والأداءات والكشوف والمراسلات المتعلقة بالمبالغ." },
        { title: "انتهاء الكراء وتسليم المحل", text: "فحص طلبات الإنهاء والتبليغات وشغل المحل وتسليمه." },
        { title: "الكراء السكني والمهني والتجاري", text: "تحديد استعمال المحل والقواعد المطبقة على العلاقة بين الأطراف." },
        { title: "التفاوض والإجراءات", text: "دراسة الحل الودي أو المسطرة القضائية وفق ظروف الملف ووثائقه." },
      ], processTitle: "إعداد الملف للدراسة", processIntro: "يفحص المكتب الوقائع والوثائق قبل عرض الخيارات، دون ضمان نتيجة.", process: [
        { title: "تحديد الكراء", text: "العقد واستعمال المحل والأطراف والملحقات." }, { title: "ترتيب وقائع الخلاف", text: "الأداءات والتبليغات والطلبات والردود." }, { title: "دراسة الإجراءات", text: "فحص القواعد والخيارات المناسبة للملف." },
      ], faqTitle: "أسئلة حول نزاعات الكراء", faqIntro: "هذه توضيحات عامة لا تغني عن دراسة الوثائق.", faqs: [
        { question: "ما الذي ينبغي إحضاره للاستشارة؟", answer: "يفيد عقد الكراء ووصولات الأداء والمراسلات والتبليغات والوثائق المتعلقة بشغل المحل في فهم الوضع." },
        { question: "ماذا إذا لم تتوفر نسخة مكتوبة من العقد؟", answer: "يمكن دراسة ما يثبت شغل المحل والأداء والمراسلات مع باقي عناصر الملف." },
        { question: "هل القواعد واحدة لجميع المحلات؟", answer: "لا، يؤثر استعمال المحل وظروف العقد في تحديد النظام المطبق." },
      ], related: [{ key: "immobilier", label: "القانون العقاري" }, { key: "foncierRural", label: "العقار القروي" }], ctaTitle: "هل لديكم نزاع حول الكراء؟", ctaText: "تواصلوا مع المكتب بالمحمدية واعرضوا الوثائق المتاحة لدراسة الوضع.",
    },
  },
};
