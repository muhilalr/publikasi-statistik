<template>
  <footer class="mt-8 border-t border-navy/10 py-8 text-center">
    <p class="text-xs text-slate-500">
      &copy; {{ year }} KOMINFO PROV. KEPULAUAN BANGKA BELITUNG · All rights
      reserved · v2.0.0
    </p>
  </footer>
</template>

<script>
export default {
  name: "AppFooter",
  computed: {
    year() {
      return new Date().getFullYear();
    },
  },
};
</script>
