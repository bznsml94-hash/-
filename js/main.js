/* Site script — loaded with `defer` from index.html (runs after Leaflet, before first interaction).
   Wrapped in a strict IIFE so nothing leaks into the global scope. */
(() => {
'use strict';
/* =====================================================================
   CLINIC CONFIG — edit these values for your clinic
   ===================================================================== */
const CLINIC = {
  // ▶ PHONE / WHATSAPP — international format, digits only (country code + number, no "+", no spaces).
  // 0668 13 46 43 is the number on the clinic's sign and Google Maps listing.
  // ONE number for both actions: calls (tel:+213...) and WhatsApp (wa.me/213...). Local 0668... -> 213 668... (drop the leading 0).
  phone: '213668134643',
  get whatsapp() { return this.phone; },
  phoneDisplay: '0668 13 46 43',
  // ▶ WHATSAPP MESSAGE — pre-filled text used by EVERY WhatsApp button on the site (both languages).
  waMessage: 'سلام عليكم لدي استفسار',
  // Map — Barika, N28 (Plus Code 99JJ+3P Barika). Buttons open the clinic's own Google Maps place card.
  maps: {
    lat: 35.38019,
    lng: 5.38181,
    zoom: 16,
    link: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('عيادة طب وجراحة العظام والمفاصل الدكتور بوهنتالة شوقي، بريكة، 99JJ+3P'),
    directions: 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('عيادة طب وجراحة العظام والمفاصل الدكتور بوهنتالة شوقي، بريكة، 99JJ+3P'),
  },
  // ▶ HOURS — Saturday–Thursday 08:00–17:00, Friday closed (Google Maps listing).
  // days: 0 = Sunday … 6 = Saturday. Times are 24h in the clinic's own time zone.
  hours: {
    tz: 'Africa/Algiers',
    open: '08:00', close: '17:00',
    days: [6, 0, 1, 2, 3, 4],
  },
  // ▶ GOOGLE RATING — copy the real values from the clinic's Google Maps card (update when they change).
  rating: { value: 3.7, count: 9 },
  // Social links — add { key: 0, href: 'https://…' } entries (labels in footer.social) when the clinic has accounts.
  social: [],
  // Legal pages — add { key: 0|1, href: 'privacy.html' } entries (labels in footer.legal) once the pages exist.
  // Empty = the footer shows no legal links (no dead "#" links).
  legal: [],
};

/* Images: local paths only (all files live in images/) */
const SRC = (v) => v;

const MEDIA = {
  /* hero highlight slider thumbnails — order matches hero.slides */
  slides: ['images/highlight-shoulder.webp', 'images/highlight-foot.webp', 'images/highlight-splint.webp'],
  member: 'images/clinic-treatment-room.webp',
  /* ▶ SERVICES — one image + icon per treatment; order matches services.items. `pos` = object-position focus. */
  services: [
    { id: 'images/service-spine.webp', icon: 'spine', pos: 'center 45%' },
    { id: 'images/service-joints.webp', icon: 'joint', pos: '55% center' },
    { id: 'images/service-fractures.webp', icon: 'cast', pos: '72% center' },
    { id: 'images/service-sports.webp', icon: 'sport', pos: '62% 55%' },
    { id: 'images/service-xray-rehab.webp', icon: 'xray', pos: '42% center' },
  ],
  /* ▶ GOOGLE REVIEWS — screenshots of the clinic's Google Maps reviews (images/reviews/); order matches testimonials.items */
  reviews: [
    { src: 'images/reviews/review-yakoub-bouhentala.webp', w: 704, h: 224 },
    { src: 'images/reviews/review-achraf-ferhati.webp', w: 704, h: 176 },
    { src: 'images/reviews/review-akram-guessoum.webp', w: 704, h: 216 },
    { src: 'images/reviews/review-ghani-ghani.webp', w: 704, h: 176 },
  ],
};

/* =====================================================================
   CONTENT — Arabic (primary) & French
   ===================================================================== */
const I18N = {
  ar: {
    meta: {
      title: 'عيادة طب وجراحة العظام والمفاصل — الدكتور بوهنتالة شوقي',
      description: 'عيادة طب وجراحة العظام والمفاصل للدكتور بوهنتالة شوقي في بريكة: آلام الظهر والرقبة، خشونة المفاصل، الكسور والجبائر، إصابات الرياضيين والتأهيل الحركي. احجز موعدك عبر واتساب.',
    },
    brand: { name: 'د. بوهنتالة شوقي', full: 'عيادة طب وجراحة العظام والمفاصل — الدكتور بوهنتالة شوقي', home: 'عيادة الدكتور بوهنتالة شوقي — الصفحة الرئيسية' },
    lang: { short: 'FR', label: 'Passer en français' },
    nav: {
      primary: 'التنقل الرئيسي', services: 'الخدمات والعلاجات', location: 'الموقع والمواعيد',
      book: 'احجز موعدك', bookAria: 'احجز موعدك عبر واتساب', open: 'فتح القائمة', close: 'إغلاق القائمة',
    },
    wa: {
      float: 'تواصل معنا عبر واتساب لحجز موعد',
      floatLabel: 'احجز عبر واتساب',
    },
    hero: {
      title: 'حركة بلا ألم',
      tagline: ['عظام سليمة،', 'ومفاصل أقوى'],
      lead: 'عيادة الدكتور بوهنتالة شوقي لطب وجراحة العظام والمفاصل في بريكة — تشخيص دقيق لآلام الظهر والمفاصل، متابعة الكسور والجبائر، وعلاج إصابات الرياضيين بخطة واضحة تعيدك إلى حركتك اليومية. احجز موعدك اليوم عبر واتساب.',
      imgAlt: 'واجهة عيادة طب وجراحة العظام والمفاصل للدكتور بوهنتالة شوقي في بريكة',
      slideGoto: 'عرض الشريحة',
      slides: [
        { brand: 'آلام الكتف', title: 'تشخيص وعلاج', cta: 'اكتشف الخدمات', alt: 'رجل يضع يده على كتفه من الألم' },
        { brand: 'القدم والكاحل', title: 'الكسور والالتواءات', cta: 'اعرف المزيد', alt: 'رسم توضيحي لعظام القدم مع موضع الألم' },
        { brand: 'الجبائر والتثبيت', title: 'متابعة الكسور', cta: 'شاهد الخدمات', alt: 'طبيب يثبّت جبيرة على معصم مريضة' },
      ],
      memberValue: '08–17',
      memberCaption: 'نستقبلكم من السبت إلى الخميس',
      memberAlt: 'غرفة الفحص داخل العيادة',
    },
    doctors: {
      eyebrow: 'طبيبكم المختص',
      title: ['تعرّف على', 'طبيبك'],
      name: 'الدكتور بوهنتالة شوقي',
      role: 'طب وجراحة العظام والمفاصل',
      desc: 'يستقبلكم الدكتور بوهنتالة شوقي في عيادته ببريكة لتشخيص وعلاج مشاكل العظام والمفاصل والعمود الفقري — من الآلام المزمنة إلى الكسور وإصابات الملاعب — مع شرح واضح للحالة وخطة علاج ومتابعة تناسبك.',
      points: [
        'فحص سريري دقيق وقراءة للأشعة والتحاليل',
        'متابعة الكسور وتركيب الجبائر وتثبيتها',
        'خطة علاج وتأهيل حركي واضحة لكل حالة',
      ],
      book: 'احجز موعدًا مع الدكتور',
      imgAlt: 'غرفة الفحص في عيادة طب وجراحة العظام والمفاصل',
      badge: 'داخل العيادة — بريكة',
    },
    services: {
      eyebrow: 'خدماتنا وعلاجاتنا',
      title: ['علاج متخصص', 'للعظام والمفاصل'],
      book: 'احجز عبر واتساب',
      items: [
        { title: 'العمود الفقري والظهر والرقبة', desc: 'تشخيص وعلاج آلام الظهر والرقبة، الانزلاق الغضروفي وعرق النسا، بخطة علاج تخفّف الألم وتعيد لك حركتك.', alt: 'رسم توضيحي للعمود الفقري مع موضع الألم' },
        { title: 'خشونة وآلام المفاصل', desc: 'علاج خشونة وآلام الركبة والورك والكتف، وتحسين مرونة المفصل لتعود إلى المشي والحركة براحة.', alt: 'مريضة تمسك ركبتها مع رسم توضيحي لمفصل الركبة' },
        { title: 'الكسور والجبائر', desc: 'تشخيص الكسور وتثبيتها بالجبائر، ومتابعة منتظمة لالتئام العظم حتى العودة الآمنة للحركة.', alt: 'ساق في جبيرة بيضاء بجانب عكاز' },
        { title: 'إصابات الرياضيين والأربطة والأوتار', desc: 'علاج التواءات وتمزقات الأربطة والأوتار وإصابات الملاعب، مع برنامج عودة تدريجية للنشاط الرياضي.', alt: 'رجل يمسك ركبته من ألم إصابة رياضية' },
        { title: 'الكشف الطبي وقراءة الأشعة والتأهيل الحركي', desc: 'كشف سريري شامل وقراءة دقيقة للأشعة والتحاليل، مع توجيهات وتمارين تأهيل حركي بعد الإصابة أو العملية.', alt: 'طبيب يراجع صورة أشعة بجانب نموذج لمفصل الركبة' },
      ],
    },
    faq: {
      eyebrow: 'لديك استفسار؟',
      title: ['الأسئلة', 'الشائعة'],
      sub: 'إجابات واضحة عن أكثر ما يسأل عنه المرضى قبل زيارتهم الأولى.',
      items: [
        { q: 'كيف أحجز موعدًا في العيادة؟',
          a: 'راسلنا عبر واتساب أو اتصل بنا على الرقم ⁦0668 13 46 43⁩، وسيقترح عليك فريق الاستقبال أقرب موعد متاح ويؤكده لك.',
          link: 'احجز الآن عبر واتساب', href: 'wa' },
        { q: 'ماذا أُحضر معي في الزيارة الأولى؟',
          a: 'أحضر صور الأشعة والتحاليل السابقة إن وُجدت (أشعة، سكانير أو رنين مغناطيسي)، وقائمة الأدوية التي تتناولها، وأي تقارير طبية تخص حالتك؛ فهذا يساعد الطبيب على تشخيص أسرع وأدق.' },
        { q: 'متى يجب أن أزور طبيب العظام؟',
          a: 'عند ألم في الظهر أو الرقبة أو المفاصل يستمر أكثر من بضعة أيام، أو تورّم وصعوبة في الحركة بعد سقوط أو إصابة، أو تنميل وألم ينزل إلى الساق أو الذراع. أما الكسر الواضح أو الألم الشديد بعد حادث فيستدعي التوجه إلى الاستعجالات فورًا.' },
        { q: 'كم تستغرق متابعة الكسر أو الجبيرة؟',
          a: 'تختلف المدة حسب نوع الكسر ومكانه وعمر المريض؛ يحدد الطبيب عند الفحص مدة التثبيت ومواعيد المراقبة بالأشعة، ثم يرشدك إلى تمارين استعادة الحركة بعد نزع الجبيرة.' },
        { q: 'أين تقع العيادة وما هي أوقات العمل؟',
          a: 'تقع العيادة في بريكة على الطريق الوطني رقم 28، ونستقبلكم من السبت إلى الخميس من 08:00 صباحًا حتى 05:00 مساءً (الجمعة مغلق). تجد الخريطة والاتجاهات في قسم الموقع أدناه.',
          link: 'عرض موقع العيادة على الخريطة', href: '#location' },
      ],
      ctaText: 'لديك سؤال آخر؟',
      ctaBtn: 'تواصل معنا عبر واتساب',
    },
    stats: {
      eyebrow: 'العيادة في سطور',
      title: ['رعاية واضحة', 'ومواعيد منتظمة'],
      items: [
        { value: 'رعاية', label: 'تشخيص ومتابعة دقيقة لكل حالة' },
        { value: '6/7', label: 'أيام استقبال أسبوعيًا (الجمعة مغلق)' },
        { value: '08:00', label: 'بداية الاستقبال — حتى 17:00' },
        { value: '3.7 ★', label: 'تقييم Google (9 مراجعات)' },
      ],
    },
    testimonials: {
      eyebrow: 'آراء المرضى',
      title: ['تقييمات مرضانا', 'على Google'],
      source: 'مراجعة على خرائط Google',
      all: 'عرض كل المراجعات على خرائط Google',
      ratingCount: '{n} مراجعات على Google Maps',
      ratingLink: 'عرض التقييمات على Google Maps',
      ratingAria: 'تقييم العيادة على Google Maps: {v} من 5 — {n} مراجعات. عرض التقييمات',
      items: [
        { alt: 'مراجعة Google من Yakoub Bouhentala: 5 نجوم — «ماشاء الله»' },
        { alt: 'مراجعة Google من Achraf Ferhati: 5 نجوم' },
        { alt: 'مراجعة Google من Akram Guessoum: 4 نجوم' },
        { alt: 'مراجعة Google من Ghani Ghani: 5 نجوم' },
      ],
    },
    footer: {
      eyebrow: 'ابدأ الآن',
      cta: ['ألم في العظام', 'أو المفاصل؟'],
      btn: 'احجز عبر واتساب',
      blurb: 'عيادة طب وجراحة العظام والمفاصل للدكتور بوهنتالة شوقي — تشخيص دقيق، علاج ومتابعة لآلام الظهر والمفاصل والكسور وإصابات الرياضيين.',
      address: 'الطريق الوطني رقم 28، بريكة',
      servicesTitle: 'الخدمات',
      services: ['العمود الفقري والظهر', 'خشونة وآلام المفاصل', 'الكسور والجبائر', 'إصابات الرياضيين', 'الأشعة والتأهيل الحركي'],
      clinicTitle: 'العيادة',
      clinic: ['طبيبكم', 'الأسئلة الشائعة', 'آراء المرضى', 'الموقع'],
      hoursTitle: 'ساعات العمل',
      hours: ['السبت – الخميس', '08:00 صباحاً – 05:00 مساءً', 'الجمعة: مغلق'],
      copyright: '© 2026 عيادة طب وجراحة العظام والمفاصل — الدكتور بوهنتالة شوقي، بريكة.',
      social: ['إنستغرام', 'فيسبوك', 'تيك توك'],
      legal: ['سياسة الخصوصية', 'الشروط والأحكام'],
      socialLabel: 'حسابات التواصل الاجتماعي',
      legalLabel: 'روابط قانونية',
    },
    location: {
      eyebrow: 'موقعنا',
      title: ['موقع العيادة', 'وسهولة الوصول'],
      sub: 'على الطريق الوطني رقم 28 في بريكة، بالقرب من مستشفى محمد بوضياف. حرّك الخريطة وكبّرها، أو افتحها مباشرة في خرائط غوغل.',
      addressLabel: 'العنوان',
      address: 'الطريق الوطني رقم 28، بريكة — بالقرب من مستشفى محمد بوضياف (⁦99JJ+3P⁩)',
      hoursLabel: 'ساعات العمل',
      hours: 'السبت – الخميس: 08:00 صباحاً – 05:00 مساءً',
      book: 'احجز موعدك عبر واتساب',
      call: 'اتصل بنا: ⁦0668 13 46 43⁩',
      btn: 'الفتح في «خرائط Google»',
      directions: 'الاتجاهات',
      openNow: 'مفتوح الآن', closedNow: 'مغلق الآن',
      closed: 'مغلق', today: 'اليوم',
      days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
      am: 'ص', pm: 'م',
      hintWheel: 'استخدم أزرار + / − أو Ctrl + التمرير للتكبير',
      hintTouch: 'اضغط على الخريطة لتحريكها، أو استخدم إصبعين للتكبير',
      hintActive: 'الخريطة نشطة — اضغط خارجها للعودة إلى التمرير',
      copy: 'نسخ العنوان',
      copied: 'تم النسخ',
      copyFail: 'تعذّر النسخ',
      mapTitle: 'خريطة تفاعلية لموقع العيادة',
      popupTitle: 'عيادة الدكتور بوهنتالة شوقي',
      popup: 'طب وجراحة العظام والمفاصل — بريكة',
      fallback: 'تعذّر تحميل الخريطة. استخدم زر «الفتح في خرائط Google».',
    },
    menu: {
      label: 'القائمة',
      links: ['الخدمات', 'الطبيب', 'الأسئلة', 'الآراء', 'الموقع'],
      book: 'احجز عبر واتساب',
    },
  },

  fr: {
    meta: {
      title: "Dr Bouhentala Chaouki — Cabinet d'Orthopédie et Traumatologie",
      description: "Cabinet d'orthopédie et de traumatologie du Dr Bouhentala Chaouki à Barika : dos et cou, arthrose, fractures et plâtres, traumatologie du sport, rééducation. Rendez-vous sur WhatsApp.",
    },
    brand: { name: 'Dr Bouhentala', full: "Cabinet d'Orthopédie et Traumatologie — Dr Bouhentala Chaouki", home: 'Dr Bouhentala — accueil' },
    lang: { short: 'عربي', label: 'التبديل إلى العربية' },
    nav: {
      primary: 'Navigation principale', services: 'Soins & traitements', location: 'Accès & horaires',
      book: 'Prendre rendez-vous', bookAria: 'Prendre rendez-vous sur WhatsApp', open: 'Ouvrir le menu', close: 'Fermer le menu',
    },
    wa: {
      float: 'Écrivez-nous sur WhatsApp pour prendre rendez-vous',
      floatLabel: 'Rendez-vous WhatsApp',
    },
    hero: {
      title: 'Bougez sans douleur',
      tagline: ['Des os solides,', 'des articulations libres'],
      lead: "Le cabinet du Dr Bouhentala Chaouki, orthopédie et traumatologie à Barika : diagnostic précis des douleurs du dos et des articulations, suivi des fractures et des plâtres, prise en charge des blessures sportives — avec un plan clair pour retrouver votre mobilité. Prenez rendez-vous dès aujourd'hui sur WhatsApp.",
      imgAlt: "Façade du cabinet d'orthopédie du Dr Bouhentala Chaouki à Barika",
      slideGoto: 'Afficher la diapositive',
      slides: [
        { brand: "Douleurs de l'épaule", title: 'Diagnostic & soins', cta: 'Voir les soins', alt: 'Homme tenant son épaule douloureuse' },
        { brand: 'Pied & cheville', title: 'Fractures & entorses', cta: 'En savoir plus', alt: 'Illustration des os du pied avec la zone douloureuse' },
        { brand: 'Attelles & plâtres', title: 'Suivi des fractures', cta: 'Voir les soins', alt: "Médecin ajustant une attelle au poignet d'une patiente" },
      ],
      memberValue: '08–17',
      memberCaption: 'Du samedi au jeudi',
      memberAlt: "Salle d'examen du cabinet",
    },
    doctors: {
      eyebrow: 'Votre spécialiste',
      title: ['Rencontrez', 'votre médecin'],
      name: 'Dr Bouhentala Chaouki',
      role: 'Orthopédie & traumatologie',
      desc: "Le Dr Bouhentala Chaouki vous reçoit à son cabinet de Barika pour diagnostiquer et traiter les problèmes des os, des articulations et de la colonne — des douleurs chroniques aux fractures et blessures sportives — avec des explications claires et un plan de soins adapté.",
      points: [
        'Examen clinique précis et lecture des radiographies et analyses',
        'Suivi des fractures, pose et contrôle des plâtres et attelles',
        'Plan de traitement et de rééducation clair pour chaque cas',
      ],
      book: 'Prendre rendez-vous avec le médecin',
      imgAlt: "Salle d'examen du cabinet d'orthopédie",
      badge: 'Au cabinet — Barika',
    },
    services: {
      eyebrow: 'Nos soins',
      title: ['Nos soins', 'orthopédiques'],
      book: 'Réserver sur WhatsApp',
      items: [
        { title: 'Colonne, dos & cou', desc: 'Diagnostic et traitement des douleurs du dos et du cou, hernie discale et sciatique, avec un plan qui soulage et rend la mobilité.', alt: 'Illustration de la colonne vertébrale avec la zone douloureuse' },
        { title: 'Arthrose & douleurs articulaires', desc: "Prise en charge de l'arthrose et des douleurs du genou, de la hanche et de l'épaule pour marcher et bouger plus librement.", alt: 'Patiente tenant son genou, illustration de l’articulation' },
        { title: 'Fractures & plâtres', desc: "Diagnostic et immobilisation des fractures, suivi régulier de la consolidation jusqu'à une reprise sûre.", alt: 'Jambe plâtrée à côté d’une béquille' },
        { title: 'Traumatologie du sport', desc: 'Entorses, lésions des ligaments et des tendons, blessures de terrain — avec un retour progressif à l’activité.', alt: 'Homme tenant son genou après une blessure sportive' },
        { title: 'Consultation, radiologie & rééducation', desc: 'Examen clinique complet, lecture précise des radiographies et analyses, conseils et exercices de rééducation.', alt: 'Médecin examinant une radiographie près d’un modèle de genou' },
      ],
    },
    faq: {
      eyebrow: 'Une question ?',
      title: ['Questions', 'fréquentes'],
      sub: 'Des réponses claires aux questions les plus posées avant une première visite.',
      items: [
        { q: 'Comment prendre rendez-vous ?',
          a: "Écrivez-nous sur WhatsApp ou appelez le 0668 13 46 43 : l'accueil vous propose le premier créneau disponible et vous le confirme.",
          link: 'Réserver sur WhatsApp', href: 'wa' },
        { q: 'Que dois-je apporter à la première consultation ?',
          a: 'Vos radiographies et analyses antérieures (radio, scanner ou IRM), la liste de vos médicaments et tout compte rendu médical lié à votre problème : cela aide le médecin à poser un diagnostic plus rapide et plus précis.' },
        { q: 'Quand consulter un orthopédiste ?',
          a: "En cas de douleur du dos, du cou ou d'une articulation qui dure plus de quelques jours, de gonflement ou de difficulté à bouger après une chute, ou d'engourdissement descendant dans la jambe ou le bras. Une fracture évidente ou une douleur intense après un accident relève des urgences sans attendre." },
        { q: 'Combien de temps dure le suivi d’une fracture ?',
          a: "Cela dépend du type de fracture, de sa localisation et de l'âge du patient. À l'examen, le médecin fixe la durée d'immobilisation et les contrôles radiologiques, puis vous guide pour récupérer la mobilité après le retrait du plâtre." },
        { q: 'Où se trouve le cabinet et quels sont les horaires ?',
          a: 'Le cabinet se trouve à Barika, sur la RN28. Nous vous recevons du samedi au jeudi de 8h00 à 17h00 (vendredi fermé). Carte et itinéraire dans la section ci-dessous.',
          link: 'Voir le cabinet sur la carte', href: '#location' },
      ],
      ctaText: 'Une autre question ?',
      ctaBtn: 'Écrivez-nous sur WhatsApp',
    },
    stats: {
      eyebrow: 'Le cabinet en bref',
      title: ['Des soins clairs,', 'des horaires réguliers'],
      items: [
        { value: 'Soins', label: 'Diagnostic et suivi précis de chaque cas' },
        { value: '6/7', label: "Jours d'ouverture (vendredi fermé)" },
        { value: '8h00', label: "Ouverture le matin — jusqu'à 17h00" },
        { value: '3.7 ★', label: 'Note Google (9 avis)' },
      ],
    },
    testimonials: {
      eyebrow: 'Avis des patients',
      title: ['Avis de nos', 'patients sur Google'],
      source: 'Avis sur Google Maps',
      all: 'Voir tous les avis sur Google Maps',
      ratingCount: '({n} avis sur Google Maps)',
      ratingLink: 'Voir les avis sur Google Maps',
      ratingAria: 'Note du cabinet sur Google Maps : {v} sur 5 — {n} avis. Voir les avis',
      items: [
        { alt: 'Avis Google de Yakoub Bouhentala : 5 étoiles — « ماشاء الله »' },
        { alt: 'Avis Google d’Achraf Ferhati : 5 étoiles' },
        { alt: 'Avis Google d’Akram Guessoum : 4 étoiles' },
        { alt: 'Avis Google de Ghani Ghani : 5 étoiles' },
      ],
    },
    footer: {
      eyebrow: 'Commencer',
      cta: ['Mal aux os', 'ou aux articulations ?'],
      btn: 'Réserver sur WhatsApp',
      blurb: "Cabinet d'orthopédie et traumatologie du Dr Bouhentala Chaouki — diagnostic précis, traitement et suivi du dos, des articulations, des fractures et des blessures sportives.",
      address: 'RN28, Barika',
      servicesTitle: 'Soins',
      services: ['Colonne & dos', 'Arthrose & articulations', 'Fractures & plâtres', 'Traumatologie du sport', 'Radiologie & rééducation'],
      clinicTitle: 'Cabinet',
      clinic: ['Votre médecin', 'FAQ', 'Avis des patients', 'Accès'],
      hoursTitle: 'Horaires',
      hours: ['Samedi – jeudi', '8h00 – 17h00', 'Vendredi : fermé'],
      copyright: "© 2026 Cabinet d'Orthopédie et Traumatologie — Dr Bouhentala Chaouki, Barika.",
      social: ['Instagram', 'Facebook', 'TikTok'],
      legal: ['Confidentialité', 'Mentions légales'],
      socialLabel: 'Réseaux sociaux',
      legalLabel: 'Liens légaux',
    },
    location: {
      eyebrow: 'Accès',
      title: ['Où nous', 'trouver'],
      sub: "Sur la RN28 à Barika, près de l'hôpital Mohamed Boudiaf. Déplacez et zoomez la carte, ou ouvrez-la directement dans Google Maps.",
      addressLabel: 'Adresse',
      address: "RN28, Barika — près de l'hôpital Mohamed Boudiaf (99JJ+3P)",
      hoursLabel: 'Horaires',
      hours: 'Samedi – jeudi : 8h00 – 17h00',
      book: 'Réserver sur WhatsApp',
      call: 'Appeler : 0668 13 46 43',
      btn: 'Ouvrir dans Google Maps',
      directions: 'Itinéraire',
      openNow: 'Ouvert', closedNow: 'Fermé',
      closed: 'Fermé', today: 'Aujourd’hui',
      days: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
      am: '', pm: '',
      hintWheel: 'Utilisez + / − ou Ctrl + molette pour zoomer',
      hintTouch: 'Touchez la carte pour la déplacer, ou zoomez à deux doigts',
      hintActive: 'Carte active — touchez à l’extérieur pour défiler',
      copy: 'Copier l’adresse',
      copied: 'Copiée',
      copyFail: 'Copie impossible',
      mapTitle: 'Carte interactive du cabinet',
      popupTitle: 'Cabinet du Dr Bouhentala Chaouki',
      popup: 'Orthopédie & traumatologie — Barika',
      fallback: 'La carte n’a pas pu se charger. Utilisez « Ouvrir dans Google Maps ».',
    },
    menu: {
      label: 'Menu',
      links: ['Soins', 'Médecin', 'FAQ', 'Avis', 'Accès'],
      book: 'Réserver sur WhatsApp',
    },
  },
};

/* =====================================================================
   ENGINE
   ===================================================================== */
window.__booted = true;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, p) => a + (b - a) * p;
const html = document.documentElement;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = { expo: 'cubic-bezier(.16,1,.3,1)', quart: 'cubic-bezier(.25,1,.5,1)', ioCubic: 'cubic-bezier(.65,0,.35,1)' };
let LANG = window.__LANG === 'fr' ? 'fr' : 'ar';
const t = (path) => {
  const v = path.split('.').reduce((o, k) => (o == null ? o : o[k]), I18N[LANG]);
  return v == null ? '' : v;
};
const isRTL = () => html.dir === 'rtl';
const pad2 = (n) => String(n).padStart(2, '0');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- adaptive rem (scale up above 1920) ---------- */
const FONT_BASE = 16, BASE_W = 1920, COEF = 0.6666;
function fitRem() {
  const reduction = ((BASE_W - innerWidth) / BASE_W) * 100 * COEF;
  const size = FONT_BASE - (FONT_BASE * reduction) / 100;
  if (size > FONT_BASE) html.style.fontSize = size + 'px';
  else html.style.removeProperty('font-size');
}
fitRem();
addEventListener('resize', fitRem);

/* ---------- WhatsApp links ---------- */
/* every CTA (hero, doctors, services, results, FAQ, location, footer, menu, floating button) uses the same
   number + pre-filled message; `spec` (e.g. "doctor:0") is kept on the elements for future per-button messages */
function waHref() {
  return `https://wa.me/${CLINIC.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(CLINIC.waMessage)}`;
}
/* phone calls - same number as WhatsApp */
const telHref = () => `tel:+${CLINIC.phone.replace(/\D/g, '')}`;
/* guarantee every WhatsApp link opens in a new tab safely */
const waSafe = (el) => { el.target = '_blank'; el.rel = 'noopener noreferrer'; };

/* ---------- Spring (react-spring tension/friction model, 1ms sub-steps) ---------- */
const active = new Set();
class Spring {
  constructor(from, cfg, apply) {
    this.cur = { ...from }; this.tgt = { ...from }; this.vel = {};
    for (const k in from) this.vel[k] = 0;
    this.cfg = cfg; this.apply = apply; this.timer = 0; this.onRest = null;
    apply(this.cur);
  }
  to(target, o = {}) {
    clearTimeout(this.timer);
    const go = () => {
      if (o.config) this.cfg = o.config;
      for (const k in target) {
        if (!(k in this.cur)) { this.cur[k] = target[k]; this.vel[k] = 0; }
        this.tgt[k] = target[k];
      }
      this.onRest = o.onRest || null;
      if (RM) { const cb = this.onRest; this.onRest = null; this.set(this.tgt); cb && cb(); return; }
      active.add(this);
    };
    if (o.delay > 0 && !RM) this.timer = setTimeout(go, o.delay); else go();
    return this;
  }
  set(vals) {
    clearTimeout(this.timer);
    for (const k in vals) { this.cur[k] = vals[k]; this.tgt[k] = vals[k]; this.vel[k] = 0; }
    active.delete(this); this.apply(this.cur);
    return this;
  }
  step(dt) {
    const { tension, friction } = this.cfg;
    const n = Math.max(1, Math.round(dt));
    let moving = false;
    for (const k in this.tgt) {
      let x = this.cur[k], v = this.vel[k] || 0;
      const to = this.tgt[k];
      if (x === to && v === 0) continue;
      const prec = k === 'opacity' || k === 'scale' ? 5e-4 : 1e-2;
      for (let i = 0; i < n; i++) { v += -tension * 1e-6 * (x - to) - friction * 1e-3 * v; x += v; }
      if (Math.abs(x - to) < prec && Math.abs(v) < prec / 10) { x = to; v = 0; } else moving = true;
      this.cur[k] = x; this.vel[k] = v;
    }
    this.apply(this.cur);
    if (!moving) { active.delete(this); const cb = this.onRest; this.onRest = null; cb && cb(); }
  }
}
/* transform/opacity applier. mirror=true flips x in RTL */
const tf = (el, mirror = false) => (v) => {
  if (v.opacity !== undefined) el.style.opacity = clamp(v.opacity, 0, 1);
  const x = (v.x || 0) * (mirror && isRTL() ? -1 : 1);
  el.style.transform = `translate3d(${x}px,${v.y || 0}px,0)` +
    (v.scale !== undefined ? ` scale(${v.scale})` : '') +
    (v.rotate ? ` rotate(${v.rotate}deg)` : '');
};

/* ---------- Scroll-progress parallax ---------- */
const parallax = [];
const addParallax = (section, fn) => parallax.push({ section, fn });
function updateParallax() {
  const vh = innerHeight;
  for (const p of parallax) {
    const r = p.section.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) continue;
    p.fn(clamp((vh - r.top) / (vh + r.height), 0, 1));
  }
}

/* ---------- Lenis + rAF loop ---------- */
let lenis = null;
let lockCount = 0;
import('lenis')
  .then((m) => {
    const Lenis = m.default || m.Lenis;
    lenis = new Lenis({ smoothWheel: true });
    if (lockCount > 0) lenis.stop();
  })
  .catch((e) => console.warn('Lenis unavailable — native scrolling', e));

let last = performance.now();
function raf(time) {
  const dt = clamp(time - last, 0, 64); last = time;
  if (lenis) lenis.raf(time);
  for (const s of active) s.step(dt);
  updateParallax();
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

function lockScroll() {
  if (lockCount++ === 0) {
    lenis && lenis.stop();
    html.style.position = 'relative'; html.style.overflow = 'hidden'; html.style.height = '100%';
  }
}
function unlockScroll() {
  if (lockCount > 0 && --lockCount === 0) {
    lenis && lenis.start();
    ['position', 'overflow', 'height'].forEach((p) => html.style.removeProperty(p));
  }
}
function scrollToTarget(target) {
  if (lenis) lenis.scrollTo(target, { duration: 1.4 });
  else if (target === 0) window.scrollTo({ top: 0, behavior: 'smooth' });
  else target.scrollIntoView({ behavior: 'smooth' });
}

/* ---------- In-view (once) ---------- */
const ioMap = new Map();
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const fns = ioMap.get(e.target); ioMap.delete(e.target); io.unobserve(e.target);
    fns && fns.forEach((f) => f());
  }
}, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
function onView(el, fn) {
  if (!ioMap.has(el)) { ioMap.set(el, []); io.observe(el); }
  ioMap.get(el).push(fn);
}

/* ---------- Loader gate ---------- */
let ready = false;
const readyQ = [];
const whenReady = (fn) => (ready ? fn() : readyQ.push(fn));

/* ---------- Text reveal ("TextEngine" / "StackedLines") ---------- */
const reveals = new Map();
class Reveal {
  constructor(el, o) {
    this.el = el; this.mode = o.mode || 'words'; this.stagger = o.stagger || 0; this.delay = o.delay || 0;
    this.duration = o.duration || 950; this.ease = o.ease || EASE.expo; this.played = false;
    reveals.set(el, this);
  }
  setText(text) {
    const el = this.el;
    el.classList.add('no-trans'); el.classList.remove('is-in');
    el.textContent = '';
    const parts = this.mode === 'lines' ? [].concat(text) : String(text).split(/\s+/).filter(Boolean);
    parts.forEach((p, i) => {
      const inner = document.createElement('span');
      inner.className = this.mode === 'fade' ? 'sp-fade' : 'sp-in';
      inner.textContent = p;
      const d = this.delay + i * this.stagger;
      inner.style.transition = `transform ${this.duration}ms ${this.ease} ${d}ms, opacity ${this.duration}ms ${this.ease} ${d}ms`;
      if (this.mode === 'fade') el.appendChild(inner);
      else {
        const clip = document.createElement('span');
        clip.className = this.mode === 'lines' ? 'sp-line' : 'sp-clip';
        clip.appendChild(inner); el.appendChild(clip);
      }
      if (this.mode !== 'lines' && i < parts.length - 1) el.appendChild(document.createTextNode(' '));
    });
    void el.offsetWidth;
    el.classList.remove('no-trans');
    if (this.played) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-in')));
  }
  play() {
    this.played = true;
    requestAnimationFrame(() => this.el.classList.add('is-in'));
  }
}

/* ---------- Hover spring (disabled ≤768px & touch) ---------- */
function hoverSpring(trigger, from, to, cfg, apply) {
  const sp = new Spring(from, cfg, apply);
  const on = (e) => { if ((e && e.pointerType === 'touch') || innerWidth <= 768) return; sp.to(to); };
  const off = () => sp.to(from);
  trigger.addEventListener('pointerenter', on);
  trigger.addEventListener('pointerleave', off);
  trigger.addEventListener('focusin', () => { if (trigger.matches(':focus-visible, :focus-within')) on(); });
  trigger.addEventListener('focusout', off);
  return sp;
}

/* ---------- Carousel dots ---------- */
function renderDots(el, n, activeIdx, onPick, labelKey) {
  if (el.children.length !== n) {
    el.innerHTML = '';
    for (let i = 0; i < n; i++) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'dot'; b.innerHTML = '<i></i>';
      b.addEventListener('click', () => onPick(i));
      el.appendChild(b);
    }
  }
  [...el.children].forEach((b, i) => {
    b.setAttribute('aria-label', `${t(labelKey)} ${i + 1}`);
    if (i === activeIdx) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
  });
}

/* =====================================================================
   RENDER REPEATED CONTENT
   ===================================================================== */
const langHooks = [];

function renderStatic() {
  /* member + facilities icon */
  $('#memberImg').src = SRC(MEDIA.member, 200, 267);

  /* doctor highlights */
  $('#docPoints').innerHTML = I18N.ar.doctors.points.map((_, i) => `
    <li><span aria-hidden="true"><svg><use href="#i-check"/></svg></span><span data-i18n="doctors.points.${i}"></span></li>`).join('');

  /* services */
  $('#svcGrid').innerHTML = MEDIA.services.map((s, i) => `
    <li data-iv="y:26" data-iv-delay="${i * 90}" data-iv-cfg="190,26">
      <a class="svc-card" data-wa="service:${i}" target="_blank" rel="noopener noreferrer">
        <div class="svc-media">
          <img src="${SRC(s.id, 720, 450)}"${s.pos ? ` style="object-position:${s.pos}"` : ''} alt="" loading="lazy" decoding="async" data-i18n-attr="alt:services.items.${i}.alt" />
          <span class="svc-icon" aria-hidden="true"><svg><use href="#i-${s.icon}"/></svg></span>
          <span class="svc-num" dir="ltr">${pad2(i + 1)}</span>
        </div>
        <div class="svc-body">
          <h3 data-i18n="services.items.${i}.title"></h3>
          <p data-i18n="services.items.${i}.desc"></p>
          <div class="svc-foot">
            <span class="svc-cta"><svg aria-hidden="true"><use href="#i-wa"/></svg><span data-i18n="services.book"></span></span>
            <span class="arrow-circle" aria-hidden="true"><span class="ac-in"><svg class="dir-flip"><use href="#i-arrow"/></svg></span></span>
          </div>
        </div>
      </a>
    </li>`).join('');

  /* FAQ accordion */
  $('#faqList').innerHTML = I18N.ar.faq.items.map((it, i) => {
    const link = it.href === 'wa'
      ? `<a class="faq-link" data-wa="" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true"><use href="#i-wa"/></svg><span data-i18n="faq.items.${i}.link"></span></a>`
      : it.href
        ? `<a class="faq-link" href="${it.href}"><svg aria-hidden="true"><use href="#i-pin"/></svg><span data-i18n="faq.items.${i}.link"></span></a>`
        : '';
    return `
    <div class="faq-item${i === 0 ? ' is-open' : ''}" data-iv="y:20" data-iv-delay="${i * 70}" data-iv-cfg="200,26">
      <h3>
        <button class="faq-q" type="button" id="faq-q${i}" aria-expanded="${i === 0}" aria-controls="faq-a${i}">
          <span data-i18n="faq.items.${i}.q"></span><i class="faq-ico" aria-hidden="true"></i>
        </button>
      </h3>
      <div class="faq-a" id="faq-a${i}" role="region" aria-labelledby="faq-q${i}"${i === 0 ? '' : ' inert'}>
        <div class="faq-a-in"><div><p data-i18n="faq.items.${i}.a"></p>${link}</div></div>
      </div>
    </div>`;
  }).join('');

  /* stats */
  $('#statsList').innerHTML = I18N.fr.stats.items.map((_, i) => `
    <div class="stat" data-iv="y:30" data-iv-delay="${i * 110}" data-iv-cfg="180,24">
      <dt class="sr-only" data-i18n="stats.items.${i}.label"></dt>
      <dd><span class="stat-v"><bdi dir="ltr" data-i18n="stats.items.${i}.value"></bdi></span><span class="stat-l" aria-hidden="true" data-i18n="stats.items.${i}.label"></span></dd>
    </div>`).join('');

  /* testimonials marquee — Google Maps review screenshots (two identical groups for a seamless loop) */
  const group = (hidden) => `<ul class="mq-group"${hidden ? ' aria-hidden="true"' : ''}>` +
    MEDIA.reviews.map((r, i) => `
      <li class="mq-item"><figure class="t-card t-card--shot">
        <div class="t-shot"><img src="${r.src}" width="${r.w}" height="${r.h}" alt="" loading="lazy" decoding="async" draggable="false" data-i18n-attr="alt:testimonials.items.${i}.alt" /></div>
        <figcaption><svg aria-hidden="true"><use href="#i-pin"/></svg><span data-i18n="testimonials.source"></span></figcaption>
      </figure></li>`).join('') + '</ul>';
  $('#mqTrack').innerHTML = group(false) + group(true);

  /* footer lists */
  const svcAnchors = MEDIA.services.map(() => '#services');
  $('#fServices').innerHTML = svcAnchors.map((h, i) => `<li><a href="${h}" data-i18n="footer.services.${i}"></a></li>`).join('');
  const clinicAnchors = ['#doctors', '#faq', '#testimonials', '#location'];
  $('#fClinic').innerHTML = clinicAnchors.map((h, i) => `<li><a href="${h}" data-i18n="footer.clinic.${i}"></a></li>`).join('');
  $('#fHours').innerHTML = I18N.fr.footer.hours.map((_, i) => `<li data-i18n="footer.hours.${i}"></li>`).join('');

  /* location: Google Maps + directions links (map itself is built in initLocation) */
  $('#locMapsBtn').href = CLINIC.maps.link;
  $('#reviewsLink').href = CLINIC.maps.link;
  $('#gRating').href = CLINIC.maps.link;
  $('#gRatingValue').textContent = CLINIC.rating.value.toFixed(1);
  $('#gRatingFill').style.width = (CLINIC.rating.value / 5 * 100).toFixed(1) + '%';
  $('#locDirBtn').href = CLINIC.maps.directions;
  const social = CLINIC.social.map((s) => `<li><a href="${esc(s.href)}" target="${s.href === '#' ? '_self' : '_blank'}" rel="noopener noreferrer" data-i18n="footer.social.${s.key}"></a></li>`).join('');
  $('#fSocial').innerHTML = social;
  $('#menuSocial').innerHTML = social;
  $('#fSocial').closest('nav').hidden = !social;
  $('#menuSocial').closest('nav').hidden = !social;
  $('#fLegal').innerHTML = CLINIC.legal.map((l) => `<li><a href="${esc(l.href)}" data-i18n="footer.legal.${l.key}"></a></li>`).join('');
  $('#fLegal').closest('nav').hidden = !CLINIC.legal.length;
  const fPhone = $('#fPhone'); fPhone.href = telHref();
  $$('.tel-num').forEach((el) => { el.textContent = CLINIC.phoneDisplay; }); fPhone.textContent = CLINIC.phoneDisplay;

  /* menu links */
  const menuAnchors = ['#services', '#doctors', '#faq', '#testimonials', '#location'];
  $('#menuNav').innerHTML = menuAnchors.map((h, i) => `<a class="menu-link" href="${h}" data-i18n="menu.links.${i}"></a>`).join('');
}

/* =====================================================================
   LANGUAGE
   ===================================================================== */
function applyLang(lang) {
  LANG = lang;
  html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('meta.title');
  const md = $('meta[name="description"]'); if (md) md.setAttribute('content', t('meta.description'));
  $$('[data-i18n]').forEach((el) => {
    const v = t(el.dataset.i18n);
    const r = reveals.get(el);
    if (r) r.setText(v); else el.textContent = Array.isArray(v) ? v.join(' ') : v;
  });
  $$('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [a, k] = pair.split(':');
      if (a && k) el.setAttribute(a.trim(), t(k.trim()));
    });
  });
  $$('[data-wa]').forEach((el) => { el.href = waHref(el.dataset.wa); waSafe(el); });
  $$('[data-tel]').forEach((el) => { el.href = telHref(); });
  const fill = (k) => t(k).replace('{n}', CLINIC.rating.count).replace('{v}', CLINIC.rating.value.toFixed(1));
  $('#gRatingCount').textContent = fill('testimonials.ratingCount');
  $('#gRating').setAttribute('aria-label', fill('testimonials.ratingAria'));
  langHooks.forEach((fn) => fn());
  try { localStorage.setItem('bouhentala-lang', lang); } catch (e) {}
}
function switchLang() {
  const next = LANG === 'ar' ? 'fr' : 'ar';
  if (RM) { applyLang(next); return; }
  document.body.classList.add('lang-swap');
  setTimeout(() => {
    applyLang(next);
    requestAnimationFrame(() => document.body.classList.remove('lang-swap'));
  }, 200);
}

/* =====================================================================
   COMPONENTS
   ===================================================================== */
function initSplits() {
  $$('[data-split]').forEach((el) => {
    const d = el.dataset;
    const r = new Reveal(el, {
      mode: d.split,
      stagger: d.stagger != null ? +d.stagger : d.split === 'lines' ? 120 : 0,
      delay: +(d.delay || 0),
      duration: +(d.duration || 950),
      ease: EASE[d.ease || 'expo'],
    });
    if (d.trigger === 'ready') whenReady(() => r.play());
    else if (d.trigger !== 'manual') onView(el, () => r.play());
  });
}

function parseIv(s) {
  const o = {};
  String(s || '').split(',').forEach((p) => { const [k, v] = p.split(':'); if (k && v != null) o[k.trim()] = parseFloat(v); });
  return o;
}
function initInview() {
  $$('[data-iv]').forEach((el) => {
    if (el._iv) return;
    const from = { opacity: 0, ...parseIv(el.dataset.iv) };
    const to = {};
    for (const k in from) to[k] = k === 'opacity' || k === 'scale' ? 1 : 0;
    const [tension, friction] = (el.dataset.ivCfg || '170,26').split(',').map(Number);
    const sp = new Spring(from, { tension, friction }, tf(el));
    el._iv = sp;
    const play = () => sp.to(to, { delay: +(el.dataset.ivDelay || 0) });
    if ('ivGate' in el.dataset) whenReady(play); else onView(el, play);
  });
}

function initHovers() {
  /* pill arrows nudge */
  $$('.pill').forEach((p) => {
    const a = p.querySelector('.pill-arrow');
    if (a) hoverSpring(p, { x: 0 }, { x: 5 }, { tension: 320, friction: 20 }, tf(a, true));
  });
  /* carousel arrow buttons scale */
  $$('.arrow-btn').forEach((b) => {
    const a = b.querySelector('.ab-in');
    hoverSpring(b, { scale: 1 }, { scale: 1.15 }, { tension: 320, friction: 18 }, tf(a));
  });
  /* close (X) rotates */
  $$('.close-btn').forEach((b) => {
    const x = b.querySelector('.x-rot');
    hoverSpring(b, { rotate: 0 }, { rotate: 90 }, { tension: 300, friction: 18 }, tf(x));
  });
  /* service cards: arrow nudges + image zoom */
  $$('.svc-card').forEach((c) => {
    const ac = c.querySelector('.ac-in');
    hoverSpring(c, { x: 0, opacity: 0.55 }, { x: 8, opacity: 1 }, { tension: 300, friction: 20 }, tf(ac, true));
    const img = c.querySelector('.svc-media img');
    hoverSpring(c, { scale: 1 }, { scale: 1.05 }, { tension: 300, friction: 22 }, tf(img));
  });
  /* testimonial lift */
  $$('.t-card').forEach((card) => hoverSpring(card, { y: 0 }, { y: -8 }, { tension: 300, friction: 22 }, tf(card)));
}

/* ---------- Hero title: 12.5vw, shrunk only if the phrase would overflow ---------- */
function fitHeroTitle() {
  const h = $('#hero-title');
  h.style.fontSize = '';
  const avail = h.clientWidth, need = h.scrollWidth;
  if (need > avail + 1) {
    const fs = parseFloat(getComputedStyle(h).fontSize);
    h.style.fontSize = ((fs * avail / need) * 0.985 / innerWidth) * 100 + 'vw';
  }
}

/* ---------- Retry an image once on a dropped connection ---------- */
document.addEventListener('error', (e) => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement) || img.dataset.retried || !img.src.startsWith('https://')) return;
  img.dataset.retried = '1';
  setTimeout(() => { img.src = img.src + (img.src.includes('?') ? '&' : '?') + 'retry=1'; }, 700);
}, true);

/* ---------- Hero parallax ---------- */
function initHeroParallax() {
  const sec = $('.hero'), plate = $('#heroPlate');
  addParallax(sec, (p) => { plate.style.transform = `translate3d(0,${(12 * p).toFixed(3)}%,0)`; });
}

/* ---------- Hero treatment-highlight slider (auto) ---------- */
function initCollection() {
  const stage = $('#csStage'), dots = $('#csDots');
  const n = MEDIA.slides.length;
  let idx = 0, cur = null, timer = 0;
  const CFG = { tension: 210, friction: 24 };
  const fill = (card, i) => {
    const s = t(`hero.slides.${i}`);
    card.innerHTML = `
      <img src="${SRC(MEDIA.slides[i], 160, 160)}" alt="${esc(s.alt)}" decoding="async" />
      <div>
        <p class="cs-brand">${esc(s.brand)}</p>
        <p class="cs-title">${esc(s.title)}</p>
        <a class="cs-cta" href="#services">${esc(s.cta)} <span aria-hidden="true">${isRTL() ? '←' : '→'}</span></a>
      </div>`;
  };
  const show = (i, animate) => {
    const old = cur;
    cur = document.createElement('div');
    cur.className = 'cs-card glass';
    fill(cur, i);
    stage.appendChild(cur);
    if (animate && old) {
      new Spring({ opacity: 0, y: 16, scale: 0.96 }, CFG, tf(cur)).to({ opacity: 1, y: 0, scale: 1 });
      old.style.pointerEvents = 'none'; old.setAttribute('aria-hidden', 'true');
      new Spring({ opacity: 1, y: 0, scale: 1 }, CFG, tf(old)).to({ opacity: 0, y: 16, scale: 0.96 }, { onRest: () => old.remove() });
    } else if (old) old.remove();
    idx = i;
    renderDots(dots, n, idx, go, 'hero.slideGoto');
  };
  const restart = () => {
    clearInterval(timer);
    timer = setInterval(() => { if (!document.hidden) show((idx + 1) % n, true); }, 3800);
  };
  function go(i) { if (i !== idx) show(i, true); if (ready) restart(); }
  show(0, false);
  whenReady(() => setTimeout(restart, 650));
  langHooks.push(() => { fill(cur, idx); renderDots(dots, n, idx, go, 'hero.slideGoto'); });
}

/* ---------- Fullscreen menu ---------- */
let menuOpen = false;
let closeMenu = () => {};
function initMenu() {
  const menu = $('#menu'), bd = $('#menuBd'), panel = $('#menuPanel'), burger = $('#burger'), closeBtn = $('#menuClose');
  const links = $$('.menu-link', menu);
  const bdS = new Spring({ opacity: 0 }, { tension: 260, friction: 30 }, (v) => { bd.style.opacity = v.opacity; });
  const panelS = new Spring({ opacity: 0, y: -24 }, { tension: 220, friction: 28 }, tf(panel));
  const linkS = links.map((l) => new Spring({ opacity: 0, y: 28 }, { tension: 200, friction: 26 }, tf(l)));
  const open = () => {
    if (menuOpen) return;
    menuOpen = true;
    menu.classList.remove('is-closing'); menu.classList.add('is-open');
    menu.inert = false; menu.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    lockScroll();
    bdS.to({ opacity: 1 });
    panelS.to({ opacity: 1, y: 0 });
    linkS.forEach((s, i) => { s.set({ opacity: 0, y: 28 }); s.to({ opacity: 1, y: 0 }, { delay: 120 + i * 70 }); });
    setTimeout(() => closeBtn.focus({ preventScroll: true }), 60);
  };
  closeMenu = (restoreFocus = true) => {
    if (!menuOpen) return;
    menuOpen = false;
    menu.classList.remove('is-open'); menu.classList.add('is-closing');
    menu.inert = true; menu.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    unlockScroll();
    bdS.to({ opacity: 0 });
    linkS.forEach((s) => s.to({ opacity: 0, y: 28 }));
    panelS.to({ opacity: 0, y: -24 }, { onRest: () => { if (!menuOpen) menu.classList.remove('is-closing'); } });
    if (restoreFocus) burger.focus({ preventScroll: true });
  };
  burger.addEventListener('click', open);
  closeBtn.addEventListener('click', () => closeMenu());
  bd.addEventListener('click', () => closeMenu());
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuOpen) closeMenu(); });
}

/* ---------- In-page anchors (smooth via Lenis) ---------- */
function initAnchors() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    e.preventDefault();
    if (id === '#') return;
    const target = id === '#top' ? 0 : $(id);
    if (target == null) return;
    if (menuOpen) closeMenu(false);
    scrollToTarget(target);
  });
}

/* ---------- FAQ accordion (one open at a time) ---------- */
function initFaq() {
  const items = $$('.faq-item');
  const set = (item, open) => {
    item.classList.toggle('is-open', open);
    item.querySelector('.faq-q').setAttribute('aria-expanded', String(open));
    item.querySelector('.faq-a').inert = !open;
  };
  items.forEach((item) => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      items.forEach((o) => { if (o !== item) set(o, false); });
      set(item, open);
    });
  });
}

/* ---------- Location: copy address + Leaflet / OpenStreetMap map ---------- */
function initLocation() {
  /* copy address with short "copied" feedback */
  const copyBtn = $('#locCopy'), copyLbl = copyBtn.querySelector('span'), status = $('#locCopyStatus');
  let copyTimer = 0;
  const copyText = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
    try { /* fallback for http / older browsers */
      const ta = Object.assign(document.createElement('textarea'), { value: text });
      ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch (e) { return false; }
  };
  copyBtn.addEventListener('click', async () => {
    const ok = await copyText(t('location.address'));
    const msg = t(ok ? 'location.copied' : 'location.copyFail');
    copyLbl.textContent = msg; status.textContent = msg;
    copyBtn.classList.toggle('is-done', ok);
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyLbl.textContent = t('location.copy'); status.textContent = ''; copyBtn.classList.remove('is-done');
    }, 2000);
  });

  /* opening hours: weekly list (Saturday first) + live "open now" badge, computed in the clinic's time zone */
  const H = CLINIC.hours, daysEl = $('#locDays'), openEl = $('#locOpen');
  const toMin = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const fmtTime = (s) => {
    const [h, m] = s.split(':').map(Number);
    /* French uses the 24h clock (8h00 – 17h00); Arabic keeps 12h with ص / م */
    if (LANG === 'fr') return `${h}h${pad2(m)}`;
    return `${pad2(((h + 11) % 12) + 1)}:${pad2(m)} ${t(h < 12 ? 'location.am' : 'location.pm')}`;
  };
  const clinicNow = () => {
    try {
      const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: H.tz, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
        .formatToParts(new Date()).map((x) => [x.type, x.value]));
      return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: (+p.hour % 24) * 60 + +p.minute };
    } catch (e) { const d = new Date(); return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() }; }
  };
  const renderHours = () => {
    const now = clinicNow();
    const isOpen = H.days.includes(now.day) && now.min >= toMin(H.open) && now.min < toMin(H.close);
    openEl.hidden = false;
    openEl.textContent = t(isOpen ? 'location.openNow' : 'location.closedNow');
    openEl.classList.toggle('is-open', isOpen);
    daysEl.innerHTML = [6, 0, 1, 2, 3, 4, 5].map((d) => {
      const on = H.days.includes(d), today = d === now.day;
      return `<li class="${today ? 'is-today' : ''}${on ? '' : ' is-off'}"${today ? ' aria-current="date"' : ''}>
        <span>${esc(t('location.days')[d])}${today ? ` <small>${esc(t('location.today'))}</small>` : ''}</span>
        <span dir="${isRTL() ? 'rtl' : 'ltr'}">${on ? `${fmtTime(H.open)} – ${fmtTime(H.close)}` : esc(t('location.closed'))}</span>
      </li>`;
    }).join('');
  };
  renderHours();
  setInterval(() => { if (!document.hidden) renderHours(); }, 60000);

  /* interactive map — built when the section nears the viewport */
  const el = $('#locMap'), hint = $('#locHint'), mapCard = el.closest('.loc-map');
  const { lat, lng, zoom } = CLINIC.maps;
  /* touch-first devices: one finger always scrolls the page; tap the map to enable panning */
  const COARSE = matchMedia('(hover: none) and (pointer: coarse)').matches;
  let map = null, marker = null, active = false, hintTimer = 0, hintKey = '';
  const showHint = (key, ms = 1800) => {
    hintKey = key; hint.textContent = t(`location.${key}`); hint.classList.add('is-on');
    clearTimeout(hintTimer);
    if (ms) hintTimer = setTimeout(() => { hint.classList.remove('is-on'); hintKey = ''; }, ms);
  };
  const setActive = (on) => {
    if (!map || active === on) return;
    active = on;
    on ? map.dragging.enable() : map.dragging.disable(); /* Leaflet switches touch-action: none ↔ pan-x pan-y */
    mapCard.classList.toggle('is-active', on);
    if (on) showHint('hintActive', 0); else hint.classList.remove('is-on');
  };
  const popupHtml = () => `<div class="loc-pop" dir="${isRTL() ? 'rtl' : 'ltr'}"><strong>${esc(t('location.popupTitle'))}</strong>${esc(t('location.popup'))}</div>`;
  const build = () => {
    if (map) return;
    if (!window.L) {
      el.innerHTML = `<div class="loc-map-fallback"><p>${esc(t('location.fallback'))}</p></div>`;
      return;
    }
    map = L.map(el, {
      center: [lat, lng], zoom, minZoom: 3, maxZoom: 19,
      /* scroll-safe: the wheel never zooms by itself, and on touch screens one finger never pans until the map is tapped */
      scrollWheelZoom: false, dragging: !COARSE, touchZoom: true, doubleClickZoom: true, boxZoom: false, keyboard: true,
      /* zoomSnap 1: always rest on whole zoom levels so tiles render 1:1 (fractional zoom scales tiles and blurs labels) */
      zoomControl: false, attributionControl: true, zoomSnap: 1, zoomDelta: 1,
    });
    L.control.zoom({ position: 'topright', zoomInTitle: '+', zoomOutTitle: '−' }).addTo(map);

    /* desktop: plain wheel scrolls the page (hint shown); Ctrl/⌘ + wheel or trackpad pinch zooms the map */
    let wheelLock = 0;
    el.addEventListener('wheel', (e) => {
      if (!(e.ctrlKey || e.metaKey)) { if (hintKey !== 'hintActive') showHint('hintWheel'); return; }
      e.preventDefault(); e.stopPropagation();
      const now = performance.now();
      if (now - wheelLock < 220) return;
      wheelLock = now;
      map.setZoomAround(map.mouseEventToContainerPoint(e), map.getZoom() + (e.deltaY < 0 ? 1 : -1));
    }, { passive: false });

    if (COARSE) {
      /* one-finger touch: let the page scroll and show how to interact; two fingers: Leaflet pinch-zoom */
      el.addEventListener('touchstart', (e) => { if (!active && e.touches.length === 1) showHint('hintTouch', 2200); }, { passive: true });
      map.on('click', () => setActive(true));
      document.addEventListener('pointerdown', (e) => { if (active && !mapCard.contains(e.target)) setActive(false); }, true);
      new IntersectionObserver(([e]) => { if (!e.isIntersecting) setActive(false); }).observe(el);
    }
    /* OpenStreetMap standard tiles (no API key), unfiltered for crisp, high-contrast streets & landmarks.
       (CARTO Positron/Voyager now return "API KEY REQUIRED" watermarked tiles without a key.) */
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
    }).addTo(map);
    map.attributionControl.setPrefix(false);
    const icon = L.divIcon({
      className: 'loc-pin', iconSize: [40, 52], iconAnchor: [20, 50], popupAnchor: [0, -46],
      html: '<svg viewBox="0 0 40 52" aria-hidden="true"><path d="M20 51s17-15.6 17-30.5C37 10.3 29.4 2.5 20 2.5S3 10.3 3 20.5C3 35.4 20 51 20 51z" fill="#2563c9" stroke="#fff" stroke-width="2.5"/><circle cx="20" cy="20" r="7" fill="#fff"/></svg>',
    });
    marker = L.marker([lat, lng], { icon, keyboard: true, title: t('location.popupTitle') }).addTo(map)
      .bindPopup(popupHtml(), { autoPan: false, closeButton: true, maxWidth: 220 });
    marker.openPopup();
    map.panBy([0, -70], { animate: false }); /* drop the pin a little so the open popup has room above it */
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); build(); } }, { rootMargin: '400px 0px' });
    io.observe(el);
  } else build();
  langHooks.push(() => {
    copyLbl.textContent = t('location.copy');
    renderHours();
    if (hintKey) hint.textContent = t(`location.${hintKey}`);
    if (marker) { marker.setPopupContent(popupHtml()); marker.options.title = t('location.popupTitle'); }
  });
}

/* ---------- Floating WhatsApp ---------- */
function initWaFloat() {
  const el = $('#waFloat');
  const sp = new Spring({ opacity: 0, y: 20, scale: 0.6 }, { tension: 220, friction: 18 }, tf(el));
  whenReady(() => sp.to({ opacity: 1, y: 0, scale: 1 }, { delay: 900 }));
}

/* ---------- Loader ---------- */
function initLoader() {
  const loader = $('#loader'), mark = $('#loaderMark');
  const MIN_VISIBLE_MS = RM ? 200 : 1400, MAX_VISIBLE_MS = 2600, EXIT_MS = RM ? 0 : 850;
  window.scrollTo(0, 0);
  lockScroll();
  new Spring({ opacity: 0, y: 16 }, { tension: 200, friction: 22 }, tf(mark)).to({ opacity: 1, y: 0 });
  requestAnimationFrame(() => requestAnimationFrame(() => loader.classList.add('is-filling')));
  let started = false;
  const finish = () => {
    ready = true;
    readyQ.splice(0).forEach((f) => f());
    unlockScroll();
    loader.classList.add('is-exit');
    setTimeout(() => loader.remove(), EXIT_MS);
  };
  const startCountdown = () => { if (started) return; started = true; setTimeout(finish, MIN_VISIBLE_MS); };
  if (document.readyState === 'complete') startCountdown();
  else addEventListener('load', startCountdown, { once: true });
  setTimeout(startCountdown, MAX_VISIBLE_MS);
}

/* =====================================================================
   BOOT
   ===================================================================== */
renderStatic();
initSplits();
applyLang(LANG);
initInview();
initCollection();
initFaq();
initLocation();
initHeroParallax();
initHovers();
initMenu();
initAnchors();
initWaFloat();
$$('[data-lang-toggle]').forEach((b) => b.addEventListener('click', switchLang));
fitHeroTitle();
langHooks.push(fitHeroTitle);
addEventListener('resize', fitHeroTitle);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHeroTitle);
initLoader();
})();
