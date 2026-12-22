import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { PHONE_PRIMARY_DISPLAY, PHONE_PRIMARY_URL } from "@/lib/contact";
import { SITE_NAME } from "@/lib/site";
import BeitContactFab from "@/components/beit/BeitContactFab";
import BeitTracker from "@/components/beit/BeitTracker";
import FilmCard from "@/components/beit/FilmCard";

export const revalidate = 3600;

const TITLE = "תכנית בית מרקחת";
const DESCRIPTION =
  "תכנון ועיצוב נקודתי לחדר אחד בבית, בדגש על סדר וארגון. תכנית העמדה, רשימת רכישות מדויקת וסדר פעולות – ותוך שבוע חדר מעוצב ומסודר, שנשאר ככה. מירי פרידלנד, אדריכלות ועיצוב פנים.";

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
    images: [{ url: "/beit-mirkachat/og.jpg", width: 1200, height: 630, alt: "תכנית בית מרקחת – מירי פרידלנד" }],
  },
};

const PAPER = {
  backgroundColor: "#faf6f1",
  backgroundImage:
    "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .29 0 0 0 0 .17 0 0 0 0 .19 0 0 0 .045 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
};

const ROSE = "text-[#b5707a]";
const HAND = "font-brand-name font-bold leading-[0.95]";
const IMG = "/beit-mirkachat/img";

function CallButton({ children = "להצטרפות ולפרטים" }: { children?: React.ReactNode }) {
  return (
    <div data-call-cta="" className="flex flex-col items-center">
      <a
        href={PHONE_PRIMARY_URL}
        className="inline-flex items-center justify-center gap-3 rounded-full bg-brand px-8 py-4 text-lg font-bold text-white shadow-[0_12px_30px_-12px_rgba(159,43,53,.6)] transition-colors hover:bg-brand-hover"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
        </svg>
        {children}
      </a>
      <a href={PHONE_PRIMARY_URL} dir="ltr" className={`mt-3 ${HAND} text-5xl text-brand`}>
        {PHONE_PRIMARY_DISPLAY}
      </a>
    </div>
  );
}

function Sketch({ name, alt, w, h, className = "" }: { name: string; alt: string; w: number; h: number; className?: string }) {
  return <Image src={`${IMG}/${name}.webp`} alt={alt} width={w} height={h} className={`h-auto ${className}`} />;
}

function Underline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 20" className={`mx-auto h-4 w-40 ${className}`} fill="none" aria-hidden="true">
      <path d="M6,12 C60,4 130,18 194,8" stroke="#b5707a" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

const STEPS = [
  ["שאלון קצר מהבית", "מי משתמש בחדר, מה מפריע, ומה צריך להיכנס אליו."],
  ["מודדים הכל", "מידות החדר והרהיטים שכבר יש, כדי שהתכנון יתאים בדיוק."],
  ["שולחים תמונות של החדר", "התמונות והמידות הן הבסיס לתכנון."],
  ["פגישת תכנון וחידוד", "מדברים על החדר ומדייקים יחד את הצרכים."],
  ["תכנון ועיצוב מדויק לצרכים", "כל חפץ מקבל את המקום שמתאים לו, לפי הדרך שבה משתמשים בו."],
  ["מקבלים את התכנית", "תכנית העמדה, רשימת רכישות מדויקת וסדר פעולות לביצוע."],
];

const DELIVERABLES = [
  ["הדמיה של החדר", "רואים איך החדר ייראה, עוד לפני שקונים משהו."],
  ["תכנית העמדה מדויקת", "איפה כל רהיט עומד, עם המידות."],
  ["כל רהיט – ומה הוא מכיל", "מה נכנס לכל מדף ומגירה, ובאיזה גובה."],
  ["רשימת רכישות מדויקת", "רק מה שצריך. מה שכבר יש בבית לא נכנס אליה."],
  ["סדר פעולות", "שלב אחרי שלב, כדי שהשינוי יקרה בקלות."],
];

const FAQ = [
  {
    q: "מה את עושה ומה נשאר לנו?",
    a: "אני מתכננת ומעצבת את החדר, כך שהסדר בנוי לתוכו. אתם מקבלים תכנית העמדה, רשימת רכישות וסדר פעולות ברור, ומבצעים לפיהם את השינוי בעצמכם.",
  },
  {
    q: "אפשר לעשות את זה בלי שיפוץ?",
    a: "כן. עובדים עם החדר כמו שהוא: תכנון נכון, והרהיטים הנכונים במקום הנכון. ואם יש צורך בשינוי נקודתי וקל, אפשר לשלב אותו במסגרת התכנון הממוקד.",
  },
  {
    q: "אפשר להשתמש ברהיטים שכבר יש לנו?",
    a: "בהחלט. שומרים על מה שעובד ומוסיפים את מה שחסר. רשימת הרכישות כוללת רק את מה שבאמת צריך.",
  },
  {
    q: "לאילו חדרים זה מתאים?",
    a: "לכל חדר או אזור בבית שקשה לשמור בו על סדר: חדר ילדים, חדר שינה, כניסה, ארון.",
  },
];

const REVIEW_SHOTS = [
  {
    img: "review-rachel-a",
    h: 714,
    alt: "צילום מסך של מייל המלצה: מירי תכננה את הדירה שלנו בדיוק לשביעות רצוננו. כשלב מקדים ביקרה בביתנו, שמעה את רצונותינו והכינה 3 סקיצות מדהימות! לנו נותר רק לבחור... אין על התכנון שלה, הכל מדויק ובנוחות מקסימלית. גם הקבלן נהנה מאד מהיסודיות והמקצועיות, השרטוט, ההדפסות והחשיבה לפרטים קטנים כגדולים. במהלך השיפוץ, בכל שאלה שצצה, היתה זמינה לענות ולבדוק ולבקר בשטח.",
    caption: "רחל א. מהמרכז",
  },
  {
    img: "review-leah",
    h: 828,
    alt: "צילום מסך של הודעת המלצה: שמחה להמליץ על האדריכלית המיוחדת מירי פרידלנד. מירי עיצבה את מטבח החלומות שלי. היתה קשובה לצרכים ולעדיפויות שלי. הכל מוקם באופן מושלם, נגיש ובטוב טעם ודעת. לפתע נוצר מטבח מרווח בקו נקי ואלגנטי. מירי ליוותה אותי בבחירת החומרים האיכותיים, הצבעים, החיפויים, כיורים, ריצוף ועוד. עד היום, 4 שנים לאחר סיום העבודה, אנשים מתפעלים מהיופי ומהאיכות. אינני שוכחת את החוויה הנעימה והמיוחדת בעבודה עם מירי, ובפרט את היותה רגישה וקשובה לכל הפרטים החשובים לי, מהשלחן והכסאות ועד למדפי הנוי.",
    caption: "לאה",
  },
  {
    img: "review-mail",
    h: 1172,
    alt: "צילום מסך של התכתבות במייל עם לקוחות: אבל את באמת מדייקת אותנו ועוזרת לקבל החלטות. את יודעת לשאול את השאלות הנכונות שיעזרו לנו להבין מה הכי חשוב ועל מה כדאי לוותר",
    caption: "מתוך התכתבות עם לקוחות, דצמבר 2026",
  },
];

// Sanity testimonials already shown here as a screenshot.
const SHOWN_AS_SHOT = ["95c7a356-554f-4d90-98bc-38e65c02861a", "ed4b70e9-68c7-448e-b6c3-f954532c07fa"];

type Testimonial = { _id: string; clientName: string; quote: string };

export default async function BeitMirkachatPage() {
  // The header (logo + name) and the testimonials come from Sanity: a CMS
  // hiccup drops them instead of failing the page.
  const data = await client
    .fetch<{ about: { name?: string; logo?: unknown } | null; testimonials: Testimonial[] | null } | null>(
      `{"about": *[_type == "about"][0]{name, logo}, "testimonials": *[_type == "testimonial"] | order(order asc){_id, clientName, quote}}`
    )
    .catch(() => null);
  const about = data?.about ?? null;
  const testimonials = (data?.testimonials ?? []).filter((t) => !SHOWN_AS_SHOT.includes(t._id));

  return (
    <main className="flex-1 text-brand-ink [&_h1]:text-balance [&_h2]:text-balance [&_p]:text-pretty [&_li]:text-pretty" style={PAPER}>
      {/* ── Opening ───────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 pb-24 pt-8">
        <Link href="/" className="mx-auto flex w-fit flex-col items-center text-center" aria-label={about?.name ?? SITE_NAME}>
          {about?.logo ? (
            <span className="relative mb-4 h-16 w-16 shrink-0">
              <Image src={urlFor(about.logo as never).width(192).height(192).fit("max").url()} alt="" fill className="object-contain" sizes="64px" />
            </span>
          ) : null}
          <span className="brand-name font-brand-name whitespace-nowrap text-4xl leading-none">{about?.name ?? SITE_NAME}</span>
          <span className="mt-2 whitespace-nowrap text-base text-brand-ink/70">אדריכלות ועיצוב פנים</span>
        </Link>

        <div className="mt-16 grid items-center gap-14 md:grid-cols-2 md:gap-14">
          <div className="text-center md:text-right">
            <p className={`text-lg ${ROSE}`}>מסלול ייחודי</p>
            <h1 className={`mt-2 ${HAND} text-7xl text-brand sm:text-8xl`}>בית מרקחת</h1>
            <p className="mt-8 text-2xl font-semibold leading-snug">
              תכנון ועיצוב נקודתי
              <br />
              לחדר אחד בבית,
              <br />
              בדגש על סדר וארגון.
            </p>
            <div className="mt-10 md:flex md:justify-start">
              <CallButton />
            </div>
            <p className={`mt-6 text-base font-semibold ${ROSE}`}>
              <span className="whitespace-nowrap">מחיר מיוחד ל־5 החדרים</span>{" "}
              <span className="whitespace-nowrap">הראשונים שמצטרפים</span>
            </p>
          </div>
          <Sketch name="neat" alt="ציור קווי: חדר מסודר, לכל דבר תא משלו, וילד מחזיר מכונית למקומה" w={900} h={564} className="mx-auto w-full max-w-[460px]" />
        </div>
      </section>

      {/* ── The problem ───────────────────────────────────────── */}
      <section className="bg-white/55">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-20 md:grid-cols-[1fr_320px] md:gap-16">
          <div className="text-center md:text-right">
            <h2 className={`${HAND} text-6xl text-brand`}>מכירים את זה?</h2>
            <p className="mt-6 text-xl leading-relaxed">
              מסדרים, ואחרי יומיים הכל חוזר. הארון מלא, הדברים נערמים, ו״תסדר את החדר!״ כבר לא עוזר.
            </p>
            <Sketch name="mess" alt="ציור קווי: חדר מבולגן, צעצועים וספרים על הרצפה" w={900} h={481} className="mx-auto my-8 w-full max-w-[420px] md:mr-0" />
            <p className={`${HAND} text-5xl text-brand`}>
              <span className="whitespace-nowrap">הילדים לא אשמים.</span>{" "}
              <span className="whitespace-nowrap">וגם אתם לא.</span>
            </p>
            <p className="mt-4 text-xl leading-relaxed">
              כשלדברים אין מקום שמתאים להם, הבלגן תמיד חוזר. סדר שנשאר הוא לא עניין של כוח רצון – הוא עניין של תכנון.
            </p>
          </div>
          <FilmCard src="/beit-mirkachat/story.mp4" poster="/beit-mirkachat/story-poster.jpg" label="סרטון מצויר: הילדים לא אשמים" />
        </div>
      </section>

      {/* ── Design + order ────────────────────────────────────── */}
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <p className={`${HAND} text-5xl text-brand sm:text-6xl`}>מה שווה בית יפה?</p>
        <p className="mt-2 text-xl">אם לא רואים אותו מרוב בלגן...</p>
        <p className={`mt-8 ${HAND} text-5xl text-brand sm:text-6xl`}>ומה שווה רהיט מרשים?</p>
        <p className="mt-2 text-xl">אם הוא לא מכיל את מה שאמור להיות בו...</p>
        <Underline className="mt-10" />
        <h2 className="mt-8 text-[22px] font-bold leading-snug sm:text-3xl">
          בית מרקחת:
          <br />
          <span className="whitespace-nowrap">עיצוב משולב בפרקטיקה מלאה</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-xl leading-relaxed">
          תכנון ועיצוב של אדריכלית, עם ידע וניסיון מעולם הסדר והארגון: מחשבה על כל פרט, על הדרך שבה משתמשים בכל חפץ,
          ועל המקום שמתאים לו.
        </p>
        <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-5">
          {[
            ["עיצוב", "חדר שנעים להיכנס אליו"],
            ["סדר וארגון", "כל חפץ במקום שמתאים לו"],
          ].map(([t, d], i) => (
            <div key={t} className="contents">
              {i === 1 ? <span className={`${HAND} text-5xl text-[#b5707a]`} aria-hidden="true">+</span> : null}
              <div className="w-full max-w-[240px] rounded-2xl border border-[#b5707a]/25 bg-white/60 px-5 py-4">
                <p className="text-lg font-bold text-brand">{t}</p>
                <p className="mt-1 text-base text-brand-ink/80">{d}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-brand-ink/85">
          יחד, בתכנון אחד – ככה החדר נשאר יפה, כי הוא נשאר מסודר.
        </p>
      </section>

      {/* ── The name ──────────────────────────────────────────── */}
      <section className="bg-white/55">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:gap-16">
          <Sketch name="ph" alt="ציור קווי: ארון של בית מרקחת, מגירות קטנות עם תוויות" w={612} h={562} className="mx-auto w-full max-w-[360px]" />
          <div className="text-center md:text-right">
            <h2 className={`${HAND} text-6xl text-brand`}>למה ״בית מרקחת״?</h2>
            <p className="mt-6 text-xl leading-relaxed">
              בבית מרקחת הכל מאורגן, נקי בעין,
              <br />
              וכל דבר נמצא במקומו.
              <br />
              ככה גם החדר שלכם יכול להרגיש.
            </p>
            <p className={`mt-6 ${HAND} text-4xl text-brand sm:text-5xl`}>
              <span className="whitespace-nowrap">וכשהכל מסודר –</span>{" "}
              <span className="whitespace-nowrap">זו ממש תרופה לנפש.</span>
            </p>
          </div>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <h2 className={`text-center ${HAND} text-6xl text-brand`}>איך זה עובד</h2>
        <div className="mt-12 grid items-start gap-12 md:grid-cols-[1fr_320px] md:gap-16">
          <ol className="grid gap-4 sm:grid-cols-2">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="flex gap-4 rounded-2xl border border-[#b5707a]/20 bg-white/60 p-5">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#b5707a] ${HAND} text-3xl text-brand`}>{i + 1}</span>
                <div>
                  <p className="text-lg font-bold">{t}</p>
                  <p className="mt-1 text-base leading-relaxed text-brand-ink/80">{d}</p>
                </div>
              </li>
            ))}
            <li className="rounded-2xl bg-brand p-6 text-center text-white sm:col-span-2">
              <p className={`${HAND} text-5xl`}>
                <span className="whitespace-nowrap">ותוך שבוע:</span>{" "}
                <span className="whitespace-nowrap">חדר מעוצב ומחודש</span>
              </p>
              <p className="mt-2 text-lg text-white/90">מתוכנן לפי הצרכים, במינימום זמן ומאמץ. ובזכות התכנון החכם – הסדר נשמר לאורך זמן.</p>
            </li>
          </ol>
          <FilmCard src="/beit-mirkachat/road.mp4" poster="/beit-mirkachat/road-poster.jpg" label="סרטון מצויר: הדרך לבית מרקחת" />
        </div>
      </section>

      {/* ── What you get ──────────────────────────────────────── */}
      <section className="bg-white/55">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className={`text-center ${HAND} text-6xl text-brand`}>מה מקבלים בסוף?</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-xl">ככה נראה תיק תכנון אמיתי של חדר אחד (שם הלקוחות טושטש).</p>
          <div className="mt-12 grid items-center gap-12 md:grid-cols-[320px_1fr] md:gap-16">
            <FilmCard src="/beit-mirkachat/plan.mp4" poster="/beit-mirkachat/plan-poster.jpg" label="סרטון: דפדוף בתיק תכנון אמיתי של חדר" />
            <ul className="space-y-5">
              {DELIVERABLES.map(([t, d]) => (
                <li key={t} className="flex gap-4">
                  <svg viewBox="0 0 24 24" className="mt-1 h-6 w-6 shrink-0" fill="none" stroke="#b5707a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 12.5 9.5 18 20 6.5" />
                  </svg>
                  <div>
                    <p className="text-xl font-bold">{t}</p>
                    <p className="mt-1 text-lg leading-relaxed text-brand-ink/80">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── From Miri's work ──────────────────────────────────── */}
      <section className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-20 md:grid-cols-[1fr_320px] md:gap-16">
        <div className="text-center md:text-right">
          <p className={`text-lg ${ROSE}`}>מהעבודות שלי</p>
          <h2 className={`${HAND} text-6xl text-brand`}>
            <span className="whitespace-nowrap">ארון כניסה</span>{" "}
            <span className="whitespace-nowrap">שהוא גם מחיצה</span>
          </h2>
          <p className="mt-6 text-xl leading-relaxed">
            ארון כניסה משולב בויטרינה וספרייה בסלון. הוא מפריד בעדינות בין דלת הכניסה לשאר הבית, ובתוכו מקום ייעודי
            למעילים וחליפות, ומדפים ומגירות לתיקים, לנעליים ולכל מה שהלקוחות ביקשו – וגם למה שהם לא חשבו מראש שצריך.
          </p>
        </div>
        <FilmCard src="/beit-mirkachat/cabinet.mp4" poster="/beit-mirkachat/cabinet-poster.jpg" label="סרטון: ארון כניסה משולב בויטרינה וספרייה בסלון" />
      </section>

      {/* ── Testimonials ──────────────────────────────────────── */}
      <section className="bg-white/55">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className={`text-center ${HAND} text-6xl text-brand`}>לקוחות מספרים</h2>
          {/* Real screenshots, with surnames and photos blurred. */}
          <div className="mx-auto mt-12 max-w-4xl gap-12 md:columns-2">
            {REVIEW_SHOTS.map((r, i) => (
              <figure key={r.img} className="mx-auto w-full max-w-[440px] break-inside-avoid px-2 pb-12 pt-3">
                <div className={`${i % 2 ? "rotate-1" : "-rotate-1"} overflow-hidden rounded-2xl border border-[#b5707a]/25 bg-[#f6f9fe] shadow-[0_16px_40px_-22px_rgba(74,44,48,.45)]`}>
                  <Image src={`${IMG}/${r.img}.webp`} alt={r.alt} width={738} height={r.h} className="h-auto w-full" />
                </div>
                <figcaption className={`mt-5 text-center text-base ${ROSE}`}>{r.caption}</figcaption>
              </figure>
            ))}
          </div>
          {testimonials.length > 0 ? (
            <div className="mx-auto max-w-4xl gap-5 sm:columns-2">
              {testimonials.map((t) => (
                <figure key={t._id} className="mb-5 break-inside-avoid rounded-2xl border border-[#b5707a]/25 bg-white/70 p-6">
                  <blockquote>
                    <p className="whitespace-pre-line text-lg leading-relaxed">&rdquo;{t.quote.trim()}&ldquo;</p>
                  </blockquote>
                  <figcaption className={`mt-3 text-base font-semibold ${ROSE}`}>{t.clientName}</figcaption>
                </figure>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* ── Offer ─────────────────────────────────────────────── */}
      <section>
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <div className="mx-auto max-w-xl rounded-3xl border-2 border-dashed border-[#b5707a]/60 bg-white/70 px-6 py-8">
            <p className={`${HAND} text-5xl text-brand`}>מחיר מיוחד</p>
            <p className="mt-2 text-xl font-semibold">
              <span className="whitespace-nowrap">ל־5 החדרים הראשונים</span>{" "}
              <span className="whitespace-nowrap">שמצטרפים לבית מרקחת</span>
            </p>
            <div className="mt-7">
              <CallButton />
            </div>
          </div>
        </div>
      </section>

      {/* ── Miri ──────────────────────────────────────────────── */}
      <section className="bg-white/55">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className={`${HAND} text-6xl text-brand`}>נעים להכיר</h2>
        <p className="mt-6 text-xl leading-relaxed">
          אני מירי פרידלנד, אדריכלית ומעצבת פנים. בכל תכנון אני מתחילה מהשאלה איפה כל דבר צריך להיות ואיך משתמשים בו –
          ומשם מגיע גם היופי.
        </p>
        <Sketch name="signature" alt="החתימה של מירי" w={233} h={384} className="mx-auto mt-6 w-24" />
        </div>
      </section>

      {/* ── Questions ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-3xl px-6 py-20">
        <h2 className={`text-center ${HAND} text-6xl text-brand`}>שאלות ותשובות</h2>
        <div className="mt-10 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-[#b5707a]/25 bg-white/60 px-6 py-4 open:bg-white/85">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-2xl text-[#b5707a] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-lg leading-relaxed text-brand-ink/85">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Call ──────────────────────────────────────────────── */}
      <section id="contact" className="bg-white/55">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-20 text-center">
          <Sketch name="house" alt="ציור קווי: בית קטן עם לב" w={398} h={433} className="w-full max-w-[220px]" />
          <h2 className={`mt-6 ${HAND} text-6xl text-brand sm:text-7xl`}>רוצים בית מרקחת?</h2>
          <p className={`mt-2 text-lg font-semibold ${ROSE}`}>
            <span className="whitespace-nowrap">מחיר מיוחד ל־5 החדרים</span>{" "}
            <span className="whitespace-nowrap">הראשונים שמצטרפים</span>
          </p>
          <div className="mt-8">
            <CallButton />
          </div>
        </div>
      </section>
      <BeitContactFab />
      <BeitTracker />
    </main>
  );
}
