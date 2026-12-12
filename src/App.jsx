import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./sections/Hero.jsx";
import Programmes from "./sections/Programmes.jsx";
import Footer from "./sections/Footer.jsx";
import { TABS } from "./data.js";

const LANGUAGE_KEY = "ghs-mc1-language";
const TITLES = {
  en: "GHS MC No. 1, Bumbay Bazar, Layyah — Admissions 2026–27",
  ur: "GHS کمیشن نمبر 1، بمبے بازار، لایہ — داخلہ 2026–27"
};

function initialLanguage() {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_KEY);
    if (saved === "en" || saved === "ur") return saved;
  } catch {
    // Storage can be unavailable in private browsing; fall through.
  }
  return window.navigator?.language?.toLowerCase().startsWith("ur") ? "ur" : "en";
}

function scrollToPanel(id) {
  window.setTimeout(() => {
    const panel = document.getElementById(`panel-${id}`);
    if (!panel) return;
    const reduceMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panel.scrollIntoView?.({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }, 90);
}

export default function App() {
  const [lang, setLang] = useState(initialLanguage);
  const [tabId, setTabId] = useState(TABS[0].id);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
    document.title = TITLES[lang];
    try {
      window.localStorage.setItem(LANGUAGE_KEY, lang);
    } catch {
      // Language preference is a convenience; the app still works without it.
    }
  }, [lang]);

  function changeLanguage(nextLanguage) {
    if (nextLanguage === lang) return;
    setLang(nextLanguage);
  }

  function goToTab(id) {
    setTabId(id);
    scrollToPanel(id);
  }

  function apply() {
    goToTab("survey");
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        {lang === "ur" ? "محتوا پر جائیں" : "Skip to content"}
      </a>
      <Header
        lang={lang}
        onLanguageChange={changeLanguage}
        onApply={apply}
        onTab={goToTab}
      />
      <main id="main-content">
        <Hero lang={lang} onApply={apply} />
        <Programmes lang={lang} tabs={TABS} activeId={tabId} onSelect={setTabId} />
      </main>
      <Footer lang={lang} onTab={goToTab} />
    </>
  );
}
