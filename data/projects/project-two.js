(function (window) {
  'use strict';

  const app = window.Omarr = window.Omarr || {};
  app.data = app.data || {};
  app.data.projects = app.data.projects || {};

  app.data.projects.projectTwo = {
    id: 'project-two',
    name: 'AL BARAKA',
    version: 'NEXT',
    statusType: 'soon',

    status: {
      ar: 'مخبز البركة',
      en: 'Al Baraka Bakery'
    },

    image: './assets/images/al-baraka-logo.webp',
    monogram: '02',
    kicker: 'BAKERY EXPERIENCE · 02',

    summary: {
      ar: 'تجربة رقمية متكاملة لمخبز البركة، تجمع بين الهوية البصرية الدافئة، وعرض المخبوزات، وكتالوج المنتجات التفاعلي ضمن موقع إلكتروني عصري.',
      en: 'A complete digital experience for Al Baraka Bakery in Hebron, combining a warm visual identity, bakery showcases, and an interactive product catalog in a modern website.'
    },

    intro: {
      ar: 'مشروع رقمي يهدف إلى تقديم مخبز البركة بصورة عصرية، من خلال تجربة تصفح تجمع بين التصميم الأنيق وسهولة الاستخدام. يتضمن الموقع واجهة تعريفية للمخبز، واستعراضاً للمنتجات وتصنيفاتها، وتفاصيل تفاعلية، بالإضافة إلى تجربة إعداد قوائم الطلبات ومشاركتها. صُممت التجربة لتكون متجاوبة مع مختلف الشاشات، مع دعم اللغتين العربية والإنجليزية.',
      en: 'A digital project designed to present Al Baraka Bakery through a modern and accessible online experience. The website brings together a dedicated bakery introduction, product browsing and categorization, interactive product details, and an order-list experience with sharing options. The experience is designed to work across desktop and mobile devices, with Arabic and English language support.'
    },

    features: [
      {
        idx: '01',
        title: {
          ar: 'هوية بصرية وتجربة مميزة',
          en: 'Visual Identity & Experience'
        },
        desc: {
          ar: 'تصميم بصري دافئ مستوحى من عالم المخابز، مع مقدمة مرئية وتفاصيل حركية وانتقالات سلسة تعزز تجربة التصفح.',
          en: 'A warm bakery-inspired visual direction, featuring a cinematic introduction, refined motion details, and smooth transitions throughout the browsing experience.'
        }
      },
      {
        idx: '02',
        title: {
          ar: 'كتالوج منتجات تفاعلي',
          en: 'Interactive Product Catalog'
        },
        desc: {
          ar: 'استعراض المنتجات ضمن تصنيفات واضحة، مع إمكانية البحث والفلترة والترتيب وفتح صفحات تفاصيل المنتجات.',
          en: 'Browse products through organized categories, with search, filtering, sorting, and interactive product detail views.'
        }
      },
      {
        idx: '03',
        title: {
          ar: 'قائمة طلبات ذكية',
          en: 'Smart Order List'
        },
        desc: {
          ar: 'إضافة المنتجات وإدارة الكميات والملاحظات، مع خيارات تجهيز القائمة ونسخها أو مشاركتها أو إخراجها بتنسيق إيصال حراري.',
          en: 'Add products, manage quantities and notes, then prepare, copy, share, or generate the order list in a thermal receipt format.'
        }
      },
      {
        idx: '04',
        title: {
          ar: 'تجربة متجاوبة ومتعددة اللغات',
          en: 'Responsive & Multilingual'
        },
        desc: {
          ar: 'واجهة متكيفة مع الهواتف والحواسيب، ودعم العربية والإنجليزية، مع تنظيم واضح لمعلومات المخبز وموقع الفرع وقنوات التواصل.',
          en: 'An adaptive interface for mobile and desktop, Arabic and English support, and clearly organized bakery information, branch location, and contact channels.'
        }
      }
    ],

    tags: {
      ar: [
        'موقع إلكتروني',
        'تجربة رقمية',
        'كتالوج تفاعلي',
        'واجهة ثنائية اللغة',
        'تصميم متجاوب',
        'قريباً'
      ],
      en: [
        'Website',
        'Digital Experience',
        'Interactive Catalog',
        'Bilingual Interface',
        'Responsive Design',
        'Coming Soon'
      ]
    },

    liveUrl: '', // يُضاف رابط الموقع بعد الإطلاق الرسمي

    ctaLabel: {
      ar: 'قريباً',
      en: 'Coming Soon'
    }
  };

})(window);
