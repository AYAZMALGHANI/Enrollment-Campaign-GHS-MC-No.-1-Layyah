import Icon from "../components/Icon.jsx";
import Photo from "../components/Photo.jsx";
import { t } from "../i18n.js";

const FACT_ICONS = ["pin", "calendar", "users", "flask"];

export default function Hero({ lang, onApply }) {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {t({ en: "Admission campaign · 2026–27", ur: "داخلہ کا مہم · 2026–27" }, lang)}
          </p>
          <h1>{t({ en: "A strong start begins close to home.", ur: "بچے کا مضبوط آغاز گھر کے قریب سے شروع ہوتا ہے۔" }, lang)}</h1>
          <p className="hero-lead">
            {t(
              {
                en: "A government school in Bumbay Bazar, with classrooms, laboratories, and a school community that works together to prepare students for the next stage of their education.",
                ur: "بمبے بازار میں واقع ایک گورنمنٹ اسکول؛ جہاں کلاس رووم، لیبارٹریاں اور مل کر کام کرنے والی اسکول برادری بچوں کو تعلیم کے اگلے مرحلے کے لیے تیار کرتی ہے۔"
              },
              lang
            )}
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn--primary" onClick={onApply}>
              {t({ en: "Start the application", ur: "درخواست شروع کریں" }, lang)}
              <Icon name="arrow-right" size={18} />
            </button>
            <a className="btn btn--ghost" href="#programmes">
              {t({ en: "Explore the school", ur: "اسکول کا جائزہ لیں" }, lang)}
            </a>
          </div>
          <ul className="hero-facts" aria-label={t({ en: "School at a glance", ur: "اسکول کا جائزہ" }, lang)}>
            {[
              { icon: FACT_ICONS[0], en: "Bumbay Bazar, Layyah", ur: "بمبے بازار، لایہ" },
              { icon: FACT_ICONS[1], en: "Admissions open for 2026–27", ur: "2026–27 کے لیے داخلہ کھلا ہے" },
              { icon: FACT_ICONS[2], en: "Early years to Class X", ur: "مقدماتی سے کلاس X تک" },
              { icon: FACT_ICONS[3], en: "Science & computer labs", ur: "سائنس اور کمپیوٹر لیب" }
            ].map((fact) => (
              <li key={fact.en}>
                <span className="fact-icon" aria-hidden="true">
                  <Icon name={fact.icon} size={16} />
                </span>
                <span>{t({ en: fact.en, ur: fact.ur }, lang)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-visual">
          <Photo
            src="images/school-exterior.jpg"
            alt={
              lang === "ur"
                ? "اسکول کے بیرونی دروازے اور عمارت کا تصویر"
                : "The school building and entrance in Bumbay Bazar"
            }
            variant="hero"
            eager
            placeholderLabel={lang === "ur" ? "اسکول کا تصویر" : "School photograph"}
            placeholderIcon="school"
          />
          <div className="hero-badge">
            <span className="hero-badge__mark" aria-hidden="true">
              <Icon name="calendar" size={18} />
            </span>
            <span>
              <strong>{t({ en: "Admissions open", ur: "داخلہ کھلا ہے" }, lang)}</strong>
              <span>{t({ en: "Applications for 2026–27", ur: "2026–27 کی درخواستیں" }, lang)}</span>
            </span>
          </div>
          <p className="hero-visual-note">
            {t({ en: "Government High School · MC No. 1", ur: "گورنمنٹ ہائی اسکول · کمیشن نمبر 1" }, lang)}
          </p>
        </div>
      </div>
    </section>
  );
}
