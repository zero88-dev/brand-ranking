import ICONS from "../icons";

export default function ThanksPage({ onGoRanking }) {
  return (
    <div className="page-thanks">
      <div className="thanks-inner">
        <span className="thanks-emoji">🎉</span>
        <h2 className="thanks-title">
          Obrigado pelo <span>seu voto!</span>
        </h2>
        <p className="thanks-sub">
          Você avaliou todos as {ICONS.length} brands. Sua opinião vai nos
          ajudar a criar apps melhores.
        </p>
        <button className="btn-ranking" onClick={onGoRanking}>
          Ver Ranking →
        </button>
      </div>
    </div>
  );
}
