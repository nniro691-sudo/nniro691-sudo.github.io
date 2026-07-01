<script setup>
import { fillMarquee as runFillMarquee, initReveal } from '~/composables/useSiteEffects'

useHead({
  title: "客户案例 - 51CTO企业学堂",
  bodyAttrs: {
    'data-page': "online-cases",
    id: "top",
  },
})

onMounted(() => {
  initReveal()
})
</script>

<template>
<img class="mock-page-image" src="/assets/mock/mock-cases.png" alt="客户案例">
</template>

<style>
body[data-page="online-cases"] {
      margin: 0;
      padding: 72px 0 0 0;
      background-color: #fff;
    }
    body[data-page="online-cases"] .mock-page-image {
      max-width: 100%;
      width: auto;
      margin: 0 auto;
      display: block;
    }
</style>
