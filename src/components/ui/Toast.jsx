import { useState, useEffect } from "react";
import {
  HiCheckCircle,
  HiXCircle,
  HiInformationCircle,
  HiExclamation,
  HiX,
} from "react-icons/hi";
import { subscribeToToasts } from "../../hooks/useToast";

// ─── Toast notifications ──────────────────────────────────────────────────────
// Slide-in toast pills stacked in the bottom-right corner.
// ToastContainer subscribes to the event bus from useToast.js.
// ─────────────────────────────────────────────────────────────────────────────

const TYPE_CONFIG = {
  success: { icon: HiCheckCircle, bg: "bg-emerald-500" },
  error: { icon: HiXCircle, bg: "bg-red-500" },
  info: { icon: HiInformationCircle, bg: "bg-brand-500" },
  warning: { icon: HiExclamation, bg: "bg-amber-500" },
};

function ToastItem({ toast, onRemove }) {
  const [visible, setVisible] = useState(false);
  const { icon: Icon, bg } = TYPE_CONFIG[toast.type] || TYPE_CONFIG.info;

  useEffect(() => {
    // Slight defer so CSS transition is visible
    const showTimer = requestAnimationFrame(() => setVisible(true));
    const hideTimer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onRemove(toast.id), 300);
    }, toast.duration || 3000);
    return () => {
      cancelAnimationFrame(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const dismiss = () => {
    setVisible(false);
    setTimeout(() => onRemove(toast.id), 300);
  };

  return (
    <div
      className={`flex items-center gap-3 pl-4 pr-3 py-3 rounded-xl shadow-lg
        text-white text-sm font-medium min-w-[260px] max-w-[360px]
        transition-all duration-300 ${bg}
        ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
    >
      <Icon className="w-5 h-5 flex-shrink-0" />
      <span className="flex-1 leading-snug">{toast.message}</span>
      <button
        onClick={dismiss}
        aria-label="Dismiss"
        className="opacity-70 hover:opacity-100 transition-opacity flex-shrink-0 ml-1"
      >
        <HiX className="w-4 h-4" />
      </button>
    </div>
  );
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const unsub = subscribeToToasts((toast) => {
      setToasts((prev) => [...prev, toast]);
    });
    return unsub;
  }, []);

  const remove = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-6 right-6 z-[9998] flex flex-col gap-2 items-end"
    >
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onRemove={remove} />
      ))}
    </div>
  );
}
