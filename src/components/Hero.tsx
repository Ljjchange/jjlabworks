import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.art} role="img" aria-label="Colorful impressionist window overlooking boats" />
      <div className={styles.copy}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>A PERSONAL SPACE</p>
          <h1 id="hero-title" className={styles.title}>A More Curious Life</h1>
          {/* 在 Hero.tsx 中替换原有的 <svg> */}
          <svg className={styles.underline} viewBox="0 0 600 20" preserveAspectRatio="none" aria-hidden="true">
            {/* 主笔触：粗一点、实一点 */}
            <path d="M3 12C144 2 340 2 595 10" strokeWidth="2" strokeOpacity="0.85" />
            {/* 副笔触（飞白感）：细一点、淡一点 */}
            <path d="M210 19C220 10 420 9 580 16" strokeWidth="5" strokeOpacity="0.45" />
          </svg>
          <div className={styles.introduction}>
            <p className={styles.description}>Exploring technology, products,<br />and a meaningful way of working.</p>
            <p className={styles.note}>since 2026 /<br />the journey</p>
          </div>
          <a className={styles.button} href="#about">Get to know me →</a>
        </div>
      </div>
    </section>
  );
}
