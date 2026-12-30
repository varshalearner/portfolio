import { nav } from "@/data/content";

export interface NavItem {
  label: string;
  /** Section id on the home page, or the name of a page ("blog", "learning-ai"). */
  id: string;
  href: string;
}

/** Labels that read better than the id of the section they point to. */
const LABEL_TO_ID: Record<string, string> = { work: "impact", writing: "blog", "learning ai": "learning-ai" };

const PAGES = new Set(["blog", "learning-ai"]);

export const navItems: NavItem[] = nav.map((label) => {
  const key = label.toLowerCase();
  const id = LABEL_TO_ID[key] ?? key;
  return { label, id, href: PAGES.has(id) ? `/${id}` : `/#${id}` };
});
