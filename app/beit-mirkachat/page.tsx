import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { WHATSAPP_URL } from "@/lib/contact";
import { SITE_NAME } from "@/lib/site";
import sofaImage from "@/public/beit-mirkachat/sofa.webp";
import kidsImage from "@/public/beit-mirkachat/kids.webp";

export const revalidate = 3600;

const TITLE = "בית מרקחת";
const DESCRIPTION =
  "תכנית ייעוץ ממוקדת שהופכת חדר, ארון או בית שלם לנקי, מסודר וקל לתחזוקה, בעזרת תכנון נכון ואחסון חכם. בלי שיפוץ גדול ובלי עיצוב יקר.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/beit-mirkachat" },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: "/beit-mirkachat",
    siteName: SITE_NAME,
    locale: "he_IL",
    type: "website",
    images: [{ url: "/beit-mirkachat/sofa.webp", width: 1000, height: 1768, alt: TITLE }],
  },
};

const WHATSAPP_LINK = `${WHATSAPP_URL}?text=${encodeURIComponent(
  "היי מירי, אשמח לשמוע על תכנית בית מרקחת"
)}`;

const PAINS = [
  "סידרת את החדר בסוף השבוע, ואחרי יומיים הוא שוב נראה כאילו לא עשית כלום.",
  "הארונות מלאים עד הסוף, ובכל זאת אין מקום לשום דבר.",
  "ממ״ד, חדר משחקים או חדר אורחים שהפך למקום שזורקים אליו דברים.",
  "את רוצה לשנות, אבל לא ברור מאיפה מתחילים, מה קונים ומה זורקים.",
  "וחוששת לשלם על עיצוב פנים יקר, כשכל מה שרצית זה בית שעובד.",
];

const APPROACH = [
  {
    title: "קודם, איפה כל דבר גר",
    text: "פתרונות אחסון מדויקים למידה, לפי מה שיש לכם באמת: כמה ספרים, כמה משחקים, כמה בגדים.",
  },
  {
    title: "רהיטים במחיר שפוי",
    text: "רהיטים זמינים ונגישים, ואפשר גם לשמור על מה שכבר יש בבית ולהוסיף עליו.",
  },
  {
    title: "סדר שלוקח דקות",
    text: "בית שבנוי כך שהסדר היומיומי קל, גם לילדים. לא מאמץ של סוף שבוע.",
  },
];

const STEPS = [
  {
    title: "שיחת היכרות",
    text: "רבע שעה בטלפון, בלי תשלום. מה מפריע, מי גר בחדר ומה התקציב.",
  },
  {
    title: "שאלון, תמונות ומידות",
    text: "ממלאים מהבית, בקצב שלך. כבר כאן מתחילים להסתכל על הבית אחרת.",
  },
  {
    title: "פגישת תכנון",
    text: "רואים את החדר החדש בתלת מימד עוד לפני שקונים משהו, ויוצאים עם תכנית מדויקת ורשימת קניות.",
  },
  {
    title: "יום בית מרקחת",
    text: "מגיעה אליכם: מיון, סידור, תוויות, והדרכה קצרה לילדים איך שומרים על הסדר.",
  },
];

const STARS = [
  { when: "שבועיים של סדר", gift: "תמונה או פוסטר במסגרת" },
  { when: "חודש", gift: "שעון קיר או שטיח קטן" },
  { when: "חודשיים", gift: "מנורת לילה, כריות ומצעים" },
  { when: "שלושה חודשים", gift: "חדר מעוצב: תאורה, וילון או טפט" },
];

function WhatsAppButton({ label, light = false }: { label: string; light?: boolean }) {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-base font-medium shadow-md transition-all hover:scale-[1.02] ${
        light
          ? "bg-background text-brand hover:bg-white"
          : "bg-brand text-white hover:bg-brand-hover"
      }`}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.87 9.87 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.14.82.84-3.06-.2-.31a8.22 8.22 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.26-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.23.25-.85.83-.85 2.03s.87 2.36.99 2.52c.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z" />
      </svg>
      <span>{label}</span>
    </a>
  );
}

export default async function BeitMirkachatPage() {
  // The page is static content; only the header (logo + name) comes from
  // Sanity, so a CMS hiccup drops the header instead of failing the page.
  const about = await client
    .fetch<{ name?: string; logo?: unknown } | null>(`*[_type == "about"][0]{name, logo}`)
    .catch(() => null);

  return (
    <main className="flex-1">
      <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden">
        <Image
          src={sofaImage}
          alt="סלון בשעת לילה, כוס תה וספר ליד הספה"
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          className="-z-10 object-cover object-[50%_60%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#2a1a14]/85 via-[#2a1a14]/35 to-[#2a1a14]/10" />

        {about?.logo || about?.name ? (
          <Link href="/" className="absolute inset-x-0 top-8 flex items-center justify-center gap-3">
            {about?.logo ? (
              <span className="relative h-14 w-14 shrink-0">
                <Image
                  src={urlFor(about.logo as never).width(140).height(140).fit("max").url()}
                  alt=""
                  fill
                  className="object-contain"
                  sizes="56px"
                />
              </span>
            ) : null}
            {about?.name ? (
              <span className="brand-name font-brand-name whitespace-nowrap text-3xl leading-none text-background [-webkit-text-stroke-color:var(--background)]">
                {about.name}
              </span>
            ) : null}
          </Link>
        ) : null}

        <div className="mx-auto w-full max-w-3xl px-6 pb-16 text-background sm:pb-24">
          <p className="reveal text-lg tracking-wide text-background/80">תכנית</p>
          <h1 className="reveal mt-2 text-6xl font-bold leading-none sm:text-7xl">{TITLE}</h1>
          <p className="reveal mt-5 max-w-xl text-xl leading-relaxed text-background/90 sm:text-2xl">
            סדר שנשאר, עיצוב שמתאים לחיים.
            <br />
            פחות פאר, יותר שקט.
          </p>
          <div className="reveal mt-8">
            <WhatsAppButton label="לשיחת היכרות ללא תשלום" light />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <h2 className="reveal text-3xl font-bold text-brand sm:text-4xl">מכירה את זה?</h2>
        <ul data-reveal-children="" className="mt-10 space-y-5">
          {PAINS.map((pain) => (
            <li key={pain} className="flex gap-4 text-lg leading-relaxed text-brand-ink sm:text-xl">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
              <span>{pain}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#f3ebe4]">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-20 sm:py-28 md:grid-cols-2 md:gap-16">
          <div className="reveal relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={kidsImage}
              alt="חדר ילדים בלילה, בגדים על הכיסא ומשחקים על השטיח"
              fill
              sizes="(min-width: 768px) 384px, 90vw"
              placeholder="blur"
              className="object-cover object-[50%_55%]"
            />
          </div>
          <div>
            <p className="reveal text-2xl leading-relaxed text-brand-ink sm:text-3xl">
              סדר שנשאר זה לא עניין של כוח רצון.
            </p>
            <p className="reveal mt-2 text-3xl font-bold leading-snug text-brand sm:text-4xl">
              זה עניין של תכנון.
            </p>
            <p className="reveal mt-8 text-lg leading-relaxed text-brand-ink">
              כבר ניסית לסדר לבד, והסדר לא החזיק. זה לא בגלל שלא התאמצת, וזה לא בגלל הילדים.
              כשלכל דבר אין מקום קבוע ונוח, הבלגן פשוט חוזר.
            </p>
            <p className="reveal mt-6 text-2xl font-bold text-brand">את לא אשמה.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
        <h2 className="reveal text-3xl font-bold text-brand sm:text-4xl">למה ״בית מרקחת״?</h2>
        <p className="reveal mx-auto mt-8 max-w-2xl text-xl leading-relaxed text-brand-ink">
          ״יאללה, עושים בית מרקחת״ זה המשפט שאני אומרת לילדים שלי כשמתחילים לסדר. בבית מרקחת לכל
          דבר יש מקום, הכל נקי, ומוצאים כל דבר בשנייה.
        </p>
        <p className="reveal mt-4 text-xl font-medium text-brand">
          זו בדיוק ההרגשה שאני רוצה שתהיה לכם בבית.
        </p>
      </section>

      <section className="border-y border-brand/10 bg-white/50">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
          <h2 className="reveal text-center text-3xl font-bold text-brand sm:text-4xl">
            קודם מתכננים נכון, אחר כך מעצבים
          </h2>
          <div data-reveal-children="" className="mt-12 grid gap-6 md:grid-cols-3">
            {APPROACH.map((item) => (
              <div key={item.title} className="rounded-2xl border border-brand/15 bg-background p-7">
                <h3 className="text-xl font-bold text-brand">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-brand-ink">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <h2 className="reveal text-3xl font-bold text-brand sm:text-4xl">איך זה עובד</h2>
        <ol data-reveal-children="" className="mt-12 space-y-10">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-brand text-xl font-bold text-brand">
                {i + 1}
              </span>
              <div>
                <h3 className="text-xl font-bold text-brand-ink">{step.title}</h3>
                <p className="mt-1.5 text-lg leading-relaxed text-brand-ink/85">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="reveal mt-12 rounded-2xl bg-[#f3ebe4] p-6 text-lg leading-relaxed text-brand-ink">
          <span className="font-bold text-brand">אדריכלית, לא רק מארגנת: </span>
          את רואה את החדר החדש עוד בפגישה, ויוצאת עם תכנית מדויקת ורשימת קניות. בלי לנחש, ובלי
          לקנות דברים מיותרים.
        </p>
      </section>

      <section className="bg-[#4a3428] text-background">
        <div className="mx-auto max-w-4xl px-6 py-20 sm:py-28">
          <p className="reveal text-lg tracking-wide text-[#e2c9ae]">מסלול מיוחד</p>
          <h2 className="reveal mt-2 text-3xl font-bold sm:text-4xl">בית מרקחת לילדים</h2>
          <p className="reveal mt-3 text-2xl text-[#f0e2d2]">חדר שגדל יחד עם ההרגלים.</p>
          <p className="reveal mt-8 max-w-2xl text-lg leading-relaxed text-[#f0e2d2]">
            ביום הסידור הילד מקבל חדר מסודר ופרקטי. את העיצוב הוא מרוויח בהדרגה: כל שלב של שמירה על
            הסדר מביא פריט עיצוב חדש. את כל הפריטים בוחרים מראש, כחלק מתכנית אחת שלמה, כך שהחדר
            הסופי מתוכנן, וההורים קונים לאט ולא בבת אחת.
          </p>
          <ol data-reveal-children="" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STARS.map((star, i) => (
              <li key={star.when} className="rounded-2xl border border-[#e2c9ae]/30 bg-white/5 p-6">
                <div className="flex gap-1 text-[#e2c9ae]" aria-label={`שלב ${i + 1}`}>
                  {Array.from({ length: i + 1 }).map((_, k) => (
                    <svg key={k} viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8L12 2.5z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-4 text-lg font-bold">{star.when}</p>
                <p className="mt-1 leading-relaxed text-[#f0e2d2]">{star.gift}</p>
              </li>
            ))}
          </ol>
          <p className="reveal mt-10 text-xl font-medium text-[#e2c9ae]">
            הילדים מרוויחים את החדר, ולכן גם שומרים עליו.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
        <h2 className="reveal text-3xl font-bold text-brand sm:text-4xl">רוצה לשמוע יותר?</h2>
        <p className="reveal mx-auto mt-5 max-w-xl text-xl leading-relaxed text-brand-ink">
          שיחת היכרות קצרה, בלי תשלום ובלי התחייבות. נדבר על מה שמפריע לך בבית, ונראה אם בית מרקחת
          מתאים לכם.
        </p>
        <div className="reveal mt-9">
          <WhatsAppButton label="לשיחת היכרות בוואטסאפ" />
        </div>
      </section>
    </main>
  );
}
