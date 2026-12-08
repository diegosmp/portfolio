"use client";

import Image from "next/image";
import Link from "next/link";
import { missions } from "@/lib/missions";
import { useLanguage } from "./language-provider";
import { Analytics } from "@vercel/analytics/next"

const copy = {
  pt: {
    eyebrow: "PORTFÓLIO / FORTALEZA, CE",
    role: "Desenvolvedor Full Stack Pleno",
    focus: "Foco em back-end. Construo experiências completas, da interface às regras de negócio.",
    viewProjects: "Ver projetos",
    aboutMe: "Sobre mim",
    resume: "Currículo em PDF",
    resumeFile: "Curriculo_Diego_Sampaio_Jump.pdf",
    download: "Baixar currículo",
    roomAlt: "Ilustração de um quarto de desenvolvedor com mesa iluminada por luz âmbar e janela para a orla de Fortaleza em tons de coral e magenta",
    availableMissions: (String(missions.length).padStart(2, "0") + " MISSÕES DISPONÍVEIS"),
    selectMission: "SELECIONE UMA MISSÃO",
    missions: "Missões",
    missionsIntro: "Projetos para explorar como eu trabalho, do back-end à interface.",
    explore: "EXPLORAR",
    behindHideout: "O DEV POR TRÁS DO HIDEOUT",
    greeting: "Prazer,",
    aboutOne: "Sou desenvolvedor Full Stack Pleno em Fortaleza, com foco em back-end. Este espaço reúne projetos públicos e o que é possível conferir em seus repositórios.",
    aboutTwo: "Gosto de transformar regras de negócio em produtos claros para quem usa e sustentáveis para quem desenvolve.",
    nextConversation: "PRÓXIMA CONVERSA",
    buildTogetherOne: "Vamos construir",
    buildTogetherTwo: "algo juntos?"
  },
  en: {
    eyebrow: "PORTFOLIO / FORTALEZA, BRAZIL",
    role: "Mid-level Full Stack Developer",
    focus: "Focused on back-end development. I build complete experiences, from the interface to business rules.",
    viewProjects: "View projects",
    aboutMe: "About me",
    resume: "Resume PDF",
    resumeFile: "Curriculo_Diego_Sampaio_Jump.pdf",
    download: "Download resume",
    roomAlt: "Illustration of a developer's room with an amber-lit desk and a window overlooking Fortaleza's coast in coral and magenta tones",
    availableMissions: (String(missions.length).padStart(2, "0") + " MISSIONS AVAILABLE"),
    selectMission: "SELECT A MISSION",
    missions: "Missions",
    missionsIntro: "Explore how I work, from the back end to the interface.",
    explore: "EXPLORE",
    behindHideout: "THE DEV BEHIND THE HIDEOUT",
    greeting: "Hi, I'm",
    aboutOne: "I'm a mid-level Full Stack Developer based in Fortaleza, with a focus on back-end development. This space brings together public projects and what can be verified in their repositories.",
    aboutTwo: "I enjoy turning business rules into products that are clear to use and sustainable to develop.",
    nextConversation: "LET'S TALK",
    buildTogetherOne: "Let's build",
    buildTogetherTwo: "something together?"
  }
};

export default function Home() {
  const { language } = useLanguage();
  const t = copy[language];
  return (
    <main id="conteudo">
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="pulse" aria-hidden="true" /> {t.eyebrow}</p>
          <h1 id="hero-title">Diêgo <em>Sampaio.</em></h1>
          <p className="hero-role">{t.role}</p>
          <p className="hero-focus">{t.focus}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#missoes">{t.viewProjects}</a>
            <a className="button button-outline" href="#sobre">{t.aboutMe}</a>
          </div>
          <p className="resume-note">{t.resume} <strong><a href={`/${t.resumeFile}`} download={t.resumeFile}>{t.download}</a></strong></p>
        </div>
        <div className="hero-art">
          <Image src="/hideout-room.png" alt={t.roomAlt} width={1536} height={1024} priority sizes="(max-width: 800px) 100vw, 58vw" />
          <div className="art-caption" aria-hidden="true"><span>THE HIDEOUT</span><span>{t.availableMissions}</span></div>
        </div>
      </section>

      <section className="missions-section container" id="missoes" aria-labelledby="missions-title">
        <div className="section-heading"><div><p className="eyebrow">{t.selectMission}</p><h2 id="missions-title">{t.missions}<span className="accent">.</span></h2></div><p>{t.missionsIntro}</p></div>
        <div className="mission-grid">
          {missions.map((mission) => {
            const content = language === "en" ? mission.en : mission;
            return (
            <article className="mission-card" key={mission.slug}>
              <div className="card-top"><span className="card-number">{mission.number}</span><span className="card-category">{content.category}</span></div>
              <div><h3><Link href={`/missoes/${mission.slug}`}>{content.title}</Link></h3><p>{content.summary}</p></div>
              <div className="card-bottom"><span>{content.status}</span><span className="card-link" aria-hidden="true">{t.explore}</span></div>
            </article>
          );})}
        </div>
      </section>

      <section className="about-section container" id="sobre" aria-labelledby="about-title">
        <div><p className="eyebrow">{t.behindHideout}</p><h2 id="about-title">{t.greeting} <em>Diego.</em></h2></div>
        <div className="about-copy"><p>{t.aboutOne}</p><p>{t.aboutTwo}</p></div>
      </section>

      <section className="contact-section container" id="contato" aria-labelledby="contact-title">
        <div><p className="eyebrow">{t.nextConversation}</p><h2 id="contact-title">{t.buildTogetherOne}<br/><em>{t.buildTogetherTwo}</em></h2></div>
        <div className="contact-links"><a href="https://github.com/diegosmp" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a><a href="https://www.linkedin.com/in/diegosmp/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></div>
      </section>
      <Analytics/>
    </main>
  );
}
