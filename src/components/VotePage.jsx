import { doc, getDoc, increment, setDoc, updateDoc } from "firebase/firestore";
import { useState } from "react";
import { db } from "../firebase";
import ICONS from "../icons";
import IconDisplay from "./IconDisplay";
import Stars from "./Stars";

export default function VotePage({ onDone, showToast }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [rating, setRating] = useState(0);
  const [saving, setSaving] = useState(false);
  const [cardKey, setCardKey] = useState(0); // força re-mount da animação

  const icon = ICONS[currentIndex];
  const pct = Math.round((currentIndex / ICONS.length) * 100);

  async function handleVote() {
    if (!rating || saving) return;
    setSaving(true);

    try {
      const ref = doc(db, "icon_votes", icon.id);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        await updateDoc(ref, {
          total_score: increment(rating),
          vote_count: increment(1),
        });
      } else {
        await setDoc(ref, {
          name: icon.name,
          desc: icon.desc,
          img: icon.img,
          img2: icon.img2,
          total_score: rating,
          vote_count: 1,
        });
      }

      showToast("Voto registrado! ⭐");

      const next = currentIndex + 1;
      if (next >= ICONS.length) {
        onDone();
      } else {
        setCurrentIndex(next);
        setRating(0);
        setCardKey((k) => k + 1); // reinicia animação do card
      }
    } catch (e) {
      showToast("Erro ao salvar. Tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="page-vote">
      <div className="vote-wrapper">
        {/* Progress bar */}
        <div className="progress-bar-wrap">
          <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
        </div>
        <p className="progress-label">
          {currentIndex} de {ICONS.length}
        </p>

        {/* Voting card — key force re-mount para reanimar */}
        <div className="card" key={cardKey}>
          <p className="card-label">Avalie a brand</p>

          <IconDisplay icon={icon} />

          <h2 className="icon-name">{icon.name}</h2>
          <p className="icon-desc">{icon.desc}</p>

          <Stars value={rating} onChange={setRating} />

          <button
            className={`btn-vote${rating ? " ready" : ""}`}
            onClick={handleVote}
            disabled={!rating || saving}
          >
            {saving ? "Salvando..." : "Confirmar Voto →"}
          </button>
        </div>
      </div>
    </div>
  );
}
