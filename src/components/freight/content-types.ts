import type { Example } from "./example-data";
import type { ProductScreen } from "./product-screens";
import type { FreightScene } from "./freight-photo";

export type LinkItem = { href: string; label: string };

type Card = {
  title: string;
  text: string;
  tag: string;
  items: string[];
  links: LinkItem[];
  id?: string;
  image?: string;
  photo?: FreightScene;
  href?: string;
};

export type Block = {
  title: string;
  intro: string;
  tag: string;
  id: string;
  tool: string;
  productScreen?: ProductScreen;
  example?: Example;
  scopeLink?: string;
  scene?: FreightScene;
  filterable?: boolean;
  cards: Card[];
  actions: LinkItem[];
  questions: { question: string; answer: string; links: LinkItem[] }[];
  table: string[][];
};

export type PageData = {
  title: string;
  description?: string;
  headline: string;
  tag: string;
  intro: string;
  image?: string;
  links: LinkItem[];
  blocks: Block[];
  cta: { title: string; text: string; links: LinkItem[] };
};

export function card(title: string, text: string, link?: LinkItem, items: string[] = []): Card {
  return { title, text, tag: "", items, links: link ? [link] : [] };
}

export function block(title: string, intro: string, content: Partial<Block> = {}): Block {
  return { title, intro, tag: "", id: "", tool: "", cards: [], actions: [], questions: [], table: [], ...content };
}
