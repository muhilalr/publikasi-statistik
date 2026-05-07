<template>
  <div
    class="flex items-start gap-4 overflow-hidden rounded-2xl border border-navy/10 bg-white p-5"
  >
    <div
      class="h-[108px] w-[88px] shrink-0 rounded-lg bg-[linear-gradient(90deg,#f0f0f0_25%,#e0e0e0_50%,#f0f0f0_75%)] bg-[length:200%_100%] animate-shimmer"
    ></div>
    <div class="flex flex-1 flex-col gap-3 pt-1">
      <div class="flex gap-2">
        <div
          class="h-5 w-16 rounded-full bg-[linear-gradient(90deg,#f0f0f0_25%,#e0e0e0_50%,#f0f0f0_75%)] bg-[length:200%_100%] animate-shimmer"
        ></div>
        <div
          class="h-5 w-20 rounded-full bg-[linear-gradient(90deg,#f0f0f0_25%,#e0e0e0_50%,#f0f0f0_75%)] bg-[length:200%_100%] animate-shimmer"
        ></div>
      </div>
      <div
        class="h-4 w-11/12 rounded-lg bg-[linear-gradient(90deg,#f0f0f0_25%,#e0e0e0_50%,#f0f0f0_75%)] bg-[length:200%_100%] animate-shimmer"
      ></div>
      <div
        class="h-4 w-8/12 rounded-lg bg-[linear-gradient(90deg,#f0f0f0_25%,#e0e0e0_50%,#f0f0f0_75%)] bg-[length:200%_100%] animate-shimmer"
      ></div>
      <div
        class="mt-1 h-3 w-7/12 rounded-lg bg-[linear-gradient(90deg,#f0f0f0_25%,#e0e0e0_50%,#f0f0f0_75%)] bg-[length:200%_100%] animate-shimmer"
      ></div>
      <div class="mt-2 flex justify-between">
        <div
          class="h-3 w-16 rounded-lg bg-[linear-gradient(90deg,#f0f0f0_25%,#e0e0e0_50%,#f0f0f0_75%)] bg-[length:200%_100%] animate-shimmer"
        ></div>
        <div
          class="h-7 w-24 rounded-xl bg-[linear-gradient(90deg,#f0f0f0_25%,#e0e0e0_50%,#f0f0f0_75%)] bg-[length:200%_100%] animate-shimmer"
        ></div>
      </div>
    </div>
  </div>
</template>

<script>
export default { name: "SkeletonCard" };
</script>
