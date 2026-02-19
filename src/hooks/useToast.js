import { useState, useCallback } from "react";

export function useToast(duration = 2500) {
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);

  const showToast = useCallback((msg) => {
    setMessage(msg);
    setVisible(true);
    setTimeout(() => setVisible(false), duration);
  }, [duration]);

  return { message, visible, showToast };
}
