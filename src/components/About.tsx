"use client";
import { useRef, useState } from "react";
import { homepageFaqs } from "@/src/data/faqs";
import { faqUi } from "@/src/data/faqUi";
import type { FaqLocale } from "@/src/types/faq";
import FaqAccordion from "./FaqAccordion";
import styles from "./About.module.css";

// Keep short string lists on one line; preserve indentation for longer lists.
function compactShortLists(json: string) {
  return json.replace(
    /\[\n\s*"(?:[^"\\]|\\.)*"(?:,\n\s*"(?:[^"\\]|\\.)*")*\n\s*\]/g,
    (list) => {
      const items: string[] = JSON.parse(list);
      const compact = `[${items.map((item) => JSON.stringify(item)).join(", ")}]`;
      return items.length <= 4 && compact.length <= 100 ? compact : list;
    }
  );
}

const profile = {
  mbti: "ENFJ",
  nickname: ["JJ", "江江"],
  zodiacSign: "Libra",
  risingSign: "Virgo",
  chineseZodiac: "Goat",
  music: {
    pop: ["Wang Leehom"],
    folk: ["赵雷"],
    rock: ["The Beatles", "Wu Bai"],
    instruments: ["Guitar", "Piano", "Cello", "Violin"],
    instrumental: ["Henri Seroka"],
    classical: ["Mozart"],
  },
  sports: [
    "Running (primary school)",
    "Badminton (middle school)",
    "Volleyball (high school)",
    "Swimming (5 years ago)",
    "Snowboarding (2 years ago)",
    "Road cycling (1 year ago)",
    "Climbing (not much experience, but keen to try)",
  ],
};
const { mbti, nickname, zodiacSign, risingSign, chineseZodiac } = profile;
const preview = { mbti, nickname, zodiacSign, risingSign, chineseZodiac };

function ProfileJson({ full = false }: { full?: boolean }) {
  const json = compactShortLists(JSON.stringify(full ? profile : preview, null, "  "));
  return <pre className={styles.json}>{json.split(/("(?:[^"\\]|\\.)*")/g).map((token, index, tokens) => {
    const isString = token.startsWith('"');
    const isKey = isString && /^\s*:/.test(tokens[index + 1] ?? "");
    return <span key={index} className={isString ? (isKey ? styles.key : styles.value) : undefined}>{token}</span>;
  })}</pre>;
}

export default function About() {
  const [faqLocale, setFaqLocale] = useState<FaqLocale>("en");
  const labels = faqUi[faqLocale];
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const open = (button: HTMLButtonElement) => {
    trigger.current = button;
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <section id="about" className={styles.section} aria-label="About JJ">
      <div className={`faq ${styles.faq}`} lang={faqLocale}>
        <div className={styles.faqHeading}>
          <h2 lang="en">JJ FAQs</h2>
          <div className={styles.languageSwitcher} role="group" aria-label={labels.languageSwitcher}>
            <button type="button" lang="en" aria-pressed={faqLocale === "en"} onClick={() => setFaqLocale("en")}>EN</button>
            <button type="button" lang="zh-Hans" aria-pressed={faqLocale === "zh-Hans"} onClick={() => setFaqLocale("zh-Hans")}>中文</button>
          </div>
        </div>
        <FaqAccordion items={homepageFaqs} locale={faqLocale} />
        <p className={styles.faqIntro} lang="en">Good ideas often start with curiosity and conversation.</p>
        <button className={styles.faqButton} disabled title={labels.noDestination}>{labels.exploreFaqs} <span aria-hidden="true">→</span></button>
      </div>
      <div className={styles.profile}>
        <div className={styles.terminal}>
          <div className={styles.toolbar}>
            <span className={styles.red} aria-hidden="true" />
            <span className={styles.yellow} aria-hidden="true" />
            <button className={styles.green} aria-label="Expand JJ profile" aria-haspopup="dialog" aria-controls="jj-profile-dialog" onClick={(event) => open(event.currentTarget)}>
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M9 2h5v5M14 2 9 7M7 14H2V9m0 5 5-5" /></svg>
            </button>
          </div>
          <ProfileJson />
        </div>
        <button className={styles.expand} aria-haspopup="dialog" aria-controls="jj-profile-dialog" onClick={(event) => open(event.currentTarget)}>▸ ... more about JJ</button>
      </div>
      <dialog id="jj-profile-dialog" ref={dialog} className={styles.dialog} aria-labelledby="jj-profile-title"
        onClose={() => trigger.current?.focus()}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
        <div className={styles.modalContent}>
          <div className={styles.modalToolbar}>
            <h2 id="jj-profile-title">JJ · persona.json</h2>
            <button autoFocus className={styles.close} onClick={close} aria-label="Close JJ profile">×</button>
          </div>
          <ProfileJson full />
        </div>
      </dialog>
    </section>
  );
}
