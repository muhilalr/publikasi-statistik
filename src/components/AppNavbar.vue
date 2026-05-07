<template>
  <nav
    class="sticky top-0 z-50 border-b border-gold/25 bg-navy/95 backdrop-blur-xl"
  >
    <div
      class="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-20 py-3"
    >
      <router-link to="/" class="flex items-center gap-3 no-underline">
        <div
          class="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-gold to-gold-light text-lg"
        >
          📊
        </div>
        <div>
          <div class="font-display text-sm font-bold leading-tight text-white">
            Publikasi Statistik
          </div>
          <div class="text-xs text-gold/80">Kepulauan Bangka Belitung</div>
        </div>
      </router-link>

      <router-link
        to="/"
        class="flex items-center gap-1 text-sm text-white no-underline transition-opacity hover:text-white/60 hover:opacity-100"
      >
        <span>🏠</span>
        <span class="hidden sm:inline">Beranda</span>
      </router-link>
    </div>
  </nav>
</template>

<script>
export default {
  name: "AppNavbar",
};
</script>
