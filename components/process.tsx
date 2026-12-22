import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import { bookingLink } from "@/lib/site";
import styles from "./process.module.css";

const steps = [
  { number: "01", title: "Primeiro contato", description: "Você acessa o link de agendamento desta página e conta o seu momento e o que busca com o atendimento." },
  { number: "02", title: "Entender a sua rotina", description: "Rotina, hábitos e o seu momento entram na conversa: a estratégia é desenhada para a sua vida real, sem mudar tudo de uma vez." },
  { number: "03", title: "Estratégia personalizada", description: "Consulta ou o Programa Emagreça e Permaneça, com acompanhamento ao longo do caminho — em Salvador ou online." },
];

export function Process() {
  return (
    <section className={styles.section} id="como-funciona" tabIndex={-1} aria-labelledby="process-heading">
      <div className="section-kicker" data-reveal><span>02 / COMO FUNCIONA</span></div>
      <div className={styles.introduction}>
        <h2 id="process-heading" data-reveal>Como funciona<br /><em>o atendimento</em></h2>
        <p data-reveal>Atendimento presencial em Salvador e online, voltado ao emagrecimento sustentável.</p>
      </div>
      <ol className={styles.steps} aria-label="Etapas do atendimento">
        {steps.map((step,index)=>(
          <li key={step.number} className={styles.step} data-reveal="up" data-delay={index*120}>
            <div className={styles.stepTop}><span className={styles.number}>{step.number}</span><span className={styles.line} /><span className={styles.point} /></div>
            <h3>{step.title}</h3><p>{step.description}</p>
            <span className={styles.icon} aria-hidden="true">{index===1?<MotionIcon />:<LeafIcon />}</span>
          </li>
        ))}
      </ol>
      <a className="text-link" href={bookingLink()} target="_blank" rel="noopener noreferrer" data-reveal>Agendar consulta <ArrowUpRight /></a>
    </section>
  );
}
