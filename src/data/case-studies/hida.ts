import type {CaseMedia, CaseStudy, LocalizedText} from "@/types";

const text = (en: string, fa: string, ar: string): LocalizedText => ({en, fa, ar});
const screen = (file: string, height: number, alt: LocalizedText): CaseMedia => ({
  src: `/images/hida/${file}.webp`, width: 1440, height, alt, kind: "screen"
});

const home = screen("home", 4518, text(
  "One project shown across desktop, tablet and phone.",
  "نمایش یک پروژه در سه اندازهٔ دسکتاپ، تبلت و موبایل.",
  "مشروع واحد يظهر على الحاسوب والجهاز اللوحي والهاتف."
));

const mobile: CaseMedia = {
  src: "/images/hida/mobile.webp", width: 393, height: 5232, kind: "mobile",
  alt: text("On mobile, both actions sit above the preview.", "در موبایل، دکمه‌های سفارش و نمونه‌کارها بالای تصویر قرار دارند.", "على الهاتف يظهر الزران فوق المعاينة.")
};

export const hida: CaseStudy = {
  slug: "hida",
  name: "Hida Tech",
  title: text("Hida Tech website redesign", "بازطراحی وب‌سایت هیدا فناوری", "إعادة تصميم موقع هيدا للتقنية"),
  category: text("Web design", "طراحی وب", "تصميم مواقع"),
  summary: text(
    "The client wanted visitors to see the people behind Hida’s work. I designed a new visual identity and put the team’s projects at the heart of the homepage.",
    "کارفرما می‌خواست مخاطب از همان نگاه اول، ردپای تیم هیدا را در طراحی سایت ببیند. برای هیدا هویت بصری اختصاصی طراحی کردم و نمونه‌کارهای تیم را در مرکز توجه قرار دادم.",
    "أراد العميل أن يلمس الزائر بصمة فريق هيدا من النظرة الأولى. صممت هوية بصرية خاصة بهيدا وجعلت أعمال الفريق محور الصفحة الرئيسية."
  ),
  context: text(
    "The client’s biggest concern was that visitors might mistake the site for a generic AI-generated template. They wanted it to feel human and distinctly Hida. To support the business goal of attracting new clients, I paired a featured project with two clear choices on the homepage — explore the work or request a project.",
    "مهم‌ترین نگرانی کارفرما این بود که بازدیدکننده تصور کند هوش مصنوعی سایت را طراحی کرده است. می‌خواست طراحی حس انسانی داشته باشد و مختص هیدا باشد. برای جذب مشتری هم در ابتدای صفحهٔ اصلی، کنار یکی از پروژه‌های تیم، دو مسیر گذاشتم تا مخاطب بتواند نمونه‌کارهای بیشتری ببیند یا سفارش پروژه ثبت کند.",
    "كان أكبر مخاوف العميل أن يظن الزائر أن الذكاء الاصطناعي صمّم الموقع. أراد تصميماً يحمل لمسة إنسانية تعكس شخصية هيدا. ولجذب عملاء جدد، عرضت أحد مشاريع الفريق في أعلى الصفحة الرئيسية مع خيارين واضحين لتصفّح المزيد من الأعمال أو طلب مشروع."
  ),
  role: text("Sole designer · UX, UI and brand identity", "طراح مستقل تجربه و رابط کاربری و هویت بصری", "المصممة الوحيدة لتجربة المستخدم والواجهة والهوية البصرية"),
  scope: [text("Logo", "لوگو", "الشعار"), text("Design system", "سیستم طراحی", "نظام التصميم"), text("Responsive RTL website", "وب‌سایت واکنش‌گرا و راست‌به‌چپ", "موقع متجاوب من اليمين إلى اليسار")],
  skills: ["Figma", "Information Architecture", "Responsive Design"],
  tint: "#151310",
  cover: home,
  art: {backdrop: "/images/portfolio/stages/odinmatrix.webp", companion: mobile},
  chapters: [
    {
      id: "identity",
      heading: text("A mark for Hida", "نشانی برای هیدا", "علامة خاصة بهيدا"),
      body: text(
        "I kept Hida’s black and gold palette and drew a geometric symbol and a custom Persian wordmark. I echoed the symbol’s angles in the icons and the fine lines behind the project previews, giving the site a recognizable signature beyond the logo.",
        "ترکیب مشکی و طلایی هیدا را حفظ کردم و برای نام فارسی آن یک لوگوتایپ و یک نشان هندسی طراحی کردم. زاویه‌های نشان را در آیکون‌ها و خطوط ظریف پشت تصاویر پروژه‌ها تکرار کردم تا هویت هیدا حتی دور از لوگو هم دیده شود.",
        "حافظت على الأسود والذهبي وصممت رمزاً هندسياً ورسمت اسم هيدا بالفارسية بخط خاص. كررت زوايا الرمز في الأيقونات والخطوط الدقيقة خلف صور المشاريع لتظهر هوية هيدا حتى بعيداً عن الشعار."
      ),
      media: [{src: "/images/hida/logo.svg", width: 1050, height: 474, kind: "screen",
        alt: text("Hida Tech · Persian wordmark and symbol", "لوگوتایپ فارسی و نشان هیدا فناوری", "شعار هيدا بالفارسية ورمزه الهندسي")}]
    },
    {
      id: "approach",
      heading: text("One project at a time", "هر بار، یک پروژه", "مشروع واحد في كل مرة"),
      body: text(
        "Three overlapping previews competed for attention. I gave each project its own slide with a short description, so visitors can see how the same design adapts across devices.",
        "در بالای صفحه، سه پیش‌نمایش روی هم افتاده بودند و بخشی از هر تصویر را می‌پوشاندند. به هر پروژه یک اسلاید با توضیح کوتاه دادم تا مشتری بتواند نمایش همان سایت را روی دستگاه‌های مختلف مقایسه کند.",
        "حجبت المعاينات الثلاث المتداخلة أجزاء من الأعمال. خصصت لكل مشروع شريحة مع وصف قصير ليرى الزائر كيف يتكيف الموقع مع الشاشات المختلفة."
      ),
      comparison: {
        before: screen("home-before", 4228, text("Three overlapping previews on the original homepage.", "سه پیش‌نمایش روی هم در صفحهٔ اصلی قبلی.", "ثلاث معاينات متداخلة في الصفحة الرئيسية السابقة.")),
        after: home,
        mobile
      }
    },
    {
      id: "solution",
      heading: text("Project details or live site?", "جزئیات پروژه یا سایت اجراشده؟", "تفاصيل المشروع أم الموقع المباشر؟"),
      body: text(
        "The original card paired a large button with a raw URL. I gave the two destinations distinct labels and enlarged the preview so clients can inspect the work before choosing where to go.",
        "در کارت قبلی، کنار یک دکمهٔ بزرگ، آدرس خام سایت قرار داشت. پیش‌نمایش را بزرگ‌تر کردم و برای دو مقصد، دکمه‌های جداگانه با عنوان‌های «مشاهده پروژه» و «مشاهده وب‌سایت» گذاشتم.",
        "كانت البطاقة تعرض رابطاً طويلاً بجانب زر كبير. كبّرت المعاينة ووضعت زرين واضحين لعرض تفاصيل المشروع وزيارة الموقع المنفذ."
      ),
      comparison: {
        before: screen("work-before", 3883, text("A wide project button beside the site URL.", "دکمهٔ عریض مشاهدهٔ پروژه در کنار آدرس سایت.", "زر عريض بجوار رابط الموقع.")),
        after: screen("work", 3772, text("Two labelled actions beneath the project facts.", "دو انتخاب مشخص زیر اطلاعات پروژه.", "خياران واضحان تحت بيانات المشروع."))
      }
    },
    {
      id: "business",
      heading: text("Labels that stay visible", "برچسب‌هایی که باقی می‌مانند", "تسميات تبقى ظاهرة"),
      body: text(
        "The contact fields relied on placeholder text that disappeared as soon as someone typed. I put labels above the inputs and paired related fields on desktop so clients can review their answers before submitting.",
        "در فرم قبلی، با شروع تایپ، عنوان فیلدهای تماس ناپدید می‌شد. عنوان‌ها را بالای فیلدها گذاشتم و در دسکتاپ، اطلاعات مرتبط را کنار هم چیدم تا مشتری پیش از ارسال بتواند پاسخ‌هایش را مرور کند.",
        "كانت عناوين حقول التواصل تختفي عند الكتابة. وضعت التسميات فوق الحقول وجمعت البيانات المرتبطة في صف واحد على الحاسوب لتسهيل المراجعة قبل الإرسال."
      ),
      comparison: {
        before: screen("order-before", 3043, text("Contact prompts inside the fields.", "نام و اطلاعات تماس داخل کادرها نوشته شده‌اند.", "تسميات التواصل داخل الحقول.")),
        after: screen("order", 2516, text("Persistent labels and paired contact fields.", "برچسب‌های ثابت و چیدمان دو ستونهٔ اطلاعات تماس.", "تسميات ثابتة وبيانات التواصل في عمودين."))
      }
    }
  ]
};
