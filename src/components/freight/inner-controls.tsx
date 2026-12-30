"use client";

import { useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { FreightLink } from "./link";
import c from "./inner-controls.module.css";

const hints: Record<string, string[]> = {
  "services-directory": ["IT services", "Staffing", "Software", "Sales"],
  "business-types": ["Fleet", "Warehouse", "Suppliers"],
  "product-areas": ["Driver", "Finance", "Portal"],
  "marketplace-categories": ["Transport", "Storage", "Repairs"],
  modules: ["Dispatch", "Billing", "People"],
  "Who uses Reanzly": ["Driver", "Manager", "Customer"],
};

type DirectoryProps = {
  name: string;
  children: ReactNode[];
  gridClass: string;
  searchText: string[];
};

export function Directory({ name, children, gridClass, searchText }: DirectoryProps) {
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const words = query.trim().toLowerCase().split(/\s+/);
  const matches = (text: string) => words.every(word => text.toLowerCase().includes(word));
  const visible = children.filter((_, i) => matches(searchText[i]));
  const suggestions = hints[name]?.filter(hint => searchText.some(text => text.toLowerCase().includes(hint.toLowerCase())));
  function reset() {
    setQuery("");
    search.current?.focus();
  }
  return (
    <>
      <div className={c.directory}>
        <div className={c.search}>
          <Search size={17} aria-hidden="true" />
          <input aria-label={`Search ${name.replaceAll("-", " ")}`} placeholder="Search this list" ref={search}
            value={query} onChange={event => setQuery(event.target.value)}
            onKeyDown={event => { if (event.key === "Escape") reset(); }} />
          {query && <button type="button" onClick={reset} aria-label="Clear search"><X size={16} /></button>}
        </div>
        {suggestions?.map(word => (
          <button key={word} type="button" aria-pressed={query === word}
            onClick={() => setQuery(query === word ? "" : word)}>{word}</button>
        ))}
        <span role="status">{visible.length} of {children.length}</span>
      </div>
      {visible.length ? (
        <div className={gridClass} data-pair={name === "modules" && !query || undefined}>
          {visible}
        </div>
      ) : (
        <div className={c.empty}>
          No matches in this list. <button type="button" onClick={reset}>Show all</button>
        </div>
      )}
    </>
  );
}

export function ServiceScope({ items, href }: { items: string[]; href: string }) {
  const [selected, setSelected] = useState<string[]>([]);
  const params = new URLSearchParams(href.split("?")[1]);
  const topic = params.get("topic");
  if (selected.length) {
    params.set("topic", [topic, ...items.filter(item => selected.includes(item))].join(" · "));
  }
  return (
    <fieldset className={c.scope}>
      <legend>Choose what to include in your enquiry.</legend>
      <ul>
        {items.map(item => (
          <li key={item}>
            <label>
              <input type="checkbox" checked={selected.includes(item)}
                onChange={e => setSelected(e.target.checked ? [...selected, item] : selected.filter(value => value !== item))} />
              {item}
            </label>
          </li>
        ))}
      </ul>
      <div>
        <span role="status">{selected.length} of {items.length} selected</span>
        <FreightLink href={`/contact?${params}`} prefetch={false}>Review enquiry <ArrowUpRight size={16} aria-hidden="true" /></FreightLink>
      </div>
    </fieldset>
  );
}

export function PlanFocus({ columns, children }: { columns?: string[]; children: ReactNode }) {
  const [column, setColumn] = useState(0);
  if (!columns) return children;
  return (
    <div className={c.plans} data-focus={column}>
      <div role="group" aria-label="Highlight a plan">
        {["All plans", ...columns].map((name, i) => (
          <button key={name} type="button" aria-pressed={column === i} onClick={() => setColumn(i)}>{name}</button>
        ))}
      </div>
      {children}
    </div>
  );
}
