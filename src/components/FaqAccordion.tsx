"use client";

import { useId, useRef, useState } from "react";
import type { Faq } from "@/src/types/faq";
import styles from "./FaqAccordion.module.css";

type ReadingState = {
  id: string;
  mode: "short" | "full";
} | null;

export default function FaqAccordion({ items }: { items: readonly Faq[] }) {
  const [reading, setReading] = useState<ReadingState>(null);
  const prefix = useId();
  const questionButtons = useRef(new Map<string, HTMLButtonElement>());

  return (
    <div className={styles.accordion}>
      {[...items].sort((a, b) => a.order - b.order).map((item) => {
        const isOpen = reading?.id === item.id;
        const mode = isOpen ? reading.mode : "short";
        const questionId = `${prefix}-${item.id}-question`;
        const answerId = `${prefix}-${item.id}-answer`;
        const proseId = `${prefix}-${item.id}-prose`;
        const paragraphs = mode === "full" ? item.fullStory : item.shortAnswer;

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
                onClick={() => setReading((current) =>
                  current?.id === item.id ? null : { id: item.id, mode: "short" }
                )}
              >
                <span>{item.question}</span>
                <span className={styles.symbol} aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>
            </h3>
            <div id={answerId} role="region" aria-labelledby={questionId} hidden={!isOpen} className={styles.panel}>
              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.textAction}
                  aria-controls={proseId}
                  onClick={() => setReading({ id: item.id, mode: mode === "full" ? "short" : "full" })}
                >
                  {mode === "full" ? "Back to short answer" : "Read the full story"}
                  <span aria-hidden="true"> {mode === "full" ? "←" : "→"}</span>
                </button>
              </div>
              <div id={proseId} className={styles.answerText} key={mode}>
                {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>
              {mode === "full" && (
                <div className={styles.footer}>
                  <button type="button" className={styles.textAction} onClick={() => {
                    setReading(null);
                    questionButtons.current.get(item.id)?.focus();
                  }}>
                    Collapse answer <span aria-hidden="true">↑</span>
                  </button>
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
