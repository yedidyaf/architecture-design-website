import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { EMAIL_DISPLAY, PHONE_PRIMARY_DISPLAY, PHONE_PRIMARY_URL, WHATSAPP_URL } from "@/lib/contact";
import { SITE_NAME } from "@/lib/site";
import SketchDraw from "@/components/beit/SketchDraw";
import StoryVideo from "@/components/beit/StoryVideo";
import StickyCta from "@/components/beit/StickyCta";

export const revalidate = 3600;

const TITLE = "בית מרקחת";
const DESCRIPTION =
  "תכנית בית מרקחת של מירי פרידלנד, אדריכלית ומעצבת פנים: תכנון ועיצוב נקודתי לחדר בבית, בדגש על סדר וארגון. תכנית העמדה, רשימת רכישות מדויקת וסדר פעולות – ותוך שבוע חדר מעוצב ומסודר.";

export const metadata: Metadata = {
  title: `${TITLE} – ${SITE_NAME}`,
  description: DESCRIPTION,
  alternates: { canonical: "/beit-mirkachat" },
  openGraph: {
    title: `${TITLE} – ${SITE_NAME}`,
    description: DESCRIPTION,
    url: "/beit-mirkachat",
    siteName: SITE_NAME,
    locale: "he_IL",
    type: "website",
    images: [{ url: "/beit-mirkachat/og.jpg", width: 1200, height: 630, alt: "הילדים לא אשמים – בית מרקחת" }],
  },
};

const MAIL_INTRO = `mailto:${EMAIL_DISPLAY}?subject=${encodeURIComponent(
  "הגעתי מהאתר – אשמח לשיחת היכרות על בית מרקחת"
)}&body=${encodeURIComponent(
  "שלום מירי,\nאשמח לשיחת היכרות על תכנית בית מרקחת.\n\nשם:\nטלפון:\nשעה נוחה לשיחה:\nהחדר שהכי מפריע לנו:\n"
)}`;
const WHATSAPP_LINK = `${WHATSAPP_URL}?text=${encodeURIComponent("היי מירי, אשמח לשמוע על תכנית בית מרקחת")}`;

const PAPER = {
  backgroundColor: "#faf6f1",
  backgroundImage:
    "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .29 0 0 0 0 .17 0 0 0 0 .19 0 0 0 .045 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
};

const ROSE = "text-[#b5707a]";
const HAND = "font-brand-name font-bold leading-[0.95]";

function MailButton({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <a
      href={MAIL_INTRO}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-brand px-8 py-4 text-lg font-bold text-white shadow-[0_12px_30px_-10px_rgba(159,43,53,.55)] transition-all hover:-translate-y-0.5 hover:bg-brand-hover ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m4 7 8 6 8-6" />
      </svg>
      {children}
    </a>
  );
}

function OtherWays() {
  return (
    <p className="mt-4 text-base text-brand-ink/75">
      או{" "}
      <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline decoration-brand/30 underline-offset-4">
        בוואטסאפ
      </a>
      {" "}·{" "}
      <a href={PHONE_PRIMARY_URL} className="font-semibold text-brand underline decoration-brand/30 underline-offset-4" dir="ltr">
        {PHONE_PRIMARY_DISPLAY}
      </a>
    </p>
  );
}

function Doodle({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 40" className={className} fill="none" aria-hidden="true">
      <path d={d} stroke="#b5707a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const PAINS = [
  {
    sketch: "kid",
    alt: "ציור קווי: ילד עומד באמצע החדר עם מכונית צעצוע, ומעליו בועה: תסדר את החדר!",
    title: "״תסדר את החדר!״",
    text: "בפעם העשירית היום. והוא עומד באמצע החדר, עם המכונית ביד, ומסתכל סביב. לאן בדיוק?",
  },
  {
    sketch: "box",
    alt: "ציור קווי: ילד דוחף משחקים לארגז אחד גדול שעולה על גדותיו",
    title: "הוא באמת מנסה",
    text: "הכל נדחס לארגז אחד גדול. הקוביות, הבובות, הספרים. המכסה כבר לא נסגר, ומחר יצטרכו לשפוך הכל כדי למצוא משחק אחד.",
  },
  {
    sketch: "mess",
    alt: "ציור קווי: יומיים אחר כך, החדר שוב מבולגן",
    title: "והבלגן חוזר",
    text: "יומיים אחר כך, הכל כמו שהיה. ואנחנו מתעייפים, כועסים, ומתחילים לחשוב שהבעיה היא בילדים.",
  },
];

const STEPS = [
  { title: "שאלון קצר מהבית", text: "ממלאים בקצב שלכם: מי משתמש בחדר, מה מפריע, ומה צריך להיכנס אליו." },
  { title: "מודדים הכל", text: "מידות החדר והרהיטים שכבר יש, כדי שהתכנון יתאים בדיוק." },
  { title: "שולחים תמונות של החדר", text: "התמונות והמידות הן הבסיס לתכנון." },
  { title: "תכנון ועיצוב מדויק לצרכים", text: "כל חפץ מקבל את המקום שמתאים לו, לפי הדרך שבה משתמשים בו באמת." },
  { title: "שיחת תכנון וחידוד", text: "בזום או בפגישה: עוברים יחד על התכנית ומדייקים אותה." },
  { title: "תכנית העמדה, רשימת רכישות וסדר פעולות", text: "יודעים בדיוק מה קונים, איפה כל רהיט עומד, מה הוא מכיל ואיך – ובאיזה סדר עושים את השינוי." },
];

const DELIVERABLES = [
  ["הדמיה של החדר", "רואים איך החדר ייראה, עוד לפני שקונים משהו."],
  ["תכנית העמדה מדויקת", "איפה כל רהיט עומד, עם המידות."],
  ["כל רהיט – ומה הוא מכיל", "חזיתות פנימיות: מה נכנס לכל מדף ומגירה, ובאיזה גובה."],
  ["רשימת רכישות מדויקת", "רק מה שצריך. מה שכבר יש בבית לא נכנס אליה."],
  ["סדר פעולות לביצוע", "שלב אחרי שלב, כדי שהשינוי יקרה בלי להתברבר."],
];

const STARS = [
  { when: "שבועיים של סדר", gift: "תמונה או פוסטר במסגרת" },
  { when: "חודש", gift: "שעון קיר או שטיח קטן" },
  { when: "חודשיים", gift: "מנורת לילה, כריות ומצעים" },
  { when: "שלושה חודשים", gift: "חדר מעוצב: תאורה, וילון או טפט" },
];

const FAQ = [
  {
    q: "צריך לשפץ?",
    a: "לא. בית מרקחת עובד עם מה שיש: מתכננים נכון, מוסיפים אחסון במידות הנכונות, ומסדרים. בלי פועלים ובלי אבק.",
  },
  {
    q: "יש לנו כבר רהיטים. צריך להחליף?",
    a: "ממש לא. שומרים על מה שעובד ומוסיפים רק את מה שחסר. רשימת הקניות מסמנת מה כבר קיים בבית, כדי שלא תקנו פעמיים.",
  },
  {
    q: "הילדים קטנים. זה מתאים להם?",
    a: "דווקא בגלל זה. התוויות הן ציורים ולא מילים, כך שגם ילד שעוד לא קורא יודע איפה כל דבר גר.",
  },
  {
    q: "את מגיעה לסדר את החדר?",
    a: "לא. אני לא מסדרת בתים – אני מתכננת ומעצבת את החדר כך שהסדר בנוי לתוכו. מקבלים תכנית העמדה, רשימת רכישות וסדר פעולות, והשינוי עצמו לוקח בערך שבוע.",
  },
  {
    q: "כמה זה עולה?",
    a: "המחיר נקבע לפי החדר ומה שצריך בו, ונאמר לפני שמתחילים. רהיטים וקופסאות קונים ישירות, ורק מה שצריך. כרגע יש מחיר מיוחד ל־5 הראשונים שסוגרים איתי.",
  },
];

export default async function BeitMirkachatPage() {
  // Only the header (logo + name) comes from Sanity: a CMS hiccup drops the
  // header instead of failing the page.
  const about = await client
    .fetch<{ name?: string; logo?: unknown } | null>(`*[_type == "about"][0]{name, logo}`)
    .catch(() => null);

  return (
    <main className="flex-1 text-brand-ink" style={PAPER}>
      {/* ── Opening ───────────────────────────────────────────── */}
      <section className="relative mx-auto flex min-h-[92svh] max-w-4xl flex-col items-center px-6 pb-14 pt-8 text-center">
        <Link href="/" className="flex items-center gap-3" aria-label={about?.name ?? SITE_NAME}>
          {about?.logo ? (
            <span className="relative h-12 w-12 shrink-0">
              <Image
                src={urlFor(about.logo as never).width(120).height(120).fit("max").url()}
                alt=""
                fill
                className="object-contain"
                sizes="48px"
              />
            </span>
          ) : null}
          <span className="brand-name font-brand-name whitespace-nowrap text-3xl leading-none">{about?.name ?? SITE_NAME}</span>
        </Link>

        <div className="flex flex-1 flex-col items-center justify-center py-10">
          <p className={`reveal text-lg tracking-wide ${ROSE}`}>תכנית חדשה · מירי פרידלנד</p>
          <h1 className="sr-only">בית מרקחת – הילדים לא אשמים</h1>
          <SketchDraw
            name="hero"
            alt="הילדים לא אשמים."
            duration={2600}
            delay={350}
            pencilSize={70}
            className="mt-4 w-full max-w-[640px]"
          />
          <p className="reveal mt-6 text-2xl leading-snug sm:text-3xl">
            כשלכל דבר יש מקום,
            <br />
            הבית הופך <span className={`${HAND} text-5xl text-brand sm:text-6xl`}>לבית מרקחת</span>
          </p>
          <p className="reveal mt-5 text-lg text-brand-ink/80 sm:text-xl">תכנון ועיצוב נקודתי לחדר בבית, בדגש על סדר וארגון</p>
          <div className="reveal mt-9 flex flex-col items-center">
            <MailButton>לשיחת היכרות</MailButton>
            <OtherWays />
          </div>
          <p className="reveal mt-6 text-base text-brand-ink/70">בלי שיפוץ. תוך שבוע – חדר מעוצב ומסודר, במינימום זמן ומאמץ.</p>
        </div>

        <a href="#story" className="group flex flex-col items-center gap-1 text-sm text-brand-ink/60">
          העיפרון ממשיך לצייר
          <svg viewBox="0 0 24 24" className="h-5 w-5 animate-bounce" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </a>
      </section>

      {/* ── The film ──────────────────────────────────────────── */}
      <section id="story" className="mx-auto max-w-4xl scroll-mt-6 px-6 py-16 text-center">
        <h2 className={`reveal ${HAND} text-5xl text-brand sm:text-6xl`}>סיפור קצר שכל הורה מכיר</h2>
        <Doodle d="M10,22 C60,14 140,30 190,18" className="reveal mx-auto mt-1 h-6 w-48" />
        <div className="reveal mt-8">
          <StoryVideo />
        </div>
      </section>

      {/* ── The problem ───────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className={`reveal text-center ${HAND} text-6xl text-brand sm:text-7xl`}>מכירים את זה?</h2>
        <div className="mt-14 space-y-20">
          {PAINS.map((p, i) => (
            <div key={p.sketch} className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${i % 2 ? "md:[direction:ltr]" : ""}`}>
              <SketchDraw name={p.sketch} alt={p.alt} duration={2800} className="mx-auto w-full max-w-[460px]" />
              <div className="text-center md:text-right md:[direction:rtl]">
                <h3 className={`reveal ${HAND} text-5xl text-brand`}>{p.title}</h3>
                <p className="reveal mt-4 text-xl leading-relaxed">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── The turn ──────────────────────────────────────────── */}
      <section className="relative py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className={`reveal ${HAND} text-7xl text-brand sm:text-8xl`}>הילדים לא אשמים.</p>
          <p className="reveal mx-auto mt-8 max-w-2xl text-xl leading-relaxed">
            כשלדברים אין מקום קבוע ונוח, גם ילד שרוצה לסדר פשוט לא יודע לאן להחזיר. ואם צריך לשלוף משחק מתחתית
            ערימה, הערימה תמיד תנצח. סדר שנשאר הוא לא עניין של כוח רצון, לא שלכם ולא שלהם.
          </p>
          <SketchDraw name="plan" alt="זה עניין של תכנון." duration={1800} className="mx-auto mt-6 w-full max-w-[560px]" />
        </div>
      </section>

      {/* ── Design + order ────────────────────────────────────── */}
      <section className="bg-white/55">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <div data-reveal-children="" className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-[#b5707a]/25 bg-[#faf6f1] p-7">
              <p className={`${HAND} text-4xl text-brand`}>בית יפה לא שווה הרבה</p>
              <p className="mt-2 text-lg leading-relaxed">אם לא רואים אותו מרוב בלגן.</p>
            </div>
            <div className="rounded-3xl border border-[#b5707a]/25 bg-[#faf6f1] p-7">
              <p className={`${HAND} text-4xl text-brand`}>ורהיט מרשים לא עוזר</p>
              <p className="mt-2 text-lg leading-relaxed">אם הוא לא מכיל את מה שאמור להיות בו.</p>
            </div>
          </div>
          <h2 className={`reveal mt-14 ${HAND} text-6xl text-brand sm:text-7xl`}>עיצוב משולב בפרקטיקה מלאה</h2>
          <p className="reveal mx-auto mt-6 max-w-2xl text-xl leading-relaxed">
            בית מרקחת הוא תכנון ועיצוב, עם ידע וניסיון מעולם הסדר והארגון: מחשבה על כל פרט, על הדרך שבה משתמשים בכל
            חפץ, ועל המקום שמתאים לו.
          </p>
          <div data-reveal-children="" className="mx-auto mt-10 grid max-w-3xl gap-4 text-right sm:grid-cols-3">
            {[
              ["מעצבת רגילה", "חדר יפה – שהבלגן ממשיך לגלוש ממנו."],
              ["מסדרת בתים", "מסדרת את מה שיש – ברהיטים שלא נועדו לזה."],
              ["בית מרקחת", "מתכננים ומעצבים מראש, כך שהסדר בנוי לתוך הרהיט."],
            ].map(([t, d], i) => (
              <div key={t} className={`rounded-2xl p-5 ${i === 2 ? "border-2 border-[#b5707a] bg-white/80" : "border border-[#b5707a]/20 bg-white/40 text-brand-ink/75"}`}>
                <p className={`text-lg font-bold ${i === 2 ? "text-brand" : ""}`}>{t}</p>
                <p className="mt-1 text-base leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── The name ──────────────────────────────────────────── */}
      <section>
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:gap-16">
          <SketchDraw
            name="pharmacy"
            alt="ציור קווי: ארון של בית מרקחת, מגירות קטנות עם תוויות"
            duration={3000}
            className="mx-auto w-full max-w-[420px]"
          />
          <div className="text-center md:text-right">
            <h2 className={`reveal ${HAND} text-6xl text-brand`}>למה ״בית מרקחת״?</h2>
            <blockquote className="reveal mt-6 text-xl leading-relaxed">
              ״יאללה, עושים בית מרקחת״ – ככה אני אומרת לילדים שלי כשמתחילים לסדר. בבית מרקחת אף אחד לא מחפש: לכל
              דבר יש מגירה, ועל כל מגירה כתוב מה יש בה. זו בדיוק ההרגשה שאני רוצה שתהיה לכם בבית.
            </blockquote>
            <p className={`reveal mt-4 text-lg font-semibold ${ROSE}`}>– מירי</p>
          </div>
        </div>
      </section>

      {/* ── The solution ──────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="order-2 text-center md:order-1 md:text-right">
            <h2 className={`reveal ${HAND} text-6xl text-brand`}>ככה נראה חדר שילד יודע לסדר</h2>
            <ul data-reveal-children="" className="mt-8 space-y-6 text-right">
              {[
                ["לכל דבר בית", "מגירות ותאים בגודל הנכון, לפי מה שיש לכם באמת – לא לפי קטלוג."],
                ["תוויות בציור, לא במילים", "גם ילד שעוד לא קורא יודע שהמכונית גרה במגירה עם המכונית."],
                ["להחזיר לוקח דקה", "בלי לשלוף מתחתית ערימה ובלי לחפש. ככה הסדר נשאר, גם בלי שתעמדו מעליו."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4">
                  <svg viewBox="0 0 24 24" className="mt-1 h-6 w-6 shrink-0" fill="none" stroke="#b5707a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 12.5 9.5 18 20 6.5" />
                  </svg>
                  <div>
                    <p className="text-xl font-bold">{t}</p>
                    <p className="mt-1 text-lg leading-relaxed text-brand-ink/85">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <SketchDraw
            name="neat"
            alt="ציור קווי: חדר מסודר עם תאים מסומנים בציורים, והילד מחזיר את המכונית למקומה"
            duration={3000}
            className="order-1 mx-auto w-full max-w-[460px] md:order-2"
          />
        </div>
        <div className="reveal mt-14 flex flex-col items-center text-center">
          <MailButton>אני רוצה חדר כזה</MailButton>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────────── */}
      <section className="bg-white/55">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <h2 className={`reveal text-center ${HAND} text-6xl text-brand`}>איך זה עובד</h2>
          <ol className="relative mt-12 space-y-10">
            <svg className="absolute right-[23px] top-6 h-[calc(100%-3rem)] w-4" viewBox="0 0 16 400" preserveAspectRatio="none" fill="none" aria-hidden="true">
              <path d="M8,0 C14,60 2,120 8,180 C14,240 2,300 8,400" stroke="#b5707a" strokeWidth="1.6" strokeDasharray="5 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            {STEPS.map((s, i) => (
              <li key={s.title} className="reveal relative flex gap-6">
                <span className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#b5707a] bg-[#faf6f1] ${HAND} text-3xl text-brand`}>
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="mt-1.5 text-lg leading-relaxed text-brand-ink/85">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={`reveal mt-12 text-center ${HAND} text-5xl text-brand`}>ותוך שבוע: חדר מעוצב ומחודש.</p>
          <p className="reveal mt-3 text-center text-lg leading-relaxed">מתוכנן לפי הצרכים, במינימום זמן ומאמץ. נקי, יפה ומסודר בכל יום – כי בתכנון חכם, הכל נשמר לאורך זמן.</p>
          <div className="reveal mt-10">
            <StoryVideo src="/beit-mirkachat/road.mp4" poster="/beit-mirkachat/road-poster.jpg" label="סרטון מצויר: הדרך לבית מרקחת, מהשאלון ועד חדר מעוצב ומסודר." />
          </div>
        </div>
      </section>

      {/* ── What you get ──────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <h2 className={`reveal text-center ${HAND} text-6xl text-brand sm:text-7xl`}>מה מקבלים בסוף?</h2>
        <p className="reveal mx-auto mt-4 max-w-2xl text-center text-xl leading-relaxed">תיק תכנון אמיתי של חדר אחד (שם הלקוחות טושטש).</p>
        <div className="mt-12 grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <div className="reveal">
            <StoryVideo src="/beit-mirkachat/plan.mp4" poster="/beit-mirkachat/plan-poster.jpg" label="סרטון: דפדוף בתיק תכנון אמיתי – הדמיה, תכנית העמדה, חזיתות הרהיטים, רשימת רכישות וסדר פעולות." />
          </div>
          <ul data-reveal-children="" className="space-y-5 text-right">
            {DELIVERABLES.map(([t, d]) => (
              <li key={t} className="flex gap-4">
                <svg viewBox="0 0 24 24" className="mt-1 h-6 w-6 shrink-0" fill="none" stroke="#b5707a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 12.5 9.5 18 20 6.5" />
                </svg>
                <div>
                  <p className="text-xl font-bold">{t}</p>
                  <p className="mt-1 text-lg leading-relaxed text-brand-ink/85">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── From Miri's work ──────────────────────────────────── */}
      <section className="bg-white/55">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:gap-14">
          <div className="text-center md:text-right">
            <p className={`reveal text-lg tracking-wide ${ROSE}`}>מהעבודות שלי</p>
            <h2 className={`reveal ${HAND} text-6xl text-brand`}>ארון כניסה שהוא גם מחיצה</h2>
            <p className="reveal mt-5 text-xl leading-relaxed">
              ארון כניסה משולב בויטרינה וספרייה בסלון. הוא מפריד בעדינות בין דלת הכניסה לשאר הבית, ובתוכו מקום ייעודי
              למעילים וחליפות, ומדפים ומגירות לתיקים, לנעליים ולכל מה שהלקוחות ביקשו – וגם למה שהם לא חשבו מראש שצריך.
            </p>
          </div>
          <div className="reveal">
            <StoryVideo src="/beit-mirkachat/cabinet.mp4" poster="/beit-mirkachat/cabinet-poster.jpg" label="סרטון: ארון כניסה משולב בויטרינה וספרייה בסלון, מתכנון של מירי פרידלנד." />
          </div>
        </div>
      </section>

      {/* ── Worth it ──────────────────────────────────────────── */}
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <p className={`reveal ${HAND} text-5xl text-brand sm:text-6xl`}>מטר בבית במרכז הארץ עולה עשרות אלפי שקלים.</p>
        <p className="reveal mt-6 text-xl leading-relaxed">
          חדר שלם שווה מאות אלפים. אז למה שדווקא הוא יהיה החדר שהכי פחות נעים להיכנס אליו? ומה לא שווה, כדי להרגיש טוב
          בבית שלכם.
        </p>
      </section>

      {/* ── Kids track ────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="text-center">
          <p className={`reveal text-lg tracking-wide ${ROSE}`}>מסלול מיוחד</p>
          <h2 className={`reveal ${HAND} text-6xl text-brand sm:text-7xl`}>בית מרקחת לילדים</h2>
          <p className="reveal mx-auto mt-5 max-w-2xl text-xl leading-relaxed">
            ביום הסידור הילד מקבל חדר מסודר ופרקטי. את העיצוב הוא <b>מרוויח</b>: כל תקופה של שמירה על הסדר מביאה
            פריט עיצוב חדש, שבחרנו מראש כחלק מתכנית אחת שלמה.
          </p>
        </div>
        <ol data-reveal-children="" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STARS.map((s, i) => (
            <li key={s.when} className="rounded-3xl border border-[#b5707a]/30 bg-white/60 p-6 text-center">
              <div className="flex justify-center gap-1" aria-label={`שלב ${i + 1}`}>
                {Array.from({ length: i + 1 }).map((_, k) => (
                  <svg key={k} viewBox="0 0 24 24" className="h-7 w-7" fill={i === 3 ? "#e6c3c8" : "none"} stroke="#b5707a" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.1l-5.7 3.2 1.2-6.4-4.7-4.4 6.4-.8z" />
                  </svg>
                ))}
              </div>
              <p className="mt-4 text-xl font-bold">{s.when}</p>
              <p className="mt-1 text-lg text-brand-ink/80">{s.gift}</p>
            </li>
          ))}
        </ol>
        <p className={`reveal mt-10 text-center ${HAND} text-5xl text-brand`}>הילדים מרוויחים את החדר, ולכן גם שומרים עליו.</p>
      </section>

      {/* ── Peace of mind ─────────────────────────────────────── */}
      <section className="bg-white/55">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <h2 className={`reveal text-center ${HAND} text-6xl text-brand`}>בלי הפתעות</h2>
          <ul data-reveal-children="" className="mt-10 grid gap-5 sm:grid-cols-2">
            {[
              ["רואים לפני שקונים", "הדמיה ותכנית העמדה מדויקת, עוד לפני ההוצאה הראשונה."],
              ["קונים רק מה שצריך", "רשימת רכישות מדויקת. מה שכבר יש בבית לא נכנס אליה."],
              ["בלי שיפוץ", "בלי פועלים ובלי אבק. תכנון נכון, הרהיטים הנכונים, וסדר."],
              ["תוך שבוע", "סדר פעולות ברור, כך שהשינוי לוקח מינימום זמן ומאמץ."],
            ].map(([t, d]) => (
              <li key={t} className="rounded-3xl border border-[#b5707a]/25 bg-[#faf6f1] p-6">
                <p className="text-xl font-bold text-brand">{t}</p>
                <p className="mt-1.5 text-lg leading-relaxed">{d}</p>
              </li>
            ))}
          </ul>
          <div className="reveal mx-auto mt-10 max-w-2xl rounded-3xl border-2 border-dashed border-[#b5707a]/50 p-6 text-center">
            <p className={`${HAND} text-4xl text-brand`}>מחיר מיוחד</p>
            <p className="mt-2 text-lg leading-relaxed">ל־5 הראשונים שסוגרים איתי. צרו קשר בהקדם.</p>
          </div>
        </div>
      </section>

      {/* ── Miri ──────────────────────────────────────────────── */}
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className={`reveal ${HAND} text-6xl text-brand`}>נעים להכיר</h2>
        <p className="reveal mt-6 text-xl leading-relaxed">
          אני מירי פרידלנד, אדריכלית ומעצבת פנים. בכל תכנון אני מתחילה מהשאלה איפה כל דבר גר, ורק אחר כך מגיע היופי.
          כי בית צריך להרגיש כמו בית, לא כמו בית כנסת מפואר.
        </p>
        <SketchDraw name="signature" alt="החתימה של מירי" duration={1600} pencilSize={56} className="mx-auto mt-6 w-28" />
      </section>

      {/* ── Questions ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-3xl px-6 pb-20">
        <h2 className={`reveal text-center ${HAND} text-6xl text-brand`}>שאלות ששואלים אותי</h2>
        <div data-reveal-children="" className="mt-10 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-[#b5707a]/25 bg-white/60 px-6 py-4 open:bg-white/80">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-2xl text-[#b5707a] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-lg leading-relaxed text-brand-ink/85">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Contact ───────────────────────────────────────────── */}
      <section id="contact" className="relative overflow-hidden pb-24 pt-10">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
          <div className="relative w-full max-w-[300px]">
            <div className="reveal absolute inset-[6%] -z-0 rounded-full bg-[radial-gradient(circle,rgba(216,170,176,.55),rgba(216,170,176,0)_70%)]" aria-hidden="true" />
            <SketchDraw name="house" alt="ציור קווי: בית קטן עם לב" duration={2000} className="relative w-full" />
          </div>
          <h2 className={`reveal mt-6 ${HAND} text-6xl text-brand sm:text-7xl`}>רוצים בית מרקחת?</h2>
          <p className="reveal mt-5 max-w-xl text-xl leading-relaxed">
            לעיצוב חדר מאורגן משלכם – כתבו לי כמה מילים על החדר שהכי מפריע לכם, ואחזור אליכם לשיחת היכרות קצרה.
          </p>
          <p className={`reveal mt-3 text-lg font-semibold ${ROSE}`}>מחיר מיוחד ל־5 הראשונים שסוגרים איתי</p>
          <div className="reveal mt-9 flex flex-col items-center">
            <MailButton>כתבו לי</MailButton>
            <p className="mt-3 text-sm text-brand-ink/60">ייפתח מייל מוכן – רק להוסיף שם וטלפון.</p>
            <OtherWays />
            <a href={PHONE_PRIMARY_URL} className={`mt-5 ${HAND} text-5xl text-brand`} dir="ltr">
              {PHONE_PRIMARY_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <StickyCta mailHref={MAIL_INTRO} />
    </main>
  );
}
