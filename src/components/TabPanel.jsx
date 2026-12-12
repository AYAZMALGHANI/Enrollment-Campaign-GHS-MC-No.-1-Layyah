import Icon from "./Icon.jsx";
import Photo from "./Photo.jsx";
import { t } from "../i18n.js";
import Advertisements from "../sections/Advertisements.jsx";
import Survey from "../sections/Survey.jsx";

export default function TabPanel({ tab, lang }) {
  if (tab.kind === "advertisements") {
    return <Advertisements tab={tab} lang={lang} />;
  }
  if (tab.kind === "survey") {
    return <Survey tab={tab} lang={lang} />;
  }

  return (
    <div className="panel-grid">
      <div className="panel-media">
        <Photo
          src={tab.media?.src}
          alt={t(tab.media?.alt, lang)}
          caption={t(tab.media?.caption, lang)}
          placeholderLabel={lang === "ur" ? "تصویر کا کمرہ" : "Photograph slot"}
        />
      </div>
      <div className="panel-copy">
        <p className="panel-kicker">{t(tab.kicker, lang)}</p>
        <h3>{t(tab.title, lang)}</h3>
        <p className="panel-lead">{t(tab.lead, lang)}</p>

        {tab.tags?.length ? (
          <div className="tag-row" aria-label={t({ en: "Highlights", ur: "اہم نکات" }, lang)}>
            {tab.tags.map((tag) => (
              <span className="tag" key={t(tag, lang)}>{t(tag, lang)}</span>
            ))}
          </div>
        ) : null}

        {tab.points?.length ? (
          <div className="point-grid">
            {tab.points.map((point, index) => (
              <article className="point" key={t(point.title, lang) + index}>
                <span className="point-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h4>{t(point.title, lang)}</h4>
                <p>{t(point.body, lang)}</p>
              </article>
            ))}
          </div>
        ) : null}

        {tab.callout ? (
          <div className="callout">
            <span className="callout-icon" aria-hidden="true">
              <Icon name="info" size={18} />
            </span>
            <div>
              <strong>{t(tab.callout.title, lang)}</strong>
              <p>{t(tab.callout.body, lang)}</p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
