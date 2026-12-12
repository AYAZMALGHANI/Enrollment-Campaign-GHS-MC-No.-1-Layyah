import { useEffect, useState } from "react";
import Icon from "../components/Icon.jsx";
import { SCHOOL } from "../data.js";
import { t } from "../i18n.js";

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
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

export default function Footer({ lang, onTab }) {
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    if (!shareMessage) return undefined;
    const id = window.setTimeout(() => setShareMessage(""), 2800);
    return () => window.clearTimeout(id);
  }, [shareMessage]);

  async function sharePage() {
    try {
      await navigator.share({
        title: t({ en: "GHS MC No. 1, Bumbay Bazar — Admissions 2026–27", ur: "GHS کمیشن نمبر 1، بمبے بازار — داخلہ 2026–27" }, lang),
        text: t({ en: "Explore the school and the 2026–27 admission survey.", ur: "اسکول کا جائزہ لیں اور 2026–27 کے داخلہ کے سروے کو دیکھیں۔" }, lang),
        url: window.location.href
      });
    } catch {
      const copied = await copyText(window.location.href);
      setShareMessage(copied ? t({ en: "Link copied", ur: "لنک کاپی ہو گیا" }, lang) : t({ en: "Sharing is not available in this browser", ur: "یہ براؤزر اشتراک کرنے کی سہولت نہیں فراہم کرتا" }, lang));
    }
  }

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#top" aria-label={t({ en: "Back to top", ur: "اوپر واپس" }, lang)}>
            <span className="brand-mark" aria-hidden="true">GHS</span>
            <span className="brand-text">
              <strong>{t(SCHOOL.name, lang)}</strong>
              <span>{t(SCHOOL.number, lang)} · {t(SCHOOL.area, lang)}</span>
            </span>
          </a>
          <p className="footer-tagline">{t(SCHOOL.tagline, lang)}</p>
          <span className="footer-badge">
            <Icon name="calendar" size={15} />
            {t({ en: "Admissions 2026–27", ur: "داخلہ 2026–27" }, lang)}
          </span>
        </div>

        <nav className="footer-col" aria-label={t({ en: "Explore", ur: "جائزہ لیں" }, lang)}>
          <h3>{t({ en: "Explore", ur: "جائزہ لیں" }, lang)}</h3>
          <a href="#programmes">{t({ en: "School features", ur: "اسکول کی خصوصیات" }, lang)}</a>
          <button type="button" className="footer-link" onClick={() => onTab("advertisements")}>
            {t({ en: "Advertisements", ur: "اشتہارات" }, lang)}
          </button>
          <button type="button" className="footer-link" onClick={() => onTab("survey")}>
            {t({ en: "Survey 2026–27", ur: "سروے 2026–27" }, lang)}
          </button>
        </nav>

        <div className="footer-col">
          <h3>{t({ en: "Visit", ur: "ملاقات" }, lang)}</h3>
          <p className="footer-address">{t(SCHOOL.address, lang)}</p>
          {(SCHOOL.contact.phone || SCHOOL.contact.email) ? (
            <div className="footer-contact">
              {SCHOOL.contact.phone ? (
                <a href={`tel:${SCHOOL.contact.phone.replace(/[^+\d]/g, "")}`}>{SCHOOL.contact.phone}</a>
              ) : null}
              {SCHOOL.contact.email ? <a href={`mailto:${SCHOOL.contact.email}`}>{SCHOOL.contact.email}</a> : null}
            </div>
          ) : null}
          <p className="footer-note">{t(SCHOOL.officeNote, lang)}</p>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <p className="footer-copy">
          © {new Date().getFullYear()} {t(SCHOOL.name, lang)}. All rights reserved.
        </p>
        <div className="footer-bottom__actions">
          {shareMessage ? <span className="footer-share-status" role="status">{shareMessage}</span> : null}
          <button type="button" className="link-button" onClick={sharePage}>
            <Icon name="share" size={15} />
            {t({ en: "Share this page", ur: "اس صفحہ کو شیئر کریں" }, lang)}
          </button>
          <a className="link-button" href="#top">
            {t({ en: "Back to top", ur: "اوپر واپس" }, lang)}
            <Icon name="chevron-up" size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
