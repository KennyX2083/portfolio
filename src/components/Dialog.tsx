"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** Native <dialog> wrapper: focus trapping, Escape to close, and focus return come from the browser. */
export function Dialog({ open, onClose, label, className, children }: { open: boolean; onClose: () => void; label: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} aria-label={label} className={className} onClose={onClose} onCancel={onClose}>
      {children}
    </dialog>
  );
}
