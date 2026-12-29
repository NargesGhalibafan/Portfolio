import type {CaseMedia, CaseStudy} from "@/types";
import {brands} from "./brands";

const mobile: CaseMedia = {
  src: "/images/portfolio/odin-mobile.webp",
  original: "/Odinmatrix/Site/Mobile.png",
  alt: {
    en: "Odin Matrix mobile homepage",
    fa: "صفحهٔ اصلی Odin Matrix روی گوشی",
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
    fa: "صفحهٔ اصلی Odin Matrix روی رایانه",
    ar: "واجهة سطح المكتب للصفحة الرئيسية في Odin Matrix"
  },
  width: 1800,
  height: 1181,
  kind: "screen"
};

export const odinmatrix: CaseStudy = {
  slug: "odinmatrix",
  name: "Odin Matrix",
  title: {en: "Giving a technology portfolio a clear front door", fa: "معرفی چند محصول در یک وب‌سایت", ar: "مدخل واضح لمجموعة من المنتجات التقنية"},
  category: {
    en: "Technology / AI / Corporate Website",
    fa: "فناوری / هوش مصنوعی / وب‌سایت شرکتی",
    ar: "تقنية / ذكاء اصطناعي / موقع شركة"
  },
  summary: {en: "A responsive corporate site that gives each product its own space while connecting them through one brand story.", fa: "در این وب‌سایت شرکتی، هر محصول بخش معرفی خودش را دارد و بازدیدکننده می‌تواند ارتباط آن را با فعالیت‌های شرکت بفهمد. چیدمان سایت با اندازهٔ صفحه سازگار است.", ar: "موقع مؤسسي متجاوب يمنح كل منتج مساحة خاصة ويجمع المنتجات ضمن قصة علامة واحدة."},
  context: {
    en: "Odin Matrix is a technology company active in AI and digital solutions, offering products such as POME AI, a forest fire early warning system, and digital financial services. This project redesigned the company homepage to improve content structure, clarify the brand message, and create a more modern experience for users.",
    fa: "Odin Matrix در زمینهٔ هوش مصنوعی و فناوری فعالیت می‌کند. POME AI، سامانهٔ هشدار زودهنگام آتش‌سوزی جنگل‌ها و خدمات مالی دیجیتال از محصولات آن‌اند. در این پروژه صفحهٔ اصلی سایت را بازطراحی کردم تا بازدیدکننده راحت‌تر بفهمد شرکت چه می‌کند و چه محصولاتی دارد.",
    ar: "Odin Matrix شركة تعمل في مجالات التقنية والذكاء الاصطناعي والحلول الرقمية، وتقدم منتجات مثل POME AI ونظام إنذار مبكر لحرائق الغابات وخدمات مالية رقمية. هدف المشروع إلى إعادة تصميم الصفحة الرئيسية لتحسين بنية المحتوى وتوضيح رسالة العلامة وإنشاء تجربة أحدث للمستخدمين."
  },
  role: {en: "UI/UX Designer", fa: "طراح رابط و تجربهٔ کاربری", ar: "مصممة UI/UX"},
  scope: [
    {en: "Homepage redesign", fa: "بازطراحی صفحهٔ اصلی", ar: "إعادة تصميم الصفحة الرئيسية"},
    {en: "Information structure improvement", fa: "بهبود ساختار اطلاعات", ar: "تحسين بنية المعلومات"},
    {en: "User interface design", fa: "طراحی رابط کاربری", ar: "تصميم واجهة المستخدم"},
    {en: "Responsive design", fa: "طراحی برای اندازه‌های مختلف صفحه", ar: "تصميم متجاوب"},
    {en: "Service introduction UX optimization", fa: "ساده‌تر کردن مرور و درک خدمات", ar: "تحسين تجربة صفحات عرض الخدمات"}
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
  art: {backdrop: "/images/portfolio/stages/odinmatrix.webp", companion: mobile},
  chapters: [
    {
      id: "challenge",
      body: {
        en: "The original website presented several different products and services in one flow, which made it harder for users to quickly understand the company's value. The redesign needed to introduce products more clearly, create stronger visual hierarchy, improve readability, make browsing smoother, and modernize the brand expression.",
        fa: "در سایت قبلی، کنار هم قرار گرفتن محصولات و خدمات متفاوت باعث می‌شد بازدیدکننده دیرتر بفهمد شرکت چه کار می‌کند. باید محتوا را طوری مرتب می‌کردم که معرفی شرکت، تفاوت محصولات و مسیرهای ارتباطی در یک مرور کوتاه روشن باشند.",
        ar: "كان الموقع الأولي يعرض عدة منتجات وخدمات مختلفة ضمن تدفق واحد، مما صعّب على المستخدمين فهم قيمة الشركة بسرعة. كان على إعادة التصميم أن تعرض المنتجات بوضوح أكبر، وتبني هرمية بصرية أقوى، وتحسن قابلية القراءة، وتجعل التصفح أكثر سلاسة، وتحدث التعبير البصري للعلامة."
      }
    },
    {
      id: "approach",
      body: {
        en: "The page structure was redesigned around a clear corporate story: brand introduction, company context, trust indicators, philosophy, product showcase, contact, and footer navigation. This made the homepage easier to scan while still covering multiple business areas.",
        fa: "صفحه با معرفی شرکت شروع می‌شود و بعد به آمار فعالیت، دیدگاه شرکت، معرفی محصولات و راه‌های تماس می‌رسد. این ترتیب کمک می‌کند بازدیدکننده اول با شرکت آشنا شود و بعد سراغ محصولی برود که به آن نیاز دارد.",
        ar: "أعيد تصميم بنية الصفحة حول سرد مؤسسي واضح: تعريف العلامة، سياق الشركة، مؤشرات الثقة، فلسفة الشركة، عرض المنتجات، التواصل، وتنقل التذييل. جعل ذلك الصفحة الرئيسية أسهل في المسح رغم تغطيتها لعدة مجالات أعمال."
      },
      details: [
        {
          title: "userActivities",
          items: [
            {en: "Understand company positioning", fa: "آشنایی با حوزهٔ فعالیت شرکت", ar: "فهم تموضع الشركة"},
            {en: "Explore main products", fa: "بررسی محصولات اصلی", ar: "استكشاف المنتجات الرئيسية"},
            {en: "Review trust indicators", fa: "مرور آمار و سابقهٔ فعالیت", ar: "مراجعة مؤشرات الثقة"},
            {en: "Learn about company philosophy", fa: "آشنایی با دیدگاه شرکت", ar: "التعرف على فلسفة الشركة"},
            {en: "Find contact entry points", fa: "پیدا کردن راه‌های تماس", ar: "العثور على نقاط التواصل"}
          ]
        },
        {
          title: "userFlow",
          items: [
            {en: "Hero section", fa: "بخش آغازین صفحه", ar: "قسم البطل"},
            {en: "About company", fa: "معرفی شرکت", ar: "عن الشركة"},
            {en: "Statistics & trust indicators", fa: "آمار و سابقهٔ فعالیت", ar: "الإحصاءات ومؤشرات الثقة"},
            {en: "Company philosophy", fa: "دیدگاه شرکت", ar: "فلسفة الشركة"},
            {en: "Product showcase", fa: "معرفی محصولات", ar: "عرض المنتجات"},
            {en: "Contact section", fa: "راه‌های تماس", ar: "قسم التواصل"},
            {en: "Footer navigation", fa: "پیوندهای پایین صفحه", ar: "تنقل التذييل"}
          ],
          ordered: true
        },
        {
          title: "uxProcess",
          items: [
            {
              en: "Grouped the content into clear, scannable sections so users could understand the company's services faster.",
              fa: "محتوا را به بخش‌هایی با موضوع مشخص تقسیم کردم تا بازدیدکننده در یک مرور کوتاه با خدمات آشنا شود.",
              ar: "تم تقسيم المحتوى إلى أقسام واضحة وقابلة للمسح حتى يفهم المستخدمون خدمات الشركة بسرعة أكبر."
            },
            {
              en: "Separated major products such as POME AI and POME X into dedicated presentation areas.",
              fa: "برای محصولاتی مانند POME AI و POME X بخش‌های جدا در نظر گرفتم تا کاربرد هرکدام روشن باشد.",
              ar: "تم فصل المنتجات الرئيسية مثل POME AI و POME X في مناطق عرض مستقلة حتى يحصل كل منتج على مساحة كافية لشرح قيمته."
            },
            {
              en: "Used stronger headings, spacing, and content grouping to improve visual hierarchy and browsing clarity.",
              fa: "تیترها را مشخص‌تر و فاصلهٔ بخش‌ها را بیشتر کردم تا خواننده راحت‌تر موضوع و اهمیت هر بخش را تشخیص بدهد.",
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
              fa: "محصولات اصلی هرکدام بخش معرفی خودشان را دارند. بازدیدکننده می‌تواند جداگانه ببیند هر محصول چه کاری انجام می‌دهد.",
              ar: "تم تقديم المنتجات الرئيسية في أقسام منفصلة حتى يحصل كل منتج على مساحة كافية لشرح قيمته."
            },
            {
              en: "Trust indicators such as users, years of activity, and team size were added to strengthen brand credibility.",
              fa: "تعداد کاربران، سال‌های فعالیت و اندازهٔ تیم را در صفحه آوردم تا بازدیدکننده تصویری روشن‌تر از سابقه و ابعاد شرکت داشته باشد.",
              ar: "أضيفت مؤشرات مثل عدد المستخدمين وسنوات النشاط وحجم الفريق لتعزيز مصداقية العلامة."
            },
            {
              en: "Larger headings, spacing, and clearer content grouping improved readability and visual hierarchy.",
              fa: "تیترهای درشت‌تر، فاصلهٔ بیشتر و دسته‌بندی محتوا کمک می‌کنند بخش‌ها هنگام مرور سریع از هم تشخیص داده شوند.",
              ar: "حسنت العناوين الأكبر والمسافات المناسبة وتجميع المحتوى الواضح قابلية القراءة والهرمية البصرية."
            },
            {
              en: "Large visuals, soft graphic elements, and brand colors made the page feel more modern and professional.",
              fa: "از عکس‌های بزرگ، شکل‌های ساده و رنگ‌های برند استفاده کردم تا صفحه ظاهری یکدست داشته باشد.",
              ar: "جعلت الصور الكبيرة والعناصر الرسومية الناعمة وألوان العلامة الصفحة أكثر حداثة واحترافية."
            }
          ]
        },
        {
          title: "designSystem",
          body: {
            en: "The redesign used a consistent landing page system with reusable sections, clear content blocks, product cards, statistics modules, visual rhythm, and responsive spacing rules.",
            fa: "برای بازطراحی صفحهٔ اصلی، مجموعه‌ای از اجزای قابل استفادهٔ مجدد ساختم؛ از کارت معرفی محصول و بخش آمار تا بخش‌های محتوایی و قواعد فاصله‌گذاری در اندازه‌های مختلف صفحه.",
            ar: "استخدمت إعادة التصميم نظام صفحة هبوط متسقا يضم أقساما قابلة لإعادة الاستخدام، وكتلا محتوية واضحة، وبطاقات منتجات، ووحدات إحصائية، وإيقاعا بصريا، وقواعد مسافات متجاوبة."
          },
          items: [
            {en: "Hero layout", fa: "چیدمان بخش آغازین", ar: "تخطيط البطل"},
            {en: "Product cards", fa: "کارت‌های محصول", ar: "بطاقات المنتجات"},
            {en: "Statistics modules", fa: "بخش‌های نمایش آمار", ar: "وحدات الإحصاءات"},
            {en: "Content sections", fa: "بخش‌های محتوایی", ar: "أقسام المحتوى"},
            {en: "Responsive spacing", fa: "فاصله‌گذاری متناسب با اندازهٔ صفحه", ar: "مسافات متجاوبة"},
            {en: "Footer navigation", fa: "پیوندهای پایین صفحه", ar: "تنقل التذييل"}
          ]
        },
        {
          title: "websiteDesign",
          body: {
            en: "The homepage was redesigned as a structured corporate landing page that introduces the company, highlights products, supports trust through metrics, and guides users toward contact and service exploration.",
            fa: "صفحهٔ اصلی از معرفی شرکت شروع می‌شود و بازدیدکننده را به بخش محصولات، آمار فعالیت و راه‌های تماس می‌رساند. چیدمان هر بخش بر اساس کاری شکل گرفته که بازدیدکننده در آن مرحله می‌خواهد انجام بدهد.",
            ar: "أعيد تصميم الصفحة الرئيسية كصفحة هبوط مؤسسية منظمة تعرف بالشركة، وتبرز المنتجات، وتدعم الثقة عبر المؤشرات، وتوجه المستخدم نحو التواصل واستكشاف الخدمات."
          },
          items: [
            {en: "Hero Section", fa: "بخش آغازین صفحه", ar: "قسم البطل"},
            {en: "About Company", fa: "معرفی شرکت", ar: "عن الشركة"},
            {en: "Statistics & Trust Indicators", fa: "آمار و سابقهٔ فعالیت", ar: "الإحصاءات ومؤشرات الثقة"},
            {en: "Company Philosophy", fa: "دیدگاه شرکت", ar: "فلسفة الشركة"},
            {en: "Product Showcase", fa: "معرفی محصولات", ar: "عرض المنتجات"},
            {en: "Contact Section", fa: "راه‌های تماس", ar: "قسم التواصل"},
            {en: "Footer Navigation", fa: "پیوندهای پایین صفحه", ar: "تنقل التذييل"}
          ]
        },
        {
          title: "responsiveVersions",
          items: [
            {en: "Desktop", fa: "رایانه", ar: "سطح المكتب"},
            {en: "Tablet", fa: "تبلت", ar: "الجهاز اللوحي"},
            {en: "Mobile", fa: "گوشی", ar: "الجوال"}
          ]
        }
      ],
      media: [website, mobile]
    },
    {
      id: "identity",
      body: {
        en: "The visual identity balanced technology, innovation, trust, and environmental sustainability. A blue and turquoise palette was used to strengthen the sense of technology and credibility, while large images and soft graphic elements made the page feel more modern and professional.",
        fa: "آبی و فیروزه‌ای را برای بیان موضوع فناوری و ایجاد حس اطمینان انتخاب کردم. عکس‌های بزرگ و شکل‌های نرم، زبان بصری مشترکی به بخش‌های فناوری و محیط زیست سایت می‌دهند.",
        ar: "سعت الهوية البصرية إلى الموازنة بين التقنية والابتكار والثقة والاستدامة البيئية. اختيرت لوحة ألوان تعتمد على الأزرق والفيروزي لتعزيز الإحساس بالتقنية والمصداقية، بينما جعلت الصور الكبيرة والعناصر الرسومية الناعمة الصفحة أكثر حداثة واحترافية."
      },
      details: [
        {
          title: "visualIdentity",
          items: [
            {en: "Technology", fa: "فناوری", ar: "التقنية"},
            {en: "Innovation", fa: "نوآوری", ar: "الابتكار"},
            {en: "Trust", fa: "اعتماد", ar: "الثقة"},
            {en: "Environmental sustainability", fa: "پایداری محیط زیست", ar: "الاستدامة البيئية"},
            {en: "Blue and turquoise palette", fa: "ترکیب آبی و فیروزه‌ای", ar: "لوحة أزرق وفيروزي"}
          ]
        }
      ],
      brand: brands.odinmatrix
    },
    {
      id: "outcome",
      body: {
        en: "The design pairs a responsive homepage with dedicated sections for products, services, and contact. Separate sections let each product explain its value within the same site.",
        fa: "نسخهٔ نهایی، صفحهٔ اصلی شرکت را برای رایانه و گوشی با بخش‌های مشخصی برای محصولات، خدمات و راه‌های تماس ارائه می‌کند. هر محصول جای کافی دارد تا کاربردش را توضیح دهد.",
        ar: "يجمع التصميم صفحة رئيسية متجاوبة مع أقسام مخصصة للمنتجات والخدمات والتواصل. ويتيح لكل منتج مساحة مستقلة لشرح قيمته داخل الموقع نفسه."
      },
      deliverables: [
        {en: "Responsive corporate homepage", fa: "صفحهٔ اصلی شرکت، سازگار با اندازه‌های مختلف صفحه", ar: "صفحة رئيسية مؤسسية متجاوبة"},
        {en: "Dedicated product and service sections", fa: "بخش‌های جدا برای معرفی محصولات و خدمات", ar: "أقسام مخصصة للمنتجات والخدمات"}
      ]
    }
  ]
};
