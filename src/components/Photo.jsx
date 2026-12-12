import { useEffect, useState } from "react";
import Icon from "./Icon.jsx";

const REMOTE = /^(https?:|data:|blob:)/i;

function basename(src) {
  if (!src) return "";
  return src.split("/").pop().replace(/[?#].*$/, "");
}

function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) {
      resolve(false);
      return;
    }
    const image = new Image();
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = src;
  });
}

export default function Photo({
  src,
  alt,
  caption,
  variant = "card",
  className = "",
  eager = false,
  placeholderLabel = "Photograph slot",
  placeholderIcon = "camera"
}) {
  const [status, setStatus] = useState("idle");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setFailed(false);
    if (!src) {
      setStatus("missing");
      return undefined;
    }
    setStatus("idle");
    loadImage(src).then((ok) => {
      if (active) setStatus(ok ? "ready" : "missing");
    });
    return () => {
      active = false;
    };
  }, [src]);

  if (!src || status === "missing" || failed) {
    return (
      <div
        className={`photo-placeholder photo-placeholder--${variant} ${className}`}
        role="img"
        aria-label={alt || `Photograph to be added: ${basename(src) || "image"}`}
      >
        <span className="photo-placeholder__icon" aria-hidden="true">
          <Icon name={placeholderIcon} size={variant === "hero" ? 34 : 26} strokeWidth={1.5} />
        </span>
        <span className="photo-placeholder__label">{placeholderLabel}</span>
        <span className="photo-placeholder__file">{basename(src) || "Add a photograph"}</span>
      </div>
    );
  }

  if (status !== "ready") {
    return (
      <div
        className={`photo-placeholder photo-placeholder--${variant} photo-placeholder--loading ${className}`}
        role="img"
        aria-label={alt || `Loading photograph: ${basename(src)}`}
      >
        <span className="photo-placeholder__icon" aria-hidden="true">
          <Icon name={placeholderIcon} size={variant === "hero" ? 34 : 26} strokeWidth={1.5} />
        </span>
        <span className="photo-placeholder__label">{placeholderLabel}</span>
        <span className="photo-placeholder__file">{basename(src)}</span>
      </div>
    );
  }

  return (
    <figure className={`photo photo--${variant} ${className}`}>
      <img
        src={src}
        alt={alt || ""}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onError={() => setFailed(true)}
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
