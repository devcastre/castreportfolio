"use client";

import { navLinks } from "@/config/navlinks/navlinks";
import { useEffect, useState } from "react";



export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isOpen, setIsOpen] = useState(false);


  useEffect(() => {
    const sections = document.querySelectorAll("[data-section]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);


  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onChange);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-(--bg-color) text-(--text-color) ">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="text-2xl font-bold transition-colors duration-300 hover:text-(--secondary-color)"
        >
          Castre
        </a>


        <div className="hidden items-center gap-16 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={activeSection === link.id ? "location" : undefined}
              className={`text-base font-medium transition-colors duration-300 ${
                activeSection === link.id
                  ? "text-(--secondary-color)"
                  : "text-(--text-color) hover:text-(--secondary-color) hover:scale-120"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>


        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="relative flex h-10 w-10 items-center justify-center rounded-md transition-colors md:hidden hover:text-(--secondary-color)"
        >
          <span
            className={`absolute h-0.5 w-6 bg-current transition-all duration-300 ${
              isOpen ? "rotate-45" : "-translate-y-2"
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 bg-current transition-all duration-300 ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 bg-current transition-all duration-300 ${
              isOpen ? "-rotate-45" : "translate-y-2"
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`grid transition-all duration-300 ease-in-out md:hidden ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-1 px-6 py-4 items-center">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setIsOpen(false)}
                aria-current={activeSection === link.id ? "location" : undefined}
                className={`rounded-md px-3 py-3 text-base font-medium transition-colors duration-300 ${
                  activeSection === link.id
                    ? "text-(--secondary-color)"
                    : "text-(--text-color) hover:text-(--secondary-color) hover:scale-120"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}