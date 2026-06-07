import type {CaseStudy} from "@/types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "aukacore",
    title: {
      en: "Aukacore - Crypto & Financial Payment Infrastructure",
      fa: "Aukacore - پلتفرم زیرساخت پرداخت رمزارزی و مالی",
      ar: "Aukacore - منصة بنية تحتية للمدفوعات المالية والرمزية"
    },
    category: {
      en: "Fintech / Product Website / Dashboard",
      fa: "فین‌تک / وب‌سایت محصول / داشبورد",
      ar: "فنتك / موقع منتج / لوحة تحكم"
    },
    description: {
      en: "A product-oriented fintech case study covering the marketing website, wallet dashboard, user flows, and scalable design system.",
      fa: "یک کیس‌استادی محصول‌محور فین‌تک شامل وب‌سایت معرفی محصول، داشبورد کیف پول، جریان‌های کاربری و سیستم طراحی مقیاس‌پذیر.",
      ar: "دراسة حالة فنتك تركز على المنتج وتشمل موقع التعريف بالمنتج، ولوحة المحافظ، وتدفقات المستخدم، ونظام تصميم قابل للتوسع."
    },
    overview: {
      en: "Aukacore is a fintech platform that helps businesses manage crypto and financial payments through one integrated infrastructure. The project included designing the product website and the user management dashboard, where users can monitor wallet balances, deposits, withdrawals, transfers, and transactions in a simple and secure environment.",
      fa: "Aukacore یک پلتفرم فین‌تک است که به کسب‌وکارها امکان می‌دهد پرداخت‌های رمزارزی و مالی خود را از طریق یک زیرساخت یکپارچه مدیریت کنند. این پروژه شامل طراحی وب‌سایت معرفی محصول و پنل مدیریتی کاربران بود تا کاربران بتوانند موجودی کیف پول، برداشت‌ها، واریزها، انتقال‌ها و تراکنش‌های خود را در یک محیط ساده و امن مدیریت کنند.",
      ar: "Aukacore منصة فنتك تساعد الشركات على إدارة المدفوعات الرمزية والمالية عبر بنية تحتية موحدة. شمل المشروع تصميم موقع المنتج ولوحة إدارة المستخدمين، حيث يمكن للمستخدمين متابعة أرصدة المحافظ والإيداعات والسحوبات والتحويلات والمعاملات ضمن بيئة بسيطة وآمنة."
    },
    problem: {
      en: "Most crypto and financial platforms become difficult to use because financial concepts, technical terms, and high-risk actions are presented with too much complexity. The main challenge was to design an experience that simplifies wallet management, clarifies withdrawal and transfer flows, communicates trust and security, and remains scalable for future product features.",
      fa: "بیشتر پلتفرم‌های حوزه رمزارز به دلیل پیچیدگی مفاهیم مالی و اصطلاحات فنی، برای کاربران عادی و حتی صاحبان کسب‌وکارها دشوار هستند. هدف اصلی این پروژه طراحی تجربه‌ای بود که مدیریت کیف پول را ساده کند، فرآیند برداشت و انتقال وجه را شفاف‌تر کند، حس اعتماد و امنیت را منتقل کند و برای توسعه قابلیت‌های آینده مقیاس‌پذیر باشد.",
      ar: "تبدو معظم منصات العملات الرقمية والمالية صعبة الاستخدام لأن المفاهيم المالية والمصطلحات التقنية والإجراءات عالية الحساسية تعرض بتعقيد كبير. كان التحدي الأساسي هو تصميم تجربة تبسط إدارة المحافظ، وتوضح مسارات السحب والتحويل، وتنقل الإحساس بالثقة والأمان، وتبقى قابلة للتوسع للميزات المستقبلية."
    },
    role: {en: "UI/UX Designer", fa: "طراح رابط و تجربه کاربری", ar: "مصممة واجهة وتجربة مستخدم"},
    responsibilities: [
      {en: "Product UX design", fa: "طراحی تجربه کاربری محصول", ar: "تصميم تجربة مستخدم المنتج"},
      {en: "Dashboard UI design", fa: "طراحی رابط کاربری داشبورد", ar: "تصميم واجهة لوحة التحكم"},
      {en: "Design system creation", fa: "طراحی سیستم طراحی", ar: "إنشاء نظام التصميم"},
      {en: "Responsive design", fa: "طراحی واکنش‌گرا", ar: "تصميم متجاوب"},
      {en: "User flow design", fa: "طراحی جریان‌های کاربری", ar: "تصميم تدفقات المستخدم"},
      {en: "Design documentation", fa: "مستندسازی طراحی", ar: "توثيق التصميم"},
      {en: "Close collaboration with the development team", fa: "همکاری نزدیک با تیم توسعه", ar: "تعاون وثيق مع فريق التطوير"}
    ],
    userActivities: [
      {en: "View wallet balance", fa: "مشاهده موجودی کیف پول", ar: "عرض رصيد المحفظة"},
      {en: "Deposit funds", fa: "واریز وجه", ar: "إيداع الأموال"},
      {en: "Withdraw funds", fa: "برداشت وجه", ar: "سحب الأموال"},
      {en: "Send crypto payments", fa: "ارسال پرداخت رمزارزی", ar: "إرسال مدفوعات رمزية"},
      {en: "Review transaction history", fa: "مشاهده تاریخچه تراکنش‌ها", ar: "مراجعة سجل المعاملات"},
      {en: "Access API documentation", fa: "دسترسی به مستندات API", ar: "الوصول إلى وثائق API"}
    ],
    userFlow: [
      {en: "Sign up", fa: "ثبت‌نام", ar: "التسجيل"},
      {en: "Create account", fa: "ایجاد حساب", ar: "إنشاء حساب"},
      {en: "Enter dashboard", fa: "ورود به داشبورد", ar: "الدخول إلى لوحة التحكم"},
      {en: "Add funds", fa: "افزایش موجودی", ar: "إضافة رصيد"},
      {en: "Manage wallet", fa: "مدیریت کیف پول", ar: "إدارة المحفظة"},
      {en: "Withdraw or transfer funds", fa: "برداشت یا انتقال وجه", ar: "السحب أو تحويل الأموال"},
      {en: "Track transactions", fa: "پیگیری تراکنش‌ها", ar: "تتبع المعاملات"}
    ],
    uxProcess: [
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
    ],
    informationArchitecture: {
      en: "The main product path was structured as sign up, account creation, dashboard entry, balance increase, wallet management, withdrawal or transfer, and transaction tracking. Menus and pages were organized around users' most frequent tasks so financial actions could be found quickly and completed with fewer steps.",
      fa: "مسیر اصلی کاربر در سیستم از ثبت‌نام، ایجاد حساب، ورود به داشبورد، افزایش موجودی، مدیریت کیف پول، برداشت یا انتقال وجه و پیگیری تراکنش‌ها شکل گرفت. ساختار منوها و صفحات بر اساس پرتکرارترین فعالیت‌های کاربران طراحی شد تا عملیات مالی سریع‌تر پیدا و با مراحل کمتری انجام شوند.",
      ar: "تم تنظيم المسار الرئيسي للمستخدم حول التسجيل، إنشاء الحساب، الدخول إلى لوحة التحكم، زيادة الرصيد، إدارة المحفظة، السحب أو التحويل، وتتبع المعاملات. بنيت القوائم والصفحات حول أكثر مهام المستخدم تكرارا حتى تكون الإجراءات المالية سهلة الوصول وأقصر تنفيذا."
    },
    designSystem: {
      en: "A scalable design system was created to keep the product consistent across the website and dashboard. It included design tokens, typography, buttons, forms, cards, tables, states, notifications, and wallet-related components.",
      fa: "برای حفظ یکپارچگی محصول، یک سیستم طراحی قابل توسعه ایجاد شد که وب‌سایت و داشبورد را از نظر بصری و رفتاری هماهنگ نگه می‌دارد. این سیستم شامل توکن‌های طراحی، تایپوگرافی، دکمه‌ها، فرم‌ها، کارت‌ها، جداول، وضعیت‌ها، اعلان‌ها و کامپوننت‌های مرتبط با کیف پول بود.",
      ar: "تم إنشاء نظام تصميم قابل للتوسع للحفاظ على اتساق المنتج بين الموقع ولوحة التحكم. شمل النظام توكنات التصميم، والطباعة، والأزرار، والنماذج، والبطاقات، والجداول، والحالات، والتنبيهات، والمكونات المرتبطة بالمحافظ."
    },
    designSystemItems: [
      {en: "Design tokens and colors", fa: "رنگ‌ها و توکن‌های طراحی", ar: "الألوان وتوكنات التصميم"},
      {en: "Typography", fa: "تایپوگرافی", ar: "الطباعة"},
      {en: "Buttons and forms", fa: "دکمه‌ها و فرم‌ها", ar: "الأزرار والنماذج"},
      {en: "Cards and tables", fa: "کارت‌ها و جداول", ar: "البطاقات والجداول"},
      {en: "States and notifications", fa: "وضعیت‌ها و اعلان‌ها", ar: "الحالات والتنبيهات"},
      {en: "Wallet components", fa: "کامپوننت‌های مرتبط با کیف پول", ar: "مكونات المحافظ"}
    ],
    visualIdentity: {
      en: "The visual direction balanced innovation and trust. A minimal modern layout, soft gradients, rounded corners, generous whitespace, and readable typography helped the product feel technical, secure, and approachable. Purple was used as the primary brand color to create a distinct fintech identity.",
      fa: "در طراحی بصری Aukacore تلاش شد میان دو مفهوم نوآوری و اعتماد تعادل ایجاد شود. سبک مینیمال و مدرن، گرادیانت‌های نرم، گوشه‌های گرد، فضای سفید کافی و خوانایی بالا باعث شدند محصول هم تکنولوژیک و امن به نظر برسد و هم برای کاربر قابل نزدیک شدن باشد. رنگ بنفش به عنوان رنگ اصلی برند انتخاب شد تا هویت فین‌تک متمایزی ایجاد کند.",
      ar: "اتجهت الهوية البصرية إلى تحقيق توازن بين الابتكار والثقة. ساعد الأسلوب الحديث البسيط، والتدرجات الناعمة، والزوايا المستديرة، والمساحات البيضاء، والطباعة المقروءة على جعل المنتج تقنيا وآمنا وسهل الاقتراب. استخدم اللون البنفسجي كلون رئيسي لبناء هوية فنتك مميزة."
    },
    visualIdentityItems: [
      {en: "Minimal and modern style", fa: "سبک مینیمال و مدرن", ar: "أسلوب بسيط وحديث"},
      {en: "Soft gradients", fa: "استفاده از گرادیانت‌های نرم", ar: "تدرجات ناعمة"},
      {en: "Rounded corners for a friendlier interface", fa: "گوشه‌های گرد برای ایجاد حس دوستانه‌تر", ar: "زوايا مستديرة لإحساس أكثر ودية"},
      {en: "Generous whitespace", fa: "فضای سفید کافی", ar: "مساحات بيضاء كافية"},
      {en: "High readability", fa: "خوانایی بالا", ar: "قابلية قراءة عالية"}
    ],
    websiteDesign: {
      en: "The product website was designed to introduce the platform services and convert visitors into potential users. Technical information was grouped into clear, card-based sections so businesses could understand the offering without needing deep crypto knowledge.",
      fa: "هدف وب‌سایت معرفی خدمات پلتفرم و تبدیل بازدیدکنندگان به کاربران بالقوه بود. اطلاعات فنی به صورت بخش‌بندی‌شده و کارت‌محور ارائه شدند تا درک آن‌ها برای کاربران و کسب‌وکارها ساده‌تر شود.",
      ar: "صمم موقع المنتج للتعريف بخدمات المنصة وتحويل الزوار إلى مستخدمين محتملين. عرضت المعلومات التقنية في أقسام واضحة وبطاقات منظمة حتى تفهمها الشركات دون الحاجة إلى معرفة عميقة بالعملات الرقمية."
    },
    websiteStructure: [
      {en: "Product introduction", fa: "معرفی محصول", ar: "تعريف المنتج"},
      {en: "Competitive advantages", fa: "مزیت‌های رقابتی", ar: "المزايا التنافسية"},
      {en: "Service overview", fa: "معرفی خدمات", ar: "نظرة على الخدمات"},
      {en: "Plan comparison", fa: "مقایسه پلن‌ها", ar: "مقارنة الخطط"},
      {en: "Call to action", fa: "فراخوان اقدام", ar: "دعوة لاتخاذ إجراء"}
    ],
    dashboardDesign: {
      en: "The dashboard was designed to give users fast access to the most important financial operations. Wallet balance and key actions stayed visible so users could understand account status and act without moving through unnecessary pages.",
      fa: "هدف داشبورد فراهم کردن دسترسی سریع کاربران به مهم‌ترین عملیات مالی بود. موجودی کیف پول و اقدامات اصلی همیشه در دید کاربر قرار گرفتند تا وضعیت حساب سریع فهمیده شود و کاربر بدون جابه‌جایی غیرضروری بین صفحات اقدام کند.",
      ar: "صممت لوحة التحكم لتوفير وصول سريع إلى أهم العمليات المالية. بقي رصيد المحفظة والإجراءات الأساسية في موضع واضح حتى يفهم المستخدم حالة الحساب ويتصرف دون التنقل بين صفحات غير ضرورية."
    },
    dashboardSections: [
      {en: "Wallet balance", fa: "موجودی کیف پول", ar: "رصيد المحفظة"},
      {en: "Deposit funds", fa: "واریز وجه", ar: "إيداع الأموال"},
      {en: "Withdraw funds", fa: "برداشت وجه", ar: "سحب الأموال"},
      {en: "Currency conversion", fa: "تبدیل ارز", ar: "تحويل العملات"},
      {en: "Crypto transfer", fa: "انتقال رمزارز", ar: "تحويل العملات الرقمية"},
      {en: "Transaction history", fa: "تاریخچه تراکنش‌ها", ar: "سجل المعاملات"}
    ],
    responsiveVersions: [
      {en: "Desktop", fa: "دسکتاپ", ar: "سطح المكتب"},
      {en: "Tablet", fa: "تبلت", ar: "الجهاز اللوحي"},
      {en: "Mobile", fa: "موبایل", ar: "الجوال"}
    ],
    keyUxDecisions: [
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
    ],
    outcome: {
      en: "The final result was a modern, scalable financial platform that connects the product website and management dashboard into one unified product experience.",
      fa: "خروجی پروژه یک پلتفرم مالی مدرن و مقیاس‌پذیر بود که وب‌سایت معرفی محصول و داشبورد مدیریتی را در یک تجربه یکپارچه ترکیب می‌کند.",
      ar: "كانت النتيجة منصة مالية حديثة وقابلة للتوسع تجمع موقع المنتج ولوحة الإدارة ضمن تجربة منتج موحدة."
    },
    outcomeAchievements: [
      {en: "Simplified financial workflows", fa: "ساده‌سازی فرآیندهای مالی", ar: "تبسيط سير العمليات المالية"},
      {en: "Clearer user paths", fa: "افزایش وضوح مسیرهای کاربری", ar: "توضيح مسارات المستخدم"},
      {en: "Cohesive visual identity", fa: "ایجاد هویت بصری منسجم", ar: "بناء هوية بصرية متماسكة"},
      {en: "Scalable product foundation", fa: "طراحی زیرساخت قابل توسعه برای آینده", ar: "تصميم أساس قابل للتوسع للمستقبل"},
      {en: "Improved daily financial operations", fa: "بهبود تجربه کاربری در عملیات روزمره مالی", ar: "تحسين تجربة العمليات المالية اليومية"}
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
    images: ["/Aukacore/Site/dashboard.png"],
    showcaseImages: [
      {
        src: "/Aukacore/Site/Aukacore%20Site.png",
        alt: {
          en: "Aukacore product website",
          fa: "وب‌سایت معرفی محصول Aukacore",
          ar: "موقع منتج Aukacore"
        },
        width: 2880,
        height: 5650,
        device: "iphone"
      },
      {
        src: "/Aukacore/Site/dashboard.png",
        alt: {
          en: "Aukacore dashboard interface",
          fa: "رابط داشبورد Aukacore",
          ar: "واجهة لوحة تحكم Aukacore"
        },
        width: 1782,
        height: 1186,
        device: "macbook"
      }
    ],
    desktopScreenshots: ["/Aukacore/Site/dashboard.png", "/Aukacore/Site/Aukacore%20Site.png"],
    mobileScreenshots: ["/Aukacore/Site/dashboard.png", "/Aukacore/Site/Aukacore%20Site.png"],
    logo: "/Aukacore/Logo/Logo-Transparency1200*1200.png",
    tags: ["Fintech", "Product Design", "Dashboard", "Crypto", "Design System"]
  },
  {
    slug: "odinmatrix",
    title: {
      en: "Odin Matrix - Corporate Website Redesign Concept",
      fa: "Odin Matrix - بازطراحی مفهومی وب‌سایت شرکتی",
      ar: "Odin Matrix - تصور إعادة تصميم موقع الشركة"
    },
    category: {
      en: "Technology / AI / Corporate Website",
      fa: "فناوری / هوش مصنوعی / وب‌سایت شرکتی",
      ar: "تقنية / ذكاء اصطناعي / موقع شركة"
    },
    description: {
      en: "A corporate landing page redesign focused on clearer content structure, stronger brand messaging, and a modern responsive experience.",
      fa: "بازطراحی صفحه فرود شرکتی با تمرکز بر ساختار محتوای واضح‌تر، پیام برند شفاف‌تر و تجربه واکنش‌گرای مدرن.",
      ar: "إعادة تصميم صفحة هبوط مؤسسية تركز على بنية محتوى أوضح ورسالة علامة أقوى وتجربة متجاوبة حديثة."
    },
    overview: {
      en: "Odin Matrix is a technology company active in AI and digital solutions, offering products such as POME AI, a forest fire early warning system, and digital financial services. This project redesigned the company homepage to improve content structure, clarify the brand message, and create a more modern experience for users.",
      fa: "Odin Matrix یک شرکت فعال در حوزه فناوری، هوش مصنوعی و راهکارهای دیجیتال است که محصولاتی مانند POME AI، سیستم هشدار زودهنگام آتش‌سوزی جنگل‌ها و سرویس‌های مالی دیجیتال ارائه می‌دهد. هدف این پروژه بازطراحی صفحه اصلی وب‌سایت شرکت با تمرکز بر بهبود ساختار محتوا، افزایش وضوح پیام برند و ایجاد تجربه‌ای مدرن‌تر برای کاربران بود.",
      ar: "Odin Matrix شركة تعمل في مجالات التقنية والذكاء الاصطناعي والحلول الرقمية، وتقدم منتجات مثل POME AI ونظام إنذار مبكر لحرائق الغابات وخدمات مالية رقمية. هدف المشروع إلى إعادة تصميم الصفحة الرئيسية لتحسين بنية المحتوى وتوضيح رسالة العلامة وإنشاء تجربة أحدث للمستخدمين."
    },
    problem: {
      en: "The original website presented several different products and services in one flow, which made it harder for users to quickly understand the company's value. The redesign needed to introduce products more clearly, create stronger visual hierarchy, improve readability, make browsing smoother, and modernize the brand expression.",
      fa: "وب‌سایت اولیه شامل چندین محصول و سرویس متفاوت بود و همین موضوع باعث می‌شد کاربران در درک سریع خدمات شرکت با چالش مواجه شوند. بازطراحی باید محصولات شرکت را بهتر معرفی می‌کرد، سلسله‌مراتب بصری واضح‌تری می‌ساخت، خوانایی محتوا را افزایش می‌داد، تجربه مرور صفحات را بهبود می‌داد و هویت بصری مدرن‌تری ایجاد می‌کرد.",
      ar: "كان الموقع الأولي يعرض عدة منتجات وخدمات مختلفة ضمن تدفق واحد، مما صعّب على المستخدمين فهم قيمة الشركة بسرعة. كان على إعادة التصميم أن تعرض المنتجات بوضوح أكبر، وتبني هرمية بصرية أقوى، وتحسن قابلية القراءة، وتجعل التصفح أكثر سلاسة، وتحدث التعبير البصري للعلامة."
    },
    role: {en: "UI/UX Designer", fa: "طراح UI/UX", ar: "مصممة UI/UX"},
    responsibilities: [
      {en: "Homepage redesign", fa: "بازطراحی صفحه اصلی", ar: "إعادة تصميم الصفحة الرئيسية"},
      {en: "Information structure improvement", fa: "بهبود ساختار اطلاعات", ar: "تحسين بنية المعلومات"},
      {en: "User interface design", fa: "طراحی رابط کاربری", ar: "تصميم واجهة المستخدم"},
      {en: "Responsive design", fa: "طراحی نسخه واکنش‌گرا", ar: "تصميم متجاوب"},
      {en: "Service introduction UX optimization", fa: "بهینه‌سازی تجربه کاربری صفحات معرفی خدمات", ar: "تحسين تجربة صفحات عرض الخدمات"}
    ],
    userActivities: [
      {en: "Understand company positioning", fa: "درک جایگاه شرکت", ar: "فهم تموضع الشركة"},
      {en: "Explore main products", fa: "بررسی محصولات اصلی", ar: "استكشاف المنتجات الرئيسية"},
      {en: "Review trust indicators", fa: "بررسی شاخص‌های اعتماد", ar: "مراجعة مؤشرات الثقة"},
      {en: "Learn about company philosophy", fa: "آشنایی با فلسفه شرکت", ar: "التعرف على فلسفة الشركة"},
      {en: "Find contact entry points", fa: "پیدا کردن مسیرهای تماس", ar: "العثور على نقاط التواصل"}
    ],
    userFlow: [
      {en: "Hero section", fa: "Hero Section", ar: "قسم البطل"},
      {en: "About company", fa: "About Company", ar: "عن الشركة"},
      {en: "Statistics & trust indicators", fa: "Statistics & Trust Indicators", ar: "الإحصاءات ومؤشرات الثقة"},
      {en: "Company philosophy", fa: "Company Philosophy", ar: "فلسفة الشركة"},
      {en: "Product showcase", fa: "Product Showcase", ar: "عرض المنتجات"},
      {en: "Contact section", fa: "Contact Section", ar: "قسم التواصل"},
      {en: "Footer navigation", fa: "Footer Navigation", ar: "تنقل التذييل"}
    ],
    uxProcess: [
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
    ],
    informationArchitecture: {
      en: "The page structure was redesigned around a clear corporate story: brand introduction, company context, trust indicators, philosophy, product showcase, contact, and footer navigation. This made the homepage easier to scan while still covering multiple business areas.",
      fa: "ساختار صفحه بر اساس یک روایت شرکتی واضح بازطراحی شد: معرفی برند، توضیح شرکت، شاخص‌های اعتماد، فلسفه شرکت، نمایش محصولات، تماس و ناوبری فوتر. این ساختار باعث شد صفحه اصلی با وجود پوشش چند حوزه کاری، قابل اسکن‌تر و قابل فهم‌تر باشد.",
      ar: "أعيد تصميم بنية الصفحة حول سرد مؤسسي واضح: تعريف العلامة، سياق الشركة، مؤشرات الثقة، فلسفة الشركة، عرض المنتجات، التواصل، وتنقل التذييل. جعل ذلك الصفحة الرئيسية أسهل في المسح رغم تغطيتها لعدة مجالات أعمال."
    },
    designSystem: {
      en: "The redesign used a consistent landing page system with reusable sections, clear content blocks, product cards, statistics modules, visual rhythm, and responsive spacing rules.",
      fa: "در بازطراحی از یک سیستم منسجم برای صفحه فرود استفاده شد که شامل سکشن‌های قابل استفاده مجدد، بلاک‌های محتوایی واضح، کارت‌های محصول، ماژول‌های آماری، ریتم بصری و قواعد فاصله‌گذاری واکنش‌گرا بود.",
      ar: "استخدمت إعادة التصميم نظام صفحة هبوط متسقا يضم أقساما قابلة لإعادة الاستخدام، وكتلا محتوية واضحة، وبطاقات منتجات، ووحدات إحصائية، وإيقاعا بصريا، وقواعد مسافات متجاوبة."
    },
    designSystemItems: [
      {en: "Hero layout", fa: "چیدمان Hero", ar: "تخطيط البطل"},
      {en: "Product cards", fa: "کارت‌های محصول", ar: "بطاقات المنتجات"},
      {en: "Statistics modules", fa: "ماژول‌های آماری", ar: "وحدات الإحصاءات"},
      {en: "Content sections", fa: "سکشن‌های محتوایی", ar: "أقسام المحتوى"},
      {en: "Responsive spacing", fa: "فاصله‌گذاری واکنش‌گرا", ar: "مسافات متجاوبة"},
      {en: "Footer navigation", fa: "ناوبری فوتر", ar: "تنقل التذييل"}
    ],
    visualIdentity: {
      en: "The visual identity balanced technology, innovation, trust, and environmental sustainability. A blue and turquoise palette was used to strengthen the sense of technology and credibility, while large images and soft graphic elements made the page feel more modern and professional.",
      fa: "در این بازطراحی تلاش شد میان مفاهیم تکنولوژی، نوآوری، اعتماد و پایداری محیط زیست تعادل ایجاد شود. پالت رنگی مبتنی بر آبی و فیروزه‌ای انتخاب شد تا حس فناوری و اعتماد تقویت شود و استفاده از تصاویر بزرگ و المان‌های گرافیکی نرم، ظاهر صفحه را مدرن‌تر و حرفه‌ای‌تر کند.",
      ar: "سعت الهوية البصرية إلى الموازنة بين التقنية والابتكار والثقة والاستدامة البيئية. اختيرت لوحة ألوان تعتمد على الأزرق والفيروزي لتعزيز الإحساس بالتقنية والمصداقية، بينما جعلت الصور الكبيرة والعناصر الرسومية الناعمة الصفحة أكثر حداثة واحترافية."
    },
    visualIdentityItems: [
      {en: "Technology", fa: "تکنولوژی", ar: "التقنية"},
      {en: "Innovation", fa: "نوآوری", ar: "الابتكار"},
      {en: "Trust", fa: "اعتماد", ar: "الثقة"},
      {en: "Environmental sustainability", fa: "پایداری محیط زیست", ar: "الاستدامة البيئية"},
      {en: "Blue and turquoise palette", fa: "پالت رنگی آبی و فیروزه‌ای", ar: "لوحة أزرق وفيروزي"}
    ],
    websiteDesign: {
      en: "The homepage was redesigned as a structured corporate landing page that introduces the company, highlights products, supports trust through metrics, and guides users toward contact and service exploration.",
      fa: "صفحه اصلی به عنوان یک لندینگ شرکتی ساختاریافته بازطراحی شد؛ صفحه‌ای که شرکت را معرفی می‌کند، محصولات را برجسته می‌سازد، با شاخص‌های اعتماد اعتبار برند را تقویت می‌کند و کاربر را به سمت تماس و بررسی خدمات هدایت می‌کند.",
      ar: "أعيد تصميم الصفحة الرئيسية كصفحة هبوط مؤسسية منظمة تعرف بالشركة، وتبرز المنتجات، وتدعم الثقة عبر المؤشرات، وتوجه المستخدم نحو التواصل واستكشاف الخدمات."
    },
    websiteStructure: [
      {en: "Hero Section", fa: "Hero Section", ar: "قسم البطل"},
      {en: "About Company", fa: "About Company", ar: "عن الشركة"},
      {en: "Statistics & Trust Indicators", fa: "Statistics & Trust Indicators", ar: "الإحصاءات ومؤشرات الثقة"},
      {en: "Company Philosophy", fa: "Company Philosophy", ar: "فلسفة الشركة"},
      {en: "Product Showcase", fa: "Product Showcase", ar: "عرض المنتجات"},
      {en: "Contact Section", fa: "Contact Section", ar: "قسم التواصل"},
      {en: "Footer Navigation", fa: "Footer Navigation", ar: "تنقل التذييل"}
    ],
    dashboardDesign: {
      en: "Instead of a dashboard, this case focused on service presentation pages. The key design goal was to make each service easier to scan, compare, and understand within a single corporate website experience.",
      fa: "این پروژه داشبورد نبود و تمرکز آن روی صفحات معرفی خدمات بود. هدف اصلی طراحی این بود که هر سرویس در قالب یک تجربه واحد وب‌سایت شرکتی، ساده‌تر دیده، مقایسه و درک شود.",
      ar: "لم يكن هذا المشروع لوحة تحكم، بل ركز على صفحات عرض الخدمات. كان هدف التصميم أن تصبح كل خدمة أسهل في المسح والمقارنة والفهم ضمن تجربة موقع مؤسسي واحدة."
    },
    dashboardSections: [
      {en: "Service introduction", fa: "معرفی خدمات", ar: "تعريف الخدمات"},
      {en: "Product presentation", fa: "ارائه محصول", ar: "عرض المنتجات"},
      {en: "Trust metrics", fa: "شاخص‌های اعتماد", ar: "مؤشرات الثقة"},
      {en: "Brand story", fa: "روایت برند", ar: "قصة العلامة"},
      {en: "Contact entry", fa: "مسیر تماس", ar: "مدخل التواصل"}
    ],
    responsiveVersions: [
      {en: "Desktop", fa: "دسکتاپ", ar: "سطح المكتب"},
      {en: "Tablet", fa: "تبلت", ar: "الجهاز اللوحي"},
      {en: "Mobile", fa: "موبایل", ar: "الجوال"}
    ],
    keyUxDecisions: [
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
    ],
    outcome: {
      en: "The final output was a modern, structured landing page that presents Odin Matrix products and services with clearer hierarchy, stronger readability, and a more cohesive corporate experience.",
      fa: "خروجی پروژه یک صفحه فرود مدرن و ساختاریافته بود که خدمات و محصولات مختلف Odin Matrix را با سلسله‌مراتب واضح‌تر، خوانایی بهتر و تجربه شرکتی منسجم‌تر معرفی می‌کند.",
      ar: "كانت النتيجة صفحة هبوط حديثة ومنظمة تعرض منتجات وخدمات Odin Matrix بهرمية أوضح وقابلية قراءة أفضل وتجربة مؤسسية أكثر تماسكا."
    },
    outcomeAchievements: [
      {en: "Improved content structure", fa: "بهبود ساختار محتوا", ar: "تحسين بنية المحتوى"},
      {en: "Increased information readability", fa: "افزایش خوانایی اطلاعات", ar: "زيادة قابلية قراءة المعلومات"},
      {en: "Better product presentation", fa: "معرفی بهتر محصولات", ar: "عرض أفضل للمنتجات"},
      {en: "Stronger brand visual identity", fa: "تقویت هویت بصری برند", ar: "تعزيز الهوية البصرية للعلامة"},
      {en: "More consistent user experience", fa: "ایجاد تجربه کاربری منسجم‌تر", ar: "إنشاء تجربة مستخدم أكثر اتساقا"}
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
    images: ["/Odinmatrix/Site/01%20-%20HomePage.png"],
    showcaseImages: [
      {
        src: "/Odinmatrix/Site/Mobile.png",
        alt: {
          en: "Odin Matrix mobile homepage",
          fa: "نمای موبایل صفحه اصلی Odin Matrix",
          ar: "واجهة الجوال للصفحة الرئيسية في Odin Matrix"
        },
        width: 904,
        height: 16384,
        device: "iphone"
      },
      {
        src: "/Odinmatrix/Site/01%20-%20HomePage.png",
        alt: {
          en: "Odin Matrix desktop homepage",
          fa: "نمای دسکتاپ صفحه اصلی Odin Matrix",
          ar: "واجهة سطح المكتب للصفحة الرئيسية في Odin Matrix"
        },
        width: 3840,
        height: 14576,
        device: "macbook"
      }
    ],
    desktopScreenshots: ["/Odinmatrix/Site/01%20-%20HomePage.png"],
    mobileScreenshots: ["/Odinmatrix/Site/Mobile.png"],
    logo: "/Odinmatrix/Logo/LOGO.png",
    tags: ["Landing Page", "Technology", "AI", "Corporate", "Responsive"]
  },
  {
    slug: "pome-ai",
    title: {
      en: "POME AI - AI-Powered Investment Assistant Platform",
      fa: "POME AI - پلتفرم دستیار سرمایه‌گذاری مبتنی بر هوش مصنوعی",
      ar: "POME AI - منصة مساعد استثماري مدعومة بالذكاء الاصطناعي"
    },
    category: {
      en: "Fintech / AI / Web, Dashboard & Mobile",
      fa: "فین‌تک / هوش مصنوعی / وب، داشبورد و موبایل",
      ar: "فنتك / ذكاء اصطناعي / ويب ولوحة تحكم وجوال"
    },
    description: {
      en: "A multi-platform AI investment product that combines market research, stock analysis, smart news, and conversational investment insights.",
      fa: "یک محصول سرمایه‌گذاری چندپلتفرمی مبتنی بر هوش مصنوعی که تحلیل بازار، ارزیابی سهام، اخبار هوشمند و بینش‌های گفت‌وگومحور سرمایه‌گذاری را ترکیب می‌کند.",
      ar: "منتج استثماري متعدد المنصات مدعوم بالذكاء الاصطناعي يجمع بين أبحاث السوق وتحليل الأسهم والأخبار الذكية والرؤى الاستثمارية الحوارية."
    },
    overview: {
      en: "POME AI is an AI-powered investment platform designed to help investors make more informed financial decisions through market analysis, AI-generated insights, stock evaluations, smart news monitoring, and educational content. The project included a responsive marketing website, a web-based dashboard, and a mobile application experience focused on simplifying financial research and making investment intelligence more accessible.",
      fa: "POME AI یک پلتفرم سرمایه‌گذاری مبتنی بر هوش مصنوعی است که به سرمایه‌گذاران کمک می‌کند با استفاده از تحلیل بازار، بینش‌های تولیدشده توسط AI، ارزیابی سهام، پایش هوشمند اخبار و محتوای آموزشی تصمیم‌های مالی آگاهانه‌تری بگیرند. این پروژه شامل طراحی وب‌سایت مارکتینگ واکنش‌گرا، داشبورد تحت وب و تجربه اپلیکیشن موبایل بود که همگی بر ساده‌سازی تحقیقات مالی و دسترس‌پذیرتر کردن هوشمندی سرمایه‌گذاری تمرکز داشتند.",
      ar: "POME AI منصة استثمار مدعومة بالذكاء الاصطناعي تساعد المستثمرين على اتخاذ قرارات مالية أكثر وعيا عبر تحليل السوق والرؤى المولدة بالذكاء الاصطناعي وتقييم الأسهم ومراقبة الأخبار الذكية والمحتوى التعليمي. شمل المشروع موقعا تسويقيا متجاوبا ولوحة تحكم ويب وتجربة تطبيق جوال تركز على تبسيط البحث المالي وجعل ذكاء الاستثمار أكثر سهولة في الوصول."
    },
    problem: {
      en: "Financial platforms often overwhelm users with large volumes of market data, technical indicators, and complex investment terminology. The challenge was to simplify market analysis, make AI insights easier to understand, reduce information overload, improve accessibility for beginner investors, and maintain trust for experienced traders.",
      fa: "پلتفرم‌های مالی معمولاً کاربران را با حجم زیادی از داده‌های بازار، شاخص‌های تکنیکال و اصطلاحات پیچیده سرمایه‌گذاری روبه‌رو می‌کنند. چالش اصلی این بود که تحلیل بازار ساده‌تر شود، بینش‌های AI قابل فهم‌تر شوند، بار اطلاعاتی کاهش یابد، دسترسی برای سرمایه‌گذاران مبتدی بهتر شود و در عین حال اعتماد و اعتبار برای معامله‌گران حرفه‌ای حفظ شود.",
      ar: "غالبا ما ترهق المنصات المالية المستخدمين بكميات كبيرة من بيانات السوق والمؤشرات الفنية والمصطلحات الاستثمارية المعقدة. كان التحدي هو تبسيط تحليل السوق، وجعل رؤى الذكاء الاصطناعي أسهل فهما، وتقليل الحمل المعلوماتي، وتحسين الوصول للمستثمرين المبتدئين، مع الحفاظ على الثقة والمصداقية للمتداولين ذوي الخبرة."
    },
    role: {en: "UI/UX Designer", fa: "طراح UI/UX", ar: "مصممة UI/UX"},
    responsibilities: [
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
    userActivities: [
      {en: "Analyze stocks", fa: "تحلیل سهام", ar: "تحليل الأسهم"},
      {en: "Discover investment opportunities", fa: "کشف فرصت‌های سرمایه‌گذاری", ar: "اكتشاف فرص الاستثمار"},
      {en: "Follow market trends", fa: "دنبال کردن روندهای بازار", ar: "متابعة اتجاهات السوق"},
      {en: "Receive AI-generated recommendations", fa: "دریافت پیشنهادهای تولیدشده توسط AI", ar: "تلقي توصيات مولدة بالذكاء الاصطناعي"},
      {en: "Learn investment concepts", fa: "یادگیری مفاهیم سرمایه‌گذاری", ar: "تعلم مفاهيم الاستثمار"},
      {en: "Track personal watchlists", fa: "پیگیری واچ‌لیست شخصی", ar: "تتبع قوائم المراقبة الشخصية"},
      {en: "Access financial reports", fa: "دسترسی به گزارش‌های مالی", ar: "الوصول إلى التقارير المالية"}
    ],
    userFlow: [
      {en: "Landing page", fa: "Landing Page", ar: "صفحة الهبوط"},
      {en: "Account creation", fa: "ایجاد حساب", ar: "إنشاء حساب"},
      {en: "Dashboard access", fa: "ورود به داشبورد", ar: "الوصول إلى لوحة التحكم"},
      {en: "Ask AI questions", fa: "پرسیدن سؤال از AI", ar: "طرح أسئلة على الذكاء الاصطناعي"},
      {en: "Review market analysis", fa: "بررسی تحلیل بازار", ar: "مراجعة تحليل السوق"},
      {en: "Track stocks & signals", fa: "پیگیری سهام و سیگنال‌ها", ar: "تتبع الأسهم والإشارات"},
      {en: "Make investment decisions", fa: "تصمیم‌گیری سرمایه‌گذاری", ar: "اتخاذ قرارات استثمارية"}
    ],
    uxProcess: [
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
    ],
    informationArchitecture: {
      en: "The product journey was structured around a clear flow: landing page, account creation, dashboard access, AI questions, market analysis, stock and signal tracking, and investment decision-making. This minimized friction between research and action.",
      fa: "مسیر محصول بر اساس یک جریان واضح شکل گرفت: لندینگ پیج، ایجاد حساب، ورود به داشبورد، پرسیدن سؤال از AI، بررسی تحلیل بازار، پیگیری سهام و سیگنال‌ها و تصمیم‌گیری سرمایه‌گذاری. این ساختار فاصله بین تحقیق و اقدام را کاهش می‌دهد.",
      ar: "تم تنظيم رحلة المنتج حول تدفق واضح: صفحة الهبوط، إنشاء الحساب، الوصول إلى لوحة التحكم، أسئلة الذكاء الاصطناعي، تحليل السوق، تتبع الأسهم والإشارات، واتخاذ القرار الاستثماري. قلل ذلك الاحتكاك بين البحث والتنفيذ."
    },
    designSystem: {
      en: "A scalable design system was created to support future product growth across marketing, dashboard, and mobile experiences. Components included buttons, cards, data tables, input fields, navigation elements, signal badges, market status indicators, and mobile components.",
      fa: "یک سیستم طراحی مقیاس‌پذیر برای پشتیبانی از رشد آینده محصول در تجربه‌های مارکتینگ، داشبورد و موبایل ایجاد شد. کامپوننت‌ها شامل دکمه‌ها، کارت‌ها، جداول داده، فیلدهای ورودی، عناصر ناوبری، بج‌های سیگنال، نشانگرهای وضعیت بازار و کامپوننت‌های موبایل بودند.",
      ar: "تم إنشاء نظام تصميم قابل للتوسع لدعم نمو المنتج عبر التسويق ولوحة التحكم وتجارب الجوال. شملت المكونات الأزرار والبطاقات وجداول البيانات وحقول الإدخال وعناصر التنقل وشارات الإشارات ومؤشرات حالة السوق ومكونات الجوال."
    },
    designSystemItems: [
      {en: "Buttons", fa: "دکمه‌ها", ar: "الأزرار"},
      {en: "Cards", fa: "کارت‌ها", ar: "البطاقات"},
      {en: "Data tables", fa: "جداول داده", ar: "جداول البيانات"},
      {en: "Input fields", fa: "فیلدهای ورودی", ar: "حقول الإدخال"},
      {en: "Navigation elements", fa: "عناصر ناوبری", ar: "عناصر التنقل"},
      {en: "Signal badges", fa: "بج‌های سیگنال", ar: "شارات الإشارات"},
      {en: "Market status indicators", fa: "نشانگرهای وضعیت بازار", ar: "مؤشرات حالة السوق"},
      {en: "Mobile components", fa: "کامپوننت‌های موبایل", ar: "مكونات الجوال"}
    ],
    visualIdentity: {
      en: "The visual direction combines financial professionalism, artificial intelligence, data-driven decision-making, and modern product aesthetics. Clean layouts, structured data surfaces, and balanced accent colors communicate trust while highlighting AI-powered functionality.",
      fa: "هویت بصری ترکیبی از حرفه‌ای بودن مالی، هوش مصنوعی، تصمیم‌گیری داده‌محور و زیبایی‌شناسی محصول مدرن است. چیدمان‌های تمیز، سطوح داده ساختاریافته و رنگ‌های تأکیدی متعادل، اعتماد را منتقل می‌کنند و همزمان قابلیت‌های مبتنی بر AI را برجسته می‌سازند.",
      ar: "يجمع الاتجاه البصري بين الاحتراف المالي والذكاء الاصطناعي واتخاذ القرار المدفوع بالبيانات وجماليات المنتج الحديثة. تنقل التخطيطات النظيفة وأسطح البيانات المنظمة وألوان التأكيد المتوازنة الثقة مع إبراز وظائف الذكاء الاصطناعي."
    },
    visualIdentityItems: [
      {en: "Financial professionalism", fa: "حرفه‌ای بودن مالی", ar: "احتراف مالي"},
      {en: "Artificial intelligence", fa: "هوش مصنوعی", ar: "ذكاء اصطناعي"},
      {en: "Data-driven decision making", fa: "تصمیم‌گیری داده‌محور", ar: "اتخاذ قرار مدفوع بالبيانات"},
      {en: "Modern product aesthetics", fa: "زیبایی‌شناسی محصول مدرن", ar: "جماليات منتج حديثة"}
    ],
    websiteDesign: {
      en: "The landing page introduces the platform and communicates the value of AI-powered investing through product introduction, key features, AI capabilities, pricing plans, educational content, smart market news, and conversion-focused calls to action.",
      fa: "لندینگ پیج برای معرفی پلتفرم و انتقال ارزش سرمایه‌گذاری مبتنی بر AI طراحی شد؛ شامل معرفی محصول، قابلیت‌های کلیدی، توانایی‌های AI، پلن‌های قیمت‌گذاری، محتوای آموزشی، اخبار هوشمند بازار و CTAهای متمرکز بر تبدیل کاربر.",
      ar: "تعرف صفحة الهبوط بالمنصة وتنقل قيمة الاستثمار المدعوم بالذكاء الاصطناعي عبر تعريف المنتج والميزات الرئيسية وقدرات الذكاء الاصطناعي وخطط التسعير والمحتوى التعليمي والأخبار الذكية ودعوات إجراء موجهة للتحويل."
    },
    websiteStructure: [
      {en: "Product introduction", fa: "معرفی محصول", ar: "تعريف المنتج"},
      {en: "Key platform features", fa: "قابلیت‌های کلیدی پلتفرم", ar: "ميزات المنصة الرئيسية"},
      {en: "AI capabilities", fa: "توانایی‌های AI", ar: "قدرات الذكاء الاصطناعي"},
      {en: "Pricing plans", fa: "پلن‌های قیمت‌گذاری", ar: "خطط التسعير"},
      {en: "Educational content", fa: "محتوای آموزشی", ar: "محتوى تعليمي"},
      {en: "Smart market news", fa: "اخبار هوشمند بازار", ar: "أخبار السوق الذكية"},
      {en: "Conversion-focused CTAs", fa: "CTAهای متمرکز بر تبدیل", ar: "دعوات إجراء موجهة للتحويل"}
    ],
    dashboardDesign: {
      en: "The dashboard creates a centralized environment where users can interact with AI-powered market intelligence. It supports quick insights, deeper research workflows, stock tracking, signals, smart news, and educational resources.",
      fa: "داشبورد یک محیط متمرکز ایجاد می‌کند که کاربران در آن می‌توانند با هوشمندی بازار مبتنی بر AI تعامل کنند. این تجربه از بینش‌های سریع، جریان‌های تحقیق عمیق‌تر، پیگیری سهام، سیگنال‌ها، اخبار هوشمند و منابع آموزشی پشتیبانی می‌کند.",
      ar: "توفر لوحة التحكم بيئة مركزية يتفاعل فيها المستخدمون مع ذكاء السوق المدعوم بالذكاء الاصطناعي. تدعم الرؤى السريعة ومسارات البحث الأعمق وتتبع الأسهم والإشارات والأخبار الذكية والموارد التعليمية."
    },
    dashboardSections: [
      {en: "AI Assistant", fa: "دستیار AI", ar: "مساعد الذكاء الاصطناعي"},
      {en: "Stock Analysis", fa: "تحلیل سهام", ar: "تحليل الأسهم"},
      {en: "Watchlists", fa: "واچ‌لیست‌ها", ar: "قوائم المراقبة"},
      {en: "Trade Signals", fa: "سیگنال‌های معامله", ar: "إشارات التداول"},
      {en: "Smart News", fa: "اخبار هوشمند", ar: "أخبار ذكية"},
      {en: "Educational Resources", fa: "منابع آموزشی", ar: "موارد تعليمية"},
      {en: "User Profile & Settings", fa: "پروفایل و تنظیمات کاربر", ar: "الملف الشخصي والإعدادات"}
    ],
    responsiveVersions: [
      {en: "Desktop dashboard", fa: "داشبورد دسکتاپ", ar: "لوحة تحكم سطح المكتب"},
      {en: "Mobile application", fa: "اپلیکیشن موبایل", ar: "تطبيق الجوال"},
      {en: "Marketing website", fa: "وب‌سایت مارکتینگ", ar: "الموقع التسويقي"}
    ],
    keyUxDecisions: [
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
    ],
    outcome: {
      en: "The final result is a comprehensive AI-powered investment platform that combines market research, financial education, stock analysis, and conversational AI within a unified ecosystem.",
      fa: "نتیجه نهایی یک پلتفرم جامع سرمایه‌گذاری مبتنی بر هوش مصنوعی است که تحقیقات بازار، آموزش مالی، تحلیل سهام و AI گفت‌وگومحور را در یک اکوسیستم یکپارچه ترکیب می‌کند.",
      ar: "النتيجة النهائية منصة استثمار شاملة مدعومة بالذكاء الاصطناعي تجمع أبحاث السوق والتعليم المالي وتحليل الأسهم والذكاء الاصطناعي الحواري ضمن منظومة موحدة."
    },
    outcomeAchievements: [
      {en: "Understand market opportunities faster", fa: "درک سریع‌تر فرصت‌های بازار", ar: "فهم فرص السوق بسرعة أكبر"},
      {en: "Reduce research complexity", fa: "کاهش پیچیدگی تحقیق", ar: "تقليل تعقيد البحث"},
      {en: "Access AI-generated insights", fa: "دسترسی به بینش‌های تولیدشده توسط AI", ar: "الوصول إلى رؤى مولدة بالذكاء الاصطناعي"},
      {en: "Stay informed through curated news and signals", fa: "آگاه ماندن با اخبار و سیگنال‌های گزینش‌شده", ar: "البقاء على اطلاع عبر أخبار وإشارات منتقاة"},
      {en: "Make more confident investment decisions", fa: "تصمیم‌گیری سرمایه‌گذاری با اطمینان بیشتر", ar: "اتخاذ قرارات استثمارية بثقة أكبر"}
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
    images: ["/Pome%20AI/Landing/HomePage.png"],
    showcaseImages: [
      {
        src: "/Pome%20AI/Dashboard/Dashboard-iphone.png",
        alt: {
          en: "POME AI mobile dashboard",
          fa: "داشبورد موبایل POME AI",
          ar: "لوحة تحكم الجوال في POME AI"
        },
        width: 880,
        height: 2074,
        device: "iphone"
      },
      {
        src: "/Pome%20AI/Landing/HomePage.png",
        alt: {
          en: "POME AI landing page",
          fa: "لندینگ پیج POME AI",
          ar: "صفحة هبوط POME AI"
        },
        width: 3840,
        height: 12746,
        device: "macbook"
      },
      {
        src: "/Pome%20AI/Dashboard/Dashboard.png",
        alt: {
          en: "POME AI web dashboard",
          fa: "داشبورد وب POME AI",
          ar: "لوحة تحكم الويب في POME AI"
        },
        width: 2880,
        height: 1960,
        device: "macbook"
      }
    ],
    desktopScreenshots: ["/Pome%20AI/Landing/HomePage.png", "/Pome%20AI/Dashboard/Dashboard.png"],
    mobileScreenshots: ["/Pome%20AI/Dashboard/Dashboard-iphone.png"],
    logo: "/Pome%20AI/Logo/Logo.png",
    tags: ["AI", "Fintech", "Investment", "Dashboard", "Mobile App"]
  }
];
