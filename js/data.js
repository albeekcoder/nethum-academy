/* Nethum Academy — بيانات تجريبية للواجهة (لا خادم ولا قاعدة بيانات) */
window.ACADEMY = {
  brand: { ar: "أكاديمية نيثوم", en: "Nethum Academy" },

  student: {
    name: "خالد ياسر البيك",
    handle: "@khaled",
    email: "student@example.com",
    city: "غزة، فلسطين",
    joined: "سبتمبر 2026",
    streak: 6,
    points: 1240
  },

  stats: [
    { label: "دورة متاحة", value: "18" },
    { label: "درس مصوّر", value: "164" },
    { label: "متعلّم", value: "2,480" }
  ],

  categories: [
    { id: "all", label: "الكل" },
    { id: "web", label: "تطوير الويب" },
    { id: "ai", label: "الذكاء الاصطناعي" },
    { id: "design", label: "التصميم" },
    { id: "mobile", label: "تطبيقات الجوال" },
    { id: "data", label: "البيانات" }
  ],

  instructors: {
    ins1: { id: "ins1", name: "خالد البيك", title: "مطوّر متكامل", color: "#14b8a6" },
    ins2: { id: "ins2", name: "حنين البيك", title: "مصممة واجهات", color: "#f5b942" },
    ins3: { id: "ins3", name: "سامي درويش", title: "مهندس ذكاء اصطناعي", color: "#6c63ff" }
  },

  courses: [
    {
      id: "c1",
      title: "أساسيات تطوير الويب الحديث",
      subtitle: "من HTML إلى React خطوة بخطوة",
      category: "web",
      level: "مبتدئ",
      hours: 12,
      lessonsCount: 24,
      students: 860,
      rating: 4.8,
      color1: "#14b8a6",
      color2: "#0b6b63",
      glyph: "W",
      instructor: "ins1",
      about: "مسار عملي يبدأ من أساسيات HTML وCSS ثم JavaScript، وينتهي ببناء واجهة React كاملة قابلة للنشر. كل وحدة فيها تمرين قابل للتسليم.",
      outcomes: ["بناء صفحات متجاوبة من الصفر", "التعامل مع DOM والأحداث", "مبادئ React والمكوّنات", "النشر على استضافة ثابتة"],
      modules: [
        {
          id: "m1", title: "الأساسيات",
          lessons: [
            { id: "l1", title: "مقدمة المسار", minutes: 6 },
            { id: "l2", title: "بنية صفحة HTML", minutes: 11 },
            { id: "l3", title: "التنسيق بـ CSS", minutes: 14 }
          ]
        },
        {
          id: "m2", title: "JavaScript العملي",
          lessons: [
            { id: "l4", title: "المتغيرات والدوال", minutes: 12 },
            { id: "l5", title: "التعامل مع الأحداث", minutes: 15 },
            { id: "l6", title: "جلب البيانات", minutes: 18 }
          ]
        },
        {
          id: "m3", title: "مدخل إلى React",
          lessons: [
            { id: "l7", title: "المكوّنات والخصائص", minutes: 16 },
            { id: "l8", title: "الحالة والتفاعل", minutes: 19 }
          ]
        }
      ]
    },
    {
      id: "c2",
      title: "تصميم واجهات تطبيقات الجوال",
      subtitle: "UI/UX من الفكرة إلى النموذج التفاعلي",
      category: "design",
      level: "متوسط",
      hours: 9,
      lessonsCount: 18,
      students: 540,
      rating: 4.7,
      color1: "#f5b942",
      color2: "#8a5a12",
      glyph: "D",
      instructor: "ins2",
      about: "تعلّم كيف تحوّل فكرة إلى واجهة قابلة للاستخدام: شبكات، أنظمة تصميم، حالات فارغة وأخطاء، ثم نموذج تفاعلي جاهز للتسليم.",
      outcomes: ["بناء نظام تصميم مصغّر", "تخطيط شاشات الهاتف", "حالات الفراغ والخطأ", "تسليم النموذج للمطوّر"],
      modules: [
        {
          id: "m1", title: "قبل الرسم",
          lessons: [
            { id: "l1", title: "فهم المستخدم", minutes: 9 },
            { id: "l2", title: "شبكة 8 نقاط", minutes: 12 }
          ]
        },
        {
          id: "m2", title: "الشاشات",
          lessons: [
            { id: "l3", title: "الرئيسية والقوائم", minutes: 15 },
            { id: "l4", title: "التفاصيل والإعدادات", minutes: 14 }
          ]
        }
      ]
    },
    {
      id: "c3",
      title: "بناء أدوات بالذكاء الاصطناعي",
      subtitle: "من الأوامر إلى أتمتة حقيقية",
      category: "ai",
      level: "متقدم",
      hours: 14,
      lessonsCount: 21,
      students: 720,
      rating: 4.9,
      color1: "#6c63ff",
      color2: "#2f2a8f",
      glyph: "AI",
      instructor: "ins3",
      about: "مسار تطبيقي في هندسة الأوامر، بناء مساعد يعتمد على النماذج اللغوية، وربط الأدوات بالأتمتة اليومية دون كود معقّد.",
      outcomes: ["كتابة أوامر دقيقة", "بناء مساعد داخلي", "تنظيم سياق المعرفة", "أتمتة مهمة متكررة"],
      modules: [
        {
          id: "m1", title: "الأساس",
          lessons: [
            { id: "l1", title: "كيف يعمل النموذج", minutes: 10 },
            { id: "l2", title: "أوامر تُنتج نتائج", minutes: 16 }
          ]
        },
        {
          id: "m2", title: "البناء",
          lessons: [
            { id: "l3", title: "مساعد بسيط", minutes: 18 },
            { id: "l4", title: "ربط الأتمتة", minutes: 20 }
          ]
        }
      ]
    },
    {
      id: "c4",
      title: "تحليل البيانات بـ Python",
      subtitle: "تنظيف، تحليل، ورسم النتائج",
      category: "data",
      level: "متوسط",
      hours: 11,
      lessonsCount: 20,
      students: 410,
      rating: 4.6,
      color1: "#2dd4bf",
      color2: "#0f766e",
      glyph: "Py",
      instructor: "ins1",
      about: "من قراءة ملف CSV إلى تقرير فيه رسوم واضحة، مع تمارين على بيانات حقيقية صغيرة.",
      outcomes: ["تنظيف البيانات", "تحليل وصفي سريع", "رسم نتائج مقروءة", "كتابة تقرير قصير"],
      modules: [
        {
          id: "m1", title: "البداية",
          lessons: [
            { id: "l1", title: "بيئة العمل", minutes: 8 },
            { id: "l2", title: "pandas أساسيات", minutes: 15 }
          ]
        }
      ]
    },
    {
      id: "c5",
      title: "تطبيقات الجوال بواجهة ويب",
      subtitle: "PWA تُثبّت على الشاشة",
      category: "mobile",
      level: "متوسط",
      hours: 8,
      lessonsCount: 16,
      students: 380,
      rating: 4.5,
      color1: "#38bdf8",
      color2: "#0b5b7a",
      glyph: "M",
      instructor: "ins1",
      about: "حوّل موقعًا إلى تطبيق قابل للتثبيت: manifest، خدمة عملات، وواجهة تعمل على الشبكة الضعيفة.",
      outcomes: ["إعداد manifest", "العمل دون اتصال", "تنبيهات الويب", "اختبار على هاتف"],
      modules: [
        {
          id: "m1", title: "التثبيت",
          lessons: [
            { id: "l1", title: "manifest", minutes: 9 },
            { id: "l2", title: "service worker", minutes: 17 }
          ]
        }
      ]
    },
    {
      id: "c6",
      title: "تجربة المستخدم في التسويق الرقمي",
      subtitle: "قرارات تصميم تزيد التحويل",
      category: "design",
      level: "مبتدئ",
      hours: 6,
      lessonsCount: 12,
      students: 290,
      rating: 4.4,
      color1: "#fb923c",
      color2: "#7c3d12",
      glyph: "UX",
      instructor: "ins2",
      about: "مبادئ إقناع مسؤولة، صياغة عروض واضحة، وقياس أثر التغييرات على السلوك.",
      outcomes: ["تحسين صفحة هبوط", "صياغة عرض واضح", "قياس النتائج", "تجنب أنماط مضللة"],
      modules: [
        {
          id: "m1", title: "التحويل",
          lessons: [
            { id: "l1", title: "أول 5 ثوان", minutes: 7 },
            { id: "l2", title: "زر واضح", minutes: 10 }
          ]
        }
      ]
    }
  ],

  /* دورة واحدة قيد التقدم */
  progress: {
    c1: { completed: 5, total: 8 },
    c2: { completed: 2, total: 4 }
  },

  certificates: [
    { id: "cert1", course: "أساسيات البرمجة بلغة Python", date: "12 نوفمبر 2026", grade: "ممتاز" }
  ],

  notifications: [
    { id: "n1", title: "درس جديد أُضيف", body: "وُجد درس جديد في دورة أساسيات تطوير الويب الحديث", when: "قبل 20 دقيقة", unread: true, icon: "spark" },
    { id: "n2", title: "أكملت 5 دروس", body: "تقدّمك في الدورة الأولى صار 62%", when: "قبل ساعتين", unread: true, icon: "check" },
    { id: "n3", title: "شهادة جاهزة", body: "شهادة دورة أساسيات Python جاهزة للتحميل", when: "أمس", unread: false, icon: "award" }
  ],

  /* نتائج البحث الثابتة = نفس بيانات الدورات والدروس أعلاه */
  recentSearches: ["React", "تصميم واجهات", "أتمتة"]
};
