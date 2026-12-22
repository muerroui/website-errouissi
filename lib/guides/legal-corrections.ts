import type { GuideDefinition, GuideLocaleContent } from "@/lib/guide-types";
import type { GuideKey } from "@/lib/guide-slugs";

// Textes contrôlés le 21 décembre 2026 ; validation juridique avant publication.
const cpc = "https://adala.justice.gov.ma/api/uploads/2026/09/09/%D8%B8%D9%87%D9%8A%D8%B1%20%D8%B4%D8%B1%D9%8A%D9%81%20%D8%B1%D9%82%D9%85%201.26.07%20%D8%A8%D8%AA%D9%86%D9%81%D9%8A%D8%B0%20%D8%A7%D9%84%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%B1%D9%82%D9%85%2058.25%20%D8%A7%D9%84%D9%85%D8%AA%D8%B9%D9%84%D9%82%20%D8%A8%D8%A7%D9%84%D9%85%D8%B3%D8%B7%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%AF%D9%86%D9%8A%D8%A9-1788960927552.pdf";
const registration = "https://adala.justice.gov.ma/api/uploads/2026/03/19/%D8%B8%D9%87%D9%8A%D8%B1%20%D8%B4%D8%B1%D9%8A%D9%81%20%20%D8%A7%D9%84%D9%85%D8%AA%D8%B9%D9%84%D9%82%20%D8%A8%D8%A7%D9%84%D8%AA%D8%AD%D9%81%D9%8A%D8%B8%20%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%B1%D9%8A-1773931844340.pdf";
const realRights = "https://adala.justice.gov.ma/api/uploads/2026/07/28/%D8%B8%D9%87%D9%8A%D8%B1%20%D8%B4%D8%B1%D9%8A%D9%81%20%D8%B1%D9%82%D9%85%201.11.178%20%2039.08%20%D8%A7%D9%84%D9%85%D8%AA%D8%B9%D9%84%D9%82%20%D8%A8%D9%85%D8%AF%D9%88%D9%86%D8%A9%20%D8%A7%D9%84%D8%AD%D9%82%D9%88%D9%82%20%D8%A7%D9%84%D8%B9%D9%8A%D9%86%D9%8A%D8%A9-1785250244908.pdf";
const doc = "https://adala.justice.gov.ma/api/uploads/2026/07/29/%D8%B8%D9%87%D9%8A%D8%B1%20%D8%A8%D9%85%D8%AB%D8%A7%D8%A8%D8%A9%20%D9%82%D8%A7%D9%86%D9%88%D9%86%20%D8%A7%D9%84%D8%A7%D9%84%D8%AA%D8%B2%D8%A7%D9%85%D8%A7%D8%AA%20%D9%88%D8%A7%D9%84%D8%B9%D9%82%D9%88%D8%AF%20%D8%B5%D9%8A%D8%BA%D8%A9%20%D9%85%D8%AD%D9%8A%D9%86%D8%A9-1785316295256.pdf";
const tax = "https://www.tax.gov.ma/wps/portal/DGI/Documentation-fiscale";
const finance2026 = "https://adala.justice.gov.ma/api/uploads/2025/12/18/LOI%20DE%20FINANCE%202026-1766048018887.pdf";
type Edit = Partial<GuideLocaleContent>;
type BilingualEdit = { fr: Edit; ar: Edit };

const edits: Partial<Record<GuideKey, BilingualEdit>> = {
  "sale-others-property": {
    fr: { sourcesLabel: "Sources officielles", sources: [{ label: "Ministère de la Justice — Code des obligations et contrats", url: doc }, { label: "Ministère de la Justice — Code des droits réels", url: realRights }] },
    ar: {
      seo: { title: "بيع ملك الغير في القانون المغربي", description: "بيع ملك الغير: صفة البائع والحقوق العقارية والوثائق التي يجب فحصها عند النزاع." },
      lead: "قد ينشأ النزاع عندما يبيع شخص عقاراً أو حقاً لم يثبت أنه يملكه أو يملك صلاحية التصرف فيه.",
      intro: ["تختلف آثار التصرف بحسب العقد وحقوق البائع والمالك والمشتري ووضع العقار. وقد تتعلق المسألة بوكالة أو شياع أو خلاف على الملكية.", "تفحص النصوص والوقائع والتقييدات دون افتراض بطلان كل عملية أو استحقاق تعويض محدد بصورة تلقائية."],
      takeaways: ["تحديد العقار وهوية البائع وصفته.", "فحص العقد والوكالة وسلسلة الملكية والتقييدات.", "تمييز المطالبة بالملكية عن النزاع التعاقدي أو الجنائي."],
      sections: [
        { id: "detect", title: "فحص صفة البائع والعقار", paragraphs: ["قد يكون البائع أجنبياً عن العقار أو شريكاً يملك حصة أو وكيلاً. وتختلف الأسئلة بحسب حدود حقه أو سلطته ومضمون العقد.", "تقارن هوية الأطراف ووصف القطعة والوثائق السابقة وشهادة الملكية أو رسوم الملكية بحسب وضع العقار."] },
        { id: "effects", title: "التقييدات وحقوق الأطراف", paragraphs: ["تتطلب آثار العقد على المالك والمشتري دراسة وضع العقار والتقييدات وحسن النية والوقائع والنصوص المطبقة، بما في ذلك شروط الآجال عند الاقتضاء.", "قد يدرس التقييد الاحتياطي وفق شروطه، ولا يفترض أنه يمنع كل تصرف أو يحسم النزاع."] },
        { id: "protect", title: "المطالب الممكنة", paragraphs: ["قد تتعلق المطالب بالملكية أو العقد أو الضمان أو الضرر، وتختلف شروطها ونتائجها بحسب الملف.", "لا يفترض قيام جريمة أو استرداد جميع المبالغ أو التعويض تلقائياً؛ تفحص الوقائع والطلبات والجهة المختصة."] },
      ],
      checklistTitle: "وثائق مفيدة", checklistIntro: "تجمع الوثائق المتاحة دون افتراض بطلان العقد مسبقاً.", checklist: ["العقد وملحقاته والوكالة إن وجدت.", "شهادة الملكية أو رسوم الملكية ووثائق الإراثة.", "إثباتات الأداء والتبليغات والقرارات السابقة."],
      faqs: [{ question: "هل كل بيع متنازع عليه باطل تلقائياً؟", answer: "لا. تتوقف آثار العقد على صفة البائع وحقوق الأطراف ووضع العقار والقواعد المطبقة." }, { question: "هل يسترد المشتري كامل الثمن والتعويض دائماً؟", answer: "لا يفترض ذلك؛ تفحص شروط الضمان والطلبات والضرر والوقائع في كل حالة." }],
      ctaTitle: "هل يوجد نزاع حول بيع عقار؟", ctaText: "اعرضوا العقد ووثائق الملكية على المكتب لدراسة الوضع.", sourcesLabel: "المصادر الرسمية", sources: [{ label: "وزارة العدل — قانون الالتزامات والعقود", url: doc }, { label: "وزارة العدل — مدونة الحقوق العينية", url: realRights }],
    },
  },
  realEstateTax: {
    fr: {
      seo: { title: "Profits immobiliers et contestation fiscale au Maroc", description: "Cession immobilière, impôt sur le profit foncier et contestation : documents et règles à vérifier selon l'année." },
      lead: "Une cession immobilière peut soulever des questions de déclaration, d'imposition, d'exonération ou de contestation. Le traitement dépend de la situation et de l'année concernée.",
      intro: ["La Direction générale des impôts présente les règles relatives aux profits fonciers. Le Code général des impôts et les lois de finances évoluent : l'année de l'opération et le texte applicable doivent être identifiés avant tout calcul.", "Les frais retenus, le minimum d'imposition et les exonérations sont soumis à des conditions. Un contrôle ou une notification ne suit pas nécessairement le même parcours dans tous les dossiers."],
      takeaways: ["Identifier la date et la nature de la cession.", "Réunir les actes et justificatifs de dépenses.", "Examiner séparément l'imposition, les exonérations et les recours."],
      sections: [
        { id: "calcul", title: "Examiner le profit foncier", paragraphs: ["Les actes d'acquisition et de cession, les frais et les dépenses justifiées servent à documenter l'opération. Les modalités de calcul et les taux doivent être vérifiés selon la période et le régime applicables.", "La DGI présente un taux général et des règles de minimum d'imposition ; leur application et les éventuelles exceptions doivent être vérifiées dans le dossier."] },
        { id: "exoneration", title: "Exonérations et justificatifs", paragraphs: ["Une exonération éventuelle, notamment pour l'habitation principale ou certaines transmissions, dépend des conditions du texte applicable. Une durée d'occupation ne suffit pas à elle seule à conclure à une exonération dans tous les cas.", "Conservez les justificatifs de propriété, d'occupation, les actes et les documents fiscaux pertinents."] },
        { id: "recours", title: "Notification et contestation", paragraphs: ["En cas de notification, identifiez la procédure, la date de réception, les motifs et les sommes. Les délais et voies de recours varient selon l'acte et la période.", "Les démarches devant l'administration, les commissions et les juridictions ne suivent pas nécessairement toutes la même séquence. Une contestation ne suspend pas automatiquement le recouvrement."] },
      ],
      checklistTitle: "Documents utiles", checklistIntro: "Rassemblez les pièces liées à la cession et à la procédure.", checklist: ["Actes d'acquisition et de cession.", "Factures, frais et justificatifs d'occupation pertinents.", "Déclarations, notifications et preuves de réception."],
      faqs: [{ question: "Une habitation principale est-elle toujours exonérée ?", answer: "Non. L'exonération dépend des conditions prévues par les textes applicables à l'opération et des justificatifs." }, { question: "Une contestation suspend-elle automatiquement le recouvrement ?", answer: "Non. Ses effets et les éventuelles garanties doivent être vérifiés séparément selon la procédure." }],
      ctaTitle: "Une question fiscale sur une cession ?", ctaText: "Présentez les actes, notifications et justificatifs disponibles au cabinet.", sourcesLabel: "Sources officielles", sources: [{ label: "Direction générale des impôts — documentation fiscale", url: tax }, { label: "Ministère de la Justice — loi de finances 2026", url: finance2026 }],
    },
    ar: {
      seo: { title: "الضريبة على الأرباح العقارية والمنازعة بالمغرب", description: "تفويت العقار والأرباح العقارية والإعفاء والمنازعة: الوثائق والنصوص المطبقة حسب السنة." },
      lead: "قد يثير تفويت العقار أسئلة حول التصريح والضريبة والإعفاء أو المنازعة، بحسب الوضع والسنة المعنية.",
      intro: ["تعرض المديرية العامة للضرائب مقتضيات الأرباح العقارية. وتتغير المدونة العامة للضرائب وقوانين المالية؛ لذا يجب تحديد تاريخ العملية والنص المطبق قبل الحساب.", "تخضع المصاريف والحد الأدنى والإعفاءات لشروط، كما لا تتبع كل مراقبة أو منازعة المسار نفسه."],
      takeaways: ["تحديد تاريخ التفويت وطبيعته.", "جمع العقود وإثباتات المصاريف.", "دراسة الضريبة والإعفاء وطرق الطعن كل على حدة."],
      sections: [
        { id: "calcul", title: "دراسة الربح العقاري", paragraphs: ["تفيد عقود الاقتناء والتفويت والرسوم والمصاريف المثبتة في توثيق العملية. وتراجع طريقة الحساب والنسب حسب الفترة والنظام المطبق.", "تعرض المديرية نسبة عامة وقواعد للحد الأدنى، ويجب فحص انطباقها والاستثناءات على الملف."] },
        { id: "exoneration", title: "الإعفاء والوثائق", paragraphs: ["يتوقف الإعفاء المحتمل، بما فيه السكن الرئيسي أو بعض التفويتات، على شروط النص المطبق. ولا تكفي مدة السكن وحدها للجزم بالإعفاء في جميع الحالات.", "تحتفظ الأطراف بوثائق الملكية والسكن والعقود والوثائق الجبائية المناسبة."] },
        { id: "recours", title: "التبليغ والمنازعة", paragraphs: ["عند التوصل بتبليغ، تحدد المسطرة وتاريخ التوصل والأسباب والمبالغ؛ وتختلف الآجال والطعون بحسب الإجراء والفترة.", "لا تتبع جميع الملفات بالضرورة التسلسل نفسه أمام الإدارة أو اللجان أو القضاء، ولا تفترض إمكانية وقف التحصيل تلقائياً بمجرد المنازعة."] },
      ],
      checklistTitle: "وثائق مفيدة", checklistIntro: "تجمع وثائق التفويت والمسطرة.", checklist: ["عقود الاقتناء والتفويت.", "الفواتير والمصاريف ووثائق السكن عند الاقتضاء.", "التصريحات والتبليغات وإثباتات التوصل."],
      faqs: [{ question: "هل يعفى السكن الرئيسي دائماً؟", answer: "لا. يتوقف الإعفاء على شروط النص المطبق والوثائق والظروف الخاصة بالعملية." }, { question: "هل توقف المنازعة التحصيل تلقائياً؟", answer: "لا. تفحص آثارها والضمانات الممكنة على حدة بحسب المسطرة." }],
      ctaTitle: "هل لديكم سؤال ضريبي حول تفويت عقار؟", ctaText: "اعرضوا العقود والتبليغات والإثباتات المتاحة على المكتب.", sourcesLabel: "المصادر الرسمية", sources: [{ label: "المديرية العامة للضرائب — الوثائق الجبائية", url: tax }, { label: "وزارة العدل — قانون المالية لسنة 2026", url: finance2026 }],
    },
  },
  preliminarySale: {
    fr: {
      seo: { title: "Compromis de vente immobilière au Maroc", description: "Promesse de vente : clauses, sommes versées et désaccords à examiner selon le contrat et le statut du bien." },
      lead: "Un désaccord sur une promesse de vente ou une somme versée doit être examiné à partir de l'acte, du bien et des faits.",
      intro: ["Le Code des obligations et contrats et les règles particulières aux droits immobiliers encadrent les opérations de vente. L'article 4 du Code des droits réels a été modifié en 2026 ; la forme et le régime applicables doivent être vérifiés pour chaque acte.", "Le nom donné au document ou à la somme versée ne suffit pas à établir ses effets. Les clauses, la date et les circonstances comptent."],
      takeaways: ["Vérifier l'acte et la situation juridique du bien.", "Distinguer les sommes versées et les clauses convenues.", "Aucune restitution ni vente forcée n'est automatique."],
      sections: [
        { id: "acte", title: "Vérifier la forme et le contenu", paragraphs: ["Examinez les parties, le bien, le prix, les clauses et les documents fonciers. La validité, les formalités et les effets doivent être appréciés selon l'opération et le texte applicable.", "Conservez toutes les versions signées et les justificatifs de paiement."] },
        { id: "somme", title: "Somme versée et conditions prévues", paragraphs: ["Une somme présentée comme acompte ou arrhes peut soulever des questions différentes selon l'acte et les circonstances. Il faut vérifier sa qualification et les stipulations avant d'apprécier une demande de restitution.", "Le refus d'un financement ou une autre condition doit être analysé au regard du contrat et des règles applicables ; aucune restitution immédiate n'est garantie."] },
        { id: "desaccord", title: "Que faire en cas de désaccord ?", paragraphs: ["Une discussion, une mise en demeure ou une demande judiciaire peuvent être envisagées selon le dossier. Les conditions et effets de chaque démarche doivent être examinés.", "Une prénotation peut être étudiée lorsque ses conditions sont réunies ; elle ne bloque pas automatiquement toute vente."] },
      ],
      checklistTitle: "Pièces utiles", checklistIntro: "Réunissez les documents disponibles.", checklist: ["Promesse, projet d'acte et annexes.", "Titre foncier ou documents de propriété.", "Justificatifs des sommes versées, financement et échanges."],
      faqs: [{ question: "Le refus d'un prêt entraîne-t-il toujours le remboursement ?", answer: "Non. La clause, les démarches accomplies et les règles applicables doivent être examinées." }, { question: "Une prénotation interdit-elle automatiquement la vente ?", answer: "Non. Ses effets et conditions dépendent de son fondement et du dossier." }],
      ctaTitle: "Un litige sur une promesse de vente ?", ctaText: "Présentez l'acte et les justificatifs au cabinet pour examiner les options.", sourcesLabel: "Sources officielles", sources: [{ label: "Ministère de la Justice — Code des obligations et contrats", url: doc }, { label: "Ministère de la Justice — Code des droits réels, version du 16 juillet 2026", url: realRights }],
    },
    ar: {
      seo: { title: "الوعد بالبيع العقاري بالمغرب: العقد والعربون", description: "الوعد بالبيع: فحص العقد والمبالغ المدفوعة والخلاف بحسب وضع العقار وظروف الاتفاق." },
      lead: "تقتضي دراسة الخلاف حول وعد بالبيع أو مبلغ مدفوع فحص العقد والعقار والوقائع.",
      intro: ["ينظم قانون الالتزامات والعقود والقواعد الخاصة بالحقوق العقارية عمليات البيع. وقد تغيرت المادة 4 من مدونة الحقوق العينية سنة 2026؛ ويجب التحقق من الشكل والنظام المطبقين على كل عقد.", "لا تكفي التسمية وحدها لتحديد أثر الوثيقة أو المبلغ، بل تدرس البنود والتاريخ والظروف."],
      takeaways: ["فحص العقد والوضع القانوني للعقار.", "تمييز المبالغ المدفوعة والشروط المتفق عليها.", "لا يفترض استرجاع المبلغ أو إتمام البيع تلقائياً."],
      sections: [
        { id: "acte", title: "فحص شكل العقد ومضمونه", paragraphs: ["تراجع هوية الأطراف ووصف العقار والثمن والشروط والوثائق العقارية. وتفحص الصحة والإجراءات والآثار بحسب العملية والنص المطبق.", "تحتفظ الأطراف بالنسخ الموقعة وإثباتات الأداء."] },
        { id: "somme", title: "المبلغ المدفوع والشروط", paragraphs: ["تختلف الأسئلة المتعلقة بالعربون أو التسبيق بحسب العقد والوقائع. ويجب تحديد التكييف والبنود قبل تقدير طلب الاسترجاع.", "يدرس رفض التمويل أو أي شرط آخر وفق الاتفاق والقواعد المطبقة؛ ولا يضمن الاسترجاع الفوري تلقائياً."] },
        { id: "desaccord", title: "ما العمل عند الخلاف؟", paragraphs: ["يمكن بحسب الملف دراسة التواصل أو الإنذار أو المطالبة القضائية وشروط كل إجراء وآثاره.", "يمكن دراسة التقييد الاحتياطي عند توفر شروطه، لكنه لا يمنع كل بيع تلقائياً."] },
      ],
      checklistTitle: "الوثائق المفيدة", checklistIntro: "اجمعوا الوثائق المتاحة.", checklist: ["الوعد ومشروع العقد والملحقات.", "الرسم العقاري أو وثائق الملكية.", "إثباتات المبالغ والتمويل والمراسلات."],
      faqs: [{ question: "هل يؤدي رفض القرض دائماً إلى استرجاع المبلغ؟", answer: "لا. يجب فحص الشرط والخطوات المنجزة والقواعد المطبقة." }, { question: "هل يمنع التقييد الاحتياطي البيع تلقائياً؟", answer: "لا. تختلف آثاره وشروطه بحسب سنده والملف." }],
      ctaTitle: "هل لديكم خلاف حول وعد بالبيع؟", ctaText: "اعرضوا العقد والإثباتات على المكتب لدراسة الخيارات.", sourcesLabel: "المصادر الرسمية", sources: [{ label: "وزارة العدل — قانون الالتزامات والعقود", url: doc }, { label: "وزارة العدل — مدونة الحقوق العينية، صيغة 16 يوليوز 2026", url: realRights }],
    },
  },
  shufaa: {
    fr: { sourcesLabel: "Sources officielles", sources: [{ label: "Ministère de la Justice — Code des droits réels, version consolidée au 16 juillet 2026", url: realRights }] },
    ar: {
      seo: { title: "الشفعة في القانون المغربي: الشروط والآجال", description: "الشفعة في العقار المشاع: صفة الشريك، البيع، الوثائق والآجال بحسب وضع الملف." },
      lead: "قد تثار الشفعة عند بيع حصة مشاعة في عقار أو حق عيني، وفق الشروط التي تحددها مدونة الحقوق العينية.",
      intro: ["يجب فحص صفة الشريك وطبيعة البيع والحصة والعقار قبل تقدير إمكان الشفعة. ولا تطبق أحكامها تلقائياً على كل انتقال للملكية.", "ترتبط الآجال والتبليغ والتقييد أو الإيداع بظروف البيع والوضع العقاري؛ لذلك لا يفترض بدء أجل موحد بمجرد سماع خبر البيع."],
      takeaways: ["إثبات صفة الشريك وتحديد الحصة المبيعة.", "فحص العقد والثمن والمصروفات والوثائق العقارية.", "تحديد الآجال والإجراءات على ضوء التبليغ ووضع العقار."],
      sections: [
        { id: "conditions", title: "متى تدرس إمكانية الشفعة؟", paragraphs: ["تفحص صفة الشريك ووقت اكتساب حصته وطبيعة التفويت والحق موضوعه وفق أحكام مدونة الحقوق العينية.", "يجب التمييز بين بيع حصة مشاعة وعمليات أخرى، مع دراسة ظروف كل تصرف ووثائقه."] },
        { id: "deadlines", title: "التبليغ والآجال", paragraphs: ["قد يرتبط احتساب الأجل بالتبليغ أو التقييد أو الإيداع أو العلم وفق الحالة والنص المطبق. تحفظ نسخ العقد والتبليغ وإثباتات التوصل.", "لا يكفي تعميم أجل واحد على كل وضع عقاري؛ فقد تختلف نقطة البداية والشروط بحسب الوقائع."] },
        { id: "procedure", title: "إعداد الملف", paragraphs: ["تجمع وثائق الملكية والإراثة والعقد وبيانات الثمن والمصروفات والقرارات السابقة إن وجدت.", "تفحص شروط العرض أو الإيداع والإجراءات المناسبة وفق النص ووضع الملف، دون ضمان قبول الطلب."] },
        { id: "vente-part", title: "بيع الحصة المشاعة والوثائق", paragraphs: ["يختلف بيع حصة مشاعة عن بيع العقار كله. يفحص أصل حقوق الشركاء ومرجع عقد البيع قبل تقدير إمكان الشفعة.", "تدرس صفة الأطراف وطبيعة التفويت ووضع العقار والتواريخ المؤثرة معاً."] },
      ],
      faqs: [{ question: "هل تطبق الشفعة على كل تفويت؟", answer: "لا. تختلف المعاملة بحسب طبيعة التصرف وتوفر الشروط؛ ويجب فحص العقد والوقائع." }, { question: "هل يبدأ الأجل دائماً بمجرد معرفة البيع؟", answer: "لا يفترض ذلك. تفحص شروط التبليغ ووضع العقار والتقييد أو الإيداع والعلم بحسب النص المطبق." }],
      ctaTitle: "هل بيعت حصة في عقار مشاع؟", ctaText: "اعرضوا الوثائق وتواريخ التبليغ أو التقييد على المكتب لدراسة الشروط والآجال.", sourcesLabel: "المصدر الرسمي", sources: [{ label: "وزارة العدل — مدونة الحقوق العينية، صيغة 16 يوليوز 2026", url: realRights }],
    },
  },
  "property-certificate": {
    fr: {
      seo: { title: "Certificat de propriété au Maroc : informations utiles", description: "Certificat de propriété et titre foncier : informations inscrites, limites du document et vérifications à envisager." },
      lead: "Le certificat de propriété donne des informations sur un titre foncier à la date de sa délivrance. Il doit être lu avec les actes et la situation du bien.",
      intro: ["L'ANCFCC propose des services liés à la conservation foncière, notamment l'obtention de documents et le service d'information Mohafadati. Les conditions et tarifs doivent être vérifiés auprès de l'agence.", "Un certificat récent ne garantit pas, à lui seul, l'absence de difficulté : il faut examiner les actes, inscriptions et circonstances de l'opération."],
      takeaways: ["Vérifier les références et la date du certificat.", "Lire les droits et charges inscrits avec les actes.", "Examiner séparément les alertes et anomalies éventuelles."],
      sections: [
        { id: "read", title: "Lire les informations du certificat", paragraphs: ["Comparez le numéro du titre, la désignation de l'immeuble, les personnes et les droits mentionnés avec l'acte et la situation matérielle.", "Une hypothèque, une saisie ou une prénotation a son propre fondement. Les effets de chaque mention doivent être étudiés dans le dossier."] },
        { id: "mohafadati", title: "Service d'information Mohafadati", paragraphs: ["L'ANCFCC présente Mohafadati comme un service d'information sur certaines formalités relatives aux titres fonciers. Consultez ses conditions officielles pour connaître les modalités et les notifications couvertes.", "Une alerte ne remplace pas la vérification des actes ni une démarche adaptée en cas d'anomalie."] },
        { id: "anomaly", title: "Que faire devant une anomalie ?", paragraphs: ["Conservez le certificat, les notifications et les actes concernés, et rapprochez-vous de la conservation foncière ou d'un professionnel pour identifier la formalité et les options disponibles.", "Une demande de blocage, une prénotation ou une action judiciaire ne sont pas automatiques : leurs conditions et leurs effets dépendent de la situation."] },
      ],
      checklistTitle: "Pièces utiles", checklistIntro: "Les documents nécessaires dépendent de l'opération.", checklist: ["Certificat de propriété et référence du titre.", "Acte de vente ou autre document fondant les droits.", "Notifications, plans et échanges concernant l'anomalie éventuelle."],
      faqs: [{ question: "Un certificat récent garantit-il l'absence de tout risque ?", answer: "Non. Il reflète les informations délivrées à une date donnée ; les actes et la situation doivent aussi être examinés." }, { question: "Comment obtenir le certificat ou consulter les modalités de Mohafadati ?", answer: "Consultez les services officiels de l'ANCFCC ou contactez la conservation foncière compétente pour connaître les modalités et tarifs en vigueur." }],
      ctaTitle: "Une question sur un titre foncier ?", ctaText: "Présentez le certificat et les actes disponibles au cabinet.", sourcesLabel: "Sources officielles", sources: [{ label: "ANCFCC — services en ligne", url: "https://www.ancfcc.gov.ma/" }, { label: "Ministère de la Justice — dahir sur l'immatriculation foncière", url: registration }],
    },
    ar: {
      seo: { title: "شهادة الملكية العقارية بالمغرب: قراءة الوثائق", description: "شهادة الملكية والرسم العقاري: قراءة التقييدات وحدود الشهادة والخطوات عند ظهور إشكال." },
      lead: "تقدم شهادة الملكية معلومات عن الرسم العقاري بتاريخ تسليمها، وتفحص مع العقود ووضع العقار.",
      intro: ["توفر الوكالة الوطنية للمحافظة العقارية خدمات مرتبطة بالوثائق العقارية وخدمة محافظتي. ينبغي التحقق من شروط الخدمات والرسوم لدى الوكالة.", "لا تضمن الشهادة الحديثة وحدها غياب كل إشكال؛ بل يجب فحص العقود والتقييدات وظروف العملية."],
      takeaways: ["التحقق من رقم الرسم وتاريخ الشهادة.", "قراءة الحقوق والتحملات مع العقود.", "دراسة كل تنبيه أو إشكال بحسب وقائعه."],
      sections: [
        { id: "read", title: "قراءة بيانات الشهادة", paragraphs: ["تقارن مراجع الرسم ووصف العقار والأشخاص والحقوق المذكورة بالعقد ووضع العقار الفعلي.", "لكل رهن أو حجز أو تقييد احتياطي سند وآثار يجب دراستها بحسب الملف."] },
        { id: "mohafadati", title: "خدمة محافظتي", paragraphs: ["تعرض الوكالة خدمة محافظتي للإخبار ببعض الإجراءات المتعلقة بالرسوم العقارية. راجعوا شروطها الرسمية لمعرفة طريقة الاستفادة والتنبيهات المشمولة.", "لا يغني التنبيه عن فحص العقود أو اتخاذ الإجراء الملائم عند ظهور إشكال."] },
        { id: "anomaly", title: "ماذا عند اكتشاف إشكال؟", paragraphs: ["احتفظوا بالشهادة والتنبيهات والعقود، وتواصلوا مع المحافظة العقارية أو مهني مختص لتحديد الإجراء والخيارات المتاحة.", "لا يعد إيقاف المعاملة أو التقييد الاحتياطي أو رفع الدعوى أمراً تلقائياً؛ بل تختلف الشروط والآثار بحسب الوضع."] },
      ],
      checklistTitle: "الوثائق المفيدة", checklistIntro: "تختلف الوثائق المطلوبة حسب العملية.", checklist: ["شهادة الملكية ورقم الرسم.", "عقد البيع أو سند الحقوق.", "التنبيهات والتصاميم والمراسلات المتعلقة بالإشكال."],
      faqs: [{ question: "هل تضمن شهادة حديثة غياب كل خطر؟", answer: "لا، فهي تقدم البيانات بتاريخ تسليمها، ويجب فحص العقود والوضع الفعلي أيضاً." }, { question: "كيف أتحقق من شروط الشهادة أو خدمة محافظتي؟", answer: "يرجى مراجعة خدمات الوكالة الرسمية أو الاتصال بالمحافظة المختصة لمعرفة الشروط والرسوم المعمول بها." }],
      ctaTitle: "هل لديكم سؤال حول رسم عقاري؟", ctaText: "اعرضوا الشهادة والعقود المتاحة على المكتب.", sourcesLabel: "المصادر الرسمية", sources: [{ label: "الوكالة الوطنية للمحافظة العقارية — الخدمات الإلكترونية", url: "https://www.ancfcc.gov.ma/" }, { label: "وزارة العدل — ظهير التحفيظ العقاري", url: registration }],
    },
  },
  "tax-dispute": {
    fr: {},
    ar: {
      seo: { title: "المراقبة والمنازعات الضريبية بالمغرب", description: "الإشعارات والتصحيح الضريبي والطعون: الوثائق والآجال التي ينبغي دراستها بحسب المسطرة." },
      lead: "تبدأ دراسة المراقبة أو المنازعة الضريبية بتحديد طبيعة التبليغ والفترة والضريبة المعنية والآجال المطبقة.",
      intro: ["لا تنتج جميع الإشعارات والقرارات الضريبية الآثار نفسها. يجب تحديد مرحلة المسطرة والنص المعمول به بالنسبة للفترة الضريبية المعنية.", "يجب الاحتفاظ بإثبات تاريخ التوصل وربط كل مبلغ متنازع عليه بالتصريحات والعقود والوثائق المحاسبية المناسبة."],
      takeaways: ["تحديد نوع التبليغ وتاريخ التوصل.", "فحص النص والآجال بحسب الضريبة والفترة والمسطرة.", "دراسة التحصيل وطرق الطعن كل على حدة."],
      sections: [
        { id: "notice", title: "فحص الإشعار والآجال", paragraphs: ["تراجع طبيعة الوثيقة والضريبة والفترة وأسباب التصحيح والجهة التي ينبغي الرد عليها. تحفظ الوثيقة وإثبات التوصل بها.", "لا ينبغي تعميم أجل واحد على جميع الإجراءات؛ فالمدونة العامة للضرائب والنصوص المالية تتغير، ويجب تحديد القاعدة المطبقة على الملف."] },
        { id: "evidence", title: "إعداد جواب مدعم", paragraphs: ["تصنف التصريحات والعقود والفواتير والحسابات حسب الفترة والنقاط المتنازع بشأنها. وتوضح الوقائع والوثائق الداعمة لكل نقطة.", "تختلف الوثائق بين الشخص الطبيعي والمقاولة والمعاملات العقارية، ويجب فحصها في سياقها."] },
        { id: "appeal", title: "دراسة الطعون والتحصيل", paragraphs: ["تختلف طرق الطعن واللجان أو الجهات المختصة بحسب نوع المسطرة والنصوص المطبقة. ولا يفترض أن جميع الملفات تمر بالمسار نفسه.", "لا يفترض أن المطالبة توقف التحصيل تلقائياً؛ تدرس آثارها والضمانات والآجال على ضوء الوضع المحدد."] },
      ],
      faqs: [{ question: "هل يطبق أجل واحد للرد على جميع التبليغات؟", answer: "لا يفترض ذلك. يحدد الأجل وفق نوع الإجراء والنص المطبق والفترة وتاريخ التبليغ." }, { question: "هل توقف المطالبة التحصيل تلقائياً؟", answer: "لا يفترض ذلك؛ تفحص شروط وآثار المطالبة والضمانات الممكنة بحسب الملف." }],
      ctaText: "اعرضوا التبليغ وإثبات التوصل والوثائق على المكتب لدراسة الآجال والخيارات.",
    },
  },
  caveat: {
    fr: { sourcesLabel: "Sources officielles", sources: [{ label: "Ministère de la Justice — dahir sur l'immatriculation foncière, articles 85 et 86", url: registration }] },
    ar: {
      seo: { title: "التقييد الاحتياطي على الرسم العقاري بالمغرب", description: "التقييد الاحتياطي بالمغرب: السند والآثار والآجال والتشطيب وفق وضع الملف." },
      lead: "يتيح التقييد الاحتياطي إشهار حق يدعيه صاحبه على عقار محفظ بصفة مؤقتة وفق شروط القانون، ولا يثبت الملكية بمجرده.",
      intro: ["يجب تحديد سند التقييد وتاريخه والحق المطلوب حمايته، ومقارنة شهادة الملكية بالعقد أو الأمر أو الدعوى المرتبطة به.", "تختلف الآثار والآجال والإجراءات باختلاف السند والوثائق المودعة. ولا يعني التقييد تلقائياً منع كل بيع أو ثبوت الحق المدعى به."],
      takeaways: ["التقييد الاحتياطي يحفظ حقاً مدعى به مؤقتاً وفق القانون.", "يختلف نظام الآجال بحسب سند التقييد والإجراءات اللاحقة.", "يفحص التشطيب والتقييد النهائي على ضوء الوثائق وحالة النزاع."],
      checklistIntro: "تختلف الوثائق اللازمة حسب سند التقييد ووضع الملف.",
      checklist: ["شهادة الملكية ومراجع الرسم.", "العقد أو السند المتعلق بالحق المدعى به.", "الطلب أو الأمر أو الدعوى والقرارات والتبليغات المتوفرة."],
      sections: [
        { id: "role", title: "ما دور التقييد الاحتياطي؟", paragraphs: ["يمكن لمن يدعي حقاً على عقار محفظ طلب تقييد احتياطي وفق شروط ظهير التحفيظ العقاري. ويختلف هذا الإجراء عن الحجز والتعرض على مطلب التحفيظ.", "لا يكفي التقييد وحده لإثبات الملكية أو الجزم بإبطال كل تصرف لاحق؛ وتدرس آثاره بحسب سنده وظروف الملف."] },
        { id: "grounds", title: "السند والأمر والدعوى", paragraphs: ["يحدد الفصلان 85 و86 أسساً وإجراءات وآجالاً تختلف بحسب ما إذا استند التقييد إلى سند أو أمر أو مقال دعوى.", "قد تؤثر الإجراءات اللاحقة في مدة الأثر. لذلك لا يعتمد أجل واحد لجميع الملفات، بل تفحص تواريخ التقييد والدعوى والقرار." ] },
        { id: "follow-up", title: "متابعة التقييد والتشطيب", paragraphs: ["تفحص شهادة الملكية والوصولات والقرارات والدعوى عند الاقتضاء لمعرفة الوضع الحالي وسبل التقييد النهائي أو التشطيب.", "لا يفترض التشطيب الفوري أو التعويض بمجرد الطلب؛ فالأساس والإجراءات والقرار الواجب تطبيقه تتوقف على كل حالة."] },
        { id: "verifier-prenotation", title: "كيف نفحص التقييد الاحتياطي بالرسم العقاري؟", paragraphs: ["يحدد تاريخ التقييد ومرجعه وسنده، ثم يقارن بالعقد أو الأمر أو الدعوى المعنية. ولا يكفي وجود التقييد وحده للجزم بمآل النزاع.", "تفيد شهادة الملكية الحديثة والتبليغات في دراسة الوضع، مع تحديد الآثار والآجال بحسب سند التقييد ومرحلة الملف."] },
      ],
      faqs: [{ question: "كم تدوم آثار التقييد الاحتياطي؟", answer: "تختلف المدة بحسب السند والإجراءات اللاحقة، ويجب فحص الفصلين 85 و86 والوثائق والتواريخ الخاصة بالملف." }, { question: "هل يمنع التقييد كل بيع؟", answer: "لا يمكن تعميم ذلك؛ يجب فحص سنده وآثاره والحقوق والتقييدات اللاحقة." }, { question: "هل يثبت التقييد الملكية؟", answer: "لا، فهو يتعلق بحق مدعى به بصفة مؤقتة ولا يحل وحده محل التقييد النهائي أو الفصل في النزاع." }],
      ctaTitle: "هل يتعلق رسمكم بتقييد احتياطي؟", ctaText: "اعرضوا الشهادة والسند والتواريخ المتاحة لدراسة الوضع.", sourcesLabel: "المصدر الرسمي", sources: [{ label: "وزارة العدل — ظهير التحفيظ العقاري، الفصلان 85 و86", url: registration }],
    },
  },
  opposition: {
    fr: { sourcesLabel: "Sources officielles", sources: [{ label: "Ministère de la Justice — dahir sur l'immatriculation foncière", url: registration }, { label: "ANCFCC — procédure ordinaire d'immatriculation", url: "https://www.ancfcc.gov.ma/ProcedureNormale/" }] },
    ar: {
      seo: { title: "التعرض على مطلب التحفيظ العقاري بالمغرب", description: "التعرض على مطلب التحفيظ: تحديد الحق والوثائق ومرحلة المسطرة والآجال التي ينبغي فحصها." },
      lead: "يتيح التعرض، وفق شروطه، إثارة حق أو حدود متنازع بشأنها أثناء مسطرة التحفيظ.",
      intro: ["يجب تحديد مطلب التحفيظ والحق المدعى به وموقعه ووثائق إثباته. وتختلف الإجراءات بحسب مرحلة المسطرة وتاريخ العلم والوثائق المبلغة.", "لا ينبغي الخلط بين أجل إحالة الملف إلى المحكمة والآجال أو الشروط المتعلقة بوثائق المتعرض ورسومه."],
      takeaways: ["تحديد رقم المطلب وطبيعة الحق ومجاله.", "حفظ الإعلانات والاستدعاءات والوصولات وتواريخها.", "فحص الآجال والرسوم والإجراءات بحسب مرحلة الملف."],
      checklistIntro: "تختلف الوثائق اللازمة بحسب موضوع التعرض ومرحلة الملف.",
      checklist: ["رقم مطلب التحفيظ ووصل التعرض إن وجد.", "الرسوم والعقود والتصاميم المتعلقة بالحق المدعى به.", "الإعلانات والتبليغات والقرارات والإثباتات المتاحة."],
      sections: [
        { id: "object", title: "تحديد الحق موضوع التعرض", paragraphs: ["قد يتعلق التعرض بملكية أو حصة أو حدود أو حق عيني. ويجب ربط الادعاء بالقطعة موضوع المطلب والوثائق المتاحة.", "تفحص الرسوم والتصاميم وأصل الحقوق والحيازة عند الاقتضاء."] },
        { id: "process", title: "الآجال وإحالة الملف", paragraphs: ["ينظم ظهير التحفيظ آجال التعرض والإجراءات السابقة للإحالة على المحكمة. ويجب فحص التواريخ والوثائق والتبليغات، بما فيها ما يتعلق بالرسوم أو المساعدة القضائية عند الاقتضاء.", "التعرض خارج الأجل يخضع لشروط واختصاصات قانونية تختلف بحسب المرحلة؛ لا تفترض إمكان قبوله أو رفضه قبل دراسة الملف."] },
        { id: "court", title: "ما الذي تفحصه المحكمة؟", paragraphs: ["عند إحالة النزاع، تفحص المحكمة الحق الذي يدعيه المتعرض وفق النصوص والوثائق. وبعد القرار تتحدد الإجراءات اللاحقة بحسب منطوقه ووضع المسطرة.", "قد تتطلب مقارنة الحدود والرسوم عناصر تقنية أو خبرة بحسب الملف، دون افتراض نتيجتها."] },
        { id: "identifier-opposition", title: "تحديد موضوع التعرض ووثائقه", paragraphs: ["احتفظوا برقم المطلب والإعلانات والاستدعاءات والوصولات وما يثبت تاريخها.", "يمكن للمكتب دراسة الحق المدعى به والآجال دون ضمان قبول التعرض."] },
      ],
      faqs: [{ question: "هل للمتعرض دائماً ثلاثة أشهر لأداء الرسوم؟", answer: "لا ينبغي تعميم ذلك أو الخلط بين إحالة الملف والواجبات المطلوبة من المتعرض. تفحص النصوص والإنذارات وتواريخها بحسب الملف." }, { question: "هل يقبل التعرض بعد الأجل تلقائياً؟", answer: "لا. تدرس شروط التعرض خارج الأجل والجهة المختصة بحسب مرحلة المسطرة." }],
      ctaTitle: "هل لديكم تعرض على مطلب تحفيظ؟", ctaText: "اعرضوا رقم المطلب والوثائق والتبليغات على المكتب لدراسة الوضع.", sourcesLabel: "المصادر الرسمية", sources: [{ label: "وزارة العدل — ظهير التحفيظ العقاري", url: registration }, { label: "الوكالة الوطنية للمحافظة العقارية — المسطرة العادية", url: "https://www.ancfcc.gov.ma/ProcedureNormaleAr/" }],
    },
  },
  "conservatory-seizure": {
    fr: {
      seo: { title: "Saisie conservatoire immobilière au Maroc : mainlevée", description: "Saisie conservatoire sur un immeuble : décision, inscription, contestation et mainlevée à examiner selon le dossier." },
      lead: "Une saisie conservatoire peut affecter un immeuble pour préserver le recouvrement d'une créance. Sa contestation et ses effets dépendent de la décision et de la procédure applicable.",
      intro: ["La loi 58.25 relative à la procédure civile a remplacé le code de 1974. Son article 496 encadre notamment la demande de saisie conservatoire et certaines voies de contestation. Les règles transitoires peuvent affecter un dossier déjà engagé.", "Il faut distinguer la décision judiciaire, les actes de notification et, pour un immeuble immatriculé ou en cours d'immatriculation, les formalités auprès de la conservation foncière."],
      takeaways: ["Identifier la décision et sa date de notification.", "Vérifier le texte applicable, y compris les règles transitoires.", "Une demande de mainlevée n'en garantit pas l'obtention."],
      sections: [
        { id: "decision", title: "Examiner la décision de saisie", paragraphs: ["L'article 496 vise notamment une créance dont la réalité et le sérieux paraissent fondés. La décision, les pièces produites et l'identité du bien doivent être examinées ensemble.", "Les dispositions transitoires peuvent modifier l'analyse d'une mesure ou d'un délai commencés sous l'ancien droit."] },
        { id: "delais", title: "Identifier les délais selon le dossier", paragraphs: ["L'article 496 prévoit notamment un délai pour introduire l'action au fond lorsqu'elle n'a pas déjà été engagée, ainsi qu'une voie d'opposition à l'ordonnance pour la personne saisie. Les points de départ et les conditions sont définis par le texte.", "Conservez l'ordonnance et sa preuve de notification ; faites vérifier sans attendre le régime applicable et les recours disponibles."] },
        { id: "mainlevee", title: "Contestation et mainlevée", paragraphs: ["Selon les circonstances, une opposition, une demande de limitation ou une garantie peuvent être étudiées dans les conditions prévues par la loi. Leur dépôt ne signifie pas que la mainlevée est acquise.", "La décision judiciaire et la radiation de l'inscription foncière sont deux étapes à vérifier séparément."] },
      ],
      checklistTitle: "Pièces à réunir", checklistIntro: "Rassemblez les actes relatifs à la créance, au bien et à la procédure.", checklist: ["Ordonnance, actes de notification et preuves de réception.", "Titre ou certificat de propriété et références de l'inscription.", "Justificatifs de créance, de paiement ou de garantie et décisions déjà rendues."],
      faqTitle: "Questions fréquentes", faqs: [{ question: "Une saisie conservatoire entraîne-t-elle automatiquement la vente du bien ?", answer: "Non. La saisie conservatoire et la vente en exécution sont des étapes distinctes, soumises à leurs conditions propres." }, { question: "La mainlevée est-elle automatique après une contestation ?", answer: "Non. Les demandes et leurs effets dépendent du fondement, de la procédure et de la décision rendue." }],
      ctaTitle: "Une saisie affecte votre immeuble ?", ctaText: "Présentez au cabinet la décision, les notifications et les pièces du dossier.", sourcesLabel: "Sources officielles", sources: [{ label: "Ministère de la Justice — loi 58.25 sur la procédure civile, article 496 et dispositions transitoires", url: cpc }, { label: "Ministère de la Justice — dahir sur l'immatriculation foncière", url: registration }],
    },
    ar: {
      seo: { title: "الحجز التحفظي على العقار ورفعه بالمغرب", description: "الحجز التحفظي على العقار: الأمر والتبليغ والمنازعة ورفع الحجز بحسب ظروف الملف." },
      lead: "قد يؤثر الحجز التحفظي على عقار ضماناً لدين. وتدرس آثاره والمنازعة فيه وفق الأمر والمسطرة المطبقة.",
      intro: ["حل القانون 58.25 المتعلق بالمسطرة المدنية محل قانون 1974. وتنظم المادة 496 منه خصوصاً طلب الحجز التحفظي وبعض سبل الاعتراض عليه، مع مراعاة الأحكام الانتقالية للملفات السابقة.", "يجب التمييز بين الأمر القضائي وإجراءات التبليغ والتقييد لدى المحافظة العقارية بحسب وضع العقار."],
      takeaways: ["تحديد الأمر وتاريخ تبليغه.", "التحقق من النص والأحكام الانتقالية المطبقة.", "تقديم طلب رفع الحجز لا يضمن الاستجابة له."],
      sections: [
        { id: "decision", title: "فحص أمر الحجز", paragraphs: ["تتعلق المادة 496 خصوصاً بدين يرجح جديته وتحققه. وتفحص الوثائق والقرار وتحديد العقار معاً.", "قد تؤثر الأحكام الانتقالية على إجراء أو أجل بدأ في ظل القانون السابق."] },
        { id: "delais", title: "تحديد الآجال بحسب الملف", paragraphs: ["تنظم المادة 496 خصوصاً أجل رفع دعوى الموضوع إذا لم تكن قد رفعت، وحق المحجوز عليه في الاعتراض على الأمر، مع تحديد شروط وبداية كل أجل في النص.", "احتفظوا بالأمر وما يثبت تاريخ تبليغه، وافحصوا دون تأخير النص المطبق وطرق المنازعة المتاحة."] },
        { id: "mainlevee", title: "المنازعة ورفع الحجز", paragraphs: ["يمكن بحسب الحالة دراسة الاعتراض أو طلب قصر الحجز أو تقديم ضمان وفق الشروط القانونية. ولا يعني تقديم الطلب صدور قرار بالرفع.", "يجب التمييز بين الحصول على القرار القضائي وإجراء التشطيب على التقييد العقاري عند الاقتضاء."] },
      ],
      checklistTitle: "الوثائق المفيدة", checklistIntro: "اجمعوا الوثائق المتعلقة بالدين والعقار والمسطرة.", checklist: ["الأمر والتبليغات وما يثبت التوصل.", "الرسم أو شهادة الملكية ومراجع التقييد.", "وثائق الدين والأداء أو الضمان والأحكام السابقة."],
      faqTitle: "أسئلة متكررة", faqs: [{ question: "هل يؤدي الحجز التحفظي تلقائياً إلى بيع العقار؟", answer: "لا، يختلف الحجز التحفظي عن البيع في إطار التنفيذ، ولكل إجراء شروطه." }, { question: "هل يرتفع الحجز تلقائياً بمجرد تقديم الاعتراض؟", answer: "لا، تتوقف الطلبات وآثارها على الأساس والمسطرة والقرار الصادر." }],
      ctaTitle: "هل يتعلق الحجز بعقاركم؟", ctaText: "اعرضوا على المكتب الأمر والتبليغات والوثائق المتوفرة.", sourcesLabel: "المصادر الرسمية", sources: [{ label: "وزارة العدل — القانون 58.25، المادة 496 والأحكام الانتقالية", url: cpc }, { label: "وزارة العدل — ظهير التحفيظ العقاري", url: registration }],
    },
  },
  judicialAuction: {
    fr: {
      seo: { title: "Vente immobilière aux enchères judiciaires au Maroc", description: "Vente immobilière judiciaire : actes de saisie, publicité, difficultés d'exécution et documents à examiner." },
      lead: "Une vente judiciaire peut intervenir dans une procédure d'exécution ou de partage. Les droits des parties et les démarches possibles dépendent du dossier.",
      intro: ["La loi 58.25 a remplacé le Code de procédure civile de 1974. Les actes déjà accomplis, les délais commencés et les décisions antérieures peuvent relever de règles transitoires qu'il faut vérifier.", "La signification, la publicité et les actes d'exécution doivent être examinés à partir des pièces, sans supposer qu'une contestation arrête automatiquement la vente."],
      takeaways: ["Identifier la procédure, le titre et le stade de la vente.", "Conserver les notifications et leurs dates.", "Une demande de suspension ne garantit pas l'arrêt de la vente."],
      sections: [
        { id: "procedure", title: "Identifier les actes et la procédure", paragraphs: ["Une vente peut être liée à l'exécution d'un titre ou au partage d'un bien indivis. Identifiez le jugement ou le titre, le bien, les parties et les actes déjà notifiés.", "Le texte applicable et les règles transitoires doivent être vérifiés avant de déterminer les formalités et délais."] },
        { id: "contestation", title: "Difficulté d'exécution et droits d'un tiers", paragraphs: ["Une personne concernée peut souhaiter contester un acte ou faire valoir un droit sur le bien. La voie adaptée dépend de sa qualité et des circonstances.", "Il ne faut pas supposer que le dépôt d'une demande suspend l'exécution : la décision et les dispositions applicables doivent être examinées."] },
        { id: "vente", title: "Suivre la publicité et la vente", paragraphs: ["Conservez l'avis de vente, les documents de publicité et les actes reçus. Les conditions de participation et les voies de contestation doivent être vérifiées dans la procédure concernée.", "Le cabinet peut étudier les documents et les options possibles, sans promettre une suspension ou un résultat." ] },
      ],
      checklistTitle: "Documents utiles", checklistIntro: "Rassemblez les documents du bien et de la procédure.", checklist: ["Titre, jugement ou décision fondant la procédure.", "Actes de saisie, notifications et preuves de réception.", "Avis de vente, documents du bien et justificatifs de paiement éventuels."],
      faqTitle: "Questions fréquentes", faqs: [{ question: "Une demande arrête-t-elle automatiquement la vente ?", answer: "Il ne faut pas le présumer. Les effets de la demande dépendent du texte et des décisions applicables au dossier." }, { question: "Quel code s'applique à une procédure déjà commencée ?", answer: "La date des actes et les dispositions transitoires de la loi 58.25 doivent être examinées." }],
      ctaTitle: "Une vente judiciaire est annoncée ?", ctaText: "Présentez rapidement au cabinet l'avis de vente et les actes reçus.", sourcesLabel: "Source officielle", sources: [{ label: "Ministère de la Justice — loi 58.25 sur la procédure civile", url: cpc }],
    },
    ar: {
      seo: { title: "البيع القضائي للعقار بالمزاد العلني بالمغرب", description: "البيع القضائي للعقار: وثائق الحجز والإشهار وصعوبات التنفيذ والأسئلة المرتبطة بالمسطرة." },
      lead: "قد يقع البيع القضائي في إطار التنفيذ أو قسمة مال مشاع. وتختلف حقوق الأطراف والخطوات الممكنة بحسب الملف.",
      intro: ["حل القانون 58.25 محل قانون المسطرة المدنية لسنة 1974. ويجب فحص الأحكام الانتقالية بالنسبة للإجراءات والآجال والقرارات السابقة.", "تدرس التبليغات والإشهار وإجراءات التنفيذ على ضوء الوثائق، دون افتراض أن أي طلب يوقف البيع تلقائياً."],
      takeaways: ["تحديد المسطرة والسند ومرحلة البيع.", "الاحتفاظ بالتبليغات وتواريخها.", "طلب الوقف لا يضمن وقف البيع."],
      sections: [
        { id: "procedure", title: "تحديد الإجراءات والوثائق", paragraphs: ["قد يرتبط البيع بتنفيذ سند أو بقسمة عقار مشاع. يجب تحديد الحكم أو السند والعقار والأطراف والوثائق المبلغة.", "تفحص النصوص المطبقة والأحكام الانتقالية قبل تحديد الإجراءات والآجال."] },
        { id: "contestation", title: "صعوبة التنفيذ وحقوق الغير", paragraphs: ["قد يرغب المعني في منازعة إجراء أو إثبات حق على العقار. وتتوقف المسطرة المناسبة على صفته وظروف الملف.", "لا يفترض أن تقديم الطلب يوقف التنفيذ تلقائياً؛ بل يجب فحص النصوص والقرار المطبقين."] },
        { id: "vente", title: "تتبع الإشهار والبيع", paragraphs: ["احتفظوا بإعلان البيع ووثائق الإشهار والتبليغات. وتفحص شروط المشاركة وطرق المنازعة بحسب المسطرة.", "يمكن للمكتب دراسة الوثائق والخيارات دون ضمان وقف البيع أو نتيجة محددة."] },
      ],
      checklistTitle: "الوثائق المفيدة", checklistIntro: "اجمعوا وثائق العقار والمسطرة.", checklist: ["السند أو الحكم المؤسس للمسطرة.", "وثائق الحجز والتبليغات وإثبات التوصل.", "إعلان البيع ووثائق العقار وإثباتات الأداء المتاحة."],
      faqTitle: "أسئلة متكررة", faqs: [{ question: "هل يوقف تقديم الطلب البيع تلقائياً؟", answer: "لا يفترض ذلك؛ فتدرس آثار الطلب وفق النصوص والقرارات المطبقة في الملف." }, { question: "أي قانون يطبق على مسطرة بدأت سابقاً؟", answer: "تفحص تواريخ الإجراءات والأحكام الانتقالية للقانون 58.25." }],
      ctaTitle: "هل أعلن عن بيع قضائي؟", ctaText: "اعرضوا بسرعة إعلان البيع والوثائق المتوصل بها على المكتب.", sourcesLabel: "المصدر الرسمي", sources: [{ label: "وزارة العدل — القانون 58.25 المتعلق بالمسطرة المدنية", url: cpc }],
    },
  },
};

export function correctLegalGuides(base: Record<GuideKey, GuideDefinition>): Record<GuideKey, GuideDefinition> {
  const result = { ...base };
  for (const [rawKey, edit] of Object.entries(edits)) {
    if (!edit) continue;
    const key = rawKey as GuideKey;
    const guide = base[key];
    result[key] = { ...guide, authorVerified: false, updatedAt: "2026-12-21", content: { fr: { ...guide.content.fr, ...edit.fr }, ar: { ...guide.content.ar, ...edit.ar } } };
  }
  return result;
}
