"use client";

import Link from "next/link";
import { useLanguage } from "./language-provider";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const { language, toggleLanguage } = useLanguage();
  const en = language === "en";

  return (
    <>
      <a className="skip-link" href="#conteudo">{en ? "Skip to content" : "Pular para o conteúdo"}</a>
      <div className="site-shell">
        <header className="site-header container">
          <Link className="brand" href="/" aria-label={en ? "Dev Hideout, home" : "Dev Hideout, início"}>DEV HIDEOUT<span className="brand-star">✳</span></Link>
          <div className="header-controls">
            <nav aria-label={en ? "Main navigation" : "Navegação principal"}>
              <Link href="/#missoes">{en ? "Projects" : "Projetos"}</Link>
              <Link href="/#sobre">{en ? "About" : "Sobre"}</Link>
              <Link href="/#contato">{en ? "Contact" : "Contato"}</Link>
            </nav>
            <button className="language-toggle" type="button" onClick={toggleLanguage} aria-label={en ? "Mudar para português" : "Switch to English"} aria-pressed={en}>
              <span className={en ? "" : "selected"}>PT</span><span aria-hidden="true">/</span><span className={en ? "selected" : ""}>EN</span>
            </button>
          </div>
        </header>
        {children}
        <footer className="site-footer container">
          <span>DEV HIDEOUT <span aria-hidden="true">✳</span> FORTALEZA, CE</span>
          <span>{en ? "Made by Diego Sampaio" : "Feito por Diego Sampaio"}</span>
        </footer>
      </div>
    </>
  );
}
