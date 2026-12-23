"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/language";
import type { CertificationCategory } from "@/lib/content";

const VISIBLE_ITEMS = 6;

export function CertCategory({ category }: { category: CertificationCategory }) {
  const { lang, t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const total = category.items.length;
  const items = expanded ? category.items : category.items.slice(0, VISIBLE_ITEMS);
  const hidden = total - VISIBLE_ITEMS;

  return (
    <section className="fiche cert-category" data-reveal>
      <header className="cert-cat-head">
        <p className="fiche-tab">
          {category.emoji} {category.title[lang]}
        </p>
        <span className="dossier-count">{String(total).padStart(2, "0")}</span>
      </header>

      <ul className="cert-list">
        {items.map((item) => (
          <li className="cert-item" key={item.name.fr}>
            <span className="cert-date">{item.date[lang]}</span>
            <div className="cert-body">
              <div className="cert-title-row">
                <strong className="cert-name">{item.name[lang]}</strong>
                <span className="cert-provider">{item.provider}</span>
              </div>
              {item.inPreparation && (
                <p className="cert-prep">
                  <span className="cert-prep-badge">{t.inPreparation}</span>
                  {item.note?.[lang] && (
                    <span className="cert-prep-note">{item.note[lang]}</span>
                  )}
                </p>
              )}
              <p className="cert-skills">{item.skills[lang]}</p>
            </div>
          </li>
        ))}
      </ul>

      {(total > VISIBLE_ITEMS || expanded) && (
        <button
          type="button"
          className="cert-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? t.showLess : t.showAll(hidden)}
        </button>
      )}
    </section>
  );
}
