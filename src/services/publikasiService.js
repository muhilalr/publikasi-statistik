import { PUBLICATIONS } from "../data/publications.js";

const BASE_URL = import.meta.env.VITE_API_URL || null;

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

/**
 * Fetch daftar publikasi dengan pagination & search.
 * Jika VITE_API_URL belum di-set, pakai data lokal (mock).
 */
export async function fetchPublikasi({
  page = 1,
  perPage = 6,
  search = "",
  years = [],
  sort = "newest",
} = {}) {
  if (BASE_URL) {
    const params = new URLSearchParams({
      page: String(page),
      per_page: String(perPage),
    });

    if (search) params.set("search", search);
    if (years.length) params.set("years", years.join(","));
    if (sort) params.set("sort", sort);

    return getJson(`${BASE_URL}/publikasi?${params.toString()}`);
  }

  await new Promise((resolve) => setTimeout(resolve, 600));

  let items = [...PUBLICATIONS];

  if (search.trim()) {
    const q = search.toLowerCase();
    items = items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.publisher.toLowerCase().includes(q) ||
        String(item.year).includes(q) ||
        item.category.toLowerCase().includes(q),
    );
  }

  if (years.length) {
    items = items.filter((item) => years.includes(item.year));
  }

  switch (sort) {
    case "newest":
      items.sort((a, b) => b.year - a.year);
      break;
    case "oldest":
      items.sort((a, b) => a.year - b.year);
      break;
    case "az":
      items.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "za":
      items.sort((a, b) => b.title.localeCompare(a.title));
      break;
  }

  const total = items.length;
  const start = (page - 1) * perPage;
  const sliced = items.slice(start, start + perPage);

  return {
    data: sliced,
    meta: {
      total,
      current_page: page,
      last_page: Math.max(1, Math.ceil(total / perPage)),
    },
  };
}

/**
 * Fetch single publikasi by slug.
 */
export async function fetchPublikasiBySlug(slug) {
  if (BASE_URL) {
    return getJson(`${BASE_URL}/publikasi/${slug}`);
  }

  await new Promise((resolve) => setTimeout(resolve, 300));
  return PUBLICATIONS.find((publication) => publication.slug === slug) ?? null;
}

/**
 * Ambil semua tahun unik (untuk filter chip).
 */
export function getAvailableYears() {
  return [...new Set(PUBLICATIONS.map((publication) => publication.year))].sort(
    (a, b) => b - a,
  );
}
