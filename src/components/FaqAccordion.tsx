"use client";

import { useId, useRef, useState } from "react";
import type { Faq, FaqLocale } from "@/src/types/faq";
import { faqUi } from "@/src/data/faqUi";
import styles from "./FaqAccordion.module.css";

type ReadingMode = "collapsed" | "short" | "full";

export default function FaqAccordion({ items, locale }: { items: readonly Faq[]; locale: FaqLocale }) {
  const [reading, setReading] = useState<Record<string, ReadingMode>>({});
  const labels = faqUi[locale];
  const prefix = useId();
  const questionButtons = useRef(new Map<string, HTMLButtonElement>());

  return (
    <div className={styles.accordion} lang={locale}>
      {items.map((item) => {
        const mode = reading[item.id] ?? "collapsed";
        const isOpen = mode !== "collapsed";
        const content = item.translations[locale];
        const questionId = `${prefix}-${item.id}-question`;
        const answerId = `${prefix}-${item.id}-answer`;
        const proseId = `${prefix}-${item.id}-prose`;
        const paragraphs = mode === "full" ? content.fullStory : content.shortAnswer;

        return (
          <article className={styles.item} key={item.id}>
            <h3 className={styles.question}>
              <button
                type="button"
                className={styles.trigger}
                id={questionId}
                ref={(button) => {
                  if (button) questionButtons.current.set(item.id, button);
                  else questionButtons.current.delete(item.id);
                }}
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setReading((current) => ({
                  ...current,
                  [item.id]: (current[item.id] ?? "collapsed") === "collapsed" ? "short" : "collapsed",
                }))}
              >
                <span>{content.question}</span>
                <span className={styles.symbol} aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>
            </h3>
            <div id={answerId} role="region" aria-labelledby={questionId} hidden={!isOpen} className={styles.panel}>
              {isOpen && (
                <>
                  <div className={styles.actions}>
                    <button
                      type="button"
                      className={styles.textAction}
                      aria-controls={proseId}
                      onClick={() => setReading((current) => ({
                        ...current,
                        [item.id]: current[item.id] === "full" ? "short" : "full",
                      }))}
                    >
                      {mode === "full" ? labels.backToShortAnswer : labels.readFullStory}
                      <span aria-hidden="true"> {mode === "full" ? "←" : "→"}</span>
                    </button>
                  </div>
                  <div id={proseId} className={styles.answerText} key={`${locale}-${mode}`}>
                    {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                  </div>
                  {mode === "full" && (
                    <div className={styles.footer}>
                      <button type="button" className={styles.textAction} onClick={() => {
                        setReading((current) => ({ ...current, [item.id]: "collapsed" }));
                        questionButtons.current.get(item.id)?.focus();
                      }}>
                        {labels.collapseAnswer} <span aria-hidden="true">↑</span>
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
