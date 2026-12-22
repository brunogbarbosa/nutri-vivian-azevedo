import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Emagrecimento sustentável", detail: "Estratégia para emagrecer de forma sustentável, com um plano que respeita a sua rotina em vez de depender de restrição extrema.", Icon: LeafIcon },
  { title: "Hábitos e rotina", detail: "Organização e planejamento para comer bem deixar de ser esforço e passar a fazer parte do dia a dia.", Icon: LeafIcon },
  { title: "Comportamento alimentar", detail: "Atenção ao como você come, não só ao que você come: consistência e relação com a comida entram na estratégia.", Icon: MotionIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Emagreça e<br /><em>permaneça.</em></h2>
          <p className={styles.note} data-reveal>Com a Vivian, emagrecer não é só seguir um plano por algumas semanas: é construir hábitos que você consegue manter na sua vida real.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como funciona <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
