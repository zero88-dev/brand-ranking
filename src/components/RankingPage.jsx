import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { useVariant } from "../hooks/useVariant";
import ICONS from "../icons";

function MiniStars({ avg }) {
  return (
    <div className="rank-stars-mini">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 24 24">
          <path
            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
            fill={i <= Math.round(avg) ? "#f5c842" : "#2a2a30"}
          />
        </svg>
      ))}
    </div>
  );
}

function RankIcon({ item }) {
  // Cada ícone no ranking participa do mesmo loop global (showB sincronizado via prop)
  return null; // substituído por RankIconSync abaixo
}

function RankIconSync({ item, showB }) {
  return (
    <div className={`rank-icon${showB ? " show-b" : ""}`}>
      <img className="icon-img-a" src={item.img || ""} alt={item.name + " A"} />
      <img className="icon-img-b" src={item.img2 || item.img || ""} alt={item.name + " B"} />
    </div>
  );
}

export default function RankingPage() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(false);
  const showB = useVariant(2000); // todos os ícones sincronizados

  useEffect(() => {
    async function fetchRanking() {
      try {
        const snap = await getDocs(collection(db, "icon_votes"));
        const data = [];

        snap.forEach((d) => {
          const doc = d.data();
          const avg = doc.vote_count > 0 ? doc.total_score / doc.vote_count : 0;
          data.push({ id: d.id, ...doc, avg });
        });

        // Adiciona ícones sem votos ainda
        ICONS.forEach((icon) => {
          if (!data.find((i) => i.id === icon.id)) {
            data.push({ ...icon, avg: 0, vote_count: 0 });
          }
        });

        data.sort((a, b) => b.avg - a.avg);
        setItems(data);
      } catch (e) {
        setError(true);
      }
    }

    fetchRanking();
  }, []);

  return (
    <div className="page-ranking">
      <div className="ranking-header">
        <h2>
          Ranking das <span>Brands</span>
        </h2>
        <p>Ordenado pela melhor média de avaliações</p>
      </div>

      <div className="ranking-list">
        {error && (
          <div className="loading">Erro ao carregar. Verifique o Firebase.</div>
        )}

        {!error && !items && (
          <div className="loading">
            <div className="spinner" />
            Carregando dados...
          </div>
        )}

        {items &&
          items.map((item, idx) => (
            <div
              className="rank-item"
              key={item.id}
              style={{ animationDelay: `${idx * 0.07}s` }}
            >
              <div className="rank-pos">{idx + 1}</div>

              <RankIconSync item={item} showB={showB} />

              <div className="rank-info">
                <div className="rank-name">{item.name}</div>
                <div className="rank-votes">
                  {item.vote_count || 0} voto
                  {(item.vote_count || 0) !== 1 ? "s" : ""}
                </div>
              </div>

              <div className="rank-score">
                <div className="rank-avg">
                  {item.avg > 0 ? item.avg.toFixed(1) : "—"}
                </div>
                <MiniStars avg={item.avg} />
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
