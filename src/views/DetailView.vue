<template>
  <div class="mx-auto max-w-3xl px-5 py-12">
    <router-link
      to="/"
      class="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-navy no-underline transition-opacity hover:opacity-80"
    >
      <svg
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        viewBox="0 0 24 24"
      >
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
      Kembali ke Daftar Publikasi
    </router-link>

    <div v-if="loading">
      <div class="overflow-hidden rounded-2xl border border-navy/10">
        <div
          class="h-50 bg-[linear-gradient(90deg,#f0f0f0_25%,#e0e0e0_50%,#f0f0f0_75%)] bg-size-[200%_100%] animate-shimmer"
        ></div>
        <div class="flex flex-col gap-4 bg-white p-8">
          <div
            class="h-5 w-1/3 rounded-full bg-[linear-gradient(90deg,#f0f0f0_25%,#e0e0e0_50%,#f0f0f0_75%)] bg-size-[200%_100%] animate-shimmer"
          ></div>
          <div
            class="h-7 w-3/4 rounded-lg bg-[linear-gradient(90deg,#f0f0f0_25%,#e0e0e0_50%,#f0f0f0_75%)] bg-size-[200%_100%] animate-shimmer"
          ></div>
          <div
            class="h-4 w-1/2 rounded-lg bg-[linear-gradient(90deg,#f0f0f0_25%,#e0e0e0_50%,#f0f0f0_75%)] bg-size-[200%_100%] animate-shimmer"
          ></div>
          <div
            class="mt-4 h-24 rounded-lg bg-[linear-gradient(90deg,#f0f0f0_25%,#e0e0e0_50%,#f0f0f0_75%)] bg-size-[200%_100%] animate-shimmer"
          ></div>
        </div>
      </div>
    </div>

    <div v-else-if="!publication" class="py-24 text-center">
      <div class="mb-4 text-7xl opacity-30">🔍</div>
      <h2 class="font-display mb-2 text-2xl font-bold text-navy">
        Publikasi Tidak Ditemukan
      </h2>
      <p class="mb-6 text-sm text-slate-500">
        ID publikasi yang diminta tidak ada dalam sistem.
      </p>
      <router-link to="/">
        <button
          class="cursor-pointer rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.04] hover:bg-rouge hover:shadow-[0_6px_20px_rgba(233,69,96,0.35)]"
        >
          Kembali ke Beranda
        </button>
      </router-link>
    </div>

    <div
      v-else
      class="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-xl"
    >
      <div
        class="relative overflow-hidden bg-linear-to-br from-navy to-[#16213e] p-8"
      >
        <div
          class="pointer-events-none absolute -right-15 -top-20 h-62.5 w-62.5 rounded-full bg-gold/10"
        ></div>
        <div
          class="pointer-events-none absolute -bottom-15 left-5 h-37.5 w-37.5 rounded-full bg-rouge/10"
        ></div>

        <div class="relative z-10 flex items-start gap-5">
          <div
            class="flex h-28 w-22.5 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-white/20 bg-white/10 text-4xl"
          >
            <img
              v-if="publication.cover"
              :src="publication.cover"
              class="h-full w-full object-cover"
            />
            <span v-else>📘</span>
          </div>

          <div class="min-w-0 flex-1">
            <div class="mb-3 flex flex-wrap gap-2">
              <span
                class="rounded-full bg-linear-to-br from-gold to-[#b8943c] px-2.5 py-1 text-[11px] font-bold tracking-[0.5px] text-white"
              >
                {{ publication.year }}
              </span>
              <span
                class="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/80"
              >
                {{ publication.category }}
              </span>
            </div>
            <h1
              class="font-display mb-1 text-xl font-bold leading-snug text-white"
            >
              {{ publication.title }}
            </h1>
            <p class="text-[13px] text-gold-light/90">
              {{ publication.publisher }}
            </p>
          </div>
        </div>
      </div>

      <div class="bg-white p-8">
        <div class="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div
            class="rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-center"
          >
            <div class="font-display text-xl font-bold text-navy">
              {{ publication.year }}
            </div>
            <div class="mt-0.5 text-xs text-slate-500">Tahun Terbit</div>
          </div>
          <div
            class="rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-center"
          >
            <div class="font-display text-xl font-bold text-navy">
              {{ publication.pages }}
            </div>
            <div class="mt-0.5 text-xs text-slate-500">Halaman</div>
          </div>
          <div
            class="rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-center"
          >
            <div class="font-display text-xl font-bold text-navy">
              {{ publication.language }}
            </div>
            <div class="mt-0.5 text-xs text-slate-500">Bahasa</div>
          </div>
        </div>

        <div class="mb-7">
          <h2 class="mb-2 text-sm font-bold text-navy">Tentang Publikasi</h2>
          <p class="text-sm leading-relaxed text-slate-600">
            {{ publication.description }}
          </p>
        </div>

        <div v-if="publication.tags?.length" class="mb-7">
          <h2 class="mb-2 text-sm font-bold text-navy">Kata Kunci</h2>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tag in publication.tags"
              :key="tag"
              class="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600"
            >
              #{{ tag }}
            </span>
          </div>
        </div>

        <div class="mb-8 rounded-xl border border-indigo-100 bg-[#f8f9ff] p-5">
          <h2 class="mb-4 text-sm font-bold text-navy">
            Informasi Bibliografi
          </h2>
          <div class="grid grid-cols-1 gap-3 text-sm">
            <div v-for="row in bibliografi" :key="row.label" class="flex gap-3">
              <span class="w-28 shrink-0 font-medium text-slate-500">
                {{ row.label }}
              </span>
              <span class="text-slate-900">{{ row.value }}</span>
            </div>
          </div>
        </div>

        <div class="flex flex-col gap-3 sm:flex-row">
          <a
            :href="publication.pdfUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-linear-to-br from-rouge to-rouge-dark px-8 py-3.5 text-[15px] font-bold text-white no-underline transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(233,69,96,0.4)]"
          >
            <svg
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            Buka Dokumen PDF
          </a>
          <router-link
            to="/"
            class="inline-flex items-center justify-center rounded-xl border-2 border-navy px-7 py-3 text-center text-[15px] font-semibold text-navy no-underline transition-all duration-200 hover:bg-navy hover:text-white"
          >
            ← Kembali
          </router-link>
        </div>

        <p class="mt-5 text-center text-xs text-slate-500">
          Dokumen ini merupakan milik resmi Pemerintah Provinsi Kepulauan Bangka
          Belitung. Dilarang memperbanyak tanpa izin.
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { fetchPublikasiBySlug } from "../services/publikasiService.js";

export default {
  name: "DetailView",

  data() {
    return {
      publication: null,
      loading: true,
    };
  },

  computed: {
    bibliografi() {
      if (!this.publication) return [];
      return [
        { label: "Penerbit", value: this.publication.publisher },
        { label: "Kategori", value: this.publication.category },
        { label: "ISBN / ISSN", value: this.publication.isbn || "—" },
        { label: "Bahasa", value: this.publication.language },
        { label: "Halaman", value: `${this.publication.pages} hal.` },
        { label: "Format", value: "PDF Digital" },
      ];
    },
  },

  methods: {
    async loadDetail() {
      this.loading = true;
      try {
        this.publication = await fetchPublikasiBySlug(this.$route.params.slug);
      } catch (err) {
        console.error(err);
        this.publication = null;
      } finally {
        this.loading = false;
      }
    },
  },

  mounted() {
    this.loadDetail();
  },

  watch: {
    "$route.params.slug"() {
      this.loadDetail();
    },
  },
};
</script>
