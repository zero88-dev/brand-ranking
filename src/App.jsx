import { useState } from "react";
import RankingPage from "./components/RankingPage";
import ThanksPage from "./components/ThanksPage";
import Toast from "./components/Toast";
import VotePage from "./components/VotePage";
import { useToast } from "./hooks/useToast";

// Páginas possíveis: "vote" | "thanks" | "ranking"
export default function App() {
  const [page, setPage] = useState("vote");
  const { message, visible, showToast } = useToast();

  return (
    <>
      {/* ── Nav ── */}
      <nav>
        <div className="nav-logo">★ BrandVote</div>
        <div className="nav-tabs">
          <button
            className={`nav-tab${page === "vote" || page === "thanks" ? " active" : ""}`}
            onClick={() => setPage("vote")}
          >
            Votar
          </button>
          <button
            className={`nav-tab${page === "ranking" ? " active" : ""}`}
            onClick={() => setPage("ranking")}
          >
            Ranking
          </button>
        </div>
      </nav>

      {/* ── Pages ── */}
      {page === "vote" && (
        <VotePage
          onDone={() => setPage("thanks")}
          showToast={showToast}
        />
      )}

      {page === "thanks" && (
        <ThanksPage onGoRanking={() => setPage("ranking")} />
      )}

      {page === "ranking" && <RankingPage />}

      {/* ── Toast global ── */}
      <Toast message={message} visible={visible} />
    </>
  );
}
