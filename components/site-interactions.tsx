"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Monogram } from "./icons";
import { site, bookingLink } from "@/lib/site";

type NavigationLink = {
  href: string;
  label: string;
  sectionNumber?: string;
  mobileOnly?: boolean;
};

const links: NavigationLink[] = [
  { href: "#inicio", label: "Início" },
  { href: "#filosofia", label: "A essência", sectionNumber: "01" },
  { href: "#como-funciona", label: "Como funciona", sectionNumber: "02" },
  { href: "#vivian", label: "Sobre", sectionNumber: "03" },
  { href: "#primeiro-passo", label: "Consulta", sectionNumber: "04", mobileOnly: true },
  { href: "#antes-de-comecar", label: "Dúvidas frequentes", sectionNumber: "05", mobileOnly: true },
  { href: "#contato", label: "Contato" },
];

const desktopLinks = links.filter(link => !link.mobileOnly);

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#inicio");
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 30);
      const hero = document.getElementById("inicio");
      document.body.classList.toggle(
        "hero-in-view",
        Boolean(hero && hero.getBoundingClientRect().bottom > 0),
      );
      let current = "#inicio";
      const scrollPadding = parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      ) || 0;
      links.forEach(link => {
        const section = document.querySelector(link.href);
        if (!section) return;
        const scrollMargin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
        const activationLine = Math.max(window.innerHeight * .35, scrollPadding + scrollMargin + 2);
        if (section.getBoundingClientRect().top <= activationLine) current = link.href;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.body.classList.remove("hero-in-view");
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key === "Tab") {
        const focusable = Array.from(
          document.querySelectorAll<HTMLElement>(
            ".site-header a, .site-header button",
          ),
        ).filter((element) => element.offsetParent !== null);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1100) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  function navigateFromMenu(href: string) {
    setOpen(false);
    requestAnimationFrame(() => document.querySelector<HTMLElement>(href)?.focus({ preventScroll: true }));
  }

  return (
    <header
      className={`site-header hero-header${scrolled ? " is-scrolled" : ""}${open ? " menu-is-open" : ""}`}
    >
      <a
        className="brand"
        href="#inicio"
        onClick={() => { if (open) navigateFromMenu("#inicio"); }}
      >
        <Monogram />
        <span>
          <strong>{site.name}</strong>{" "}
          <small>{site.profession}</small>
        </span>
      </a>
      <nav className="desktop-nav" aria-label="Navegação principal">
        {desktopLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            aria-current={link.href === active ? "location" : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <a
        className="header-cta"
        href={bookingLink()}
        target="_blank"
        rel="noopener noreferrer"
      >
        Agendar consulta <ArrowUpRight />
      </a>
      <button
        className="menu-toggle"
        ref={toggleRef}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
      <nav
        id="mobile-navigation"
        className="mobile-nav"
        aria-label="Navegação mobile"
        hidden={!open}
      >
        {links.map((link) => (
          <a key={link.href} href={link.href} aria-current={link.href === active ? "location" : undefined} onClick={() => navigateFromMenu(link.href)}>
            <small aria-hidden="true">{link.sectionNumber ?? ""}</small>
            <span>{link.label}</span>
            <ArrowUpRight />
          </a>
        ))}
        <a
          className="mobile-contact"
          href={bookingLink()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            setOpen(false);
            toggleRef.current?.focus();
          }}
        >
          Agendar consulta <ArrowUpRight />
        </a>
      </nav>
    </header>
  );
}
