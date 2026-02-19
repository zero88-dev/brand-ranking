import { useState, useEffect } from "react";

/**
 * Alterna entre variação A e B a cada `interval` ms.
 * Retorna true quando está mostrando a variação B.
 */
export function useVariant(interval = 2000) {
  const [showB, setShowB] = useState(false);

  useEffect(() => {
    setShowB(false); // reseta ao montar / trocar dependência
    const id = setInterval(() => setShowB((prev) => !prev), interval);
    return () => clearInterval(id);
  }, [interval]);

  return showB;
}
