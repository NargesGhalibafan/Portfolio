import type {CaseMedia, CaseStudy} from "@/types";
import {brands} from "./brands";

const mobile: CaseMedia = {
  src: "/images/portfolio/odin-mobile.webp",
  original: "/Odinmatrix/Site/Mobile.png",
  alt: {
    en: "Odin Matrix mobile homepage",
    fa: "نمای موبایل صفحه اصلی Odin Matrix",
    ar: "واجهة الجوال للصفحة الرئيسية في Odin Matrix"
  },
  width: 904,
  height: 2200,
  kind: "mobile"
};

const website: CaseMedia = {
  src: "/images/portfolio/odin-desktop.webp",
  original: "/Odinmatrix/Site/01%20-%20HomePage.png",
  alt: {
    en: "Odin Matrix desktop homepage",
    fa: "نمای دسکتاپ صفحه اصلی Odin Matrix",
    ar: "واجهة سطح المكتب للصفحة الرئيسية في Odin Matrix"
  },
  width: 1800,
  height: 1181,
  kind: "screen"
};

export const odinmatrix: CaseStudy = {
  slug: "odinmatrix",
  name: "Odin Matrix",
  title: {en: "Giving a technology portfolio a clear front door", fa: "معرفی روشن مجموعه‌ای از محصولات تکنولوژی", ar: "مدخل واضح لمجموعة من المنتجات التقنية"},
  category: {
    en: "Technology / AI / Corporate Website",
    fa: "فناوری / هوش مصنوعی / وب‌سایت شرکتی",
    ar: "تقنية / ذكاء اصطناعي / موقع شركة"
  },
  summary: {en: "A responsive corporate site that gives each product its own space while connecting them through one brand story.", fa: "وب‌سایتی شرکتی و واکنش‌گرا که برای هر محصول فضای مستقلی در نظر می‌گیرد و آن‌ها را با یک روایت برند به هم وصل می‌کند.", ar: "موقع مؤسسي متجاوب يمنح كل منتج مساحة خاصة ويجمع المنتجات ضمن قصة علامة واحدة."},
  context: {
    en: "Odin Matrix is a technology company active in AI and digital solutions, offering products such as POME AI, a forest fire early warning system, and digital financial services. This project redesigned the company homepage to improve content structure, clarify the brand message, and create a more modern experience for users.",
    fa: "Odin Matrix یک شرکت فعال در حوزه فناوری، هوش مصنوعی و راهکارهای دیجیتال است که محصولاتی مانند POME AI، سیستم هشدار زودهنگام آتش‌سوزی جنگل‌ها و سرویس‌های مالی دیجیتال ارائه می‌دهد. هدف این پروژه بازطراحی صفحه اصلی وب‌سایت شرکت با تمرکز بر بهبود ساختار محتوا، افزایش وضوح پیام برند و ایجاد تجربه‌ای مدرن‌تر برای کاربران بود.",
    ar: "Odin Matrix شركة تعمل في مجالات التقنية والذكاء الاصطناعي والحلول الرقمية، وتقدم منتجات مثل POME AI ونظام إنذار مبكر لحرائق الغابات وخدمات مالية رقمية. هدف المشروع إلى إعادة تصميم الصفحة الرئيسية لتحسين بنية المحتوى وتوضيح رسالة العلامة وإنشاء تجربة أحدث للمستخدمين."
  },
  role: {en: "UI/UX Designer", fa: "طراح UI/UX", ar: "مصممة UI/UX"},
  scope: [
    {en: "Homepage redesign", fa: "بازطراحی صفحه اصلی", ar: "إعادة تصميم الصفحة الرئيسية"},
    {en: "Information structure improvement", fa: "بهبود ساختار اطلاعات", ar: "تحسين بنية المعلومات"},
    {en: "User interface design", fa: "طراحی رابط کاربری", ar: "تصميم واجهة المستخدم"},
    {en: "Responsive design", fa: "طراحی نسخه واکنش‌گرا", ar: "تصميم متجاوب"},
    {en: "Service introduction UX optimization", fa: "بهینه‌سازی تجربه کاربری صفحات معرفی خدمات", ar: "تحسين تجربة صفحات عرض الخدمات"}
  ],
  skills: [
    "Landing Page Design",
    "Information Architecture",
    "UI Design",
    "Responsive Design",
    "Visual Hierarchy",
    "Corporate Website Design",
    "Product Presentation",
    "UX Thinking"
  ],
  tint: "#d6e5f4",
  cover: website,
  art: {backdrop: "/images/portfolio/stages/odinmatrix.webp"},
  chapters: [
    {
      id: "challenge",
      body: {
        en: "The original website presented several different products and services in one flow, which made it harder for users to quickly understand the company's value. The redesign needed to introduce products more clearly, create stronger visual hierarchy, improve readability, make browsing smoother, and modernize the brand expression.",
        fa: "وب‌سایت اولیه شامل چندین محصول و سرویس متفاوت بود و همین موضوع باعث می‌شد کاربران در درک سریع خدمات شرکت با چالش مواجه شوند. بازطراحی باید محصولات شرکت را بهتر معرفی می‌کرد، سلسله‌مراتب بصری واضح‌تری می‌ساخت، خوانایی محتوا را افزایش می‌داد، تجربه مرور صفحات را بهبود می‌داد و هویت بصری مدرن‌تری ایجاد می‌کرد.",
        ar: "كان الموقع الأولي يعرض عدة منتجات وخدمات مختلفة ضمن تدفق واحد، مما صعّب على المستخدمين فهم قيمة الشركة بسرعة. كان على إعادة التصميم أن تعرض المنتجات بوضوح أكبر، وتبني هرمية بصرية أقوى، وتحسن قابلية القراءة، وتجعل التصفح أكثر سلاسة، وتحدث التعبير البصري للعلامة."
      }
    },
    {
      id: "approach",
      body: {
        en: "The page structure was redesigned around a clear corporate story: brand introduction, company context, trust indicators, philosophy, product showcase, contact, and footer navigation. This made the homepage easier to scan while still covering multiple business areas.",
        fa: "ساختار صفحه بر اساس یک روایت شرکتی واضح بازطراحی شد: معرفی برند، توضیح شرکت، شاخص‌های اعتماد، فلسفه شرکت، نمایش محصولات، تماس و ناوبری فوتر. این ساختار باعث شد صفحه اصلی با وجود پوشش چند حوزه کاری، قابل اسکن‌تر و قابل فهم‌تر باشد.",
        ar: "أعيد تصميم بنية الصفحة حول سرد مؤسسي واضح: تعريف العلامة، سياق الشركة، مؤشرات الثقة، فلسفة الشركة، عرض المنتجات، التواصل، وتنقل التذييل. جعل ذلك الصفحة الرئيسية أسهل في المسح رغم تغطيتها لعدة مجالات أعمال."
      },
      details: [
        {
          title: "userActivities",
          items: [
            {en: "Understand company positioning", fa: "درک جایگاه شرکت", ar: "فهم تموضع الشركة"},
            {en: "Explore main products", fa: "بررسی محصولات اصلی", ar: "استكشاف المنتجات الرئيسية"},
            {en: "Review trust indicators", fa: "بررسی شاخص‌های اعتماد", ar: "مراجعة مؤشرات الثقة"},
            {en: "Learn about company philosophy", fa: "آشنایی با فلسفه شرکت", ar: "التعرف على فلسفة الشركة"},
            {en: "Find contact entry points", fa: "پیدا کردن مسیرهای تماس", ar: "العثور على نقاط التواصل"}
          ]
        },
        {
          title: "userFlow",
          items: [
            {en: "Hero section", fa: "Hero Section", ar: "قسم البطل"},
            {en: "About company", fa: "About Company", ar: "عن الشركة"},
            {en: "Statistics & trust indicators", fa: "Statistics & Trust Indicators", ar: "الإحصاءات ومؤشرات الثقة"},
            {en: "Company philosophy", fa: "Company Philosophy", ar: "فلسفة الشركة"},
            {en: "Product showcase", fa: "Product Showcase", ar: "عرض المنتجات"},
            {en: "Contact section", fa: "Contact Section", ar: "قسم التواصل"},
            {en: "Footer navigation", fa: "Footer Navigation", ar: "تنقل التذييل"}
          ],
          ordered: true
        },
        {
          title: "uxProcess",
          items: [
            {
              en: "Grouped the content into clear, scannable sections so users could understand the company's services faster.",
              fa: "محتوا به بخش‌های مشخص و قابل اسکن تقسیم شد تا کاربران بتوانند سریع‌تر با خدمات شرکت آشنا شوند.",
              ar: "تم تقسيم المحتوى إلى أقسام واضحة وقابلة للمسح حتى يفهم المستخدمون خدمات الشركة بسرعة أكبر."
            },
            {
              en: "Separated major products such as POME AI and POME X into dedicated presentation areas.",
              fa: "محصولات اصلی مانند POME AI و POME X در بخش‌های مجزا معرفی شدند تا هر سرویس فرصت کافی برای ارائه ارزش خود داشته باشد.",
              ar: "تم فصل المنتجات الرئيسية مثل POME AI و POME X في مناطق عرض مستقلة حتى يحصل كل منتج على مساحة كافية لشرح قيمته."
            },
            {
              en: "Used stronger headings, spacing, and content grouping to improve visual hierarchy and browsing clarity.",
              fa: "با استفاده از تیترهای بزرگ‌تر، فاصله‌گذاری مناسب و دسته‌بندی بهتر محتوا، سلسله‌مراتب بصری و وضوح مرور صفحه بهبود پیدا کرد.",
              ar: "استخدمت عناوين أقوى ومسافات مناسبة وتجميعا أفضل للمحتوى لتحسين الهرمية البصرية ووضوح التصفح."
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
              en: "Main products were given separate sections so each service had enough room to communicate its value.",
              fa: "محصولات اصلی شرکت مانند POME AI و POME X در بخش‌های مجزا معرفی شدند تا هر سرویس فرصت کافی برای ارائه ارزش خود داشته باشد.",
              ar: "تم تقديم المنتجات الرئيسية في أقسام منفصلة حتى يحصل كل منتج على مساحة كافية لشرح قيمته."
            },
            {
              en: "Trust indicators such as users, years of activity, and team size were added to strengthen brand credibility.",
              fa: "آمارهایی مانند تعداد کاربران، سال‌های فعالیت و اعضای تیم به صفحه اضافه شدند تا اعتبار برند تقویت شود.",
              ar: "أضيفت مؤشرات مثل عدد المستخدمين وسنوات النشاط وحجم الفريق لتعزيز مصداقية العلامة."
            },
            {
              en: "Larger headings, spacing, and clearer content grouping improved readability and visual hierarchy.",
              fa: "تیترهای بزرگ‌تر، فاصله‌گذاری مناسب و دسته‌بندی بهتر محتوا باعث بهبود خوانایی و سلسله‌مراتب بصری شد.",
              ar: "حسنت العناوين الأكبر والمسافات المناسبة وتجميع المحتوى الواضح قابلية القراءة والهرمية البصرية."
            },
            {
              en: "Large visuals, soft graphic elements, and brand colors made the page feel more modern and professional.",
              fa: "تصاویر بزرگ، المان‌های گرافیکی نرم و رنگ‌های سازمانی باعث شدند صفحه ظاهری مدرن‌تر و حرفه‌ای‌تر پیدا کند.",
              ar: "جعلت الصور الكبيرة والعناصر الرسومية الناعمة وألوان العلامة الصفحة أكثر حداثة واحترافية."
            }
          ]
        },
        {
          title: "designSystem",
          body: {
            en: "The redesign used a consistent landing page system with reusable sections, clear content blocks, product cards, statistics modules, visual rhythm, and responsive spacing rules.",
            fa: "در بازطراحی از یک سیستم منسجم برای صفحه فرود استفاده شد که شامل سکشن‌های قابل استفاده مجدد، بلاک‌های محتوایی واضح، کارت‌های محصول، ماژول‌های آماری، ریتم بصری و قواعد فاصله‌گذاری واکنش‌گرا بود.",
            ar: "استخدمت إعادة التصميم نظام صفحة هبوط متسقا يضم أقساما قابلة لإعادة الاستخدام، وكتلا محتوية واضحة، وبطاقات منتجات، ووحدات إحصائية، وإيقاعا بصريا، وقواعد مسافات متجاوبة."
          },
          items: [
            {en: "Hero layout", fa: "چیدمان Hero", ar: "تخطيط البطل"},
            {en: "Product cards", fa: "کارت‌های محصول", ar: "بطاقات المنتجات"},
            {en: "Statistics modules", fa: "ماژول‌های آماری", ar: "وحدات الإحصاءات"},
            {en: "Content sections", fa: "سکشن‌های محتوایی", ar: "أقسام المحتوى"},
            {en: "Responsive spacing", fa: "فاصله‌گذاری واکنش‌گرا", ar: "مسافات متجاوبة"},
            {en: "Footer navigation", fa: "ناوبری فوتر", ar: "تنقل التذييل"}
          ]
        },
        {
          title: "websiteDesign",
          body: {
            en: "The homepage was redesigned as a structured corporate landing page that introduces the company, highlights products, supports trust through metrics, and guides users toward contact and service exploration.",
            fa: "صفحه اصلی به عنوان یک لندینگ شرکتی ساختاریافته بازطراحی شد؛ صفحه‌ای که شرکت را معرفی می‌کند، محصولات را برجسته می‌سازد، با شاخص‌های اعتماد اعتبار برند را تقویت می‌کند و کاربر را به سمت تماس و بررسی خدمات هدایت می‌کند.",
            ar: "أعيد تصميم الصفحة الرئيسية كصفحة هبوط مؤسسية منظمة تعرف بالشركة، وتبرز المنتجات، وتدعم الثقة عبر المؤشرات، وتوجه المستخدم نحو التواصل واستكشاف الخدمات."
          },
          items: [
            {en: "Hero Section", fa: "Hero Section", ar: "قسم البطل"},
            {en: "About Company", fa: "About Company", ar: "عن الشركة"},
            {en: "Statistics & Trust Indicators", fa: "Statistics & Trust Indicators", ar: "الإحصاءات ومؤشرات الثقة"},
            {en: "Company Philosophy", fa: "Company Philosophy", ar: "فلسفة الشركة"},
            {en: "Product Showcase", fa: "Product Showcase", ar: "عرض المنتجات"},
            {en: "Contact Section", fa: "Contact Section", ar: "قسم التواصل"},
            {en: "Footer Navigation", fa: "Footer Navigation", ar: "تنقل التذييل"}
          ]
        },
        {
          title: "responsiveVersions",
          items: [
            {en: "Desktop", fa: "دسکتاپ", ar: "سطح المكتب"},
            {en: "Tablet", fa: "تبلت", ar: "الجهاز اللوحي"},
            {en: "Mobile", fa: "موبایل", ar: "الجوال"}
          ]
        }
      ],
      media: [website, mobile]
    },
    {
      id: "identity",
      body: {
        en: "The visual identity balanced technology, innovation, trust, and environmental sustainability. A blue and turquoise palette was used to strengthen the sense of technology and credibility, while large images and soft graphic elements made the page feel more modern and professional.",
        fa: "در این بازطراحی تلاش شد میان مفاهیم تکنولوژی، نوآوری، اعتماد و پایداری محیط زیست تعادل ایجاد شود. پالت رنگی مبتنی بر آبی و فیروزه‌ای انتخاب شد تا حس فناوری و اعتماد تقویت شود و استفاده از تصاویر بزرگ و المان‌های گرافیکی نرم، ظاهر صفحه را مدرن‌تر و حرفه‌ای‌تر کند.",
        ar: "سعت الهوية البصرية إلى الموازنة بين التقنية والابتكار والثقة والاستدامة البيئية. اختيرت لوحة ألوان تعتمد على الأزرق والفيروزي لتعزيز الإحساس بالتقنية والمصداقية، بينما جعلت الصور الكبيرة والعناصر الرسومية الناعمة الصفحة أكثر حداثة واحترافية."
      },
      details: [
        {
          title: "visualIdentity",
          items: [
            {en: "Technology", fa: "تکنولوژی", ar: "التقنية"},
            {en: "Innovation", fa: "نوآوری", ar: "الابتكار"},
            {en: "Trust", fa: "اعتماد", ar: "الثقة"},
            {en: "Environmental sustainability", fa: "پایداری محیط زیست", ar: "الاستدامة البيئية"},
            {en: "Blue and turquoise palette", fa: "پالت رنگی آبی و فیروزه‌ای", ar: "لوحة أزرق وفيروزي"}
          ]
        }
      ],
      brand: brands.odinmatrix
    },
    {
      id: "outcome",
      body: {
        en: "The design pairs a responsive homepage with dedicated sections for products, services, and contact. Separate sections let each product explain its value within the same site.",
        fa: "طرح نهایی یک صفحهٔ اصلی واکنش‌گرا با بخش‌های مستقل محصول، خدمات و تماس است. این ساختار به هر محصول فضای مشخصی برای بیان ارزشش می‌دهد.",
        ar: "يجمع التصميم صفحة رئيسية متجاوبة مع أقسام مخصصة للمنتجات والخدمات والتواصل. ويتيح لكل منتج مساحة مستقلة لشرح قيمته داخل الموقع نفسه."
      },
      deliverables: [
        {en: "Responsive corporate homepage", fa: "صفحهٔ اصلی شرکتی واکنش‌گرا", ar: "صفحة رئيسية مؤسسية متجاوبة"},
        {en: "Dedicated product and service sections", fa: "بخش‌های مستقل محصول و خدمات", ar: "أقسام مخصصة للمنتجات والخدمات"}
      ]
    }
  ]
};
