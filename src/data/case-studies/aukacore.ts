import type {CaseMedia, CaseStudy} from "@/types";
import {brands} from "./brands";
import {aukacoreCollateral} from "./aukacore-collateral";

const website: CaseMedia = {
  src: "/images/portfolio/aukacore-website.webp",
  original: "/Aukacore/Site/Aukacore%20Site.png",
  alt: {
    en: "Aukacore product website",
    fa: "وب‌سایت معرفی محصول Aukacore",
    ar: "موقع منتج Aukacore"
  },
  width: 1560,
  height: 1018,
  kind: "screen"
};

const dashboard: CaseMedia = {
  src: "/Aukacore/Site/dashboard.png",
  alt: {
    en: "Aukacore dashboard interface",
    fa: "رابط داشبورد Aukacore",
    ar: "واجهة لوحة تحكم Aukacore"
  },
  width: 1782,
  height: 1186,
  kind: "screen"
};

export const aukacore: CaseStudy = {
  slug: "aukacore",
  name: "Aukacore",
  title: {en: "Making crypto payments easier to manage", fa: "مدیریت ساده‌تر پرداخت‌های رمزارزی", ar: "تبسيط إدارة المدفوعات الرقمية"},
  category: {
    en: "Fintech / Product Website / Dashboard",
    fa: "فین‌تک / وب‌سایت محصول / داشبورد",
    ar: "فنتك / موقع منتج / لوحة تحكم"
  },
  summary: {en: "A product website and wallet dashboard for businesses that need to see balances, move funds, and track transactions in one place.", fa: "وب‌سایت محصول و داشبورد کیف پول برای کسب‌وکارهایی که می‌خواهند موجودی را ببینند، وجه منتقل کنند و تراکنش‌ها را در یک جا دنبال کنند.", ar: "موقع منتج ولوحة محفظة للشركات التي تحتاج إلى عرض الأرصدة وتحويل الأموال وتتبع المعاملات من مكان واحد."},
  context: {
    en: "Aukacore is a fintech platform that helps businesses manage crypto and financial payments through one integrated infrastructure. The project included designing the product website and the user management dashboard, where users can monitor wallet balances, deposits, withdrawals, transfers, and transactions in a simple and secure environment.",
    fa: "Aukacore یک پلتفرم فین‌تک است که به کسب‌وکارها امکان می‌دهد پرداخت‌های رمزارزی و مالی خود را از طریق یک زیرساخت یکپارچه مدیریت کنند. این پروژه شامل طراحی وب‌سایت معرفی محصول و پنل مدیریتی کاربران بود تا کاربران بتوانند موجودی کیف پول، برداشت‌ها، واریزها، انتقال‌ها و تراکنش‌های خود را در یک محیط ساده و امن مدیریت کنند.",
    ar: "Aukacore منصة فنتك تساعد الشركات على إدارة المدفوعات الرمزية والمالية عبر بنية تحتية موحدة. شمل المشروع تصميم موقع المنتج ولوحة إدارة المستخدمين، حيث يمكن للمستخدمين متابعة أرصدة المحافظ والإيداعات والسحوبات والتحويلات والمعاملات ضمن بيئة بسيطة وآمنة."
  },
  role: {en: "UI/UX Designer", fa: "طراح رابط و تجربه کاربری", ar: "مصممة واجهة وتجربة مستخدم"},
  scope: [
    {en: "Product UX design", fa: "طراحی تجربه کاربری محصول", ar: "تصميم تجربة مستخدم المنتج"},
    {en: "Dashboard UI design", fa: "طراحی رابط کاربری داشبورد", ar: "تصميم واجهة لوحة التحكم"},
    {en: "Design system creation", fa: "طراحی سیستم طراحی", ar: "إنشاء نظام التصميم"},
    {en: "Responsive design", fa: "طراحی واکنش‌گرا", ar: "تصميم متجاوب"},
    {en: "User flow design", fa: "طراحی جریان‌های کاربری", ar: "تصميم تدفقات المستخدم"},
    {en: "Design documentation", fa: "مستندسازی طراحی", ar: "توثيق التصميم"},
    {en: "Close collaboration with the development team", fa: "همکاری نزدیک با تیم توسعه", ar: "تعاون وثيق مع فريق التطوير"}
  ],
  skills: [
    "Product Design",
    "UX Design",
    "Dashboard Design",
    "Information Architecture",
    "Design System",
    "Fintech Design",
    "Responsive Design",
    "User Flows",
    "Developer Collaboration",
    "Component-Based Design"
  ],
  tint: "#d9d3ff",
  cover: dashboard,
  art: {backdrop: "/images/portfolio/stages/aukacore.webp"},
  chapters: [
    {
      id: "challenge",
      body: {
        en: "Most crypto and financial platforms become difficult to use because financial concepts, technical terms, and high-risk actions are presented with too much complexity. The main challenge was to design an experience that simplifies wallet management, clarifies withdrawal and transfer flows, communicates trust and security, and remains scalable for future product features.",
        fa: "بیشتر پلتفرم‌های حوزه رمزارز به دلیل پیچیدگی مفاهیم مالی و اصطلاحات فنی، برای کاربران عادی و حتی صاحبان کسب‌وکارها دشوار هستند. هدف اصلی این پروژه طراحی تجربه‌ای بود که مدیریت کیف پول را ساده کند، فرآیند برداشت و انتقال وجه را شفاف‌تر کند، حس اعتماد و امنیت را منتقل کند و برای توسعه قابلیت‌های آینده مقیاس‌پذیر باشد.",
        ar: "تبدو معظم منصات العملات الرقمية والمالية صعبة الاستخدام لأن المفاهيم المالية والمصطلحات التقنية والإجراءات عالية الحساسية تعرض بتعقيد كبير. كان التحدي الأساسي هو تصميم تجربة تبسط إدارة المحافظ، وتوضح مسارات السحب والتحويل، وتنقل الإحساس بالثقة والأمان، وتبقى قابلة للتوسع للميزات المستقبلية."
      }
    },
    {
      id: "approach",
      body: {
        en: "The main product path was structured as sign up, account creation, dashboard entry, balance increase, wallet management, withdrawal or transfer, and transaction tracking. Menus and pages were organized around users' most frequent tasks so financial actions could be found quickly and completed with fewer steps.",
        fa: "مسیر اصلی کاربر در سیستم از ثبت‌نام، ایجاد حساب، ورود به داشبورد، افزایش موجودی، مدیریت کیف پول، برداشت یا انتقال وجه و پیگیری تراکنش‌ها شکل گرفت. ساختار منوها و صفحات بر اساس پرتکرارترین فعالیت‌های کاربران طراحی شد تا عملیات مالی سریع‌تر پیدا و با مراحل کمتری انجام شوند.",
        ar: "تم تنظيم المسار الرئيسي للمستخدم حول التسجيل، إنشاء الحساب، الدخول إلى لوحة التحكم، زيادة الرصيد، إدارة المحفظة، السحب أو التحويل، وتتبع المعاملات. بنيت القوائم والصفحات حول أكثر مهام المستخدم تكرارا حتى تكون الإجراءات المالية سهلة الوصول وأقصر تنفيذا."
      },
      details: [
        {
          title: "userActivities",
          items: [
            {en: "View wallet balance", fa: "مشاهده موجودی کیف پول", ar: "عرض رصيد المحفظة"},
            {en: "Deposit funds", fa: "واریز وجه", ar: "إيداع الأموال"},
            {en: "Withdraw funds", fa: "برداشت وجه", ar: "سحب الأموال"},
            {en: "Send crypto payments", fa: "ارسال پرداخت رمزارزی", ar: "إرسال مدفوعات رمزية"},
            {en: "Review transaction history", fa: "مشاهده تاریخچه تراکنش‌ها", ar: "مراجعة سجل المعاملات"},
            {en: "Access API documentation", fa: "دسترسی به مستندات API", ar: "الوصول إلى وثائق API"}
          ]
        },
        {
          title: "userFlow",
          items: [
            {en: "Sign up", fa: "ثبت‌نام", ar: "التسجيل"},
            {en: "Create account", fa: "ایجاد حساب", ar: "إنشاء حساب"},
            {en: "Enter dashboard", fa: "ورود به داشبورد", ar: "الدخول إلى لوحة التحكم"},
            {en: "Add funds", fa: "افزایش موجودی", ar: "إضافة رصيد"},
            {en: "Manage wallet", fa: "مدیریت کیف پول", ar: "إدارة المحفظة"},
            {en: "Withdraw or transfer funds", fa: "برداشت یا انتقال وجه", ar: "السحب أو تحويل الأموال"},
            {en: "Track transactions", fa: "پیگیری تراکنش‌ها", ar: "تتبع المعاملات"}
          ],
          ordered: true
        },
        {
          title: "uxProcess",
          items: [
            {
              en: "Reviewed core user behaviors and mapped the financial actions that users needed most often.",
              fa: "رفتار کاربران و نیازهای اصلی آن‌ها بررسی شد و پرتکرارترین عملیات مالی مبنای طراحی قرار گرفت.",
              ar: "تمت مراجعة سلوكيات المستخدم الأساسية ورسم الإجراءات المالية التي يحتاجها المستخدمون بشكل متكرر."
            },
            {
              en: "Designed the product navigation around the highest-frequency tasks to reduce clicks and process complexity.",
              fa: "ساختار ناوبری محصول بر اساس پرتکرارترین فعالیت‌های کاربران طراحی شد تا تعداد کلیک‌ها و پیچیدگی فرآیندها کاهش یابد.",
              ar: "صممت بنية التنقل حول المهام الأكثر تكرارا لتقليل عدد النقرات وتعقيد العمليات."
            },
            {
              en: "Balanced technical fintech information with simple sections, cards, and clear calls to action.",
              fa: "اطلاعات فنی فین‌تک با بخش‌بندی ساده، کارت‌ها و فراخوان‌های اقدام شفاف قابل فهم‌تر شد.",
              ar: "تمت موازنة المعلومات التقنية للفنتك عبر أقسام بسيطة وبطاقات ودعوات إجراء واضحة."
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
              en: "Withdrawal and transfer actions were placed directly on the main dashboard to simplify high-frequency financial operations.",
              fa: "عملیات برداشت و انتقال وجه مستقیماً در صفحه اصلی داشبورد قرار گرفت تا کاربران بدون جابه‌جایی بین صفحات بتوانند اقدامات اصلی خود را انجام دهند.",
              ar: "وضعت إجراءات السحب والتحويل مباشرة في لوحة التحكم الرئيسية حتى ينجز المستخدمون العمليات الأساسية دون التنقل بين صفحات متعددة."
            },
            {
              en: "Wallet balance was prioritized at the top of the dashboard so users could see account status at first glance.",
              fa: "موجودی کیف پول در بالاترین بخش صفحه قرار گرفت تا کاربران در اولین نگاه وضعیت حساب خود را مشاهده کنند.",
              ar: "تم إعطاء رصيد المحفظة أولوية في أعلى الصفحة حتى يرى المستخدم حالة الحساب من النظرة الأولى."
            },
            {
              en: "Complex financial processes were divided into smaller, understandable steps to reduce cognitive load.",
              fa: "فرآیندهای پیچیده مالی به بخش‌های کوچک‌تر و قابل فهم تقسیم شدند تا بار ذهنی کاربران کاهش یابد.",
              ar: "قسمت العمليات المالية المعقدة إلى خطوات أصغر وأكثر وضوحا لتقليل العبء الذهني على المستخدم."
            },
            {
              en: "Forms, cards, and UI components followed consistent patterns so users could learn the system faster.",
              fa: "فرم‌ها، کارت‌ها و اجزای رابط کاربری به صورت یکپارچه طراحی شدند تا یادگیری سیستم برای کاربران سریع‌تر شود.",
              ar: "اتبعت النماذج والبطاقات ومكونات الواجهة أنماطا موحدة حتى يتعلم المستخدم النظام بسرعة أكبر."
            }
          ]
        },
        {
          title: "designSystem",
          body: {
            en: "A scalable design system was created to keep the product consistent across the website and dashboard. It included design tokens, typography, buttons, forms, cards, tables, states, notifications, and wallet-related components.",
            fa: "برای حفظ یکپارچگی محصول، یک سیستم طراحی قابل توسعه ایجاد شد که وب‌سایت و داشبورد را از نظر بصری و رفتاری هماهنگ نگه می‌دارد. این سیستم شامل توکن‌های طراحی، تایپوگرافی، دکمه‌ها، فرم‌ها، کارت‌ها، جداول، وضعیت‌ها، اعلان‌ها و کامپوننت‌های مرتبط با کیف پول بود.",
            ar: "تم إنشاء نظام تصميم قابل للتوسع للحفاظ على اتساق المنتج بين الموقع ولوحة التحكم. شمل النظام توكنات التصميم، والطباعة، والأزرار، والنماذج، والبطاقات، والجداول، والحالات، والتنبيهات، والمكونات المرتبطة بالمحافظ."
          },
          items: [
            {en: "Design tokens and colors", fa: "رنگ‌ها و توکن‌های طراحی", ar: "الألوان وتوكنات التصميم"},
            {en: "Typography", fa: "تایپوگرافی", ar: "الطباعة"},
            {en: "Buttons and forms", fa: "دکمه‌ها و فرم‌ها", ar: "الأزرار والنماذج"},
            {en: "Cards and tables", fa: "کارت‌ها و جداول", ar: "البطاقات والجداول"},
            {en: "States and notifications", fa: "وضعیت‌ها و اعلان‌ها", ar: "الحالات والتنبيهات"},
            {en: "Wallet components", fa: "کامپوننت‌های مرتبط با کیف پول", ar: "مكونات المحافظ"}
          ]
        },
        {
          title: "websiteDesign",
          body: {
            en: "The product website was designed to introduce the platform services and convert visitors into potential users. Technical information was grouped into clear, card-based sections so businesses could understand the offering without needing deep crypto knowledge.",
            fa: "هدف وب‌سایت معرفی خدمات پلتفرم و تبدیل بازدیدکنندگان به کاربران بالقوه بود. اطلاعات فنی به صورت بخش‌بندی‌شده و کارت‌محور ارائه شدند تا درک آن‌ها برای کاربران و کسب‌وکارها ساده‌تر شود.",
            ar: "صمم موقع المنتج للتعريف بخدمات المنصة وتحويل الزوار إلى مستخدمين محتملين. عرضت المعلومات التقنية في أقسام واضحة وبطاقات منظمة حتى تفهمها الشركات دون الحاجة إلى معرفة عميقة بالعملات الرقمية."
          },
          items: [
            {en: "Product introduction", fa: "معرفی محصول", ar: "تعريف المنتج"},
            {en: "Competitive advantages", fa: "مزیت‌های رقابتی", ar: "المزايا التنافسية"},
            {en: "Service overview", fa: "معرفی خدمات", ar: "نظرة على الخدمات"},
            {en: "Plan comparison", fa: "مقایسه پلن‌ها", ar: "مقارنة الخطط"},
            {en: "Call to action", fa: "فراخوان اقدام", ar: "دعوة لاتخاذ إجراء"}
          ]
        },
        {
          title: "dashboardDesign",
          body: {
            en: "The dashboard was designed to give users fast access to the most important financial operations. Wallet balance and key actions stayed visible so users could understand account status and act without moving through unnecessary pages.",
            fa: "هدف داشبورد فراهم کردن دسترسی سریع کاربران به مهم‌ترین عملیات مالی بود. موجودی کیف پول و اقدامات اصلی همیشه در دید کاربر قرار گرفتند تا وضعیت حساب سریع فهمیده شود و کاربر بدون جابه‌جایی غیرضروری بین صفحات اقدام کند.",
            ar: "صممت لوحة التحكم لتوفير وصول سريع إلى أهم العمليات المالية. بقي رصيد المحفظة والإجراءات الأساسية في موضع واضح حتى يفهم المستخدم حالة الحساب ويتصرف دون التنقل بين صفحات غير ضرورية."
          },
          items: [
            {en: "Wallet balance", fa: "موجودی کیف پول", ar: "رصيد المحفظة"},
            {en: "Deposit funds", fa: "واریز وجه", ar: "إيداع الأموال"},
            {en: "Withdraw funds", fa: "برداشت وجه", ar: "سحب الأموال"},
            {en: "Currency conversion", fa: "تبدیل ارز", ar: "تحويل العملات"},
            {en: "Crypto transfer", fa: "انتقال رمزارز", ar: "تحويل العملات الرقمية"},
            {en: "Transaction history", fa: "تاریخچه تراکنش‌ها", ar: "سجل المعاملات"}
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
      media: [website, dashboard]
    },
    {
      id: "identity",
      body: {
        en: "The visual direction balanced innovation and trust. A minimal modern layout, soft gradients, rounded corners, generous whitespace, and readable typography helped the product feel technical, secure, and approachable. Purple was used as the primary brand color to create a distinct fintech identity.",
        fa: "در طراحی بصری Aukacore تلاش شد میان دو مفهوم نوآوری و اعتماد تعادل ایجاد شود. سبک مینیمال و مدرن، گرادیانت‌های نرم، گوشه‌های گرد، فضای سفید کافی و خوانایی بالا باعث شدند محصول هم تکنولوژیک و امن به نظر برسد و هم برای کاربر قابل نزدیک شدن باشد. رنگ بنفش به عنوان رنگ اصلی برند انتخاب شد تا هویت فین‌تک متمایزی ایجاد کند.",
        ar: "اتجهت الهوية البصرية إلى تحقيق توازن بين الابتكار والثقة. ساعد الأسلوب الحديث البسيط، والتدرجات الناعمة، والزوايا المستديرة، والمساحات البيضاء، والطباعة المقروءة على جعل المنتج تقنيا وآمنا وسهل الاقتراب. استخدم اللون البنفسجي كلون رئيسي لبناء هوية فنتك مميزة."
      },
      details: [
        {
          title: "visualIdentity",
          items: [
            {en: "Minimal and modern style", fa: "سبک مینیمال و مدرن", ar: "أسلوب بسيط وحديث"},
            {en: "Soft gradients", fa: "استفاده از گرادیانت‌های نرم", ar: "تدرجات ناعمة"},
            {en: "Rounded corners for a friendlier interface", fa: "گوشه‌های گرد برای ایجاد حس دوستانه‌تر", ar: "زوايا مستديرة لإحساس أكثر ودية"},
            {en: "Generous whitespace", fa: "فضای سفید کافی", ar: "مساحات بيضاء كافية"},
            {en: "High readability", fa: "خوانایی بالا", ar: "قابلية قراءة عالية"}
          ]
        }
      ],
      brand: brands.aukacore,
      media: aukacoreCollateral
    },
    {
      id: "outcome",
      body: {
        en: "The design brings the product site and wallet dashboard together through shared components, with a matching identity across print and social materials.",
        fa: "وب‌سایت محصول و داشبورد کیف پول با اجزای مشترک طراحی شدند و هویت بصری آن‌ها در اقلام چاپی و شبکه‌های اجتماعی هم ادامه پیدا کرد.",
        ar: "يجمع التصميم موقع المنتج ولوحة المحفظة عبر مكونات مشتركة، مع هوية متسقة في المطبوعات ومواد التواصل الاجتماعي."
      },
      deliverables: [
        {en: "Wallet dashboard", fa: "داشبورد کیف پول", ar: "لوحة المحفظة"},
        {en: "Responsive product website", fa: "وب‌سایت واکنش‌گرای محصول", ar: "موقع منتج متجاوب"},
        {en: "Brand and marketing materials", fa: "هویت برند و اقلام بازاریابی", ar: "هوية ومواد تسويقية"}
      ]
    }
  ]
};
