import type {CaseMedia, CaseStudy} from "@/types";
import {brands} from "./brands";

const mobile: CaseMedia = {
  src: "/Pome%20AI/Dashboard/Dashboard-iphone.png",
  alt: {
    en: "POME AI mobile dashboard",
    fa: "نمای داشبورد POME AI روی گوشی",
    ar: "لوحة تحكم الجوال في POME AI"
  },
  width: 880,
  height: 2074,
  kind: "mobile"
};

const website: CaseMedia = {
  src: "/images/portfolio/pome-website.webp",
  original: "/Pome%20AI/Landing/HomePage.png",
  alt: {
    en: "POME AI landing page",
    fa: "صفحهٔ معرفی POME AI",
    ar: "صفحة هبوط POME AI"
  },
  width: 1600,
  height: 1050,
  kind: "screen"
};

const dashboard: CaseMedia = {
  src: "/Pome%20AI/Dashboard/Dashboard.png",
  alt: {
    en: "POME AI web dashboard",
    fa: "نمای داشبورد تحت وب POME AI",
    ar: "لوحة تحكم الويب في POME AI"
  },
  width: 2880,
  height: 1960,
  kind: "screen"
};

export const pomeai: CaseStudy = {
  slug: "pome-ai",
  name: "POME AI",
  title: {en: "From market data to a conversation", fa: "تحلیل بازار با یک گفت‌وگو", ar: "من بيانات السوق إلى محادثة"},
  category: {
    en: "Fintech / AI / Web, Dashboard & Mobile",
    fa: "فناوری مالی و هوش مصنوعی | وب و موبایل",
    ar: "فنتك / ذكاء اصطناعي / ويب ولوحة تحكم وجوال"
  },
  summary: {en: "An investing platform that brings market research and conversational AI into the same web and mobile experience.", fa: "در POME AI می‌توان داده‌های بازار را بررسی کرد و سؤال‌های سرمایه‌گذاری را از دستیار هوش مصنوعی پرسید. هر دو امکان در نسخه‌های وب و موبایل در دسترس‌اند.", ar: "منصة استثمار تجمع أبحاث السوق والذكاء الاصطناعي الحواري في تجربة واحدة عبر الويب والجوال."},
  context: {
    en: "POME AI is an AI-powered investment platform designed to help investors make more informed financial decisions through market analysis, AI-generated insights, stock evaluations, smart news monitoring, and educational content. The project included a responsive marketing website, a web-based dashboard, and a mobile application experience focused on simplifying financial research and making investment intelligence more accessible.",
    fa: "POME AI به سرمایه‌گذاران کمک می‌کند سهام را ارزیابی کنند، اخبار بازار را دنبال کنند و با کمک هوش مصنوعی تحلیل‌ها را بهتر بفهمند. منابع آموزشی هم در دسترس‌اند تا کاربران بتوانند آگاهانه‌تر تصمیم بگیرند. در این پروژه، وب‌سایت معرفی، داشبورد تحت وب و رابط برنامهٔ موبایل را طراحی کردم.",
    ar: "POME AI منصة استثمار مدعومة بالذكاء الاصطناعي تساعد المستثمرين على اتخاذ قرارات مالية أكثر وعيا عبر تحليل السوق والرؤى المولدة بالذكاء الاصطناعي وتقييم الأسهم ومراقبة الأخبار الذكية والمحتوى التعليمي. شمل المشروع موقعا تسويقيا متجاوبا ولوحة تحكم ويب وتجربة تطبيق جوال تركز على تبسيط البحث المالي وجعل ذكاء الاستثمار أكثر سهولة في الوصول."
  },
  role: {en: "UI/UX Designer", fa: "طراح رابط و تجربهٔ کاربری", ar: "مصممة UI/UX"},
  scope: [
    {en: "Product design", fa: "طراحی محصول", ar: "تصميم المنتج"},
    {en: "UX strategy", fa: "تعیین رویکرد طراحی تجربهٔ کاربری", ar: "استراتيجية تجربة المستخدم"},
    {en: "Landing page design", fa: "طراحی صفحهٔ معرفی محصول", ar: "تصميم صفحة الهبوط"},
    {en: "Dashboard design", fa: "طراحی داشبورد", ar: "تصميم لوحة التحكم"},
    {en: "Mobile app design", fa: "طراحی برنامهٔ موبایل", ar: "تصميم تطبيق الجوال"},
    {en: "Design system creation", fa: "تدوین سیستم طراحی", ar: "إنشاء نظام التصميم"},
    {en: "User flow design", fa: "طراحی مسیرهای کاربر", ar: "تصميم تدفقات المستخدم"},
    {en: "Responsive design", fa: "طراحی واکنش‌گرا", ar: "تصميم متجاوب"},
    {en: "Developer handoff", fa: "تحویل طرح‌ها به تیم توسعه", ar: "تسليم للمطورين"}
  ],
  skills: [
    "Product Design",
    "UX Strategy",
    "Dashboard Design",
    "Mobile App Design",
    "AI Product Design",
    "Fintech UX",
    "Information Architecture",
    "Design Systems",
    "Responsive Design",
    "User Flow Design",
    "Data Visualization",
    "Conversational UX"
  ],
  tint: "#ebd3d4",
  cover: dashboard,
  art: {backdrop: "/images/portfolio/stages/pome-ai.webp", companion: mobile},
  chapters: [
    {
      id: "challenge",
      body: {
        en: "Financial platforms often overwhelm users with large volumes of market data, technical indicators, and complex investment terminology. The challenge was to simplify market analysis, make AI insights easier to understand, reduce information overload, improve accessibility for beginner investors, and maintain trust for experienced traders.",
        fa: "حجم داده‌ها، شاخص‌های فنی و اصطلاحات بازار، تحلیل سهام را برای تازه‌کارها دشوار می‌کنند. مسئله این بود که خلاصه‌های هوش مصنوعی و اطلاعات اصلی در نگاه اول قابل فهم باشند و معامله‌گران باتجربه هم بتوانند جزئیات مورد نیازشان را پیدا کنند.",
        ar: "غالبا ما ترهق المنصات المالية المستخدمين بكميات كبيرة من بيانات السوق والمؤشرات الفنية والمصطلحات الاستثمارية المعقدة. كان التحدي هو تبسيط تحليل السوق، وجعل رؤى الذكاء الاصطناعي أسهل فهما، وتقليل الحمل المعلوماتي، وتحسين الوصول للمستثمرين المبتدئين، مع الحفاظ على الثقة والمصداقية للمتداولين ذوي الخبرة."
      }
    },
    {
      id: "approach",
      body: {
        en: "The product journey was structured around a clear flow: landing page, account creation, dashboard access, AI questions, market analysis, stock and signal tracking, and investment decision-making. This minimized friction between research and action.",
        fa: "کاربر از صفحهٔ معرفی ثبت‌نام می‌کند و به داشبورد می‌رسد. از آنجا می‌تواند سؤالی بپرسد، تحلیل بازار را بخواند یا سهام و نشانه‌های معاملاتی را دنبال کند. این مسیر کمک می‌کند کاربر راحت‌تر از بررسی داده‌ها به تصمیم‌گیری برسد.",
        ar: "تم تنظيم رحلة المنتج حول تدفق واضح: صفحة الهبوط، إنشاء الحساب، الوصول إلى لوحة التحكم، أسئلة الذكاء الاصطناعي، تحليل السوق، تتبع الأسهم والإشارات، واتخاذ القرار الاستثماري. قلل ذلك الاحتكاك بين البحث والتنفيذ."
      },
      details: [
        {
          title: "userActivities",
          items: [
            {en: "Analyze stocks", fa: "تحلیل سهام", ar: "تحليل الأسهم"},
            {en: "Discover investment opportunities", fa: "کشف فرصت‌های سرمایه‌گذاری", ar: "اكتشاف فرص الاستثمار"},
            {en: "Follow market trends", fa: "دنبال کردن روندهای بازار", ar: "متابعة اتجاهات السوق"},
            {en: "Receive AI-generated recommendations", fa: "دریافت پیشنهاد از دستیار هوش مصنوعی", ar: "تلقي توصيات مولدة بالذكاء الاصطناعي"},
            {en: "Learn investment concepts", fa: "یادگیری مفاهیم سرمایه‌گذاری", ar: "تعلم مفاهيم الاستثمار"},
            {en: "Track personal watchlists", fa: "دنبال کردن فهرست شخصی سهام", ar: "تتبع قوائم المراقبة الشخصية"},
            {en: "Access financial reports", fa: "دسترسی به گزارش‌های مالی", ar: "الوصول إلى التقارير المالية"}
          ]
        },
        {
          title: "userFlow",
          items: [
            {en: "Landing page", fa: "دیدن صفحهٔ معرفی محصول", ar: "صفحة الهبوط"},
            {en: "Account creation", fa: "ایجاد حساب", ar: "إنشاء حساب"},
            {en: "Dashboard access", fa: "ورود به داشبورد", ar: "الوصول إلى لوحة التحكم"},
            {en: "Ask AI questions", fa: "پرسیدن سؤال از دستیار هوش مصنوعی", ar: "طرح أسئلة على الذكاء الاصطناعي"},
            {en: "Review market analysis", fa: "بررسی تحلیل بازار", ar: "مراجعة تحليل السوق"},
            {en: "Track stocks & signals", fa: "پیگیری سهام و نشانه‌های معاملاتی", ar: "تتبع الأسهم والإشارات"},
            {en: "Make investment decisions", fa: "تصمیم‌گیری سرمایه‌گذاری", ar: "اتخاذ قرارات استثمارية"}
          ],
          ordered: true
        },
        {
          title: "uxProcess",
          items: [
            {
              en: "Mapped the most common investor goals and turned them into the foundation for dashboard and mobile workflows.",
              fa: "کارهایی را که سرمایه‌گذاران بیشتر انجام می‌دهند مشخص کردم و طراحی داشبورد و برنامهٔ موبایل را بر همان اساس پیش بردم.",
              ar: "تم تحديد أكثر أهداف المستثمرين شيوعا وتحويلها إلى أساس لتدفقات لوحة التحكم والجوال."
            },
            {
              en: "Designed the product architecture to reduce friction between research, AI interaction, and decision-making.",
              fa: "مسیر دسترسی به داده‌های بازار و دستیار هوش مصنوعی را کوتاه کردم تا کاربر راحت‌تر اطلاعات لازم برای تصمیم‌گیری را پیدا کند.",
              ar: "صممت بنية المنتج لتقليل الاحتكاك بين البحث والتفاعل مع الذكاء الاصطناعي واتخاذ القرار."
            },
            {
              en: "Balanced quick insights with deeper research paths so the product could serve beginner investors and experienced traders.",
              fa: "خلاصه‌ها برای مرور سریع در دسترس‌اند و هرجا لازم باشد، کاربر می‌تواند جزئیات بیشتری بررسی کند. این ساختار هم برای تازه‌کارها کاربرد دارد و هم برای معامله‌گران باتجربه.",
              ar: "تم تحقيق توازن بين الرؤى السريعة ومسارات البحث الأعمق ليخدم المنتج المستثمرين المبتدئين والمتداولين ذوي الخبرة."
            }
          ]
        }
      ]
    },
    {
      id: "solution",
      details: [
        {
          title: "decisions",
          items: [
            {
              en: "A conversational AI interface lets users ask investment questions directly instead of navigating multiple reports and dashboards.",
              fa: "کاربر می‌تواند پرسش سرمایه‌گذاری‌اش را مستقیم از دستیار بپرسد و برای یافتن پاسخ، میان چند گزارش و داشبورد جابه‌جا نشود.",
              ar: "تتيح واجهة الذكاء الاصطناعي الحوارية للمستخدمين طرح أسئلة استثمارية مباشرة بدلا من التنقل بين تقارير ولوحات متعددة."
            },
            {
              en: "Complex financial metrics were translated into structured, easier-to-understand summaries.",
              fa: "شاخص‌های پیچیدهٔ مالی را در قالب خلاصه‌هایی ارائه کردم که سریع‌تر خوانده و فهمیده می‌شوند.",
              ar: "تم تحويل المقاييس المالية المعقدة إلى ملخصات منظمة وأسهل فهما."
            },
            {
              en: "Visual language and interaction patterns stayed consistent across web, dashboard, and mobile experiences.",
              fa: "در سایت، داشبورد و برنامهٔ موبایل از قواعد بصری و الگوهای تعاملی مشترک استفاده کردم.",
              ar: "بقيت اللغة البصرية وأنماط التفاعل متسقة عبر الويب ولوحة التحكم والجوال."
            },
            {
              en: "Progressive information disclosure reduced cognitive load and helped users focus on relevant insights.",
              fa: "ابتدا اطلاعات ضروری نمایش داده می‌شود و جزئیات هنگام نیاز در دسترس قرار می‌گیرند. کاربر این‌طور راحت‌تر نکتهٔ اصلی را پیدا می‌کند.",
              ar: "قلل الكشف التدريجي عن المعلومات العبء الذهني وساعد المستخدمين على التركيز على الرؤى ذات الصلة."
            }
          ]
        },
        {
          title: "designSystem",
          body: {
            en: "A scalable design system was created to support future product growth across marketing, dashboard, and mobile experiences. Components included buttons, cards, data tables, input fields, navigation elements, signal badges, market status indicators, and mobile components.",
            fa: "سیستم طراحی برای سایت معرفی، داشبورد و برنامهٔ موبایل اجزای مشترکی دارد. دکمه‌ها، جدول‌ها و نشان‌های وضعیت بازار از جمله اجزایی‌اند که در بخش‌های تازهٔ محصول هم به کار می‌آیند.",
            ar: "تم إنشاء نظام تصميم قابل للتوسع لدعم نمو المنتج عبر التسويق ولوحة التحكم وتجارب الجوال. شملت المكونات الأزرار والبطاقات وجداول البيانات وحقول الإدخال وعناصر التنقل وشارات الإشارات ومؤشرات حالة السوق ومكونات الجوال."
          },
          items: [
            {en: "Buttons", fa: "دکمه‌ها", ar: "الأزرار"},
            {en: "Cards", fa: "کارت‌ها", ar: "البطاقات"},
            {en: "Data tables", fa: "جداول داده", ar: "جداول البيانات"},
            {en: "Input fields", fa: "کادرهای ورود اطلاعات", ar: "حقول الإدخال"},
            {en: "Navigation elements", fa: "اجزای منو و جابه‌جایی بین صفحه‌ها", ar: "عناصر التنقل"},
            {en: "Signal badges", fa: "نشان‌های معاملاتی", ar: "شارات الإشارات"},
            {en: "Market status indicators", fa: "نشانگرهای وضعیت بازار", ar: "مؤشرات حالة السوق"},
            {en: "Mobile components", fa: "اجزای رابط موبایل", ar: "مكونات الجوال"}
          ]
        },
        {
          title: "websiteDesign",
          body: {
            en: "The landing page introduces the platform and communicates the value of AI-powered investing through product introduction, key features, AI capabilities, pricing plans, educational content, smart market news, and conversion-focused calls to action.",
            fa: "صفحهٔ معرفی توضیح می‌دهد POME AI چطور به بررسی بازار کمک می‌کند. بازدیدکننده می‌تواند امکانات دستیار، طرح‌های اشتراک، مطالب آموزشی و اخبار بازار را مرور کند و راه شروع کار را پیدا کند.",
            ar: "تعرف صفحة الهبوط بالمنصة وتنقل قيمة الاستثمار المدعوم بالذكاء الاصطناعي عبر تعريف المنتج والميزات الرئيسية وقدرات الذكاء الاصطناعي وخطط التسعير والمحتوى التعليمي والأخبار الذكية ودعوات إجراء موجهة للتحويل."
          },
          items: [
            {en: "Product introduction", fa: "معرفی محصول", ar: "تعريف المنتج"},
            {en: "Key platform features", fa: "امکانات اصلی محصول", ar: "ميزات المنصة الرئيسية"},
            {en: "AI capabilities", fa: "امکانات دستیار هوش مصنوعی", ar: "قدرات الذكاء الاصطناعي"},
            {en: "Pricing plans", fa: "طرح‌ها و هزینهٔ اشتراک", ar: "خطط التسعير"},
            {en: "Educational content", fa: "محتوای آموزشی", ar: "محتوى تعليمي"},
            {en: "Smart market news", fa: "اخبار بازار با گزینش هوش مصنوعی", ar: "أخبار السوق الذكية"},
            {en: "Conversion-focused CTAs", fa: "دکمه‌های شروع استفاده از محصول", ar: "دعوات إجراء موجهة للتحويل"}
          ]
        },
        {
          title: "dashboardDesign",
          body: {
            en: "The dashboard creates a centralized environment where users can interact with AI-powered market intelligence. It supports quick insights, deeper research workflows, stock tracking, signals, smart news, and educational resources.",
            fa: "در داشبورد، کاربر می‌تواند کنار دستیار هوش مصنوعی، خلاصه‌های بازار و تحلیل‌های مفصل‌تر را ببیند، سهام و نشانه‌های معاملاتی را دنبال کند و به اخبار و مطالب آموزشی دسترسی داشته باشد.",
            ar: "توفر لوحة التحكم بيئة مركزية يتفاعل فيها المستخدمون مع ذكاء السوق المدعوم بالذكاء الاصطناعي. تدعم الرؤى السريعة ومسارات البحث الأعمق وتتبع الأسهم والإشارات والأخبار الذكية والموارد التعليمية."
          },
          items: [
            {en: "AI Assistant", fa: "دستیار هوش مصنوعی", ar: "مساعد الذكاء الاصطناعي"},
            {en: "Stock Analysis", fa: "تحلیل سهام", ar: "تحليل الأسهم"},
            {en: "Watchlists", fa: "فهرست سهام تحت پیگیری", ar: "قوائم المراقبة"},
            {en: "Trade Signals", fa: "نشانه‌های معاملاتی", ar: "إشارات التداول"},
            {en: "Smart News", fa: "اخبار گزینش‌شدهٔ بازار", ar: "أخبار ذكية"},
            {en: "Educational Resources", fa: "منابع آموزشی", ar: "موارد تعليمية"},
            {en: "User Profile & Settings", fa: "حساب کاربری و تنظیمات", ar: "الملف الشخصي والإعدادات"}
          ]
        },
        {
          title: "responsiveVersions",
          items: [
            {en: "Desktop dashboard", fa: "داشبورد روی رایانه", ar: "لوحة تحكم سطح المكتب"},
            {en: "Mobile application", fa: "برنامهٔ موبایل", ar: "تطبيق الجوال"},
            {en: "Marketing website", fa: "وب‌سایت معرفی محصول", ar: "الموقع التسويقي"}
          ]
        }
      ],
      media: [dashboard, website, mobile]
    },
    {
      id: "identity",
      body: {
        en: "The visual direction combines financial professionalism, artificial intelligence, data-driven decision-making, and modern product aesthetics. Clean layouts, structured data surfaces, and balanced accent colors communicate trust while highlighting AI-powered functionality.",
        fa: "چیدمان ساده، گروه‌بندی داده‌ها و استفادهٔ محدود از رنگ‌های تأکیدی کمک می‌کنند اطلاعات مالی خوانا بمانند و امکانات هوش مصنوعی هم به‌راحتی پیدا شوند.",
        ar: "يجمع الاتجاه البصري بين الاحتراف المالي والذكاء الاصطناعي واتخاذ القرار المدفوع بالبيانات وجماليات المنتج الحديثة. تنقل التخطيطات النظيفة وأسطح البيانات المنظمة وألوان التأكيد المتوازنة الثقة مع إبراز وظائف الذكاء الاصطناعي."
      },
      details: [
        {
          title: "visualIdentity",
          items: [
            {en: "Financial professionalism", fa: "ظاهر متناسب با یک ابزار مالی", ar: "احتراف مالي"},
            {en: "Artificial intelligence", fa: "هوش مصنوعی", ar: "ذكاء اصطناعي"},
            {en: "Data-driven decision making", fa: "تأکید بر داده‌های لازم برای تصمیم‌گیری", ar: "اتخاذ قرار مدفوع بالبيانات"},
            {en: "Modern product aesthetics", fa: "چیدمان ساده و امروزی", ar: "جماليات منتج حديثة"}
          ]
        }
      ],
      brand: brands.pomeai
    },
    {
      id: "outcome",
      body: {
        en: "The design connects a web dashboard, mobile app, and marketing site. The conversational assistant appears alongside research and market information in the product interface.",
        fa: "طرح نهایی وب‌سایت معرفی، داشبورد وب و برنامهٔ موبایل را پوشش می‌دهد. دستیار هوش مصنوعی کنار داده‌ها و تحلیل‌های بازار قرار دارد تا کاربر بتواند همان‌جا سؤالش را بپرسد.",
        ar: "يربط التصميم لوحة الويب وتطبيق الجوال وموقع التعريف. ويظهر المساعد الحواري بجانب الأبحاث ومعلومات السوق في واجهة المنتج."
      },
      deliverables: [
        {en: "Web dashboard and mobile interface", fa: "داشبورد تحت وب و رابط برنامهٔ موبایل", ar: "لوحة ويب وواجهة جوال"},
        {en: "Conversational investment assistant", fa: "دستیار سرمایه‌گذاری با امکان گفت‌وگو", ar: "مساعد استثمار حواري"},
        {en: "Marketing website", fa: "وب‌سایت معرفی محصول", ar: "موقع تسويقي"}
      ]
    }
  ]
};
