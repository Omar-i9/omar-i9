(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.data = app.data || {};
  app.data.projects = app.data.projects || {};

app.data.projects.taamen = {
  id: 'taamen',
  name: 'TAAMEN',
  version: '2.1',
  statusType: 'active',
  status: { ar: 'مساحة عمل كروية', en: 'Football workspace' },
  image: './assets/images/taamen-brand-opaque.webp',
  monogram: 'T',
  kicker: 'FOOTBALL WORKSPACE · 2.1',
  summary: {
    ar: 'مساحة رقمية تجمع إدارة المباريات، والتخطيط التكتيكي، والأرشيف الكروي، والأدوات الذكية ضمن تجربة واحدة.',
    en: 'A unified football workspace for match management, tactical planning, football archives, and intelligent tools.'
  },
  intro: {
    ar: 'تجمع TAAMEN أدوات العمل الكروي في مكان واحد؛ من تنظيم المباريات وتفاصيلها، إلى بناء الخطط التكتيكية وحفظ السجلات والعودة إليها بسهولة.',
    en: 'TAAMEN brings essential football tools into one place: organize matches, shape tactical plans, preserve records, and revisit your work with ease.'
  },
  features: [
    {
      idx: '01',
      title: { ar: 'مركز المباريات', en: 'Match Center' },
      desc: {
        ar: 'نظّم المباريات وتفاصيلها ونتائجها في مركز واحد جاهز للمراجعة.',
        en: 'Organize fixtures, match details, and results in one place.'
      }
    },
    {
      idx: '02',
      title: { ar: 'التخطيط التكتيكي', en: 'Tactical Planning' },
      desc: {
        ar: 'حوّل أفكارك إلى تشكيلات وخطط مرئية على ملعب تكتيكي تفاعلي.',
        en: 'Turn ideas into formations and visual plans on an interactive tactical board.'
      }
    },
    {
      idx: '03',
      title: { ar: 'الأرشيف الكروي', en: 'Football Archive' },
      desc: {
        ar: 'احتفظ بالمباريات والخطط في أرشيف مرتب يسهل الرجوع إليه.',
        en: 'Keep matches and tactical plans in an organized, searchable archive.'
      }
    },
    {
      idx: '04',
      title: { ar: 'أدوات ذكية', en: 'Smart Tools' },
      desc: {
        ar: 'استكشف الملاعب والأدوات الذكية ضمن تجربة متعددة اللغات.',
        en: 'Explore stadiums and intelligent tools in a multilingual experience.'
      }
    }
  ],
  tags: {
    ar: ['مركز المباريات', 'التخطيط التكتيكي', 'الأرشيف الكروي', 'أدوات ذكية'],
    en: ['Match Center', 'Tactical Planning', 'Football Archive', 'Smart Tools']
  },
  liveUrl: 'https://taamenn.com/',
  ctaLabel: { ar: 'استكشف TAAMEN', en: 'Explore TAAMEN' }
};

})(window);
