<template>
  <div
    class="flex min-h-96 flex-col items-center justify-center px-5 py-24 text-center"
  >
    <div class="mb-6 text-8xl opacity-25">🗺️</div>
    <h1 class="font-display mb-2 text-4xl font-bold text-navy">404</h1>
    <p class="mb-1 text-lg font-semibold text-navy">Halaman Tidak Ditemukan</p>
    <p class="mb-8 text-sm text-slate-500">
      Halaman yang Anda cari tidak ada atau telah dipindahkan.
    </p>
    <router-link to="/">
      <button
        class="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.04] hover:bg-rouge hover:shadow-[0_6px_20px_rgba(233,69,96,0.35)]"
      >
        ← Kembali ke Beranda
      </button>
    </router-link>
  </div>
</template>

<script>
export default { name: "NotFoundView" };
</script>
