<script setup>
const props = defineProps({
  active: {
    type: String,
    default: 'course',
  },
})

const navItems = [
  { key: 'course', label: '课程精选', href: '/courseCenter/course', icon: '/assets/course-center/head-course-icon@2x.png', cls: 'item-1' },
  { key: 'skill', label: '技能专区', href: '/courseCenter/skill/list', icon: '/assets/course-center/head-skill-icon@2x.png', cls: 'item-2' },
  { key: 'job', label: '岗位学习', href: '/courseCenter/job/list', icon: '/assets/course-center/head-job-icon@2x.png', cls: 'item-3' },
  { key: 'topic', label: '前沿热门', href: '/courseCenter/topic/guideHot', icon: '/assets/course-center/head-guide-icon@2x.png', cls: 'item-4' },
  { key: 'new', label: '新上好课', href: '/courseCenter/topic/new', icon: '/assets/course-center/head-hot-icon@2x.png', cls: 'item-5' },
  { key: 'training', label: '训练营', href: '/online-bootcamp', icon: '/assets/course-center/head-book-icon@2x.png', cls: 'item-6' },
  { key: 'wot', label: 'WOT', href: 'https://wot.51cto.com/', icon: '/assets/course-center/head-wot-icon@2x.png', cls: 'item-7' },
]

function isExternal(href) {
  return /^https?:\/\//.test(href || '')
}
</script>

<template>
  <div class="head-nav-container">
    <div class="head-box">
      <a
        v-for="item in navItems"
        :key="item.key"
        class="head-item"
        :class="[item.cls, { active: props.active === item.key }]"
        :href="item.href"
        :target="isExternal(item.href) ? '_blank' : undefined"
        :rel="isExternal(item.href) ? 'noopener noreferrer' : undefined"
      >
        <span class="item-icon-box">
          <span class="item-icon">
            <img :src="item.icon" :alt="item.label">
          </span>
        </span>
        <span class="item-txt">{{ item.label }}</span>
      </a>
    </div>
  </div>
</template>

<style scoped>
.head-nav-container{
  width:1200px;
  max-width:calc(100vw - 48px);
  margin:0 auto;
  padding:7px 40px 0;
  display:flex;
  justify-content:space-between;
}
.head-box{
  display:flex;
  flex-wrap:wrap;
}
.head-item{
  width:58px;
  min-width:58px;
  margin:14px 25px 0 0;
  color:#222;
  text-align:center;
  text-decoration:none;
  cursor:pointer;
}
.head-item:last-child{
  margin-right:0;
}
.item-icon-box{
  width:44px;
  height:44px;
  padding:1px;
  display:block;
  margin:0 auto;
  border:1px solid transparent;
  border-radius:50%;
}
.item-icon{
  width:40px;
  height:40px;
  display:grid;
  place-items:center;
  border-radius:50%;
  overflow:hidden;
}
.item-icon img{
  width:40px;
  height:40px;
  display:block;
}
.item-txt{
  display:block;
  margin-top:10px;
  color:#222;
  font-size:14px;
  line-height:20px;
  letter-spacing:0;
  white-space:nowrap;
}
.head-item:hover .item-txt,
.head-item.active .item-txt{
  color:#6a47e5;
}
.head-item:hover .item-icon-box,
.head-item.active .item-icon-box{
  border-color:rgba(106,71,229,.4);
}

</style>
