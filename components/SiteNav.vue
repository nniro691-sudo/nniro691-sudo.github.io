<script setup>
const props = defineProps({
  activeKey: {
    type: String,
    default: 'index',
  },
})

defineEmits(['trial'])

const navItems = [
  { href: '/', key: 'index', label: '首页' },
  { href: '/ai-talent', key: 'ai-talent', label: 'AI人才' },
  { href: '/consulting', key: 'consulting', label: '人才咨询' },
  { href: '/assessment', key: 'assessment', label: 'AI测评' },
  {
    href: '/#services',
    key: 'online-learning',
    label: '在线学习',
    children: [
      { href: '/online-course', key: 'online-course-content', label: '在线课程内容', desc: '企业技术学习内容库', icon: 'fas fa-book-open' },
      { href: '/online-operation', key: 'online-operation', label: '在线运营服务', desc: '学习运营与数据看板', icon: 'fas fa-chart-line' },
      { href: '/online-bootcamp', key: 'online-bootcamp', label: '在线训练营', desc: '项目制线上训战', icon: 'fas fa-graduation-cap' },
    ],
  },
  { href: '/course', key: 'course', label: '实战课程' },
  { href: '/pro-certification', key: 'pro-certification', label: '认证课程' },
  { href: '/ai-research', key: 'ai-research', label: 'AI智研会' },
  { href: '/cases', key: 'cases', label: '客户案例' },
  { href: '/about', key: 'about', label: '关于我们' },
]

function isActive(item) {
  return props.activeKey === item.key || item.children?.some((child) => child.key === props.activeKey)
}
</script>

<template>
  <nav class="nav" id="site-nav">
    <div class="container">
      <NuxtLink class="brand" to="/">
        <img src="/assets/common/logo.png" alt="51CTO">
        <span class="name">企业学院</span>
      </NuxtLink>

      <div class="menu">
        <template v-for="item in navItems" :key="item.key">
          <div v-if="item.children" class="nav-drop" :class="{ active: isActive(item) }">
            <a
              :href="item.href"
              :data-key="item.key"
              class="nav-drop-trigger"
              :class="{ active: isActive(item) }"
              @click.prevent
            >
              {{ item.label }} <i class="fas fa-chevron-down"></i>
            </a>
            <div class="nav-drop-menu" :data-count="item.children.length">
              <div class="nav-drop-inner">
                <div class="nav-drop-grid">
                  <NuxtLink
                    v-for="child in item.children"
                    :key="child.key"
                    class="nav-drop-card"
                    :to="child.href"
                    :data-key="child.key"
                  >
                    <span class="nav-drop-ic"><i :class="child.icon"></i></span>
                    <span class="nav-drop-copy">
                      <strong>{{ child.label }}</strong>
                      <em>{{ child.desc }}</em>
                    </span>
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>

          <NuxtLink
            v-else
            :to="item.href"
            :data-key="item.key"
            :class="{ active: isActive(item) }"
          >
            {{ item.label }}
          </NuxtLink>
        </template>
      </div>

      <div class="nav-tail">
        <a class="nav-cta" href="#" data-type="trial" @click.prevent="$emit('trial', 'trial')">申请试用</a>
        <div class="nav-right-drop">
          <a class="nav-right-trigger" href="#" @click.prevent>51CTO <i class="fas fa-chevron-down"></i></a>
          <div class="nav-right-menu">
            <a href="https://edu.51cto.com/" target="_blank" rel="noopener noreferrer">51CTO学堂</a>
            <a href="https://e.51cto.com/" target="_blank" rel="noopener noreferrer">51CTO精培</a>
            <a href="https://www.51cto.com/" target="_blank" rel="noopener noreferrer">51CTO媒体</a>
            <a href="https://blog.51cto.com/" target="_blank" rel="noopener noreferrer">51CTO博客</a>
          </div>
        </div>
      </div>

    </div>
  </nav>
</template>
