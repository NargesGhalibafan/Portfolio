import type {CaseMedia, CaseStudy, LocalizedText} from "@/types";

const assets = "/images/case-studies/oozun";

export const oozunCampaignScreen: CaseMedia = {
  src: `${assets}/campaign-desktop.png`, width: 2880, height: 2276, kind: "screen",
  alt: {en: "Selecting campaign cities and coverage on desktop", fa: "انتخاب شهرها و شعاع اجرای کمپین در نسخهٔ وب", ar: "اختيار مدن الحملة ونطاق تغطيتها على سطح المكتب"}
};

const campaignMobile: CaseMedia = {
  src: `${assets}/campaign-mobile.png`, width: 824, height: 2318, kind: "mobile",
  alt: {en: "The same campaign setup step on mobile", fa: "همان مرحلهٔ ساخت کمپین روی گوشی", ar: "خطوة إعداد الحملة نفسها على الهاتف"}
};

export const oozunIdentity = {
  body: {
    en: "I designed the OOZUN symbol and wordmark in black and white. The standalone symbol fits compact spaces such as mobile navigation, while the wordmark is available for places where the full name needs to be visible.",
    fa: "برای OOZUN یک نشان و یک لوگوتایپ طراحی کردم، هرکدام در دو نسخهٔ سیاه و سفید. نشان مستقل در فضاهای کوچک مثل نوار بالای موبایل جا می‌گیرد و لوگوتایپ برای جاهایی است که نام کامل برند باید خوانا باشد.",
    ar: "صمّمت رمز OOZUN وشعاره الكتابي بنسختين سوداء وبيضاء. يناسب الرمز المستقل المساحات الصغيرة مثل شريط التنقّل على الهاتف، بينما يُستخدم الشعار الكتابي عند الحاجة إلى إظهار اسم العلامة كاملًا."
  },
  media: [
    {
      src: `${assets}/symbol-black.svg`, width: 32, height: 19, kind: "brand", background: "light",
      alt: {en: "Black OOZUN symbol on a light background", fa: "نشان سیاه OOZUN روی زمینهٔ روشن", ar: "رمز OOZUN الأسود على خلفية فاتحة"}
    },
    {
      src: `${assets}/symbol-white.svg`, width: 32, height: 19, kind: "brand", background: "dark",
      alt: {en: "White OOZUN symbol on a dark background", fa: "نشان سفید OOZUN روی زمینهٔ تیره", ar: "رمز OOZUN الأبيض على خلفية داكنة"}
    },
    {
      src: `${assets}/wordmark-black.svg`, width: 29, height: 7, kind: "brand", background: "light",
      alt: {en: "Black OOZUN wordmark on a light background", fa: "لوگوتایپ سیاه OOZUN روی زمینهٔ روشن", ar: "شعار OOZUN الكتابي الأسود على خلفية فاتحة"}
    },
    {
      src: `${assets}/wordmark-white.svg`, width: 29, height: 7, kind: "brand", background: "dark",
      alt: {en: "White OOZUN wordmark on a dark background", fa: "لوگوتایپ سفید OOZUN روی زمینهٔ تیره", ar: "شعار OOZUN الكتابي الأبيض على خلفية داكنة"}
    }
  ]
} satisfies {body: LocalizedText; media: CaseMedia[]};

export const oozun: CaseStudy = {
  slug: "oozun",
  name: "OOZUN",
  title: {
    en: "From campaign setup to verified execution",
    fa: "از تعریف کمپین تا تأیید اجرا",
    ar: "من إعداد الحملة إلى التحقق من تنفيذها"
  },
  category: {
    en: "Advertising platform · Product and identity design",
    fa: "پلتفرم تبلیغات · طراحی محصول و لوگو",
    ar: "منصة إعلانية · تصميم المنتج والشعار"
  },
  summary: {
    en: "A platform that connects businesses running real-world ad campaigns with the promoters who carry them out, with a separate dashboard for platform operations.",
    fa: "طراحی پلتفرم تبلیغات میدانی برای کسب‌وکارها و مجریان، همراه با داشبورد نظارت تیم ادمین.",
    ar: "منصة تربط الشركات التي تطلق حملات إعلانية ميدانية بالمروّجين الذين ينفذونها، وتوفّر لفريق الإدارة لوحة منفصلة لمتابعة العمليات."
  },
  context: {
    en: "I joined OOZUN in May 2026 as a product designer. I worked with the client on the product structure, user journeys, and visual direction, from early concepts through high-fidelity prototypes. The work covered campaign creation, promoter participation, GPS-based tracking, submission and verification of proof, and payments.",
    fa: "همکاری‌ام با OOZUN از مهٔ ۲۰۲۶ در نقش طراح محصول شروع شد. از ایده‌های اولیه تا نمونه‌های دقیق رابط، با کارفرما روی ساختار محصول، مسیرهای کاربر و سبک بصری کار کردم. دامنهٔ طراحی از ساخت کمپین و مشارکت مجریان تا پیگیری اجرا با GPS، ارسال و بررسی مدرک و پرداخت را در بر می‌گرفت.",
    ar: "بدأت العمل مع OOZUN في مايو 2026 بصفتي مصمّمة منتج. تعاونت مع العميل على هيكلة المنتج ومسارات المستخدم والتوجّه البصري، من الأفكار الأولى إلى النماذج الأولية عالية الدقة. شمل التصميم إنشاء الحملات ومشاركة المروّجين وتتبع التنفيذ بالموقع الجغرافي وتقديم إثبات التنفيذ ومراجعته والمدفوعات."
  },
  role: {en: "Product Designer", fa: "طراح محصول", ar: "مصمّمة منتج"},
  scope: [
    {en: "Product structure and user journeys", fa: "ساختار محصول و مسیرهای کاربر", ar: "هيكلة المنتج ومسارات المستخدم"},
    {en: "Responsive dashboards and interfaces", fa: "طراحی داشبورد و رابط برای وب و موبایل", ar: "تصميم لوحات وواجهات متجاوبة"},
    {en: "Reusable interface components", fa: "طراحی اجزای قابل استفادهٔ مجدد", ar: "تصميم مكوّنات واجهة قابلة لإعادة الاستخدام"},
    {en: "Logo design", fa: "طراحی لوگو", ar: "تصميم الشعار"}
  ],
  skills: ["Product Design", "Information Architecture", "User Flow Design", "Dashboard Design", "Responsive Design", "Component-Based Design", "Logo Design"],
  tint: "#10172a",
  art: {backdrop: "/images/portfolio/stages/aukacore.webp", companion: campaignMobile},
  cover: {
    src: `${assets}/cover.png`,
    width: 5568,
    height: 3068,
    kind: "screen",
    alt: {
      en: "OOZUN’s logo alongside the light and dark versions of its website",
      fa: "لوگوی OOZUN در کنار نسخه‌های روشن و تیرهٔ وب‌سایت",
      ar: "شعار OOZUN بجانب النسختين الفاتحة والداكنة من موقعها"
    }
  },
  chapters: [
    {
      id: "challenge",
      body: {
        en: "The same campaign means different things to each role. A business needs to define where and when it runs, a promoter needs enough information to decide whether to apply, and an admin needs visibility into activity and issues. The design challenge was to make the next step clear for each role across one shared campaign journey.",
        fa: "هر نقش، کمپین را از زاویهٔ متفاوتی می‌بیند. کسب‌وکار باید زمان و محدودهٔ اجرا را مشخص کند. مجری برای تصمیم‌گیری به جزئیات کار نیاز دارد و تیم ادمین باید بتواند فعالیت‌ها و موارد اختلاف را ببیند. چالش طراحی این بود که در یک فرایند مشترک، قدم بعدی برای هر نقش روشن باشد.",
        ar: "لكل طرف احتياجات مختلفة في الحملة نفسها. تحدّد الشركة مكان التنفيذ وموعده، ويحتاج المروّج إلى تفاصيل تكفيه لاتخاذ قرار التقدّم، فيما يتابع فريق الإدارة النشاط والخلافات. كان التحدي هو توضيح الخطوة التالية لكل دور ضمن مسار واحد للحملة."
      }
    },
    {
      id: "business",
      body: {
        en: "Campaign setup is divided into five steps. In the location step, a business can select several cities, see them on a map, and set a distribution radius before moving on to budget and timing. On desktop, the map sits beside the city list. On mobile, the same choices follow in a single column.",
        fa: "ساخت کمپین در پنج مرحله انجام می‌شود. در مرحلهٔ انتخاب محدوده، کسب‌وکار می‌تواند چند شهر را انتخاب کند، آن‌ها را روی نقشه ببیند و شعاع اجرا را تعیین کند. بعد نوبت بودجه و زمان‌بندی است. در نسخهٔ وب، نقشه کنار فهرست شهرهاست و روی گوشی، همین اجزا زیر هم قرار گرفته‌اند.",
        ar: "يمرّ إنشاء الحملة بخمس خطوات. في خطوة تحديد النطاق، تختار الشركة مدنًا متعددة وتعاينها على الخريطة وتحدّد نطاق التوزيع قبل الانتقال إلى الميزانية والجدول الزمني. تظهر الخريطة إلى جانب قائمة المدن على سطح المكتب، وتترتّب الخيارات في عمود واحد على الهاتف."
      },
      media: [
        oozunCampaignScreen,
        campaignMobile
      ]
    },
    {
      id: "promoters",
      body: {
        en: "The job feed helps promoters find work near them and compare it before applying. Filters cover factors such as city, pay range, campaign type, and deadline. Each card brings the location, payment information, and available materials close to the application action.",
        fa: "مجری تبلیغات در فهرست فرصت‌ها می‌تواند کمپین‌های نزدیک را پیدا کند و پیش از ارسال درخواست، آن‌ها را مقایسه کند. فیلترها بر اساس شهر، بازهٔ دستمزد، نوع کمپین و مهلت درخواست‌اند. در هر کارت، محل اجرا، اطلاعات پرداخت و فایل‌های مرتبط کنار گزینهٔ ارسال درخواست در دسترس‌اند.",
        ar: "تساعد قائمة الفرص المروّجين على العثور على أعمال قريبة ومقارنتها قبل التقدّم. تشمل عوامل التصفية المدينة ونطاق الأجر ونوع الحملة والموعد النهائي. وتجمع كل بطاقة الموقع ومعلومات الدفع والملفات المتاحة بالقرب من زرّ التقدّم."
      },
      media: [
        {
          src: `${assets}/promoter-desktop.png`, width: 2880, height: 3498, kind: "screen",
          alt: {en: "Promoter job feed with filters and campaign cards on desktop", fa: "فیلترها و کارت‌های فرصت کاری مجری در نسخهٔ وب", ar: "قائمة فرص المروّجين مع عوامل التصفية وبطاقات الحملات على سطح المكتب"}
        },
        {
          src: `${assets}/promoter-mobile.png`, width: 804, height: 3416, kind: "mobile",
          alt: {en: "Promoter job feed adapted for mobile", fa: "فهرست فرصت‌های کاری مجری روی گوشی", ar: "قائمة فرص المروّجين على الهاتف"}
        }
      ]
    },
    {
      id: "operations",
      body: {
        en: "The admin dashboard brings platform activity, campaign and job trends, verification status, and open disputes together. The desktop layout gives operators a broad overview; the mobile view puts key indicators and recent activity in a shorter reading order.",
        fa: "داشبورد ادمین، روند کمپین‌ها و کارها، وضعیت احراز هویت، رویدادهای اخیر و اختلاف‌های باز را در یک جا نشان می‌دهد. نسخهٔ وب تصویری کلی از وضعیت پلتفرم می‌دهد و روی گوشی می‌شود شاخص‌های مهم و فعالیت‌های تازه را پشت سر هم مرور کرد.",
        ar: "تجمع لوحة الإدارة نشاط المنصة واتجاهات الحملات والمهام وحالة التحقّق من الهوية والخلافات المفتوحة. تعرض نسخة سطح المكتب نظرة شاملة، بينما ترتّب نسخة الهاتف المؤشرات الأساسية وآخر الأنشطة لتسهيل مراجعتها."
      },
      media: [
        {
          src: `${assets}/admin-desktop.png`, width: 2880, height: 1656, kind: "screen",
          alt: {en: "Desktop admin dashboard with activity, verification, and open disputes", fa: "داشبورد ادمین در وب با فعالیت‌ها، احراز هویت و اختلاف‌های باز", ar: "لوحة الإدارة على سطح المكتب مع النشاط والتحقّق والخلافات المفتوحة"}
        },
        {
          src: `${assets}/admin-mobile.png`, width: 804, height: 1926, kind: "mobile",
          alt: {en: "Admin dashboard and recent platform activity on mobile", fa: "داشبورد ادمین و فعالیت‌های اخیر پلتفرم روی گوشی", ar: "لوحة الإدارة وآخر أنشطة المنصة على الهاتف"}
        }
      ]
    },
    {id: "identity", ...oozunIdentity},
    {
      id: "outcome",
      body: {
        en: "The design work produced high-fidelity web and mobile prototypes and reusable interface patterns. Each role has a workspace built around its own tasks, with shared patterns for recurring elements such as cards, status indicators, and navigation.",
        fa: "خروجی کار، نمونه‌های دقیق وب و موبایل و اجزای قابل استفادهٔ مجدد بود. فضای کار هر نقش بر اساس نیاز همان کاربر طراحی شد و اجزای پرتکرار مثل کارت‌ها، نشان‌های وضعیت و منوها از الگوهای مشترک استفاده می‌کنند.",
        ar: "أثمر العمل نماذج أولية عالية الدقة للويب والهاتف وأنماط واجهة قابلة لإعادة الاستخدام. لكل دور مساحة عمل تناسب مهامه، مع أنماط مشتركة للبطاقات ومؤشرات الحالة والتنقّل."
      },
      deliverables: [
        {en: "Web and mobile prototypes for business, promoter, and admin roles", fa: "نمونه‌های وب و موبایل برای کسب‌وکار، مجری تبلیغات و ادمین", ar: "نماذج ويب وهاتف للشركات والمروّجين والإدارة"},
        {en: "Campaign, verification, and payment journeys", fa: "مسیرهای کمپین، بررسی مدرک و پرداخت", ar: "مسارات الحملات ومراجعة الإثبات والمدفوعات"},
        {en: "Reusable UI patterns, symbol, and wordmark", fa: "الگوهای مشترک رابط، نشان و لوگوتایپ", ar: "أنماط واجهة مشتركة ورمز وشعار كتابي"}
      ]
    }
  ]
};
