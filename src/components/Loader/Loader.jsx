import { useEffect, useState } from "react";
import "./Loader.css";

// Module-level flag: true after the first hard page load, so every
// subsequent SPA route-change remount skips the loader immediately.
let hasPlayed = false;

export default function Loader() {
  const [visible, setVisible] = useState(!hasPlayed);

  useEffect(() => {
    // Already played (route change) — nothing to do
    if (hasPlayed) return;
    hasPlayed = true;

    // Deliberately NO cleanup return.
    // If we return a cleanup, React 19 StrictMode cancels it during its
    // artificial double-invoke cycle and setVisible(false) never fires.
    // The timeout is intentionally fire-and-forget.
    setTimeout(() => setVisible(false), 2000);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!visible) return null;

  return (
    <div className="loader" aria-hidden="true">
      <div className="loader__inner">
        <span className="loader__eyebrow">Est. 1997 · Ahmedabad, Gujarat</span>
        <p className="loader__word">Paryavaran Mitra</p>
        <div className="loader__rule" />
      </div>
    </div>
  );
}
