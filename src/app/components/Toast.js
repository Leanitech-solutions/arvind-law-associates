"use client";

import { useEffect, useState, useCallback } from "react";

export function useToast(duration = 5000) {
  const [toast, setToast] = useState(null);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const showToast = useCallback((type, message) => {
    setToast({ type, message, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), duration);
    return () => clearTimeout(timer);
  }, [toast, duration]);

  return { toast, showToast, dismissToast };
}

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const isSuccess = toast.type === "success";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed top-24 right-4 sm:right-6 z-50 max-w-sm w-[calc(100%-2rem)] sm:w-auto rounded-lg shadow-xl border p-4 flex items-start gap-3 transition-all duration-300 ${
        isSuccess
          ? "bg-primary text-on-primary border-tertiary-fixed-dim/50"
          : "bg-error text-on-error border-error/40"
      }`}
    >
      <span
        className={`material-symbols-outlined text-[22px] shrink-0 mt-0.5 ${
          isSuccess ? "text-tertiary-fixed-dim" : "text-on-error"
        }`}
      >
        {isSuccess ? "check_circle" : "error"}
      </span>
      <div className="flex-1 text-sm font-body-md leading-snug pr-2">
        <p className="font-label-caps text-label-caps uppercase tracking-wider mb-1 opacity-90">
          {isSuccess ? "Request Submitted" : "Submission Failed"}
        </p>
        <p className="m-0 opacity-95">{toast.message}</p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="text-current opacity-70 hover:opacity-100 transition-opacity shrink-0"
      >
        <span className="material-symbols-outlined text-[18px]">close</span>
      </button>
    </div>
  );
}
