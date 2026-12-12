import type {CaseMedia, CaseStudy} from "@/types";
import {brands} from "./brands";

const mobile: CaseMedia = {
  src: "/Pome%20AI/Dashboard/Dashboard-iphone.png",
  alt: {
    en: "POME AI mobile dashboard",
    fa: "داشبورد موبایل POME AI",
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
    fa: "لندینگ پیج POME AI",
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
    fa: "داشبورد وب POME AI",
    ar: "لوحة تحكم الويب في POME AI"
  },
  width: 2880,
  height: 1960,
  kind: "screen"
};

export const pomeai: CaseStudy = {
  slug: "pome-ai",
  name: "POME AI",
  title: {en: "From market data to a conversation", fa: "از داده‌های بازار تا گفت‌وگو", ar: "من بيانات السوق إلى محادثة"},
  category: {
    en: "Fintech / AI / Web, Dashboard & Mobile",
    fa: "فین‌تک / هوش مصنوعی / وب، داشبورد و موبایل",
    ar: "فنتك / ذكاء اصطناعي / ويب ولوحة تحكم وجوال"
  },
  summary: {en: "An investing platform that brings market research and conversational AI into the same web and mobile experience.", fa: "پلتفرم سرمایه‌گذاری که تحقیق بازار و گفت‌وگو با هوش مصنوعی را در یک تجربهٔ مشترک وب و موبایل کنار هم می‌آورد.", ar: "منصة استثمار تجمع أبحاث السوق والذكاء الاصطناعي الحواري في تجربة واحدة عبر الويب والجوال."},
  context: {
    en: "POME AI is an AI-powered investment platform designed to help investors make more informed financial decisions through market analysis, AI-generated insights, stock evaluations, smart news monitoring, and educational content. The project included a responsive marketing website, a web-based dashboard, and a mobile application experience focused on simplifying financial research and making investment intelligence more accessible.",
    fa: "POME AI یک پلتفرم سرمایه‌گذاری مبتنی بر هوش مصنوعی است که به سرمایه‌گذاران کمک می‌کند با استفاده از تحلیل بازار، بینش‌های تولیدشده توسط AI، ارزیابی سهام، پایش هوشمند اخبار و محتوای آموزشی تصمیم‌های مالی آگاهانه‌تری بگیرند. این پروژه شامل طراحی وب‌سایت مارکتینگ واکنش‌گرا، داشبورد تحت وب و تجربه اپلیکیشن موبایل بود که همگی بر ساده‌سازی تحقیقات مالی و دسترس‌پذیرتر کردن هوشمندی سرمایه‌گذاری تمرکز داشتند.",
    ar: "POME AI منصة استثمار مدعومة بالذكاء الاصطناعي تساعد المستثمرين على اتخاذ قرارات مالية أكثر وعيا عبر تحليل السوق والرؤى المولدة بالذكاء الاصطناعي وتقييم الأسهم ومراقبة الأخبار الذكية والمحتوى التعليمي. شمل المشروع موقعا تسويقيا متجاوبا ولوحة تحكم ويب وتجربة تطبيق جوال تركز على تبسيط البحث المالي وجعل ذكاء الاستثمار أكثر سهولة في الوصول."
  },
  role: {en: "UI/UX Designer", fa: "طراح UI/UX", ar: "مصممة UI/UX"},
  scope: [
    {en: "Product design", fa: "طراحی محصول", ar: "تصميم المنتج"},
    {en: "UX strategy", fa: "استراتژی UX", ar: "استراتيجية تجربة المستخدم"},
    {en: "Landing page design", fa: "طراحی لندینگ پیج", ar: "تصميم صفحة الهبوط"},
    {en: "Dashboard design", fa: "طراحی داشبورد", ar: "تصميم لوحة التحكم"},
    {en: "Mobile app design", fa: "طراحی اپلیکیشن موبایل", ar: "تصميم تطبيق الجوال"},
    {en: "Design system creation", fa: "طراحی سیستم طراحی", ar: "إنشاء نظام التصميم"},
    {en: "User flow design", fa: "طراحی جریان‌های کاربری", ar: "تصميم تدفقات المستخدم"},
    {en: "Responsive design", fa: "طراحی واکنش‌گرا", ar: "تصميم متجاوب"},
    {en: "Developer handoff", fa: "تحویل به توسعه‌دهنده", ar: "تسليم للمطورين"}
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
        fa: "پلتفرم‌های مالی معمولاً کاربران را با حجم زیادی از داده‌های بازار، شاخص‌های تکنیکال و اصطلاحات پیچیده سرمایه‌گذاری روبه‌رو می‌کنند. چالش اصلی این بود که تحلیل بازار ساده‌تر شود، بینش‌های AI قابل فهم‌تر شوند، بار اطلاعاتی کاهش یابد، دسترسی برای سرمایه‌گذاران مبتدی بهتر شود و در عین حال اعتماد و اعتبار برای معامله‌گران حرفه‌ای حفظ شود.",
        ar: "غالبا ما ترهق المنصات المالية المستخدمين بكميات كبيرة من بيانات السوق والمؤشرات الفنية والمصطلحات الاستثمارية المعقدة. كان التحدي هو تبسيط تحليل السوق، وجعل رؤى الذكاء الاصطناعي أسهل فهما، وتقليل الحمل المعلوماتي، وتحسين الوصول للمستثمرين المبتدئين، مع الحفاظ على الثقة والمصداقية للمتداولين ذوي الخبرة."
      }
    },
    {
      id: "approach",
      body: {
        en: "The product journey was structured around a clear flow: landing page, account creation, dashboard access, AI questions, market analysis, stock and signal tracking, and investment decision-making. This minimized friction between research and action.",
        fa: "مسیر محصول بر اساس یک جریان واضح شکل گرفت: لندینگ پیج، ایجاد حساب، ورود به داشبورد، پرسیدن سؤال از AI، بررسی تحلیل بازار، پیگیری سهام و سیگنال‌ها و تصمیم‌گیری سرمایه‌گذاری. این ساختار فاصله بین تحقیق و اقدام را کاهش می‌دهد.",
        ar: "تم تنظيم رحلة المنتج حول تدفق واضح: صفحة الهبوط، إنشاء الحساب، الوصول إلى لوحة التحكم، أسئلة الذكاء الاصطناعي، تحليل السوق، تتبع الأسهم والإشارات، واتخاذ القرار الاستثماري. قلل ذلك الاحتكاك بين البحث والتنفيذ."
      },
      details: [
        {
          title: "userActivities",
          items: [
            {en: "Analyze stocks", fa: "تحلیل سهام", ar: "تحليل الأسهم"},
            {en: "Discover investment opportunities", fa: "کشف فرصت‌های سرمایه‌گذاری", ar: "اكتشاف فرص الاستثمار"},
            {en: "Follow market trends", fa: "دنبال کردن روندهای بازار", ar: "متابعة اتجاهات السوق"},
            {en: "Receive AI-generated recommendations", fa: "دریافت پیشنهادهای تولیدشده توسط AI", ar: "تلقي توصيات مولدة بالذكاء الاصطناعي"},
            {en: "Learn investment concepts", fa: "یادگیری مفاهیم سرمایه‌گذاری", ar: "تعلم مفاهيم الاستثمار"},
            {en: "Track personal watchlists", fa: "پیگیری واچ‌لیست شخصی", ar: "تتبع قوائم المراقبة الشخصية"},
            {en: "Access financial reports", fa: "دسترسی به گزارش‌های مالی", ar: "الوصول إلى التقارير المالية"}
          ]
        },
        {
          title: "userFlow",
          items: [
            {en: "Landing page", fa: "Landing Page", ar: "صفحة الهبوط"},
            {en: "Account creation", fa: "ایجاد حساب", ar: "إنشاء حساب"},
            {en: "Dashboard access", fa: "ورود به داشبورد", ar: "الوصول إلى لوحة التحكم"},
            {en: "Ask AI questions", fa: "پرسیدن سؤال از AI", ar: "طرح أسئلة على الذكاء الاصطناعي"},
            {en: "Review market analysis", fa: "بررسی تحلیل بازار", ar: "مراجعة تحليل السوق"},
            {en: "Track stocks & signals", fa: "پیگیری سهام و سیگنال‌ها", ar: "تتبع الأسهم والإشارات"},
            {en: "Make investment decisions", fa: "تصمیم‌گیری سرمایه‌گذاری", ar: "اتخاذ قرارات استثمارية"}
          ],
          ordered: true
        },
        {
          title: "uxProcess",
          items: [
            {
              en: "Mapped the most common investor goals and turned them into the foundation for dashboard and mobile workflows.",
              fa: "اهداف پرتکرار سرمایه‌گذاران شناسایی شد و به مبنای طراحی جریان‌های داشبورد و موبایل تبدیل شد.",
              ar: "تم تحديد أكثر أهداف المستثمرين شيوعا وتحويلها إلى أساس لتدفقات لوحة التحكم والجوال."
            },
            {
              en: "Designed the product architecture to reduce friction between research, AI interaction, and decision-making.",
              fa: "معماری محصول طوری طراحی شد که فاصله بین تحقیق، تعامل با AI و تصمیم‌گیری مالی کاهش یابد.",
              ar: "صممت بنية المنتج لتقليل الاحتكاك بين البحث والتفاعل مع الذكاء الاصطناعي واتخاذ القرار."
            },
            {
              en: "Balanced quick insights with deeper research paths so the product could serve beginner investors and experienced traders.",
              fa: "بین بینش‌های سریع و مسیرهای تحقیق عمیق‌تر تعادل ایجاد شد تا محصول هم برای سرمایه‌گذاران مبتدی و هم برای معامله‌گران باتجربه کاربردی باشد.",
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
              fa: "رابط گفت‌وگومحور AI به کاربران اجازه می‌دهد به جای جابه‌جایی بین گزارش‌ها و داشبوردهای متعدد، سؤال‌های سرمایه‌گذاری خود را مستقیم بپرسند.",
              ar: "تتيح واجهة الذكاء الاصطناعي الحوارية للمستخدمين طرح أسئلة استثمارية مباشرة بدلا من التنقل بين تقارير ولوحات متعددة."
            },
            {
              en: "Complex financial metrics were translated into structured, easier-to-understand summaries.",
              fa: "شاخص‌های پیچیده مالی به خلاصه‌های ساختاریافته و قابل فهم‌تر تبدیل شدند.",
              ar: "تم تحويل المقاييس المالية المعقدة إلى ملخصات منظمة وأسهل فهما."
            },
            {
              en: "Visual language and interaction patterns stayed consistent across web, dashboard, and mobile experiences.",
              fa: "زبان بصری و الگوهای تعاملی در وب، داشبورد و موبایل یکپارچه باقی ماندند.",
              ar: "بقيت اللغة البصرية وأنماط التفاعل متسقة عبر الويب ولوحة التحكم والجوال."
            },
            {
              en: "Progressive information disclosure reduced cognitive load and helped users focus on relevant insights.",
              fa: "نمایش تدریجی اطلاعات باعث کاهش بار ذهنی شد و به کاربران کمک کرد روی بینش‌های مرتبط تمرکز کنند.",
              ar: "قلل الكشف التدريجي عن المعلومات العبء الذهني وساعد المستخدمين على التركيز على الرؤى ذات الصلة."
            }
          ]
        },
        {
          title: "designSystem",
          body: {
            en: "A scalable design system was created to support future product growth across marketing, dashboard, and mobile experiences. Components included buttons, cards, data tables, input fields, navigation elements, signal badges, market status indicators, and mobile components.",
            fa: "یک سیستم طراحی مقیاس‌پذیر برای پشتیبانی از رشد آینده محصول در تجربه‌های مارکتینگ، داشبورد و موبایل ایجاد شد. کامپوننت‌ها شامل دکمه‌ها، کارت‌ها، جداول داده، فیلدهای ورودی، عناصر ناوبری، بج‌های سیگنال، نشانگرهای وضعیت بازار و کامپوننت‌های موبایل بودند.",
            ar: "تم إنشاء نظام تصميم قابل للتوسع لدعم نمو المنتج عبر التسويق ولوحة التحكم وتجارب الجوال. شملت المكونات الأزرار والبطاقات وجداول البيانات وحقول الإدخال وعناصر التنقل وشارات الإشارات ومؤشرات حالة السوق ومكونات الجوال."
          },
          items: [
            {en: "Buttons", fa: "دکمه‌ها", ar: "الأزرار"},
            {en: "Cards", fa: "کارت‌ها", ar: "البطاقات"},
            {en: "Data tables", fa: "جداول داده", ar: "جداول البيانات"},
            {en: "Input fields", fa: "فیلدهای ورودی", ar: "حقول الإدخال"},
            {en: "Navigation elements", fa: "عناصر ناوبری", ar: "عناصر التنقل"},
            {en: "Signal badges", fa: "بج‌های سیگنال", ar: "شارات الإشارات"},
            {en: "Market status indicators", fa: "نشانگرهای وضعیت بازار", ar: "مؤشرات حالة السوق"},
            {en: "Mobile components", fa: "کامپوننت‌های موبایل", ar: "مكونات الجوال"}
          ]
        },
        {
          title: "websiteDesign",
          body: {
            en: "The landing page introduces the platform and communicates the value of AI-powered investing through product introduction, key features, AI capabilities, pricing plans, educational content, smart market news, and conversion-focused calls to action.",
            fa: "لندینگ پیج برای معرفی پلتفرم و انتقال ارزش سرمایه‌گذاری مبتنی بر AI طراحی شد؛ شامل معرفی محصول، قابلیت‌های کلیدی، توانایی‌های AI، پلن‌های قیمت‌گذاری، محتوای آموزشی، اخبار هوشمند بازار و CTAهای متمرکز بر تبدیل کاربر.",
            ar: "تعرف صفحة الهبوط بالمنصة وتنقل قيمة الاستثمار المدعوم بالذكاء الاصطناعي عبر تعريف المنتج والميزات الرئيسية وقدرات الذكاء الاصطناعي وخطط التسعير والمحتوى التعليمي والأخبار الذكية ودعوات إجراء موجهة للتحويل."
          },
          items: [
            {en: "Product introduction", fa: "معرفی محصول", ar: "تعريف المنتج"},
            {en: "Key platform features", fa: "قابلیت‌های کلیدی پلتفرم", ar: "ميزات المنصة الرئيسية"},
            {en: "AI capabilities", fa: "توانایی‌های AI", ar: "قدرات الذكاء الاصطناعي"},
            {en: "Pricing plans", fa: "پلن‌های قیمت‌گذاری", ar: "خطط التسعير"},
            {en: "Educational content", fa: "محتوای آموزشی", ar: "محتوى تعليمي"},
            {en: "Smart market news", fa: "اخبار هوشمند بازار", ar: "أخبار السوق الذكية"},
            {en: "Conversion-focused CTAs", fa: "CTAهای متمرکز بر تبدیل", ar: "دعوات إجراء موجهة للتحويل"}
          ]
        },
        {
          title: "dashboardDesign",
          body: {
            en: "The dashboard creates a centralized environment where users can interact with AI-powered market intelligence. It supports quick insights, deeper research workflows, stock tracking, signals, smart news, and educational resources.",
            fa: "داشبورد یک محیط متمرکز ایجاد می‌کند که کاربران در آن می‌توانند با هوشمندی بازار مبتنی بر AI تعامل کنند. این تجربه از بینش‌های سریع، جریان‌های تحقیق عمیق‌تر، پیگیری سهام، سیگنال‌ها، اخبار هوشمند و منابع آموزشی پشتیبانی می‌کند.",
            ar: "توفر لوحة التحكم بيئة مركزية يتفاعل فيها المستخدمون مع ذكاء السوق المدعوم بالذكاء الاصطناعي. تدعم الرؤى السريعة ومسارات البحث الأعمق وتتبع الأسهم والإشارات والأخبار الذكية والموارد التعليمية."
          },
          items: [
            {en: "AI Assistant", fa: "دستیار AI", ar: "مساعد الذكاء الاصطناعي"},
            {en: "Stock Analysis", fa: "تحلیل سهام", ar: "تحليل الأسهم"},
            {en: "Watchlists", fa: "واچ‌لیست‌ها", ar: "قوائم المراقبة"},
            {en: "Trade Signals", fa: "سیگنال‌های معامله", ar: "إشارات التداول"},
            {en: "Smart News", fa: "اخبار هوشمند", ar: "أخبار ذكية"},
            {en: "Educational Resources", fa: "منابع آموزشی", ar: "موارد تعليمية"},
            {en: "User Profile & Settings", fa: "پروفایل و تنظیمات کاربر", ar: "الملف الشخصي والإعدادات"}
          ]
        },
        {
          title: "responsiveVersions",
          items: [
            {en: "Desktop dashboard", fa: "داشبورد دسکتاپ", ar: "لوحة تحكم سطح المكتب"},
            {en: "Mobile application", fa: "اپلیکیشن موبایل", ar: "تطبيق الجوال"},
            {en: "Marketing website", fa: "وب‌سایت مارکتینگ", ar: "الموقع التسويقي"}
          ]
        }
      ],
      media: [dashboard, website, mobile]
    },
    {
      id: "identity",
      body: {
        en: "The visual direction combines financial professionalism, artificial intelligence, data-driven decision-making, and modern product aesthetics. Clean layouts, structured data surfaces, and balanced accent colors communicate trust while highlighting AI-powered functionality.",
        fa: "هویت بصری ترکیبی از حرفه‌ای بودن مالی، هوش مصنوعی، تصمیم‌گیری داده‌محور و زیبایی‌شناسی محصول مدرن است. چیدمان‌های تمیز، سطوح داده ساختاریافته و رنگ‌های تأکیدی متعادل، اعتماد را منتقل می‌کنند و همزمان قابلیت‌های مبتنی بر AI را برجسته می‌سازند.",
        ar: "يجمع الاتجاه البصري بين الاحتراف المالي والذكاء الاصطناعي واتخاذ القرار المدفوع بالبيانات وجماليات المنتج الحديثة. تنقل التخطيطات النظيفة وأسطح البيانات المنظمة وألوان التأكيد المتوازنة الثقة مع إبراز وظائف الذكاء الاصطناعي."
      },
      details: [
        {
          title: "visualIdentity",
          items: [
            {en: "Financial professionalism", fa: "حرفه‌ای بودن مالی", ar: "احتراف مالي"},
            {en: "Artificial intelligence", fa: "هوش مصنوعی", ar: "ذكاء اصطناعي"},
            {en: "Data-driven decision making", fa: "تصمیم‌گیری داده‌محور", ar: "اتخاذ قرار مدفوع بالبيانات"},
            {en: "Modern product aesthetics", fa: "زیبایی‌شناسی محصول مدرن", ar: "جماليات منتج حديثة"}
          ]
        }
      ],
      brand: brands.pomeai
    },
    {
      id: "outcome",
      body: {
        en: "The design connects a web dashboard, mobile app, and marketing site. The conversational assistant appears alongside research and market information in the product interface.",
        fa: "طرح نهایی داشبورد وب، اپ موبایل و وب‌سایت معرفی را به هم وصل می‌کند. دستیار گفت‌وگومحور در رابط محصول کنار اطلاعات و تحقیقات بازار قرار دارد.",
        ar: "يربط التصميم لوحة الويب وتطبيق الجوال وموقع التعريف. ويظهر المساعد الحواري بجانب الأبحاث ومعلومات السوق في واجهة المنتج."
      },
      deliverables: [
        {en: "Web dashboard and mobile interface", fa: "داشبورد وب و رابط موبایل", ar: "لوحة ويب وواجهة جوال"},
        {en: "Conversational investment assistant", fa: "دستیار گفت‌وگومحور سرمایه‌گذاری", ar: "مساعد استثمار حواري"},
        {en: "Marketing website", fa: "وب‌سایت بازاریابی", ar: "موقع تسويقي"}
      ]
    }
  ]
};
