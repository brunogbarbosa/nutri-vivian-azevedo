import { ArrowUpRight } from "@/components/icons";
import { bookingLink } from "@/lib/site";
import { FAQAccordion } from "./faq-accordion";
import styles from "./faq-section.module.css";

function BotanicalDetail({ side }: { side: "left" | "right" }) {
  return (
    <div className={`${styles.botanical} ${styles[side]}`} aria-hidden="true">
      <svg className={styles.branchComposition} viewBox="0 0 220 650" fill="none" focusable="false">
        <path
          className={styles.wash}
          d="M-26 105C86 151 179 281 144 426C118 526 33 572-26 595Z"
        />
        <path
          className={styles.orbit}
          d="M-48 8C88 63 191 199 185 342C180 478 92 584-38 643"
          pathLength="1"
          data-draw
        />
        <circle className={styles.dot} cx="146" cy="176" r="5.5" />
        <g className={styles.branch} data-ambient="botanical">
          <path
            d="M-14 542C49 473 97 377 92 191M53 438C28 409 8 381-3 346M77 367C107 343 131 314 146 285M88 290C71 257 64 217 69 179M38 467C75 458 105 441 127 420"
            pathLength="1"
            data-draw
          />
          <path
            d="M92 247C60 214 59 161 82 105C81 159 112 201 92 247ZM87 321C105 268 132 246 166 213C153 261 129 303 87 321ZM76 377C34 357 16 323 1 284C43 313 71 339 76 377ZM54 433C97 397 133 386 169 378C134 416 99 439 54 433ZM30 481C0 465-15 438-24 405C7 429 26 449 30 481Z"
            pathLength="1"
            data-draw
          />
          <path
            d="M92 247L82 105M87 321L166 213M76 377L1 284M54 433L169 378M30 481L-24 405"
            pathLength="1"
            data-draw
          />
        </g>
      </svg>
      {side === "left" && (
        <svg className={styles.mobileTail} viewBox="0 0 240 260" fill="none" focusable="false">
          <path
            className={styles.orbit}
            d="M-10 5C20 87 114 89 170 134C198 157 222 205 227 267"
            pathLength="1"
            data-draw
          />
          <circle className={styles.dot} cx="191" cy="156" r="4.5" />
          <g className={styles.branch} data-ambient="botanical">
            <path
              d="M12 270C22 224 49 194 60 152C68 120 64 76 58 42M35 229C64 200 83 176 119 165M23 247C3 229-9 210-16 183"
              pathLength="1"
              data-draw
            />
            <path
              d="M62 158C31 132 33 89 58 42C57 94 79 122 62 158ZM35 229C56 190 83 174 119 165C99 204 71 228 35 229ZM23 247C-8 242-22 217-16 183C-3 208 17 221 23 247Z"
              pathLength="1"
              data-draw
            />
          </g>
        </svg>
      )}
    </div>
  );
}

export function FAQSection() {
  return (
    <section className={styles.section} id="antes-de-comecar" tabIndex={-1} aria-labelledby="faq-heading">
      <BotanicalDetail side="left" />
      <BotanicalDetail side="right" />

      <div className={styles.intro} data-reveal>
        <p className={styles.identifier}>05 / FAQ</p>
        <h2 className={styles.heading} id="faq-heading">
          <span>Perguntas</span>
          <span><em>frequentes</em></span>
        </h2>
        <p className={styles.description}>
          Se tiver outra dúvida, fale com a Vivian pelo link de agendamento.
        </p>
        <a
          className={styles.cta}
          href={bookingLink()}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className={styles.ctaLabel}>FALE COM A VIVIAN</span>
          <span className={styles.ctaArrow}><ArrowUpRight /></span>
        </a>
      </div>

      <FAQAccordion />
    </section>
  );
}
