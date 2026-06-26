import { useState, useCallback } from "react";

// ─── useToast Hook ────────────────────────────────────────────────────────────
// Global toast notification system.
// Used by CartContext + WishlistContext internally.
// ToastContainer component reads from window.__toastEmitter.
// Simple event-emitter pattern avoids prop drilling.
// ─────────────────────────────────────────────────────────────────────────────

// We use a simple module-level event bus so contexts can trigger toasts
// without importing ToastContainer directly (avoids circular deps)
const listeners = new Set();

export function useToast() {
  const showToast = useCallback(
    (message, type = "success", duration = 3000) => {
      const toast = { id: Date.now() + Math.random(), message, type, duration };
      listeners.forEach((fn) => fn(toast));
    },
    [],
  );

  return { showToast };
}

// Used by ToastContainer to subscribe to toast events
export function subscribeToToasts(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
