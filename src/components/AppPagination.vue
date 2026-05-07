<template>
  <div v-if="totalPages > 1">
    <div class="mt-12 flex items-center justify-center gap-2">
      <button
        :class="pageButtonClass(currentPage === 1)"
        :disabled="currentPage === 1"
        @click="$emit('change', currentPage - 1)"
      >
        ‹
      </button>

      <template v-for="(p, index) in pageNumbers" :key="index">
        <span v-if="p === '...'" class="select-none px-1 text-slate-400"
          >…</span
        >
        <button
          v-else
          :class="pageButtonClass(false, p === currentPage)"
          @click="$emit('change', p)"
        >
          {{ p }}
        </button>
      </template>

      <button
        :class="pageButtonClass(currentPage === totalPages)"
        :disabled="currentPage === totalPages"
        @click="$emit('change', currentPage + 1)"
      >
        ›
      </button>
    </div>

    <p class="mt-3 text-center text-xs text-slate-500">
      Halaman {{ currentPage }} dari {{ totalPages }}
    </p>
  </div>
</template>

<script>
export default {
  name: "AppPagination",

  props: {
    currentPage: { type: Number, required: true },
    totalPages: { type: Number, required: true },
  },

  emits: ["change"],

  computed: {
    pageNumbers() {
      const { totalPages: total, currentPage: cur } = this;
      if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
      const pages = [1];
      if (cur > 3) pages.push("...");
      for (
        let p = Math.max(2, cur - 1);
        p <= Math.min(total - 1, cur + 1);
        p++
      ) {
        pages.push(p);
      }
      if (cur < total - 2) pages.push("...");
      pages.push(total);
      return pages;
    },
  },

  methods: {
    pageButtonClass(disabled, active = false) {
      return [
        "flex h-9 w-9 items-center justify-center rounded-xl border text-sm font-semibold transition-all duration-200",

        active
          ? "border-navy bg-navy text-white shadow-[0_4px_12px_rgba(15,52,96,0.35)]"
          : "border-navy/15 bg-white text-slate-900 hover:border-navy hover:text-navy",

        disabled
          ? "cursor-not-allowed opacity-35 hover:border-navy/15 hover:text-slate-900"
          : "cursor-pointer",
      ];
    },
  },
};
</script>
