"use client";

// Address suggestions for the "What's my home worth?" box, from Atlas's own
// county parcel data (GET /api/public/home-value/suggest — no paid lookup, no
// owner names). Starts once a house number and two letters are typed, waits
// 220 ms after the last key, remembers answers per query. Arrow keys + Enter
// pick, Escape closes, taps work on phones. Picking fills the box and calls
// onPick(line, parcel): the parcel ("site:account") lets the estimate value
// that exact house. Same file on every GRID Next site (keep copies identical).
import { useEffect, useId, useRef, useState } from "react";

const SUGGEST_URL = "https://portal.thegridre.com/api/public/home-value/suggest";

type Suggestion = { street: string; city: string; state: string; zip: string; parcel: string | null };

export function suggestionLine(s: Suggestion) {
  return `${s.street}${s.city ? `, ${s.city}` : ""}, ${s.state || "OK"}${s.zip ? ` ${s.zip}` : ""}`;
}

export function AddressSuggest({
  value,
  onChange,
  onPick,
  className,
  wrapClassName = "relative w-full min-w-0",
  ...rest
}: {
  value: string;
  onChange: (v: string) => void;
  onPick: (line: string, parcel: string) => void;
  className?: string;
  wrapClassName?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) {
  const [items, setItems] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const listId = useId();
  const typed = useRef(false); // only look up what they typed, not a value we set
  const seq = useRef(0);
  const memo = useRef<Record<string, Suggestion[]>>({});

  useEffect(() => {
    const q = String(value || "").replace(/\s+/g, " ").replace(/^\s+/, "");
    if (!typed.current || !/^\d+\s+\S*[A-Za-z0-9]{2}/.test(q) || q.length > 80) { seq.current++; setOpen(false); return; }
    const key = q.toLowerCase();
    const show = (got: Suggestion[]) => { setItems(got); setActive(-1); setOpen(got.length > 0); };
    if (memo.current[key]) { show(memo.current[key]); return; }
    const n = ++seq.current;
    const t = setTimeout(() => {
      fetch(`${SUGGEST_URL}?q=${encodeURIComponent(q)}`)
        .then((r) => (r.ok ? r.json() : { suggestions: [] }))
        .then((d) => { const got = (d && d.suggestions) || []; memo.current[key] = got; if (n === seq.current) show(got); })
        .catch(() => { if (n === seq.current) setOpen(false); });
    }, 220);
    return () => clearTimeout(t);
  }, [value]);

  const pick = (s: Suggestion) => {
    typed.current = false;
    setOpen(false);
    const line = suggestionLine(s);
    onChange(line);
    onPick(line, s.parcel || "");
  };
  const shown = open && items.length > 0;

  return (
    <div className={wrapClassName}>
      <input
        {...rest}
        value={value}
        className={className}
        autoComplete="off"
        role="combobox"
        aria-expanded={shown}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={shown && active >= 0 ? `${listId}-${active}` : undefined}
        onChange={(e) => { typed.current = true; onChange(e.currentTarget.value); }}
        onKeyDown={(e) => {
          if (!shown) return;
          if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => (i + 1) % items.length); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => (i <= 0 ? items.length - 1 : i - 1)); }
          else if (e.key === "Enter" && active >= 0) { e.preventDefault(); pick(items[active]); }
          else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); setOpen(false); }
        }}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onFocus={() => { if (items.length && typed.current) setOpen(true); }}
      />
      {shown && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Address suggestions"
          className="absolute left-0 right-0 top-full z-50 mt-1 max-h-[min(320px,50vh)] overflow-y-auto rounded-xl border border-black/10 bg-white py-1 text-left text-neutral-900 shadow-lg"
        >
          {items.map((s, i) => (
            <li
              key={`${s.parcel || s.street}-${i}`}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => { e.preventDefault(); pick(s); }}
              onMouseEnter={() => setActive(i)}
              className={`min-h-[44px] cursor-pointer px-4 py-2.5 ${i === active ? "bg-neutral-100" : ""}`}
            >
              <span className="block text-[15px] font-medium leading-tight">{s.street}</span>
              <span className="block text-xs text-neutral-500">{[s.city, [s.state, s.zip].filter(Boolean).join(" ")].filter(Boolean).join(", ")}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
