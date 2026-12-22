import { LeafIcon } from "./icons";

function ValuesGroup() {
  return (
    <div className="values-group">
      <span>EMAGRECIMENTO SUSTENTÁVEL</span><LeafIcon />
      <span>HÁBITOS REAIS</span><LeafIcon />
      <span>COMPORTAMENTO ALIMENTAR</span><LeafIcon />
    </div>
  );
}

export function ValuesMarquee() {
  return (
    <div className="values-strip" aria-hidden="true" data-motion-zone>
      <div className="values-track" aria-hidden="true">
        <ValuesGroup />
        <ValuesGroup />
      </div>
    </div>
  );
}
