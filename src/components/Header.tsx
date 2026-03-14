"use client";

import { Github, Linkedin, Mail, Phone, Globe, Instagram } from "lucide-react";
import type { Lang, Translations } from "@/lib/content";
import GlitchText from "./GlitchText";
import ScrambledText from './ScrambledText';
import CVDownload from '@/components/CVDownload';
import { experiences, projects, skills, myContacts } from '@/lib/content';

type HeaderProps = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations[Lang];
  sections: readonly string[];
  activeSection: string;
  onJump: (id: string) => void;
};

export default function Header({
  lang,
  setLang,
  t,
  sections,
  activeSection,
  onJump,
}: HeaderProps) {
  return (
    <>
      <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24 relative z-10">
        <div>
          <GlitchText
            speed={1}
            enableShadows={true}
            enableOnHover={true}
            className=''
          >
            Irvin Giovanni Contreras García
          </GlitchText>

          <ScrambledText
            className="scrambled-text-demo mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl"
            radius={100}
            duration={1.2}
            speed={0.5}
            scrambleChars={".:..:.."}
          >
            {t.hero.title}
          </ScrambledText>

          <p className="mt-4 max-w-xs leading-normal">{t.hero.subtitle}</p>

          {/* Desktop nav */}
          <nav className="nav hidden lg:block" aria-label="In-page jump links">
            <ul className="mt-16 w-max">
              {sections.map((section) => (
                <li key={section}>
                  <button
                    onClick={() => onJump(section)}
                    className={`group flex items-center py-3 ${activeSection === section ? "active" : ""}`}
                  >
                    <span
                      className={`nav-indicator mr-4 h-px transition-all ${
                        activeSection === section
                          ? "w-16 bg-amber-200"
                          : "w-8 bg-slate-600 group-hover:w-16 group-hover:bg-amber-200/70"
                      }`}
                    />
                    <span
                      className={`nav-text text-xs font-bold uppercase tracking-widest transition-colors ${
                        activeSection === section
                          ? "text-slate-200"
                          : "text-slate-500 group-hover:text-slate-200"
                      }`}
                    >
                      {t.nav[section as keyof typeof t.nav]}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Social links — 44px touch targets */}
        <div className="mt-8 flex items-center gap-1">
          <a
            href="https://github.com/irvincnt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-11 h-11 rounded-md text-slate-400 hover:text-slate-200 focus-visible:text-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 transition-colors"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://linkedin.com/in/irvincnt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-11 h-11 rounded-md text-slate-400 hover:text-slate-200 focus-visible:text-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="https://instagram.com/irvincnt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-11 h-11 rounded-md text-slate-400 hover:text-slate-200 focus-visible:text-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5" />
          </a>
          <a
            href="mailto:irvincnt93@gmail.com"
            className="inline-flex items-center justify-center w-11 h-11 rounded-md text-slate-400 hover:text-slate-200 focus-visible:text-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 transition-colors"
            aria-label="Email"
          >
            <Mail className="h-5 w-5" />
          </a>
          <a
            href="tel:5612695199"
            className="inline-flex items-center justify-center w-11 h-11 rounded-md text-slate-400 hover:text-slate-200 focus-visible:text-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 transition-colors"
            aria-label="Phone"
          >
            <Phone className="h-5 w-5" />
          </a>
          <button
            onClick={() => setLang(lang === "es" ? "en" : "es")}
            className="inline-flex items-center justify-center h-11 px-3 rounded-md text-slate-400 hover:text-slate-200 focus-visible:text-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 transition-colors gap-1.5"
            aria-label={lang === "es" ? "Switch to English" : "Cambiar a Español"}
          >
            <Globe className="h-4 w-4" />
            <span className="text-xs font-bold uppercase flex gap-0.5">
              <span className={lang === "en" ? "text-amber-200" : "text-slate-500"}>EN</span>
              <span className="text-slate-600">/</span>
              <span className={lang === "es" ? "text-amber-200" : "text-slate-500"}>ES</span>
            </span>
          </button>
          <CVDownload
            lang={lang}
            t={t}
            data={{ experiences: experiences[lang], projects: projects[lang], skills, contacts: myContacts, about: t.about }}
          />
        </div>
      </header>

      {/* Mobile bottom nav */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 lg:hidden border-t border-slate-800 bg-slate-900/95 backdrop-blur-sm"
        aria-label="Mobile navigation"
      >
        <ul className="flex justify-around items-center h-14 px-2">
          {sections.map((section) => (
            <li key={section}>
              <button
                onClick={() => onJump(section)}
                className={`flex flex-col items-center justify-center w-full min-w-[44px] h-12 px-1 rounded-md transition-colors ${
                  activeSection === section
                    ? "text-slate-200"
                    : "text-slate-500 active:text-slate-300"
                }`}
              >
                <span
                  className={`block h-0.5 w-3 rounded-full mb-1.5 transition-all ${
                    activeSection === section
                      ? "bg-amber-200 w-4"
                      : "bg-slate-600"
                  }`}
                />
                <span className="text-[10px] font-bold uppercase tracking-wider leading-none">
                  {t.nav[section as keyof typeof t.nav]}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
