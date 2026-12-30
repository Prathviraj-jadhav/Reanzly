"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, Search } from "lucide-react";
import Image from "next/image";
import { FreightLink } from "./link";
import { megaMenus, type MenuKey } from "./mega-menu-data";
import { MegaMenuPanel } from "./mega-menu-panel";
import n from "./navigation.module.css";
import { usePanelMotion } from "./motion";
import f from "./forms.module.css";
import groups from "./navigation.json";
import styles from "./site.module.css";

const demo = "/contact?intent=walkthrough&topic=Product%20walkthrough";
export function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <FreightLink href="/" className={styles.brand} onNavigate={onNavigate}>
      <Image alt="" width={40} height={29} src="/freight/lotus-blue.svg" />
      Reanzly
    </FreightLink>
  );
}
export function Header() {
  const [menu, setMenu] = useState<MenuKey | null>(null);
  const [mobile, setMobile] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const searchResults = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  usePanelMotion(searchResults, query, searchOpen);
  function afterNavigation() {
    setMenu(null);
    setMobile(false);
    setQuery("");
    dialog.current?.close();
  }
  useEffect(() => {
    function close(e: Event) {
      if (!bar.current?.contains(e.target as Node)) {
        setMenu(null);
        setMobile(false);
      }
    }
    const desktop = window.matchMedia("(min-width: 1141px)");
    function resetMenus() {
      setMenu(null);
      setMobile(false);
    }
    desktop.addEventListener("change", resetMenus);
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      desktop.removeEventListener("change", resetMenus);
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, []);
  function dropdown(key: MenuKey) {
    const item = megaMenus[key];
    const expanded = menu === key;
    const id = "primary-menu-" + key;
    return (
      <div>
        <button
          id={id + "-trigger"}
          className={n.trigger}
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setMenu(expanded ? null : key)}
        >
          {item.label}
          <ChevronDown size={14} aria-hidden="true" />
        </button>
        <div id={id} className={n.panel} hidden={!expanded}>
          {expanded && <MegaMenuPanel menu={item} onNavigate={afterNavigation} />}
        </div>
      </div>
    );
  }
  const results = groups
    .flatMap((g) => g.links)
    .filter((l) => {
      const term = query.trim().toLowerCase();
      return l.label.toLowerCase().includes(term) ||
        ("keywords" in l && typeof l.keywords === "string" && l.keywords.toLowerCase().split(" ").includes(term));
    });
  return (
    <>
      {menu !== null && <div className={n.scrim} aria-hidden="true" />}
      <header
        ref={bar}
        className={styles.header}
        onKeyDown={(e) => {
          if (e.key !== "Escape") return;
          if (dialog.current?.open) {
            e.preventDefault();
            dialog.current.close();
            return;
          }
          if (menu !== null)
            bar.current
              ?.querySelector<HTMLButtonElement>(
                'nav button[aria-expanded="true"]',
              )
              ?.focus();
          else if (mobile) toggle.current?.focus();
          if (menu === null) setMobile(false);
          setMenu(null);
        }}
      >
        <Brand onNavigate={afterNavigation} />
        <button
          className={styles.mobile}
          ref={toggle}
          type="button"
          aria-label="Menu"
          aria-controls="primary-navigation"
          aria-expanded={mobile}
          onClick={() => {
            setMobile(!mobile);
            setMenu(null);
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav id="primary-navigation" aria-label="Primary" data-open={mobile}>
          {dropdown("platform")}
          {dropdown("roles")}
          {dropdown("services")}
          <FreightLink href="/rean-ai" onNavigate={afterNavigation}>Rean AI</FreightLink>
          <FreightLink href="/plans" onNavigate={afterNavigation}>Plans</FreightLink>
          {dropdown("fieldNotes")}
          {dropdown("company")}
          <button
            aria-label="Search the site"
            onClick={() => {
              setMenu(null);
              dialog.current?.showModal();
              setSearchOpen(true);
            }}
          >
            <Search size={17} />
          </button>
        </nav>
        <a href="https://app.reanzly.com/login">Sign in</a>
        <FreightLink className={styles.primary} href={demo} onNavigate={afterNavigation}>
          Request a demo
        </FreightLink>
        <dialog aria-label="Find a page" ref={dialog} className={`${styles.search} ${f.search}`} onClose={() => setSearchOpen(false)}>
          <form method="dialog">
            <button aria-label="Close search">
              <X />
            </button>
          </form>
          <h2>Find a page</h2>
          <input
            autoFocus
            type="search"
            aria-label="Search pages"
            placeholder="Search pages"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div ref={searchResults} className={f.searchResults}>
            {results.map((link) => (
              <FreightLink key={link.href} href={link.href} onNavigate={afterNavigation}>
                {link.label}
              </FreightLink>
            ))}
            {!results.length && <p>No matching pages.</p>}
          </div>
        </dialog>
      </header>
    </>
  );
}
