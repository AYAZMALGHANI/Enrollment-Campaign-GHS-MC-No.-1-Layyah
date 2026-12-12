import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "../components/Icon.jsx";
import Photo from "../components/Photo.jsx";
import { CLASS_OPTIONS, RELATIONSHIP_OPTIONS, SCHOOL } from "../data.js";
import { t } from "../i18n.js";

const EMPTY_FORM = {
  studentName: "",
  dob: "",
  currentSchool: "",
  currentClass: "",
  guardianName: "",
  relationship: "",
  phone: "",
  email: "",
  area: "",
  preferredClass: "",
  notes: "",
  consent: false
};

const STEP_LABELS = [
  { en: "Student details", ur: "طالب کی تفصیل" },
  { en: "Guardian details", ur: "سرپرست کی تفصیل" },
  { en: "Review & submit", ur: "جائزہ اور جمع کروائیں" }
];

const CURRENT_CLASS_OPTIONS = [
  { value: "", label: { en: "Select current class (optional)", ur: "موجودہ کلاس منتخب کریں (اختیاری)" } },
  { value: "none", label: { en: "Not yet in school", ur: "ابھی اسکول میں نہیں" } },
  ...CLASS_OPTIONS
];

function calculateAge(dateString) {
  if (!dateString) return null;
  const dob = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDifference = today.getMonth() - dob.getMonth();
  if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < dob.getDate())) age -= 1;
  return age;
}

function isValidPhone(value) {
  const digits = value.replace(/[\s-]/g, "");
  if (digits.startsWith("+92")) return /^\+92\d{10}$/.test(digits);
  return /^0\d{9,10}$/.test(digits);
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function readApplications() {
  try {
    const raw = window.localStorage.getItem("ghs-mc1-applications-2026");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function makeReference() {
  const existing = readApplications();
  let reference = "";
  do {
    const number = Math.floor(100000 + Math.random() * 900000);
    reference = `GHS-26-${number}`;
  } while (existing.some((application) => application.ref === reference));
  return reference;
}

function optionLabel(options, value, lang) {
  const option = options.find((item) => item.value === value);
  return option ? t(option.label, lang) : "";
}

function fieldId(field) {
  return field;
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

export default function Survey({ tab, lang }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const receiptRef = useRef(null);
  const formRef = useRef(null);
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  useEffect(() => {
    if (!submitted) return;
    const node = receiptRef.current;
    if (!node) return;
    const reduceMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollIntoView?.({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    window.setTimeout(() => node.focus({ preventScroll: true }), 250);
  }, [submitted]);

  function update(field, value) {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (errors[field]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[field];
        return next;
      });
    }
  }

  function validateStep(currentStep) {
    const next = {};
    if (currentStep === 0) {
      if (!form.studentName.trim()) next.studentName = t({ en: "Please enter the student's name.", ur: "براہِ کرم طالب کا نام درج کریں۔" }, lang);
      if (!form.dob) {
        next.dob = t({ en: "Please enter the date of birth.", ur: "براہِ کرم تاریخ پیدائش درج کریں۔" }, lang);
      } else {
        const age = calculateAge(form.dob);
        if (age == null || age < 3 || age > 18) {
          next.dob = t({ en: "Please check the date of birth.", ur: "براہِ کرم تاریخ پیدائش کا خیال کڑیں۔" }, lang);
        }
      }
    }
    if (currentStep === 1) {
      if (!form.guardianName.trim()) next.guardianName = t({ en: "Please enter the guardian's name.", ur: "براہِ کرم سرپرست کا نام درج کریں۔" }, lang);
      if (!form.phone.trim()) {
        next.phone = t({ en: "Please enter a phone number.", ur: "براہِ کرم فون نمبر درج کریں۔" }, lang);
      } else if (!isValidPhone(form.phone)) {
        next.phone = t({ en: "Enter a valid phone number, for example 0300 0000000.", ur: "درست فون نمبر درج کریں، مثلاً 0300 0000000۔" }, lang);
      }
      if (form.email && !isValidEmail(form.email)) {
        next.email = t({ en: "Please check the email address.", ur: "براہِ کرم ای میل کا خیال کڑیں۔" }, lang);
      }
    }
    if (currentStep === 2) {
      if (!form.preferredClass) next.preferredClass = t({ en: "Please choose a preferred class.", ur: "براہِ کرم ترجیحی کلاس منتخب کریں۔" }, lang);
      if (!form.consent) next.consent = t({ en: "Please confirm before submitting.", ur: "جمع کرنے سے پہلے براہِ کرم تصدیق کریں۔" }, lang);
    }
    return next;
  }

  function focusFirstError(nextErrors) {
    const firstField = Object.keys(nextErrors)[0];
    if (!firstField) return;
    const node = document.getElementById(fieldId(firstField));
    if (node) {
      node.focus({ preventScroll: false });
      node.scrollIntoView?.({ behavior: "smooth", block: "center" });
    }
  }

  function handlePrimary() {
    if (step < 2) {
      const nextErrors = validateStep(step);
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length) {
        focusFirstError(nextErrors);
      } else {
        setStep(step + 1);
        window.setTimeout(() => {
          const heading = document.getElementById(step === 0 ? "guardian-heading" : "review-heading");
          heading?.focus?.();
        }, 60);
      }
      return;
    }

    const nextErrors = {
      ...validateStep(0),
      ...validateStep(1),
      ...validateStep(2)
    };
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      focusFirstError(nextErrors);
      return;
    }

    const reference = makeReference();
    let saved = true;
    try {
      const existing = readApplications();
      const record = { ref: reference, submittedAt: new Date().toISOString(), form };
      window.localStorage.setItem("ghs-mc1-applications-2026", JSON.stringify([record, ...existing].slice(0, 50)));
    } catch {
      saved = false;
    }
    setSubmitted({ ref: reference, submittedAt: new Date().toISOString(), form: { ...form }, saved });
  }

  function resetForm() {
    setForm(EMPTY_FORM);
    setErrors({});
    setStep(0);
    setSubmitted(null);
    window.setTimeout(() => {
      formRef.current?.scrollIntoView?.({ behavior: "smooth", block: "start" });
      document.getElementById("student-name")?.focus({ preventScroll: true });
    }, 80);
  }

  function buildSummary() {
    if (!submitted) return "";
    const lines = [
      t({ en: "GOVERNMENT HIGH SCHOOL, MC NO. 1 — BUMBAY BAZAR, LAYYAH", ur: "گورنمنٹ ہائی اسکول، کمیشن نمبر 1 — بمبے بازار، لایہ" }),
      t({ en: "Admission application summary", ur: "داخلہ کی درخواست کا خلاصہ" }),
      `${t({ en: "Reference", ur: "ریفرنس" })}: ${submitted.ref}`,
      `${t({ en: "Submitted", ur: "درج ہوا" })}: ${new Date(submitted.submittedAt).toLocaleString()}`,
      "",
      `${t({ en: "Student name", ur: "طالب کا نام" })}: ${submitted.form.studentName}`,
      `${t({ en: "Date of birth", ur: "تاریخ پیدائش" })}: ${submitted.form.dob}`,
      `${t({ en: "Current school", ur: "موجودہ اسکول" })}: ${submitted.form.currentSchool || "—"}`,
      `${t({ en: "Guardian", ur: "سرپرست" })}: ${submitted.form.guardianName}`,
      `${t({ en: "Relationship", ur: "رشتہ" })}: ${optionLabel(RELATIONSHIP_OPTIONS, submitted.form.relationship, lang) || "—"}`,
      `${t({ en: "Phone", ur: "فون" })}: ${submitted.form.phone}`,
      `${t({ en: "Email", ur: "ای میل" })}: ${submitted.form.email || "—"}`,
      `${t({ en: "Area", ur: "علاقہ" })}: ${submitted.form.area || "—"}`,
      `${t({ en: "Preferred class", ur: "ترجیحی کلاس" })}: ${optionLabel(CLASS_OPTIONS, submitted.form.preferredClass, lang) || "—"}`,
      `${t({ en: "Notes", ur: "نوٹس" })}: ${submitted.form.notes || "—"}`,
      "",
      t({ en: "This summary was generated from the 2026–27 admission survey form.", ur: "یہ خلاصہ 2026–27 داخلہ سروے فارم سے تیار کیا گیا ہے۔" })
    ];
    return lines.join("\n");
  }

  async function copySummary() {
    const copied = await copyText(buildSummary());
    if (copied) {
      window.setTimeout(() => {
        document.getElementById("copy-summary")?.focus();
      }, 0);
    }
  }

  function downloadSummary() {
    if (!submitted) return;
    const blob = new Blob([buildSummary()], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `GHS-MC1-application-${submitted.ref}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function printReceipt() {
    document.body.classList.add("printing-receipt");
    window.print();
    window.setTimeout(() => document.body.classList.remove("printing-receipt"), 800);
  }

  if (submitted) {
    const firstName = submitted.form.studentName.trim().split(/\s+/)[0];
    return (
      <div className="survey">
        <div className="survey-banner">
          <Photo
            src={tab.media?.src}
            alt={t(tab.media?.alt, lang)}
            variant="banner"
            placeholderLabel={lang === "ur" ? "اسکول کا تصویر" : "School photograph"}
            placeholderIcon="users"
          />
        </div>
        <div className="receipt" ref={receiptRef} tabIndex="-1" aria-labelledby="receipt-title">
          <div className="receipt__mark" aria-hidden="true">
            <Icon name="check" size={28} strokeWidth={2.2} />
          </div>
          <p className="panel-kicker">{t({ en: "Application recorded", ur: "درخواست درج ہو گئی" }, lang)}</p>
          <h3 id="receipt-title">
            {t({ en: `Thank you, ${firstName}.`, ur: `شکریہ، ${firstName}۔` }, lang)}
          </h3>
          <p className="receipt__lead">
            {t(
              {
                en: "Keep this reference number. You can print or download the summary below for your records.",
                ur: "اس ریفرنس نمبر کو محفوظ رکھیں۔ ذیل میں دیے گئے خلاصے کو اپنی ریکارڈ کے لیے چھاپیں یا ڈاؤن لوڈ کر سکتے ہیں۔"
              },
              lang
            )}
          </p>
          <div className="receipt__ref" aria-label={t({ en: "Application reference", ur: "درخواست کا ریفرنس" }, lang)}>
            <span>{t({ en: "Reference", ur: "ریفرنس" }, lang)}</span>
            <strong>{submitted.ref}</strong>
          </div>
          <dl className="receipt__grid">
            <div>
              <dt>{t({ en: "Student", ur: "طالب" }, lang)}</dt>
              <dd>{submitted.form.studentName}</dd>
            </div>
            <div>
              <dt>{t({ en: "Date of birth", ur: "تاریخ پیدائش" }, lang)}</dt>
              <dd>{submitted.form.dob}</dd>
            </div>
            <div>
              <dt>{t({ en: "Guardian", ur: "سرپرست" }, lang)}</dt>
              <dd>{submitted.form.guardianName}</dd>
            </div>
            <div>
              <dt>{t({ en: "Phone", ur: "فون" }, lang)}</dt>
              <dd dir="ltr">{submitted.form.phone}</dd>
            </div>
            <div>
              <dt>{t({ en: "Preferred class", ur: "ترجیحی کلاس" }, lang)}</dt>
              <dd>{optionLabel(CLASS_OPTIONS, submitted.form.preferredClass, lang)}</dd>
            </div>
            <div>
              <dt>{t({ en: "Submitted", ur: "درج ہوا" }, lang)}</dt>
              <dd>{new Date(submitted.submittedAt).toLocaleString()}</dd>
            </div>
          </dl>
          <p className="receipt__note">
            {submitted.saved
              ? t({ en: "This application is saved in this browser. Print or download it to keep a copy.", ur: "یہ درخواست اسی براؤزر میں محفوظ ہے۔ نمونہ رکھنے کے لیے اسے چھاپیں یا ڈاؤن لوڈ کریں۔" }, lang)
              : t({ en: "Your browser could not save this application. Please print or download it now.", ur: "آپ کا براؤزر یہ درخواست محفوظ نہیں کر سکا۔ براہِ کرم اسے ابھی چھاپیں یا ڈاؤن لوڈ کریں۔" }, lang)}
          </p>
          <div className="receipt__actions">
            <button type="button" className="btn btn--primary" onClick={printReceipt}>
              <Icon name="printer" size={16} />
              {t({ en: "Print / Save as PDF", ur: "چھاپیں / PDF میں محفوظ کریں" }, lang)}
            </button>
            <button type="button" className="btn btn--ghost" onClick={downloadSummary}>
              <Icon name="download" size={16} />
              {t({ en: "Download summary", ur: "خلاصہ ڈاؤن لوڈ کریں" }, lang)}
            </button>
            <button type="button" className="btn btn--ghost" id="copy-summary" onClick={copySummary}>
              <Icon name="share" size={16} />
              {t({ en: "Copy details", ur: "تفصیلیں کاپی کریں" }, lang)}
            </button>
            <button type="button" className="btn btn--ghost" onClick={resetForm}>
              {t({ en: "Start another application", ur: "نیا درخواست شروع کریں" }, lang)}
            </button>
          </div>
          {SCHOOL.contact.email ? (
            <a
              className="receipt__email"
              href={`mailto:${SCHOOL.contact.email}?subject=${encodeURIComponent(
                t({ en: `Admission application ${submitted.ref}`, ur: `داخلہ کی درخواست ${submitted.ref}` }, lang)
              )}&body=${encodeURIComponent(buildSummary())}`}
            >
              {t({ en: "Or open this summary in your email app", ur: "یا اس خلاصے کو اپنی ای میل ایپ میں کھولیں" }, lang)}
            </a>
          ) : null}
        </div>
      </div>
    );
  }

  const studentSummary = [
    { label: { en: "Name", ur: "نام" }, value: form.studentName || "—" },
    { label: { en: "Date of birth", ur: "تاریخ پیدائش" }, value: form.dob || "—" },
    { label: { en: "Current school", ur: "موجودہ اسکول" }, value: form.currentSchool || "—" },
    { label: { en: "Current class", ur: "موجودہ کلاس" }, value: optionLabel(CURRENT_CLASS_OPTIONS, form.currentClass, lang) || "—" }
  ];

  const guardianSummary = [
    { label: { en: "Guardian", ur: "سرپرست" }, value: form.guardianName || "—" },
    { label: { en: "Relationship", ur: "رشتہ" }, value: optionLabel(RELATIONSHIP_OPTIONS, form.relationship, lang) || "—" },
    { label: { en: "Phone", ur: "فون" }, value: form.phone || "—", ltr: true },
    { label: { en: "Email", ur: "ای میل" }, value: form.email || "—", ltr: true },
    { label: { en: "Area", ur: "علاقہ" }, value: form.area || "—" }
  ];

  return (
    <div className="survey">
      <div className="survey-banner">
        <Photo
          src={tab.media?.src}
          alt={t(tab.media?.alt, lang)}
          variant="banner"
          eager
          placeholderLabel={lang === "ur" ? "اسکول کا تصویر" : "School photograph"}
          placeholderIcon="users"
        />
      </div>

      <div className="survey-layout">
        <aside className="survey-intro">
          <p className="panel-kicker">{t(tab.kicker, lang)}</p>
          <h3>{t(tab.title, lang)}</h3>
          <p className="panel-lead">{t(tab.lead, lang)}</p>
          <div className="tag-row">
            {tab.tags.map((tag) => (
              <span className="tag" key={t(tag, lang)}>{t(tag, lang)}</span>
            ))}
          </div>

          <div className="before-card">
            <h4>{t({ en: "Before you start", ur: "شروع کرنے سے پہلے" }, lang)}</h4>
            <ul>
              <li>{t({ en: "Have the student's date of birth and current class ready.", ur: "طالب کی تاریخ پیدائش اور موجودہ کلاس تیار رکھیں۔" }, lang)}</li>
              <li>{t({ en: "Use a phone number where the school can reach you.", ur: "وہ فون نمبر استعمال کریں جہاں اسکول آپ سے رابطہ کر سکے۔" }, lang)}</li>
              <li>{t({ en: "You can review and edit every step before submitting.", ur: "جمع کرنے سے پہلے ہر مرحلے کا جائزہ لے سکتے ہیں اور ترمیم کر سکتے ہیں۔" }, lang)}</li>
            </ul>
          </div>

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
        </aside>

        <div className="survey-card" ref={formRef}>
          <div className="form-card__head">
            <div className="form-card__step">
              <span>{t({ en: `Step ${step + 1} of 3`, ur: `مرحلہ ${step + 1} / 3` }, lang)}</span>
              <span>{t(STEP_LABELS[step], lang)}</span>
            </div>
            <div className="progress-track" aria-hidden="true">
              <span style={{ width: `${((step + 1) / 3) * 100}%` }} />
            </div>
            <p className="sr-only" aria-live="polite">
              {t({ en: `Step ${step + 1}: ${STEP_LABELS[step].en}`, ur: `مرحلہ ${step + 1}: ${STEP_LABELS[step].ur}` }, lang)}
            </p>
          </div>

          {Object.keys(errors).length ? (
            <div className="form-error-summary" role="alert">
              <Icon name="info" size={17} />
              <span>{t({ en: "Please check the highlighted fields.", ur: "براہِ کرم نشان زد شدہ فیلڈز کا جائزہ لیں۔" }, lang)}</span>
            </div>
          ) : null}

          <form noValidate onSubmit={(event) => { event.preventDefault(); handlePrimary(); }}>
            {step === 0 ? (
              <div className="form-grid" id="student-heading">
                <div className="field">
                  <label htmlFor="student-name">{t({ en: "Student name", ur: "طالب کا نام" }, lang)} <span aria-hidden="true">*</span></label>
                  <input
                    id="student-name"
                    name="studentName"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    value={form.studentName}
                    onChange={(event) => update("studentName", event.target.value)}
                    placeholder={t({ en: "e.g. Ali Raza", ur: "مثال: علی رضا" }, lang)}
                    aria-invalid={Boolean(errors.studentName)}
                    aria-describedby={errors.studentName ? "student-name-error" : undefined}
                  />
                  {errors.studentName ? <p className="field-error" id="student-name-error">{errors.studentName}</p> : null}
                </div>
                <div className="field">
                  <label htmlFor="dob">{t({ en: "Date of birth", ur: "تاریخ پیدائش" }, lang)} <span aria-hidden="true">*</span></label>
                  <input
                    id="dob"
                    name="dob"
                    type="date"
                    autoComplete="bday"
                    enterKeyHint="next"
                    max={today}
                    value={form.dob}
                    onChange={(event) => update("dob", event.target.value)}
                    aria-invalid={Boolean(errors.dob)}
                    aria-describedby={errors.dob ? "dob-error" : undefined}
                  />
                  {errors.dob ? <p className="field-error" id="dob-error">{errors.dob}</p> : null}
                </div>
                <div className="field field--full">
                  <label htmlFor="current-school">{t({ en: "Current school (optional)", ur: "موجودہ اسکول (اختیاری)" }, lang)}</label>
                  <input
                    id="current-school"
                    name="currentSchool"
                    type="text"
                    enterKeyHint="next"
                    value={form.currentSchool}
                    onChange={(event) => update("currentSchool", event.target.value)}
                    placeholder={t({ en: "Name of the current school", ur: "موجودہ اسکول کا نام" }, lang)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="current-class">{t({ en: "Current class (optional)", ur: "موجودہ کلاس (اختیاری)" }, lang)}</label>
                  <select id="current-class" name="currentClass" value={form.currentClass} onChange={(event) => update("currentClass", event.target.value)}>
                    {CURRENT_CLASS_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>{t(option.label, lang)}</option>
                    ))}
                  </select>
                </div>
              </div>
            ) : null}

            {step === 1 ? (
              <div className="form-grid" id="guardian-heading" tabIndex="-1">
                <div className="field">
                  <label htmlFor="guardian-name">{t({ en: "Guardian name", ur: "سرپرست کا نام" }, lang)} <span aria-hidden="true">*</span></label>
                  <input
                    id="guardian-name"
                    name="guardianName"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    value={form.guardianName}
                    onChange={(event) => update("guardianName", event.target.value)}
                    placeholder={t({ en: "Full name of the parent or guardian", ur: "والد یا سرپرست کا پورا نام" }, lang)}
                    aria-invalid={Boolean(errors.guardianName)}
                    aria-describedby={errors.guardianName ? "guardian-name-error" : undefined}
                  />
                  {errors.guardianName ? <p className="field-error" id="guardian-name-error">{errors.guardianName}</p> : null}
                </div>
                <div className="field">
                  <label htmlFor="relationship">{t({ en: "Relationship", ur: "رشتہ" }, lang)}</label>
                  <select id="relationship" name="relationship" enterKeyHint="next" value={form.relationship} onChange={(event) => update("relationship", event.target.value)}>
                    <option value="">{t({ en: "Select relationship (optional)", ur: "رشتہ منتخب کریں (اختیاری)" }, lang)}</option>
                    {RELATIONSHIP_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>{t(option.label, lang)}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="phone">{t({ en: "Phone number", ur: "فون نمبر" }, lang)} <span aria-hidden="true">*</span></label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    enterKeyHint="next"
                    dir="ltr"
                    value={form.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    placeholder="0300 0000000"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />
                  {errors.phone ? <p className="field-error" id="phone-error">{errors.phone}</p> : null}
                </div>
                <div className="field">
                  <label htmlFor="email">{t({ en: "Email (optional)", ur: "ای میل (اختیاری)" }, lang)}</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    dir="ltr"
                    value={form.email}
                    onChange={(event) => update("email", event.target.value)}
                    placeholder="name@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email ? <p className="field-error" id="email-error">{errors.email}</p> : null}
                </div>
                <div className="field field--full">
                  <label htmlFor="area">{t({ en: "Area / neighbourhood (optional)", ur: "علاقہ / محلہ (اختیاری)" }, lang)}</label>
                  <input
                    id="area"
                    name="area"
                    type="text"
                    enterKeyHint="done"
                    value={form.area}
                    onChange={(event) => update("area", event.target.value)}
                    placeholder={t({ en: "e.g. Bumbay Bazar, Layyah", ur: "مثال: بمبے بازار، لایہ" }, lang)}
                  />
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div id="review-heading" tabIndex="-1">
                <div className="review-grid">
                  <section className="review-card" aria-labelledby="student-review-title">
                    <div className="review-card__head">
                      <h4 id="student-review-title">{t({ en: "Student details", ur: "طالب کی تفصیل" }, lang)}</h4>
                      <button type="button" className="link-button" onClick={() => setStep(0)}>
                        {t({ en: "Edit", ur: "ترمیم" }, lang)}
                      </button>
                    </div>
                    <dl>
                      {studentSummary.map((item) => (
                        <div key={t(item.label, lang)}>
                          <dt>{t(item.label, lang)}</dt>
                          <dd>{item.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                  <section className="review-card" aria-labelledby="guardian-review-title">
                    <div className="review-card__head">
                      <h4 id="guardian-review-title">{t({ en: "Guardian details", ur: "سرپرست کی تفصیل" }, lang)}</h4>
                      <button type="button" className="link-button" onClick={() => setStep(1)}>
                        {t({ en: "Edit", ur: "ترمیم" }, lang)}
                      </button>
                    </div>
                    <dl>
                      {guardianSummary.map((item) => (
                        <div key={t(item.label, lang)}>
                          <dt>{t(item.label, lang)}</dt>
                          <dd dir={item.ltr ? "ltr" : undefined}>{item.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                </div>

                <div className="form-grid review-fields">
                  <div className="field">
                    <label htmlFor="preferred-class">{t({ en: "Preferred class for 2026–27", ur: "2026–27 کے لیے ترجیحی کلاس" }, lang)} <span aria-hidden="true">*</span></label>
                    <select
                      id="preferred-class"
                      name="preferredClass"
                      value={form.preferredClass}
                      onChange={(event) => update("preferredClass", event.target.value)}
                      aria-invalid={Boolean(errors.preferredClass)}
                      aria-describedby={errors.preferredClass ? "preferred-class-error" : undefined}
                    >
                      <option value="">{t({ en: "Select a class", ur: "ایک کلاس منتخب کریں" }, lang)}</option>
                      {CLASS_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>{t(option.label, lang)}</option>
                      ))}
                    </select>
                    {errors.preferredClass ? <p className="field-error" id="preferred-class-error">{errors.preferredClass}</p> : null}
                  </div>
                  <div className="field field--full">
                    <label htmlFor="notes">{t({ en: "Anything the school should know? (optional)", ur: "کیا اسکول کو کچھ پتہ ہونا چاہیے؟ (اختیاری)" }, lang)}</label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows="3"
                      maxLength="800"
                      value={form.notes}
                      onChange={(event) => update("notes", event.target.value)}
                      placeholder={t({ en: "Health considerations, transport, or another class preference", ur: "صحت کے بارے میں کوئی خیال، ٹرانسپورٹ یا دوسری کلاس کی ترجیح" }, lang)}
                    />
                  </div>
                </div>

                <label className="checkbox-field">
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    checked={form.consent}
                    onChange={(event) => update("consent", event.target.checked)}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? "consent-error" : "consent-note"}
                  />
                  <span>
                    {t({ en: "I confirm that the details above are correct and agree to be contacted about this application.", ur: "میں تصدیق کرتا ہوں کہ اوپر دی گئی تفصیلیں درست ہیں اور اس درخواست کے بارے میں رابطہ کرنے سے اتفاق کرتا ہوں۔" }, lang)}
                  </span>
                </label>
                {errors.consent ? <p className="field-error" id="consent-error">{errors.consent}</p> : null}
                <p className="consent-note" id="consent-note">
                  {t({ en: "The school will use these details for admission follow-up.", ur: "اسکول ان معلومات کا استعمال داخلہ سے متعلق رابطے کے لیے کرے گا۔" }, lang)}
                </p>
              </div>
            ) : null}

            <div className="form-actions">
              <button type="button" className="btn btn--ghost" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>
                <Icon name="chevron-left" size={16} />
                {t({ en: "Back", ur: "واپس" }, lang)}
              </button>
              <div className="form-actions__right">
                {step < 2 ? (
                  <button type="button" className="btn btn--primary" onClick={handlePrimary}>
                    {t({ en: "Continue", ur: "آگے بڑھیں" }, lang)}
                    <Icon name="arrow-right" size={16} />
                  </button>
                ) : (
                  <button type="submit" className="btn btn--primary">
                    {t({ en: "Submit application", ur: "درخواست جمع کریں" }, lang)}
                    <Icon name="check" size={16} />
                  </button>
                )}
              </div>
            </div>
            <p className="form-footnote">
              {t({ en: "Submissions are stored in this browser. Print or download the summary to keep a copy.", ur: "درخواستیں اسی براؤزر میں محفوظ کی جاتی ہیں۔ نمونہ رکھنے کے لیے خلاصہ چھاپیں یا ڈاؤن لوڈ کریں۔" }, lang)}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
