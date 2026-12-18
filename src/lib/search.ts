import type { Entry } from "./directory";

function normalizeSearch(value: string): string {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export function matchesSearch(person: Entry, search: string): boolean {
  const terms = normalizeSearch(search).split(/\s+/).filter(Boolean);
  const username = normalizeSearch(person.githubUsername ?? "");
  const fields = [
    person.name,
    person.location,
    person.organization,
    ...person.memberships.map((membership) => membership.label),
    ...person.articles.map((article) => article.title),
  ].map((value) => normalizeSearch(value ?? ""));
  return terms.every(
    (term) =>
      username.includes(term) ||
      fields.some((text) =>
        [...text.matchAll(/[\p{L}\p{N}_]+/gu)].some((word) =>
          text.startsWith(term, word.index),
        ),
      ),
  );
}
