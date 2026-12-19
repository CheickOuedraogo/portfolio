"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { toMainSite, useOnMeHost } from "./site-link";
export type Command = { label: string; hint: string; href?: string; copy?: string };

export function CommandPalette({
  commands,
  label,
  placeholder,
  empty,
  copied,
}: {
  commands: Command[];
  label: string;
  placeholder: string;
  empty: string;
  copied: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const onMe = useOnMeHost();
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const [hint, setHint] = useState(placeholder);

  const shown = useMemo(
    () => commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase())),
    [commands, query],
  );

  const open = useCallback(() => {
    setQuery("");
    setSel(0);
    setHint(placeholder);
    dialog.current?.showModal();
    input.current?.focus();
  }, [placeholder]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const run = async (c: Command | undefined) => {
    if (!c) return;
    if (c.copy) {
      try {
        await navigator.clipboard.writeText(c.copy);
        setQuery("");
        setHint(copied);
      } catch {
        setHint(c.copy);
      }
      return;
    }
    dialog.current?.close();
    if (!c.href) return;
    // On me.cheick.dev, "/" and "/en" are the profile itself (language switch); everything else belongs to cheick.dev.
    if (onMe && c.href.startsWith("/") && c.href !== "/" && c.href !== "/en") location.href = toMainSite(c.href);
    // A game (/game/<slug>/) is another app served by its own deployment: a full page load, not the router.
    else if (/^\/game\/[^/]+\/$/.test(c.href)) location.href = c.href;
    else router.push(c.href);
  };

  const active = Math.min(sel, Math.max(0, shown.length - 1));

  return (
    <>
      <button className="kbtn" type="button" onClick={open}>
        {label} <kbd>Ctrl K</kbd>
      </button>
      <dialog
        ref={dialog}
        className="palette"
        aria-label={label}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <input
          ref={input}
          type="text"
          value={query}
          placeholder={hint}
          aria-label={label}
          autoComplete="off"
          onChange={(e) => {
            setQuery(e.target.value);
            setSel(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setSel(Math.min(shown.length - 1, active + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setSel(Math.max(0, active - 1));
            } else if (e.key === "Enter") run(shown[active]);
          }}
        />
        <ul role="listbox" aria-label={label}>
          {shown.length === 0 && <li className="note" style={{ padding: 12 }}>{empty}</li>}
          {shown.map((c, i) => (
            <li key={c.label}>
              <button type="button" role="option" aria-selected={i === active} onClick={() => run(c)}>
                <span>{c.label}</span>
                <span className="mono note">{c.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
