"use client";

import Link from "next/link";
import { useEffect } from "react";
import type { Mission } from "@/lib/missions";
import { useLanguage } from "@/app/language-provider";

export function MissionView({ mission }: { mission: Mission }) {
  const { language } = useLanguage();
  const en = language === "en";
  const content = en ? mission.en : mission;

  useEffect(() => {
    const desiredTitle = `${content.title} | Dev Hideout`;
    const applyTitle = () => {
      if (document.title !== desiredTitle) document.title = desiredTitle;
    };
    const observer = new MutationObserver(applyTitle);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    applyTitle();
    return () => observer.disconnect();
  }, [content.title]);

  return (
    <main id="conteudo" className="case-page container">
      <Link className="back-link" href="/#missoes">{en ? "Back to missions" : "Voltar às missões"}</Link>
      <section className="case-hero" aria-labelledby="case-title">
        <div className="case-kicker"><span>{en ? "MISSION" : "MISSÃO"} {mission.number}</span><span>{content.category}</span></div>
        <h1 id="case-title">{content.title}<span className="accent">.</span></h1>
        <p className="case-lead">{content.summary}</p>
        <span className="case-status">{content.status}</span>
      </section>
      <div className="case-content">
        <section aria-labelledby="overview-title"><p className="eyebrow">{en ? "OVERVIEW" : "VISÃO GERAL"}</p><h2 id="overview-title">{en ? "The project" : "O projeto"}</h2><p>{content.detail}</p></section>
        <section aria-labelledby="confirmed-title"><p className="eyebrow">{en ? "WHAT IS DOCUMENTED" : "O QUE FOI CONFIRMADO"}</p><h2 id="confirmed-title">{en ? "In the repository" : "No repositório"}</h2><ul className="fact-list">{content.confirmed.map((fact) => <li key={fact}>{fact}</li>)}</ul></section>
        <aside className="case-sidebar">
          {mission.demoUrl && (
            <section aria-labelledby="demo-title">
              <h2 id="demo-title">{en ? "Live demo" : "Demonstração"}</h2>
              <div className="repository-links">
                <a href={mission.demoUrl} target="_blank" rel="noopener noreferrer">
                  {en ? "View live demo" : "Ver demonstração"}<span aria-hidden="true">↗</span>
                </a>
              </div>
            </section>
          )}
          <section aria-labelledby="stack-title"><h2 id="stack-title">{en ? "Technologies" : "Tecnologias"}</h2><ul className="tag-list">{mission.stack.map((item) => <li key={item}>{item}</li>)}</ul></section><section aria-labelledby="links-title"><h2 id="links-title">{en ? "Source code" : "Código fonte"}</h2><div className="repository-links">{mission.repositories.map((repo, index) => <a href={repo.href} target="_blank" rel="noopener noreferrer" key={repo.href}>{en ? mission.en.repositoryLabels[index] : repo.label}<span aria-hidden="true">↗</span></a>)}</div></section></aside>
      </div>
      <div className="case-next"><p>{en ? "END OF MISSION" : "FIM DA MISSÃO"} {mission.number}</p><Link href="/#missoes">{en ? "Explore other missions" : "Explorar outras missões"}</Link></div>
    </main>
  );
}
