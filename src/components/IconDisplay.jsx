import { useVariant } from "../hooks/useVariant";

/**
 * Exibe um ícone com duas variações de cor alternando via crossfade.
 * A troca acontece automaticamente a cada 2 segundos em loop.
 */
export default function IconDisplay({ icon }) {
  const showB = useVariant(1000);

  return (
    <>
      <div className={`icon-container${showB ? " show-b" : ""}`}>
        <img className="icon-img-a" src={icon.img} alt={`${icon.name} — Variação A`} />
        <img className="icon-img-b" src={icon.img2} alt={`${icon.name} — Variação B`} />
      </div>

      {/* Indicador de qual variação está ativa */}
      <div className="variant-badge">
        <div className={`variant-dot${!showB ? " active" : ""}`} />
        <div className={`variant-dot${showB ? " active" : ""}`} />
      </div>
    </>
  );
}
