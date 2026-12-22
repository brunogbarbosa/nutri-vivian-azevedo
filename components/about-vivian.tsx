import Image from "next/image";
import { ArrowUpRight } from "./icons";
import { site } from "@/lib/site";
import styles from "./about-vivian.module.css";

function BotanicalDrawing() {
  return (
    <svg className={styles.botanical} viewBox="0 0 200 340" fill="none" aria-hidden="true" focusable="false" data-ambient="botanical" data-drift="10">
      <g stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round">
        <path d="M135 337c-1-89-13-145-40-201-15-32-23-68-23-113m62 270C88 237 49 224 25 185c48 15 87 52 109 108Zm-6-47c13-47 42-74 61-94-6 43-29 77-61 94Zm-12-46C71 171 37 140 15 102c53 18 85 51 101 98Zm-9-27c5-49 24-80 54-110-2 48-21 83-54 110Zm-17-51C65 98 60 59 72 23c28 37 32 65 18 99ZM133 300c6-45 30-64 47-91-1 40-17 70-47 91ZM118 254C78 247 48 230 36 211c34 5 64 22 82 43Z" pathLength="1" data-draw data-delay="200" />
        <path d="m29 189 101 98m-2-45 56-80M23 108l90 88m-4-28 46-93m-26 218 47-74m-61 32-72-35M74 32l15 86" strokeWidth=".65" pathLength="1" data-draw data-delay="400" />
      </g>
    </svg>
  );
}

function PortraitComposition() {
  return (
    <div className={styles.visual} data-reveal="portrait">
      <svg className={styles.curves} viewBox="0 0 880 720" preserveAspectRatio="none" fill="none" aria-hidden="true" focusable="false">
        <path d="M204 195C91 227-13 331 9 472c18 117 132 172 265 194M419 21C621-5 796 25 857 181c32 186-6 367-107 476" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" pathLength="1" data-draw data-delay="160" />
      </svg>
      <span className={styles.wash} aria-hidden="true" />
      <div className={styles.frame}>
        <Image
          className={styles.portrait}
          src="/images/vivian-sobre.jpg"
          alt="Retrato de Vivian Azevedo em ensaio fotográfico, de blusa vinho, com folhagem ao fundo"
          width={1408}
          height={1760}
          sizes="(max-width: 700px) 66vw, (max-width: 1100px) 53vw, 34vw"
        />
      </div>
      <BotanicalDrawing />
      <span className={styles.dotOne} aria-hidden="true" />
      <span className={styles.dotTwo} aria-hidden="true" />
      <div className={styles.nameplate} aria-hidden="true" data-reveal="up" data-delay="300">
        <span>{site.name}</span>
        <small>NUTRICIONISTA</small>
      </div>
    </div>
  );
}

export function AboutVivian() {
  return (
    <section className={styles.section} id="vivian" tabIndex={-1} aria-labelledby="about-heading">
      <div className={styles.copy}>
        <p className={styles.identifier} data-reveal="up">03 / SOBRE VIVIAN</p>
        <h2 className={styles.heading} id="about-heading">
          <span data-reveal="line" data-delay="80">Vivian</span>{" "}
          <em data-reveal="line" data-delay="160">Azevedo</em>
        </h2>
        <p className={styles.name} data-reveal="up" data-delay="200">{site.profession} · Salvador (BA) & online</p>
        <div className={styles.description} data-reveal="up" data-delay="260">
          <p>
            Nutricionista em Salvador, com consultas presenciais e online, voltadas ao emagrecimento sustentável.
          </p>
          <p>
            O trabalho da Vivian une estratégia alimentar, hábitos e comportamento: é a proposta do Programa Emagreça e Permaneça, pensado para o resultado caber na rotina — e permanecer nela.
          </p>
        </div>
        <a className={styles.cta} href={site.instagram} target="_blank" rel="noopener noreferrer" data-reveal="up" data-delay="320">
          <span className={styles.ctaIcon} aria-hidden="true"><ArrowUpRight /></span>
          <span className={styles.ctaLabel}>ACOMPANHE NO INSTAGRAM</span>
        </a>
      </div>
      <PortraitComposition />
    </section>
  );
}
