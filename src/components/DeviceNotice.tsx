"use client";
import { useEffect, useState } from "react";
import { Monitor, X } from "lucide-react";

const KEY = "portfolio:device-notice";

/**
 * Phones only: once the intro is done, a small card says the site is built
 * for a computer. Shown once per visit, closes itself after a few seconds.
 */
export default function DeviceNotice({ ready }: { ready: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!ready || !matchMedia("(max-width: 759px)").matches) return;
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {}
    const show = window.setTimeout(() => {
      setOpen(true);
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
    }, 900);
    return () => clearTimeout(show);
  }, [ready]);

  useEffect(() => {
    if (!open) return;
    const hide = window.setTimeout(() => setOpen(false), 9000);
    return () => clearTimeout(hide);
  }, [open]);

  if (!open) return null;
  return (
    <div className="device-notice" role="status">
      <Monitor size={20} strokeWidth={1.8} aria-hidden="true" />
      <p>
        <strong>Best on a laptop or desktop</strong>
        <span>Open it on a computer for the full experience.</span>
      </p>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={() => setOpen(false)}
      >
        <X size={16} />
      </button>
    </div>
  );
}
