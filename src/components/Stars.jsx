import { useState } from "react";
import { HINT_LABELS } from "../icons";

const StarIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path
      className="star-path"
      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
    />
  </svg>
);

export default function Stars({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  const [popping, setPopping] = useState(0);

  const active = hovered || value;

  function handleClick(i) {
    onChange(i);
    setPopping(i);
    setTimeout(() => setPopping(0), 300);
  }

  return (
    <>
      <div className="stars-container">
        {[1, 2, 3, 4, 5].map((i) => {
          const isActive  = i <= active;
          const isPopping = i === popping;
          const classes   = [
            "star",
            isActive && (hovered ? "hovered" : "selected"),
            isPopping && "pop",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <div
              key={i}
              className={classes}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(0)}
              onClick={() => handleClick(i)}
            >
              <StarIcon />
            </div>
          );
        })}
      </div>

      <p className="rating-hint">
        {active ? HINT_LABELS[active] : "Selecione uma nota"}
      </p>
    </>
  );
}
