"use client";

import { useEffect, useRef, useState } from "react";
import { contact } from "@/lib/content";
import { useLanguage } from "@/lib/language";

export function ContactCard() {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  const message = encodeURIComponent(contact.message[lang]);
  const emailHref = `mailto:${contact.email}?subject=${encodeURIComponent(
    t.contactSubject
  )}&body=${message}`;
  const whatsappHref = `https://wa.me/${contact.whatsappNumber}?text=${message}`;

  return (
    <div className="contact-wrap" ref={wrapRef}>
      <button
        type="button"
        className="btn-contact"
        aria-expanded={open}
        aria-controls="contact-card"
        onClick={() => setOpen((value) => !value)}
      >
        {t.contactCta}
      </button>

      {open && (
        <div className="contact-card" id="contact-card" role="dialog" aria-label={t.contactTitle}>
          <div className="contact-card-head">
            <p className="fiche-tab">{t.contactTitle}</p>
            <button
              type="button"
              className="contact-close"
              aria-label={t.contactClose}
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>

          <ul className="contact-links">
            <li>
              <a
                ref={firstLinkRef}
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.linkedIn} ↗
              </a>
            </li>
            <li>
              <a href={contact.github} target="_blank" rel="noopener noreferrer">
                {t.github} ↗
              </a>
            </li>
            <li>
              <a href={emailHref}>{t.email} ↗</a>
            </li>
            <li>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                {t.whatsapp} ↗
              </a>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
