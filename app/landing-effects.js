"use client";

import { useEffect } from "react";

export default function LandingEffects() {
  useEffect(() => {
    const topbar = document.querySelector(".topbar");
    const navToggle = document.querySelector(".nav-toggle");
    const navPanel = document.querySelector(".nav-panel");
    const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
    const brandTag = document.querySelector("[data-nav-current]");
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    const updateScrollState = () => {
      topbar?.classList.toggle("is-scrolled", window.scrollY > 12);
    };

    const setMenuState = (isOpen) => {
      if (!navToggle || !navPanel) return;
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navPanel.classList.toggle("is-open", isOpen);
      document.body.classList.toggle("menu-open", isOpen);
    };

    const handleToggle = () => {
      const isOpen = navToggle?.getAttribute("aria-expanded") === "true";
      setMenuState(!isOpen);
    };

    const handleResize = () => {
      if (window.innerWidth > 640) setMenuState(false);
    };

    const setActive = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
      });
      if (brandTag) {
        brandTag.textContent = `· ${id.toUpperCase()}`;
      }
    };

    navToggle?.addEventListener("click", handleToggle);
    navPanel?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", handleResize);
    updateScrollState();

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));

    return () => {
      navToggle?.removeEventListener("click", handleToggle);
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", handleResize);
      spy.disconnect();
    };
  }, []);

  return null;
}
