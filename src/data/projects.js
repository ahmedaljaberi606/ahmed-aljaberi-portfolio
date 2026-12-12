/*
  ملف بيانات المشاريع — من هنا تضيف مشروعاً أو تحذفه أو تعدّل بياناته.

  لإضافة مشروع جديد:
   1) أنشئ مجلداً داخل  public/projects/<id>/  وضع فيه الصور مرقّمة: 1.webp و 2.webp و 3.webp ...
   2) أضف كائناً جديداً في المصفوفة أدناه (انسخ أي مشروع وعدّله).
  لحذف مشروع: احذف كائنه من المصفوفة.

  الحقول:
   id      اسم المجلد (إنجليزي بدون مسافات)
   color   لون خلفية بطاقة المشروع       ink  لون النص فوق اللون
   shots   عدد الصور داخل المجلد
   cover   رقم الصورة الرئيسية           second  رقم الصورة الثانية المتداخلة
   wide    true إذا كانت الصور أفقية (لقطات موقع) بدل شاشات جوال
   points  (اختياري) قوائم نقاط في صفحة التفاصيل: [{title:{ar,en}, items:{ar:[..],en:[..]}}]
   link    (اختياري) رابط خارجي مثل Behance يظهر كزر إضافي في صفحة التفاصيل
*/
export const projects = [
  {
    id: 'graduation', color: '#5B54C9', ink: '#FFFFFF', shots: 8, cover: 1, second: 7, wide: true,
    title: { ar: 'أدائي — مشروع التخرج', en: 'Adaei — Graduation Project' },
    category: { ar: 'مشروع تخرج', en: 'Graduation project' },
    desc: { ar: 'نظام ذكي لمراقبة وتحليل الأداء الرياضي بسوار ذكي وإنترنت الأشياء والذكاء الاصطناعي.', en: 'A smart system for monitoring and analysing athletic performance using a smart wristband, IoT and AI.' },
    about: {
      ar: 'أدائي نظام ذكي لمراقبة وتحليل الأداء الرياضي باستخدام سوار ذكي وتقنيات إنترنت الأشياء (IoT) والذكاء الاصطناعي (AI). يرتدي اللاعب السوار أثناء التمارين، فيراقب حالته البدنية والصحية بشكل مستمر ويرسل البيانات إلى تطبيق ذكي يحللها ويقدم توصيات تساعد اللاعب والمدرب على تحسين الأداء وتجنب الإجهاد والإصابات.',
      en: 'Adaei is a smart system for monitoring and analysing athletic performance using a smart wristband, Internet of Things (IoT) and artificial intelligence (AI). Players wear the band during training; it continuously tracks their physical and health condition and sends the data to a smart app that analyses it and gives recommendations to help players and coaches improve performance and avoid fatigue and injury.',
    },
    points: [
      { title: { ar: 'المشكلة التي يحلها', en: 'The problem it solves' }, items: {
        ar: ['الاعتماد على الملاحظة الشخصية في تقييم أداء اللاعبين.', 'عدم توفر بيانات صحية ورياضية لحظية.', 'صعوبة اكتشاف الإجهاد البدني مبكراً.', 'عدم وجود تقارير دقيقة لمتابعة تطور اللاعب.', 'صعوبة متابعة المدرب لجميع لاعبي الفريق في وقت واحد.'],
        en: ["Player performance is judged by personal observation.", 'No real-time health and sports data.', 'Physical fatigue is hard to detect early.', "No accurate reports to follow a player's progress.", 'Coaches struggle to follow the whole team at once.'] } },
      { title: { ar: 'ما الذي يميزه', en: 'What makes it different' }, items: {
        ar: ['مراقبة صحية ورياضية مستمرة.', 'تحليل الأداء بالذكاء الاصطناعي.', 'تنبيهات مبكرة عند اكتشاف مؤشرات خطر.', 'تقارير يومية وأسبوعية وشهرية.', 'متابعة فردية وجماعية للاعبين.', 'نظام استغاثة SOS للطوارئ.'],
        en: ['Continuous health and sports monitoring.', 'AI-powered performance analysis.', 'Early alerts when risk indicators appear.', 'Daily, weekly and monthly reports.', 'Individual and team tracking.', 'SOS emergency alert system.'] } },
    ],
  },
  {
    id: 'winner', color: '#E9B824', ink: '#17130A', shots: 5, cover: 1, second: 2,
    title: { ar: 'وينر', en: 'Winner' },
    category: { ar: 'تطبيق جوال', en: 'Mobile app' },
    desc: { ar: 'تطبيق تواصل بالصوت بهوية داكنة وذهبية.', en: 'A voice-first communication app with a dark and gold identity.' },
    about: {
      ar: 'تصميم واجهات تطبيق يعتمد على التواصل بالصوت: شاشات تعريف بالتطبيق، وتسجيل دخول وتأكيد الرقم، بهوية داكنة مع لمسات ذهبية تعطي إحساساً فاخراً.',
      en: 'Interface design for a voice-based communication app: onboarding, sign-in and number verification, in a dark identity with gold accents for a premium feel.',
    },
  },
  {
    id: 'tawla', color: '#8E1B2D', ink: '#FFFFFF', shots: 5, cover: 1, second: 4,
    title: { ar: 'طاولة', en: 'Tawla' },
    category: { ar: 'تطبيق حجز', en: 'Booking app' },
    desc: { ar: 'تطبيق لاستكشاف المطاعم وحجز الطاولات.', en: 'An app for discovering restaurants and booking tables.' },
    about: {
      ar: 'رحلة حجز كاملة: استعراض المطاعم والعروض، تفاصيل المطعم، ثم اختيار التاريخ والوقت وعدد الأشخاص وإتمام الحجز.',
      en: 'A complete booking journey: browsing restaurants and offers, restaurant details, then choosing date, time and guests to confirm the reservation.',
    },
  },
  {
    id: 'adaei', color: '#1F2A7A', ink: '#FFFFFF', shots: 5, cover: 1, second: 3,
    title: { ar: 'أدائي', en: 'Adaei' },
    category: { ar: 'تطبيق صحي', en: 'Health app' },
    desc: { ar: 'لوحة لمتابعة المؤشرات الصحية والأداء اليومي.', en: 'A dashboard for tracking daily health indicators and performance.' },
    about: {
      ar: 'واجهات تعرض المؤشرات الحيوية والبيانات اليومية بشكل واضح وسهل القراءة، مع شاشات تسجيل دخول ومحادثة ومتابعة.',
      en: 'Interfaces that present vital indicators and daily data clearly and legibly, with sign-in, chat and tracking screens.',
    },
  },
  {
    id: 'alkhamri', color: '#E8601C', ink: '#FFFFFF', shots: 5, cover: 1, second: 2,
    title: { ar: 'الخامري', en: 'Al-Khamri' },
    category: { ar: 'متجر إلكتروني', en: 'E-commerce' },
    desc: { ar: 'تطبيق متجر لبيع زيوت وقطع السيارات.', en: 'A store app for selling car oils and parts.' },
    about: {
      ar: 'تطبيق تسوق بهوية برتقالية: تعريف بالتطبيق، تسجيل دخول، الواجهة الرئيسية، وعرض المنتجات وتفاصيلها.',
      en: 'A shopping app with an orange identity: onboarding, sign-in, home screen, product listing and product details.',
    },
  },
  {
    id: 'nazzarati', color: '#BFE9F5', ink: '#0B2B36', shots: 8, cover: 1, second: 5,
    title: { ar: 'نظارتي', en: 'Nazzarati' },
    category: { ar: 'متجر إلكتروني', en: 'E-commerce' },
    desc: { ar: 'متجر للنظارات مع أقسام وطلبات وتفاصيل المنتج.', en: 'An eyewear store with categories, orders and product details.' },
    about: {
      ar: 'تجربة تسوق متكاملة: أقسام، تفاصيل النظارة، متابعة الطلبات وتفاصيلها، مع شاشات تعريف وتسجيل دخول.',
      en: 'A complete shopping experience: categories, product details, order tracking and order details, with onboarding and sign-in screens.',
    },
  },
  {
    id: 'himma', color: '#0FA3B1', ink: '#04262B', shots: 4, cover: 1, second: 3,
    title: { ar: 'همة', en: 'Himma' },
    category: { ar: 'تطبيق تعليمي', en: 'Education app' },
    desc: { ar: 'تطبيق تعليمي لقياس المستوى ومتابعة التقدم.', en: 'A learning app for level assessment and progress tracking.' },
    about: {
      ar: 'واجهات تعليمية بسيطة: شاشات تعريف، اختيار المستوى، تسجيل الدخول، وشاشة رئيسية تعرض الأقسام والتقدم.',
      en: 'Simple learning interfaces: onboarding, level selection, sign-in and a home screen showing sections and progress.',
    },
  },
  {
    id: 'aqar', color: '#1E6FD9', ink: '#FFFFFF', shots: 3, cover: 2, second: 3,
    title: { ar: 'عقار', en: 'Aqar' },
    category: { ar: 'تطبيق عقاري', en: 'Real estate app' },
    desc: { ar: 'تطبيق للبحث عن العقارات عبر الخريطة.', en: 'An app for finding properties through an interactive map.' },
    about: {
      ar: 'واجهات للبحث عن العقارات بالخريطة مع شاشة ترحيب وتسجيل دخول بهوية زرقاء هادئة.',
      en: 'Interfaces for finding properties on a map, with a welcome screen and sign-in in a calm blue identity.',
    },
  },
]

const base = import.meta.env.BASE_URL
export const shot = (p, n) => `${base}projects/${p.id}/${n}.webp`
