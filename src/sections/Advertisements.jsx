import { useEffect, useState } from "react";
import Icon from "../components/Icon.jsx";
import Photo from "../components/Photo.jsx";
import { t, tList } from "../i18n.js";

const ADS = [
  {
    id: "post",
    format: { en: "Social post", ur: "سوشل میڈیا پوسٹ" },
    size: "1200 × 628",
    eyebrow: { en: "Admissions open", ur: "داخلہ کھلا ہے" },
    title: { en: "Your next step starts here.", ur: "آپ کا اگلا قدم یہاں شروع ہو سکتا ہے۔" },
    subtitle: { en: "Government High School · MC No. 1", ur: "گورنمنٹ ہائی اسکول · کمیشن نمبر 1" },
    meta: { en: "Bumbay Bazar, Layyah · 2026–27", ur: "بمبے بازار، لایہ · 2026–27" },
    caption: {
      en: "Admissions are open for 2026–27 at Government High School, MC No. 1, Bumbay Bazar, Layyah. Early years through Class X — classrooms, science lab, computer lab, and ECCE room. Visit the school office for enquiries.",
      ur: "گورنمنٹ ہائی اسکول، کمیشن نمبر 1، بمبے بازار، لایہ میں 2026–27 کے لیے داخلہ کھلا ہے۔ مقدماتی تعلیم سے کلاس X تک؛ کلاس رووم، سائنس لیب، کمپیوٹر لیب اور ایسیسی کمرہ۔ سوالات کے لیے اسکول دفتر پر ملیں۔"
    }
  },
  {
    id: "story",
    format: { en: "Story cover", ur: "اسٹوری کا کور" },
    size: "1080 × 1920",
    eyebrow: { en: "A strong start", ur: "مضبوط آغاز" },
    title: { en: "Close to home.", ur: "گھر کے قریب۔" },
    subtitle: { en: "Admissions 2026–27", ur: "داخلہ 2026–27" },
    meta: { en: "Government High School · Bumbay Bazar", ur: "گورنمنٹ ہائی اسکول · بمبے بازار" },
    caption: {
      en: "A strong start close to home. Admissions for 2026–27 are open at Government High School, MC No. 1, Bumbay Bazar, Layyah.",
      ur: "گھر کے قریب مضبوط آغاز۔ بمبے بازار، لایہ میں واقع گورنمنٹ ہائی اسکول کمیشن نمبر 1 میں 2026–27 کے لیے داخلہ کھلا ہے۔"
    }
  },
  {
    id: "flyer",
    format: { en: "Print flyer", ur: "پرنٹ شدہ پہنچتا" },
    size: "A5",
    eyebrow: { en: "Admission campaign", ur: "داخلہ کا مہم" },
    title: { en: "Government High School", ur: "گورنمنٹ ہائی اسکول" },
    subtitle: { en: "MC No. 1 · Bumbay Bazar, Layyah", ur: "کمیشن نمبر 1 · بمبے بازار، لایہ" },
    meta: { en: "Admissions open for 2026–27", ur: "2026–27 کے لیے داخلہ کھلا ہے" },
    facilities: {
      en: ["Early years to Class X", "Classrooms & learning spaces", "Science lab", "Computer lab", "ECCE room"],
      ur: ["مقدماتی تعلیم سے کلاس X تک", "کلاس رووم اور تعلیمی ماحول", "سائنس لیب", "کمپیوٹر لیب", "ایسیسی کمرہ"]
    },
    caption: {
      en: "Government High School, MC No. 1, Bumbay Bazar, Layyah — admissions open for 2026–27. Early years to Class X, with classrooms, science lab, computer lab, and ECCE room. Visit the school office for enquiries.",
      ur: "گورنمنٹ ہائی اسکول، کمیشن نمبر 1، بمبے بازار، لایہ — 2026–27 کے لیے داخلہ کھلا ہے۔ مقدماتی تعلیم سے کلاس X تک؛ کلاس رووم، سائنس لیب، کمپیوٹر لیب اور ایسیسی کمرہ۔ سوالات کے لیے اسکول دفتر پر ملیں۔"
    }
  }
];

function useToast() {
  const [toast, setToast] = useState("");
  useEffect(() => {
    if (!toast) return undefined;
    const id = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(id);
  }, [toast]);
  return [toast, setToast];
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    document.body.removeChild(area);
    return copied;
  }
}

function AdCard({ ad, lang }) {
  const titleId = `ad-${ad.id}-title`;
  return (
    <article className={`ad-card ad-card--${ad.id}`} aria-labelledby={titleId}>
      <div className="ad-card__wash" aria-hidden="true" />
      <div className="ad-card__year" aria-hidden="true">2026–27</div>
      <div className="ad-card__content">
        <p className="ad-card__eyebrow">{t(ad.eyebrow, lang)}</p>
        <h3 id={titleId}>{t(ad.title, lang)}</h3>
        <p className="ad-card__subtitle">{t(ad.subtitle, lang)}</p>
        <p className="ad-card__meta">{t(ad.meta, lang)}</p>
        {ad.id === "flyer" ? (
          <ul className="ad-card__list">
            {tList(ad.facilities, lang, " · ").split(" · ").map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        <span className="ad-card__cta" aria-hidden="true">
          {t({ en: "Visit the school office", ur: "اسکول دفتر پر ملیں" }, lang)}
        </span>
      </div>
    </article>
  );
}

export default function Advertisements({ tab, lang }) {
  const [toast, setToast] = useToast();

  function announce(message) {
    setToast(message);
  }

  async function handleCopy(ad) {
    const copied = await copyText(t(ad.caption, lang));
    announce(copied ? t({ en: "Caption copied", ur: "کاپشن کاپی ہو گیا" }, lang) : t({ en: "Could not copy — select the text manually", ur: "کاپی نہ ہو سکی — متن کو دستی طور پر منتخب کریں" }, lang));
  }

  async function handleShare() {
    try {
      await navigator.share({
        title: t({ en: "GHS MC No. 1 — Admissions 2026–27", ur: "GHS کمیشن نمبر 1 — داخلہ 2026–27" }, lang),
        text: t({ en: "Admissions are open for 2026–27.", ur: "2026–27 کے لیے داخلہ کھلا ہے۔" }, lang),
        url: window.location.href
      });
    } catch {
      const copied = await copyText(window.location.href);
      announce(copied ? t({ en: "Link copied", ur: "لنک کاپی ہو گیا" }, lang) : t({ en: "Sharing is not available in this browser", ur: "یہ براؤزر اشتراک کرنے کی سہولت نہیں فراہم کرتا" }, lang));
    }
  }

  function handlePrintFlyer() {
    document.body.classList.add("printing-flyer");
    window.print();
    window.setTimeout(() => document.body.classList.remove("printing-flyer"), 800);
  }

  return (
    <div className="ads">
      <div className="ads-banner">
        <Photo
          src={tab.media?.src}
          alt={t(tab.media?.alt, lang)}
          variant="banner"
          eager
          placeholderLabel={lang === "ur" ? "مہم کا تصویر" : "Campaign image"}
          placeholderIcon="megaphone"
        />
      </div>

      <div className="ads-intro">
        <p className="panel-kicker">{t(tab.kicker, lang)}</p>
        <h3>{t(tab.title, lang)}</h3>
        <p className="panel-lead">{t(tab.lead, lang)}</p>
        <div className="tag-row">
          {tab.tags.map((tag) => (
            <span className="tag" key={t(tag, lang)}>{t(tag, lang)}</span>
          ))}
        </div>
      </div>

      <div className="ad-grid">
        {ADS.map((ad, index) => (
          <div className={`ad-figure ad-figure--${ad.id}`} key={ad.id}>
            <div className="ad-figure__meta">
              <span>{String(index + 1).padStart(2, "0")} · {t(ad.format, lang)}</span>
              <span>{ad.size}</span>
            </div>
            <AdCard ad={ad} lang={lang} />
            <div className="ad-toolbar">
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => handleCopy(ad)}>
                {t({ en: "Copy caption", ur: "کاپشن کاپی کریں" }, lang)}
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={handleShare}>
                <Icon name="share" size={15} />
                {t({ en: "Share", ur: "شیئر کریں" }, lang)}
              </button>
              {ad.id === "flyer" ? (
                <button type="button" className="btn btn--ghost btn--sm" onClick={handlePrintFlyer}>
                  <Icon name="printer" size={15} />
                  {t({ en: "Print flyer", ur: "پہنچت چھاپیں" }, lang)}
                </button>
              ) : null}
            </div>
          </div>
        ))}
      </div>

      {tab.callout ? (
        <div className="callout ads-callout">
          <span className="callout-icon" aria-hidden="true">
            <Icon name="info" size={18} />
          </span>
          <div>
            <strong>{t(tab.callout.title, lang)}</strong>
            <p>{t(tab.callout.body, lang)}</p>
          </div>
        </div>
      ) : null}

      {toast ? (
        <p className="toast" role="status" aria-live="polite">
          {toast}
        </p>
      ) : null}
    </div>
  );
}
