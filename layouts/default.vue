<script setup>
import { initReveal } from '~/composables/useSiteEffects'

const route = useRoute()

const trialOpen = ref(false)
const trialType = ref('trial')
const phoneOpen = ref(false)
const wechatOpen = ref(false)

const activeKey = computed(() => {
  if (route.path === '/') return 'index'
  if (route.path.startsWith('/cases/')) return 'cases'
  if (route.path === '/cases') return 'cases'
  if (route.path === '/online-cases') return 'online-cases'
  if (route.path === '/online-course') return 'online-course-content'
  if (route.path.startsWith('/courseCenter/') || route.path === '/course/detail') return 'online-course-content'
  return route.path.replace(/^\//, '') || 'index'
})

function openTrial(type = 'trial') {
  trialType.value = type
  trialOpen.value = true
}

function getAnchorOffset() {
  const nav = document.getElementById('site-nav')
  return (nav?.offsetHeight || 72) + 16
}

function scrollToHash(hash, behavior = 'smooth') {
  if (!hash || hash === '#') return false

  const target = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!target) return false

  const top = target.getBoundingClientRect().top + window.scrollY - getAnchorOffset()
  window.scrollTo({ top: Math.max(0, top), behavior })
  return true
}

let hashScrollToken = 0

function scheduleHashScroll(hash, behavior = 'smooth') {
  const token = ++hashScrollToken
  ;[0, 80, 180, 360, 720].forEach((delay) => {
    window.setTimeout(() => {
      if (token !== hashScrollToken) return
      if (scrollToHash(hash, behavior)) hashScrollToken += 1
    }, delay)
  })
}

function scrollToPageTop(behavior = 'smooth') {
  hashScrollToken += 1
  window.setTimeout(() => {
    window.scrollTo({ top: 0, behavior })
  }, 0)
}

function handleBodyClick(event) {
  const target = event.target
  if (!(target instanceof Element)) return

  const trialTarget = target.closest('.nav-cta, .side-cta, .js-trial-btn')
  if (trialTarget) {
    event.preventDefault()
    openTrial(trialTarget.getAttribute('data-type') || 'trial')
    return
  }

  if (target.closest('.js-phone-btn, [data-side-action="phone"]')) {
    event.preventDefault()
    phoneOpen.value = true
    return
  }

  if (target.closest('[data-side-action="wechat"]')) {
    event.preventDefault()
    wechatOpen.value = true
    return
  }

  const hashTarget = target.closest('a[href*="#"]')
  if (hashTarget instanceof HTMLAnchorElement) {
    const url = new URL(hashTarget.href, window.location.href)
    const isSamePage = url.origin === window.location.origin && url.pathname === window.location.pathname
    if (isSamePage && scrollToHash(url.hash)) {
      event.preventDefault()
      window.history.pushState(null, '', `${url.pathname}${url.search}${url.hash}`)
    }
  }
}

onMounted(() => {
  document.body.addEventListener('click', handleBodyClick)
  nextTick(() => {
    initReveal()
    if (route.hash) scheduleHashScroll(route.hash, 'auto')
  })
})

onBeforeUnmount(() => {
  document.body.removeEventListener('click', handleBodyClick)
})

watch(
  () => route.fullPath,
  (to, from) => nextTick(() => {
    initReveal()
    if (route.hash) {
      scheduleHashScroll(route.hash, 'smooth')
      return
    }
    if (to !== from) scrollToPageTop('smooth')
  }),
)
</script>

<template>
  <SiteNav :active-key="activeKey" @trial="openTrial" />
  <slot />
  <SiteFooter />
  <SiteSide />
  <TrialModal v-model:open="trialOpen" :type="trialType" />
  <PhoneModal v-model:open="phoneOpen" />
  <WechatModal v-model:open="wechatOpen" />
</template>
