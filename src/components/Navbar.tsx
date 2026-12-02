"use client";

import { useEffect, useRef, useState } from "react";
import { socialLinks } from "@/src/data/socialLinks";
import BrandIcon from "./BrandIcon";
import styles from "./Navbar.module.css";

const items = [
  { number: "01", label: "OVERVIEW", href: "#home", selector: "#home" },
  { number: "02", label: "PERSONA.JSON", href: "#about", selector: "#about" },
  { number: "03", label: "CHAPTERS", href: "#chapters", selector: "#chapters" },
  // FAQ has no independent anchor; keep the existing About link as fallback.
  { number: "04", label: "FAQS", href: "#about", selector: "#about .faq" },
];

export default function Navbar() {
  const [active, setActive] = useState("01");
  const header = useRef<HTMLElement>(null);
  const preferred = useRef("01");

  useEffect(() => {
    const update = () => {
      const marker = window.innerHeight * 0.35;
      const sections = items.filter((item) => item.number !== "04").map((item) => ({
        item,
        rect: document.querySelector(item.selector)?.getBoundingClientRect(),
      }));
      const current = sections.filter(({ rect }) => rect && rect.top <= marker && rect.bottom > marker).at(-1);
      if (current) setActive(current.item.number === "02" && preferred.current === "04" ? "04" : current.item.number);
    };
    const close = (event: PointerEvent | KeyboardEvent) => {
      if ((event instanceof KeyboardEvent && event.key === "Escape") ||
          (event instanceof PointerEvent && !header.current?.contains(event.target as Node))) {
        header.current?.querySelectorAll("details[open]").forEach((menu) => {
          menu.removeAttribute("open");
          if (event instanceof KeyboardEvent) (menu.querySelector("summary") as HTMLElement)?.focus();
        });
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  const links = items.map((item) => (
    <a key={item.number} href={item.href} aria-current={active === item.number ? "location" : undefined}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const target = document.querySelector(item.selector);
        if (!target) return;
        event.preventDefault();
        history.pushState(null, "", item.href);
        header.current?.querySelectorAll("details").forEach((menu) => { menu.open = false; });
        target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
        preferred.current = item.number;
        setActive(item.number);
      }}>
      <span className={styles.number}>{item.number}</span> {item.label}
    </a>
  ));

  return (
    <header ref={header} className={styles.header}>
      <div className={styles.brand}>
        <a className={styles.logo} href="#home" aria-label="JJ home">JJ</a>
        <span className={styles.tagline}>Build · Learn · Enjoy</span>
      </div>
      <nav className={styles.desktop} aria-label="Main navigation">{links}</nav>
      <details name="header-menu" className={styles.mobile}>
        <summary>MENU <span aria-hidden="true">↓</span></summary>
        <nav className={styles.menu} aria-label="Mobile navigation">{links}</nav>
      </details>
      <details name="header-menu" className={styles.connect}>
        <summary>CONNECT <span aria-hidden="true">→</span></summary>
        <div className={styles.menu}>
          {socialLinks.map((link) => (
            <a className={styles.socialLink} key={link.id} href={link.url} target="_blank" rel="noreferrer">
              <BrandIcon name={link.id} />
              <span>{link.name}</span>
            </a>
          ))}
          <a className={styles.socialLink} href="mailto:jj@ccdd.photo">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 6 9 7 9-7" />
            </svg>
            <span>Email</span>
          </a>
        </div>
      </details>
    </header>
  );
}
