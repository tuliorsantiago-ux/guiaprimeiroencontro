import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

const STORAGE_KEY = "checkout-countdown-deadline";
const DURATION_MS = 15 * 60 * 1000; // 15 minutos

const CountdownTimer = () => {
  const [remaining, setRemaining] = useState<number>(DURATION_MS);

  useEffect(() => {
    let deadline = Number(localStorage.getItem(STORAGE_KEY));
    const now = Date.now();
    if (!deadline || isNaN(deadline) || deadline < now) {
      deadline = now + DURATION_MS;
      localStorage.setItem(STORAGE_KEY, String(deadline));
    }

    const tick = () => {
      const diff = Math.max(0, deadline - Date.now());
      setRemaining(diff);
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const totalSeconds = Math.floor(remaining / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");

  return (
    <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl border border-cream/15 bg-cream/5 backdrop-blur-sm animate-[softPulse_2s_ease-in-out_infinite]">
      <Clock className="w-5 h-5" style={{ color: "hsl(0 78% 60%)" }} />
      <div className="flex flex-col items-start leading-tight">
        <span className="text-[10px] uppercase tracking-[0.22em] text-cream/70">
          Oferta expira em
        </span>
        <span
          className="font-display text-3xl sm:text-4xl tabular-nums"
          style={{ color: "hsl(0 78% 60%)" }}
        >
          {minutes}:{seconds}
        </span>
      </div>
    </div>
  );
};

export default CountdownTimer;
