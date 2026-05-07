<template>
  <div
    class="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-navy/10 bg-white p-5 transition-all duration-300 hover:border-navy/20 hover:shadow-[0_24px_48px_rgba(15,52,96,0.14)]"
  >
    <div
      class="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-navy transition-transform duration-300 group-hover:scale-x-100"
    ></div>

    <div class="shrink-0">
      <img
        v-if="item.cover"
        :src="item.cover"
        :alt="item.title"
        class="h-27 w-22 rounded-lg border border-navy/10 object-cover"
        @error="(e) => (e.target.style.display = 'none')"
      />
      <div
        v-else
        class="flex h-27 w-22 items-center justify-center rounded-lg bg-linear-to-br from-sky-100 to-slate-200 text-3xl"
      >
        📗
      </div>
    </div>

    <div class="flex min-w-0 flex-1 flex-col gap-1.5">
      <div class="flex flex-wrap gap-1.5">
        <span
          class="rounded-full bg-linear-to-br from-gold to-[#b8943c] px-2.5 py-1 text-[11px] font-bold tracking-[0.5px] text-white"
        >
          {{ item.year }}
        </span>
        <span
          class="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-600"
        >
          {{ item.category }}
        </span>
      </div>

      <h3
        class="font-display max-h-10 overflow-hidden text-sm font-bold leading-5 text-navy"
      >
        {{ item.title }}
      </h3>

      <p class="text-xs leading-snug text-slate-500">
        {{ item.publisher }}
      </p>

      <div
        class="mt-2 flex items-center justify-between border-t border-navy/5 pt-2"
      >
        <span class="flex items-center gap-1 text-xs text-slate-500">
          <span>📄</span>
          {{ item.pages }} hal.
        </span>
        <router-link :to="{ name: 'detail', params: { slug: item.slug } }">
          <button
            class="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-4 py-2 text-xs font-semibold whitespace-nowrap text-white transition-all duration-200 hover:scale-[1.04]"
          >
            Lihat Detail
            <svg
              width="13"
              height="13"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "PublicationCard",
  props: {
    item: { type: Object, required: true },
  },
};
</script>
