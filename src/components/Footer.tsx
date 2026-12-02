import { socialLinks } from "@/src/data/socialLinks";
import BrandIcon from "./BrandIcon";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <a className={styles.logo} href="#home">JJC</a>
          <span className={styles.tagline}>Build · Learn · Enjoy</span>
        </div>
        <em className={styles.motto}>Same curiosity, different chapters.</em>
        <div className={styles.socials}>
          {socialLinks.map((link) => (
            <a className={styles.socialLink} key={link.id} href={link.url}
              aria-label={link.name} target="_blank" rel="noopener noreferrer">
              <BrandIcon name={link.id} />
              <span className={styles.tooltip} aria-hidden="true">{link.name}</span>
            </a>
          ))}
        </div>
      </div>
      <div className={styles.bottom}>
        <p className={styles.copyright}>© 2026 JJC. ALL RIGHTS RESERVED.</p>
        <nav className={styles.navigation} aria-label="Footer navigation">
          <a href="#about">ABOUT</a>
          <a href="#chapters">STORIES</a>
        </nav>
      </div>
    </footer>
  );
}
