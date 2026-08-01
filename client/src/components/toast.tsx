"use client";

import {
  useState,
  useEffect,
  useCallback,
  createContext,
  useContext,
  useRef,
} from "react";
import { useRouter } from "next/navigation";

export type ToastType = "success" | "error" | "info";

export interface ToastItem {
  id: string;
  title: string;
  message?: string;
  type: ToastType;
  duration?: number;
}

interface ToastContextValue {
  showToast: (toast: Omit<ToastItem, "id">) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}

function SuccessIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0">
      <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6.5 10.5l2.5 2.5 4.5-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0">
      <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M7 7l6 6M13 7l-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0">
      <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10 9v5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="10" cy="6.5" r="0.75" fill="currentColor" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
      <path
        d="M3 3l10 10M13 3L3 13"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

const typeConfig: Record<
  ToastType,
  {
    icon: React.ReactNode;
    bar: string;
    icon_color: string;
    bg: string;
    border: string;
    title_color: string;
    msg_color: string;
  }
> = {
  success: {
    icon: <SuccessIcon />,
    bar: "bg-emerald-500",
    icon_color: "text-emerald-500",
    bg: "bg-white dark:bg-zinc-900",
    border: "border-zinc-200 dark:border-zinc-700",
    title_color: "text-zinc-900 dark:text-zinc-50",
    msg_color: "text-zinc-500 dark:text-zinc-400",
  },
  error: {
    icon: <ErrorIcon />,
    bar: "bg-rose-500",
    icon_color: "text-rose-500",
    bg: "bg-white dark:bg-zinc-900",
    border: "border-zinc-200 dark:border-zinc-700",
    title_color: "text-zinc-900 dark:text-zinc-50",
    msg_color: "text-zinc-500 dark:text-zinc-400",
  },
  info: {
    icon: <InfoIcon />,
    bar: "bg-sky-500",
    icon_color: "text-sky-500",
    bg: "bg-white dark:bg-zinc-900",
    border: "border-zinc-200 dark:border-zinc-700",
    title_color: "text-zinc-900 dark:text-zinc-50",
    msg_color: "text-zinc-500 dark:text-zinc-400",
  },
};

interface ToastCardProps {
  toast: ToastItem;
  onRemove: (id: string) => void;
}

function ToastCard({ toast, onRemove }: ToastCardProps) {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [progress, setProgress] = useState(100);
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const duration = toast.duration ?? 4000;
  const cfg = typeConfig[toast.type];

  const dismiss = useCallback(() => {
    setLeaving(true);
    setTimeout(() => onRemove(toast.id), 300);
  }, [onRemove, toast.id]);

  // Animate in
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(t);
  }, []);

  // Progress bar countdown
  useEffect(() => {
    const tick = (ts: number) => {
      if (startRef.current === null) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const pct = Math.max(0, 100 - (elapsed / duration) * 100);
      setProgress(pct);
      if (pct > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        dismiss();
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [duration, dismiss]);

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={[
        "relative w-80 overflow-hidden rounded-xl border shadow-lg shadow-black/5",
        "transition-all duration-300 ease-out",
        cfg.bg,
        cfg.border,
        visible && !leaving
          ? "opacity-100 translate-y-0"
          : leaving
            ? "opacity-0 -translate-y-2"
            : "opacity-0 -translate-y-4",
      ].join(" ")}
    >
      {/* Accent bar */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 ${cfg.bar}`} />

      <div className="flex items-start gap-3 px-4 pt-4 pb-3.5">
        {/* Icon */}
        <span className={`mt-0.5 ${cfg.icon_color}`}>{cfg.icon}</span>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p
            className={`text-sm font-semibold leading-snug ${cfg.title_color}`}
          >
            {toast.title}
          </p>
          {toast.message && (
            <p className={`mt-0.5 text-xs leading-relaxed ${cfg.msg_color}`}>
              {toast.message}
            </p>
          )}
        </div>

        {/* Close */}
        <button
          onClick={dismiss}
          className="mt-0.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
          aria-label="Dismiss notification"
        >
          <CloseIcon />
        </button>
      </div>

      {/* Progress bar */}
      <div className="h-0.5 bg-zinc-100 dark:bg-zinc-800">
        <div
          className={`h-full ${cfg.bar} transition-none`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default function AppToastProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const router = useRouter();

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((toast: Omit<ToastItem, "id">) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      showToast({
        type: "error",
        title: "Session Expired",
        message: "Please login to continue.",
        duration: 5000,
      });
      setTimeout(() => {
        router.push("/login");
      }, 1000);
    };

    window.addEventListener("unauthorized-error", handleUnauthorized);
    return () =>
      window.removeEventListener("unauthorized-error", handleUnauthorized);
  }, [showToast, router]);

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}

      <div
        aria-label="Notifications"
        className="fixed top-5 left-1/2 -translate-x-1/2 z-9999 flex flex-col gap-2.5 items-center"
      >
        {toasts.map((t) => (
          <ToastCard key={t.id} toast={t} onRemove={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}
