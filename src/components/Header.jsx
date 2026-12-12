import Icon from "./Icon.jsx";
import { t } from "../i18n.js";
import { SCHOOL } from "../data.js";

const NAV = {
  programmes: { en: "Programmes", ur: "پروگرام" },
  advertisements: { en: "Advertisements", ur: "اشتہارات" }
};

export default function Header({ lang, onLanguageChange, onApply, onTab }) {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top" aria-label={t({ en: "Back to top", ur: "اوپر واپس" }, lang)}>
          <span className="brand-mark" aria-hidden="true">GHS</span>
          <span className="brand-text">
            <strong>{t(SCHOOL.name, lang)}</strong>
            <span>{t(SCHOOL.number, lang)} · {t(SCHOOL.area, lang)}, {t(SCHOOL.city, lang)}</span>
          </span>
        </a>

        <nav className="header-nav" aria-label={t({ en: "Main navigation", ur: "مرکزی نیویگیشن" }, lang)}>
          <a href="#programmes">{t(NAV.programmes, lang)}</a>
          <button type="button" onClick={() => onTab("advertisements")}>
            {t(NAV.advertisements, lang)}
          </button>
        </nav>

        <div className="header-actions">
          <div className="lang-switch" role="group" aria-label={t({ en: "Display language", ur: "زبان نمائش" }, lang)}>
            <button
              type="button"
              aria-pressed={lang === "en"}
              onClick={() => onLanguageChange("en")}
            >
              EN
            </button>
            <button
              type="button"
              aria-pressed={lang === "ur"}
              onClick={() => onLanguageChange("ur")}
            >
              اردو
            </button>
          </div>
          <button type="button" className="btn btn--primary btn--sm header-apply" onClick={onApply}>
            {t({ en: "Apply now", ur: "ابھی درخواست" }, lang)}
            <Icon name="arrow-right" size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
