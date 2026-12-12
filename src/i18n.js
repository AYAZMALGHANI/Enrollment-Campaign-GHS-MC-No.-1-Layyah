// Small bilingual helpers. Copy values in src/data.js are either plain strings
// or objects shaped like { en: "...", ur: "..." }.
export function b(en, ur) {
  return { en, ur };
}

export function t(value, lang = "en") {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[lang] ?? value.en ?? "";
}

export function tList(items, lang = "en", separator = " · ") {
  const value = items && !Array.isArray(items) && typeof items === "object"
    ? items[lang] ?? items.en
    : items;
  if (!Array.isArray(value)) return t(value, lang);
  return value.map((item) => t(item, lang)).filter(Boolean).join(separator);
}
