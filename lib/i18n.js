export const locales = ['en', 'ar'];
export const defaultLocale = 'en';

export const dict = {
  en: {
    dir: 'ltr', brand: 'MANHAJ', tagline: 'Short, practical courses you can finish',
    fullName: 'احمد عصام محمد توفيق حسن',
    nav: { courses: 'Courses', about: 'About', admin: 'Instructor' },
    hero: { kicker: 'Learn at your own pace', title: 'Courses that respect your time', sub: 'Every course is a short curriculum you can work through in order. Track what you finish, take the quiz at the end of a lesson, and keep your progress on this device.', cta: 'Browse courses' },
    search: { label: 'Search courses', placeholder: 'Search by title, topic or level', button: 'Search' },
    filters: { all: 'All', categories: 'Categories', results: 'courses' },
    course: { lessons: 'lessons', minutes: 'min', start: 'Start course', continue: 'Continue', curriculum: 'Curriculum', level: 'Level', free: 'Free', back: 'Back to courses', by: 'Instructor', includes: 'What is inside' },
    lesson: { next: 'Next lesson', prev: 'Previous lesson', done: 'Mark as complete', completed: 'Completed', progress: 'Your progress', quiz: 'Check your understanding', submit: 'Check answers', score: 'Score', correct: 'Correct', wrong: 'Not quite', retry: 'Try again', back: 'Back to course' },
    about: { title: 'About MANHAJ', p1: 'MANHAJ is a small learning platform: a catalogue you can search, course pages with a real curriculum, a reading view for each lesson, and quizzes that score themselves.', p2: 'Progress is kept in your browser, not on a server. Nothing is charged: enrolment is a manual step and any payment is a transfer, confirmed by hand.', built: 'Built and maintained by', contact: 'Contact and enrolment' },
    footer: { rights: 'All rights reserved', made: 'Built with Next.js and hosted free on Vercel.' },
  },
  ar: {
    dir: 'rtl', brand: 'منهج', tagline: 'كورسات قصيرة وعملية تخلصها فعلاً',
    fullName: 'احمد عصام محمد توفيق حسن',
    nav: { courses: 'الكورسات', about: 'عن المنصة', admin: 'المدرّس' },
    hero: { kicker: 'اتعلم بالراحة', title: 'كورسات بتحترم وقتك', sub: 'كل كورس منهج قصير تمشي فيه بالترتيب. تابع اللي خلصته، حل كويز آخر كل درس، وتقدمك محفوظ على الجهاز.', cta: 'اتفرج على الكورسات' },
    search: { label: 'ابحث في الكورسات', placeholder: 'ابحث بالعنوان أو الموضوع أو المستوى', button: 'بحث' },
    filters: { all: 'الكل', categories: 'الأقسام', results: 'كورس' },
    course: { lessons: 'درس', minutes: 'دقيقة', start: 'ابدأ الكورس', continue: 'كمل', curriculum: 'المنهج', level: 'المستوى', free: 'مجاني', back: 'رجوع للكورسات', by: 'المدرّس', includes: 'الكورس فيه إيه' },
    lesson: { next: 'الدرس اللي بعده', prev: 'الدرس اللي قبله', done: 'علّم كمكتمل', completed: 'مكتمل', progress: 'تقدمك', quiz: 'اختبر فهمك', submit: 'صحّح الإجابات', score: 'النتيجة', correct: 'صح', wrong: 'مش مظبوط', retry: 'حاول تاني', back: 'رجوع للكورس' },
    about: { title: 'عن منهج', p1: 'منهج منصة تعليم صغيرة: كتالوج فيه بحث، صفحات كورسات بمنهج حقيقي، صفحة قراءة لكل درس، وكويزات بتصحح نفسها.', p2: 'تقدمك محفوظ في المتصفح مش على سيرفر. مفيش أي مبلغ بيتخصم: التسجيل خطوة يدوية وأي دفع يكون تحويل ويتأكد يدويًا.', built: 'من صنع', contact: 'التواصل والتسجيل' },
    footer: { rights: 'كل الحقوق محفوظة', made: 'مبني بـ Next.js ومستضاف مجانًا على Vercel.' },
  },
};

export const categories = [
  { id: 'web', en: 'Web', ar: 'ويب' },
  { id: 'data', en: 'Data', ar: 'بيانات' },
  { id: 'business', en: 'Business', ar: 'أعمال' },
  { id: 'design', en: 'Design', ar: 'تصميم' },
  { id: 'language', en: 'Language', ar: 'لغة' },
];

export const t = (locale) => dict[locale] || dict.en;
export const catName = (id, locale) => { const c = categories.find((x) => x.id === id); return c ? c[locale] || c.en : id; };
