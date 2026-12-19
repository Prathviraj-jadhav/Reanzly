"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, Search } from "lucide-react";
import Image from "next/image";
import groups from "./navigation.json";
import styles from "./site.module.css";

const demo = "/contact?topic=Product%20walkthrough";
export function Brand() {
  return (
    <a href="/" className={styles.brand}>
      <Image alt="" width={40} height={29} src="/freight/figma-lotus.png" />
      Reanzly
    </a>
  );
}
const menus = ["Platform", "Roles", "Field notes", "Company"];
const counts = [8, 3, 4, 5];
export function Header() {
  const [menu, setMenu] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  const [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function close(e: Event) {
      if (!bar.current?.contains(e.target as Node)) {
        setMenu(null);
        setMobile(false);
      }
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, []);
  function dropdown(i: number) {
    return (
      <div className={styles.dropdown}>
        <button
          aria-expanded={menu === i}
          onClick={() => setMenu(menu === i ? null : i)}
        >
          {menus[i]}
          <ChevronDown size={14} />
        </button>
        {menu === i && (
          <div>
            {groups[i].links.slice(0, counts[i]).map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    );
  }
  const results = groups
    .flatMap((g) => g.links)
    .filter((l) => l.label.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <header
      ref={bar}
      className={styles.header}
      onKeyDown={(e) => {
        if (e.key === "Escape" && !dialog.current?.open) {
          if (menu !== null)
            bar.current
              ?.querySelector<HTMLButtonElement>(
                'nav button[aria-expanded="true"]',
              )
              ?.focus();
          else if (mobile) toggle.current?.focus();
          if (menu === null) setMobile(false);
          setMenu(null);
        }
      }}
    >
      <Brand />
      <button
        className={styles.mobile}
        ref={toggle}
        aria-label="Menu"
        aria-expanded={mobile}
        onClick={() => {
          setMobile(!mobile);
          setMenu(null);
        }}
      >
        {mobile ? <X /> : <Menu />}
      </button>
      <nav aria-label="Primary" data-open={mobile}>
        {dropdown(0)}
        {dropdown(1)}
        <a href="/rean-ai">Rean AI</a>
        <a href="/plans">Plans</a>
        {dropdown(2)}
        {dropdown(3)}
        <button
          aria-label="Search the site"
          onClick={() => {
            setMenu(null);
            dialog.current?.showModal();
          }}
        >
          <Search size={17} />
        </button>
      </nav>
      <a href="https://app.reanzly.com/login">Sign in</a>
      <a className={styles.primary} href={demo}>
        Request a demo
      </a>
      <dialog aria-label="Find a page" ref={dialog} className={styles.search}>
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
        {results.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        {!results.length && <p>No matching pages.</p>}
      </dialog>
    </header>
  );
}
