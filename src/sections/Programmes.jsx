import Icon from "../components/Icon.jsx";
import TabPanel from "../components/TabPanel.jsx";
import { t } from "../i18n.js";
import { PROGRAMMES } from "../data.js";

function TabBar({ tabs, activeId, onSelect, lang }) {
  function handleKeyDown(event, index) {
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    if (next == null) return;
    event.preventDefault();
    onSelect(tabs[next].id);
    window.requestAnimationFrame(() => {
      document.getElementById(`tab-${tabs[next].id}`)?.focus();
    });
  }

  return (
    <div className="tab-bar" role="tablist" aria-label={t({ en: "School features", ur: "اسکول کی خصوصیات" }, lang)}>
      {tabs.map((tab, index) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          id={`tab-${tab.id}`}
          aria-selected={tab.id === activeId}
          aria-controls={`panel-${tab.id}`}
          tabIndex={tab.id === activeId ? 0 : -1}
          className="tab-btn"
          onClick={() => onSelect(tab.id)}
          onKeyDown={(event) => handleKeyDown(event, index)}
        >
          <span className="tab-btn__icon" aria-hidden="true">
            <Icon name={tab.icon} size={18} />
          </span>
          <span className="tab-btn__label">{t(tab.label, lang)}</span>
          <span className="tab-btn__index" aria-hidden="true">{tab.index}</span>
        </button>
      ))}
    </div>
  );
}

export default function Programmes({ lang, tabs, activeId, onSelect }) {
  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  return (
    <section className="programmes" id="programmes">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {t(PROGRAMMES.eyebrow, lang)}
          </p>
          <h2>{t(PROGRAMMES.title, lang)}</h2>
          <p className="section-lead">{t(PROGRAMMES.lead, lang)}</p>
        </div>

        <TabBar tabs={tabs} activeId={activeTab.id} onSelect={onSelect} lang={lang} />

        <div
          key={activeTab.id}
          id={`panel-${activeTab.id}`}
          className="tab-panel-wrap"
          role="tabpanel"
          aria-labelledby={`tab-${activeTab.id}`}
          tabIndex={0}
        >
          <TabPanel tab={activeTab} lang={lang} />
        </div>
      </div>
    </section>
  );
}
