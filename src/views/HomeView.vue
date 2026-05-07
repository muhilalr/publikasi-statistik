<template>
  <div>
    <section
      class="relative overflow-hidden bg-[linear-gradient(135deg,#0f3460_0%,#16213e_50%,#1a1a2e_100%)] px-5 lg:px-20 py-16"
    >
      <div class="absolute inset-0 opacity-40 overflow-hidden">
        <svg class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="pattern"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <g fill="#c9a84c" fill-opacity="0.08">
                <path
                  d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"
                />
              </g>
            </pattern>
          </defs>

          <rect width="100%" height="100%" fill="url(#pattern)" />
        </svg>
      </div>
      <div
        class="pointer-events-none absolute -right-24 -top-36 h-100 w-100 rounded-full bg-gold/10 blur-[80px]"
      ></div>
      <div
        class="pointer-events-none absolute -bottom-24 -left-20 h-100 w-100 rounded-full bg-rouge/10 blur-[80px]"
      ></div>

      <div class="relative z-10 mx-auto max-w-7xl">
        <div class="flex flex-col items-center gap-12 lg:flex-row">
          <div class="flex-1">
            <div
              class="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/15 px-4 py-1.5 text-xs font-semibold text-gold-light"
            >
              <span>✦</span>
              DISKOMINFO PROV. KEPULAUAN BANGKA BELITUNG
            </div>

            <h1
              class="font-display mb-4 text-4xl font-bold leading-tight text-white lg:text-5xl"
            >
              Publikasi
              <br />
              <span class="text-gold">Statistik Sektoral</span>
            </h1>

            <p class="mb-8 max-w-125 text-base leading-relaxed text-white/60">
              Akses kajian dan data statistik sektoral yang akurat sebagai
              referensi pengambilan keputusan dan dasar penelitian pembangunan
              daerah Bangka Belitung.
            </p>

            <div class="flex flex-wrap gap-8">
              <div v-for="s in heroStats" :key="s.label">
                <div class="font-display text-2xl font-bold text-gold">
                  {{ s.value }}
                </div>
                <div class="text-xs text-white/50">{{ s.label }}</div>
              </div>
            </div>
          </div>

          <div class="w-full lg:w-96">
            <div
              class="rounded-2xl border border-gold/20 bg-white/5 p-6 backdrop-blur-[10px]"
            >
              <p class="mb-3 text-sm font-semibold text-white">
                🔍 Cari Publikasi
              </p>

              <div class="relative">
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Judul, penerbit, tahun, kategori..."
                  class="w-full rounded-xl border border-gold/40 bg-white/10 py-3 pl-4 pr-10 text-sm text-white transition-all duration-300 placeholder:text-white/45 focus:border-gold focus:bg-white/15 focus:ring-[3px] focus:ring-gold/15"
                  @input="onSearch"
                />
                <button
                  v-if="searchQuery"
                  class="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-xl leading-none text-white/50 transition-colors hover:text-white"
                  @click="clearSearch"
                >
                  ×
                </button>
              </div>

              <div class="mt-4">
                <p class="mb-2 text-xs text-white/45">Filter Tahun</p>
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="yr in availableYears"
                    :key="yr"
                    :class="yearChipClass(yr)"
                    @click="toggleYear(yr)"
                  >
                    {{ yr }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <main class="mx-auto max-w-7xl px-5 py-12">
      <div class="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="font-display text-2xl font-bold text-navy">
            Daftar Publikasi
          </h2>
          <p class="mt-1 text-sm text-slate-500">
            <template v-if="!loading">
              Menampilkan <strong>{{ meta.total }}</strong> publikasi
              <template v-if="searchQuery || selectedYears.length">
                · pencarian "<em>{{
                  searchQuery || selectedYears.join(", ")
                }}</em
                >"
              </template>
            </template>
            <template v-else>Memuat data...</template>
          </p>
        </div>

        <select
          v-model="sortBy"
          class="cursor-pointer rounded-xl border border-navy/15 bg-white px-3 py-2 text-sm text-navy"
          @change="onSortChange"
        >
          <option value="newest">🗓 Terbaru</option>
          <option value="oldest">🗓 Terlama</option>
          <option value="az">🔤 A - Z</option>
          <option value="za">🔤 Z - A</option>
        </select>
      </div>

      <div v-if="loading" class="grid grid-cols-1 gap-5 md:grid-cols-2">
        <SkeletonCard v-for="n in 6" :key="n" />
      </div>

      <div v-else-if="publications.length === 0" class="py-24 text-center">
        <div class="mb-4 text-7xl opacity-30">📭</div>
        <h3 class="text-xl font-semibold text-navy">
          Publikasi Tidak Ditemukan
        </h3>
        <p class="mt-2 text-sm text-slate-500">
          Coba ubah kata kunci atau hapus filter yang dipilih.
        </p>
        <button
          class="mt-6 cursor-pointer rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.04] hover:bg-rouge hover:shadow-[0_6px_20px_rgba(233,69,96,0.35)]"
          @click="resetFilters"
        >
          Reset Pencarian
        </button>
      </div>

      <transition-group
        v-else
        name="card"
        tag="div"
        class="grid grid-cols-1 gap-5 md:grid-cols-2"
      >
        <PublicationCard
          v-for="item in publications"
          :key="item.id"
          :item="item"
        />
      </transition-group>

      <AppPagination
        :current-page="currentPage"
        :total-pages="meta.last_page"
        @change="onPageChange"
      />
    </main>
  </div>
</template>

<script>
import {
  fetchPublikasi,
  getAvailableYears,
} from "../services/publikasiService.js";
import PublicationCard from "../components/PublicationCard.vue";
import SkeletonCard from "../components/SkeletonCard.vue";
import AppPagination from "../components/AppPagination.vue";

export default {
  name: "HomeView",

  components: { PublicationCard, SkeletonCard, AppPagination },

  data() {
    return {
      publications: [],
      meta: { total: 0, current_page: 1, last_page: 1 },
      loading: false,
      searchQuery: "",
      selectedYears: [],
      sortBy: "newest",
      currentPage: 1,
      perPage: 6,
      searchTimeout: null,
      availableYears: getAvailableYears(),
    };
  },

  computed: {
    heroStats() {
      return [
        { value: this.meta.total || "—", label: "Publikasi Tersedia" },
        { value: this.availableYears.length, label: "Tahun Edisi" },
        { value: 3, label: "Instansi Penerbit" },
      ];
    },
  },

  methods: {
    async loadData() {
      this.loading = true;
      try {
        const res = await fetchPublikasi({
          page: this.currentPage,
          perPage: this.perPage,
          search: this.searchQuery,
          years: this.selectedYears,
          sort: this.sortBy,
        });
        this.publications = res.data;
        this.meta = res.meta;
      } catch (err) {
        console.error(err);
        this.publications = [];
      } finally {
        this.loading = false;
      }
    },

    yearChipClass(year) {
      return [
        "rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 cursor-pointer",
        this.selectedYears.includes(year)
          ? "bg-gold text-[#1a1a2e]"
          : "border border-white/15 bg-white/[0.08] text-white/60",
      ];
    },

    onSearch() {
      clearTimeout(this.searchTimeout);
      this.searchTimeout = setTimeout(() => {
        this.currentPage = 1;
        this.loadData();
      }, 350);
    },

    clearSearch() {
      this.searchQuery = "";
      this.currentPage = 1;
      this.loadData();
    },

    toggleYear(year) {
      const idx = this.selectedYears.indexOf(year);
      if (idx === -1) this.selectedYears.push(year);
      else this.selectedYears.splice(idx, 1);
      this.currentPage = 1;
      this.loadData();
    },

    onSortChange() {
      this.currentPage = 1;
      this.loadData();
    },

    onPageChange(page) {
      this.currentPage = page;
      this.loadData();
    },

    resetFilters() {
      this.searchQuery = "";
      this.selectedYears = [];
      this.sortBy = "newest";
      this.currentPage = 1;
      this.loadData();
    },
  },

  mounted() {
    this.loadData();
  },
};
</script>
