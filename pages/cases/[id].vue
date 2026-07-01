<script setup>
import { casesData } from '~/data/cases'

const route = useRoute()

const caseItem = computed(() => {
  return casesData.find((item) => item.id === String(route.params.id)) || casesData[0]
})

const caseNumber = computed(() => Number.parseInt(caseItem.value.id, 10))

const heroBg = computed(() => {
  const bgNum = (caseNumber.value % 7) + 1
  const ext = bgNum === 1 || bgNum === 7 ? 'jpeg' : bgNum === 6 ? 'png' : 'jpg'
  return `/assets/case_bg/case-${bgNum}.${ext}`
})

const bodyHtml = computed(() => {
  const item = caseItem.value
  let html = ''
  if (item.bg) html += '<h3>客户背景</h3>' + item.bg
  if (item.challenge) html += '<h3>项目挑战</h3>' + item.challenge
  if (item.solution) html += '<h3>解决方案</h3>' + item.solution
  if (item.outcome) html += '<h3>项目成果</h3>' + item.outcome
  if (item.value) html += '<h3>客户价值</h3>' + item.value
  if (caseNumber.value >= 1 && caseNumber.value <= 15) {
    html += `<div class="case-detail-picture"><img src="/assets/case_picture/${caseNumber.value}.png" alt="${item.title}"></div>`
  }
  return html
})

const otherCases = computed(() => {
  return casesData.filter((item) => item.id !== caseItem.value.id).slice(0, 5)
})

function iconFor(title) {
  if (title.includes('银行') || title.includes('股份行') || title.includes('国有行')) return 'fa-building-columns'
  if (title.includes('能源')) return 'fa-bolt'
  if (title.includes('保险')) return 'fa-shield-halved'
  if (title.includes('云服务')) return 'fa-cloud'
  if (title.includes('联通') || title.includes('移动') || title.includes('通信')) return 'fa-satellite-dish'
  return 'fa-file-alt'
}

useHead(() => ({
  title: `${caseItem.value.title} — 51CTO 企业学院`,
  bodyAttrs: {
    'data-page': 'cases',
    id: 'top',
  },
}))
</script>

<template>
  <section class="case-hero" data-screen-label="01 Hero">
    <img :src="heroBg" alt="" id="hero-bg">
    <div class="container">
      <div class="breadcrumbs">
        <NuxtLink to="/cases">客户案例</NuxtLink>
        <i class="fas fa-chevron-right" style="font-size:10px;margin:0 6px"></i>
        <span>案例详情</span>
      </div>
      <span class="tag"><i class="fas fa-tag"></i>典型案例</span>
      <h1>{{ caseItem.title }}</h1>
    </div>
  </section>

  <section class="section" style="padding-top:0; padding-bottom:32px;" data-screen-label="02 Summary">
    <div class="container">
      <div class="case-summary">
        <div>
          <h2>案例摘要</h2>
          <div v-html="caseItem.summary"></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:0" data-screen-label="03 Body">
    <div class="container">
      <div class="body-grid">
        <div class="body-main reveal in">
          <div v-html="bodyHtml"></div>

          <div class="case-bottom-cta">
            <div class="cta-text">
              <h3>想要实现类似的业务效果？</h3>
              <p>与 51CTO 资深专家探讨，获取专属企业解决方案。</p>
            </div>
            <a class="btn btn-primary js-trial-btn" href="#" data-type="consult">免费获取方案 <i class="fas fa-arrow-right"></i></a>
          </div>
        </div>
        <aside>
          <div class="aside-card cta-aside">
            <div class="cta-aside-ic"><i class="fas fa-headset"></i></div>
            <h4>获取专属解决方案</h4>
            <p>量身定制企业数智化人才培养计划</p>
            <a class="btn btn-primary js-trial-btn" href="#" data-type="consult" style="width:100%; justify-content:center;">立即咨询</a>
          </div>

          <div class="aside-card">
            <h4>更多案例</h4>
            <ul>
              <li v-for="item in otherCases" :key="item.id">
                <NuxtLink :to="`/cases/${item.id}`" class="aside-case-item">
                  <div class="aside-case-title">{{ item.title }}</div>
                  <div class="aside-case-meta"><i class="fas" :class="iconFor(item.title)"></i> 查看详情</div>
                </NuxtLink>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style>
.case-hero{
  padding-top:140px;padding-bottom:80px;position:relative;overflow:hidden;color:#fff;
  min-height: 500px;
}
.case-hero::before{content:'';position:absolute;inset:0;
  background:linear-gradient(135deg,rgba(0,0,0,0.55) 0%,rgba(0,0,0,0.35) 60%,rgba(0,0,0,0.15) 100%);z-index:1}
.case-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0}
.case-hero .container{position:relative;z-index:2}
.case-hero .breadcrumbs{font-size:13px;opacity:0.86;margin-bottom:18px}
.case-hero .breadcrumbs a{color:rgba(255,255,255,0.88)}
.case-hero .breadcrumbs a:hover{color:#fff}
.case-hero .tag{
  display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;
  background:rgba(255,255,255,0.18);color:#fff;font-size:12px;font-weight:600;backdrop-filter:blur(8px);
  margin-bottom:14px;
}
.case-hero h1{
  font-size:42px;font-weight:800;margin:0 0 16px;line-height:1.3;max-width:780px;
  background: linear-gradient(90deg, #ffffff 0%, #ff99a8 10%, #ffffff 50%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.case-hero p{margin:0;font-size:16px;color:rgba(255,255,255,0.88);line-height:1.8;max-width:680px}
.case-hero .meta{display:flex;gap:24px;margin-top:24px;flex-wrap:wrap}
.case-hero .meta span{font-size:13px;color:rgba(255,255,255,0.86)}
.case-hero .meta span b{color:#fff;font-weight:700;margin-right:6px}

.case-summary{
  display:grid;grid-template-columns:1fr;gap:32px;
  background:#fff;border:1px solid var(--line);border-radius:20px;padding:36px;box-shadow:var(--shadow-card);
  margin-top:-60px;position:relative;z-index:3;
}
.case-summary h2{margin:0 0 16px;font-size:22px;font-weight:800;color:var(--ink-2)}
.case-summary p{font-size:15px;line-height:1.85;color:var(--muted-2);margin:0 0 14px}

.body-grid{display:grid;grid-template-columns:1fr 320px;gap:36px;margin-top:12px}
.body-grid aside { position: sticky; top: 96px; align-self: start; }
.body-main h3{margin:24px 0 14px;font-size:20px;font-weight:800;color:var(--ink-2);display:flex;align-items:center;gap:10px}
.body-main h3:first-child{margin-top:0}
.body-main h3::before{content:'';width:4px;height:18px;border-radius:999px;background:var(--red)}
.body-main p{font-size:15px;line-height:1.85;color:var(--ink-2);margin:0 0 12px}
.body-main ul{padding-left:24px;margin:0 0 16px}
.body-main li{margin:8px 0;font-size:14px;color:var(--ink-2);line-height:1.7}
.case-detail-picture{
  margin-top:32px;border-radius:16px;overflow:hidden;
  border:1px solid var(--line);box-shadow:var(--shadow-card);
}
.case-detail-picture img{width:100%;height:auto;display:block}

.aside-card{
  background:#fff;border:1px solid var(--line);border-radius:16px;padding:24px;
  box-shadow:var(--shadow-card);margin-bottom:18px;
}
.aside-card h4{margin:0 0 12px;font-size:15px;font-weight:800;color:var(--ink-2)}
.aside-card ul{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:10px}
.aside-card ul li{font-size:13px;color:var(--ink-2);display:flex;align-items:center;gap:8px}
.aside-card ul li i{color:var(--red);font-size:11px}

/* 留资入口样式 */
.case-bottom-cta {
  margin-top: 48px;
  padding: 32px 40px;
  background: linear-gradient(135deg, #fff8fa 0%, #f7faff 100%);
  border: 1px solid rgba(255,20,69,0.1);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  box-shadow: 0 12px 28px rgba(255,20,69,0.04);
}
.case-bottom-cta .cta-text h3 {
  margin: 0 0 8px;
  font-size: 20px;
  color: var(--ink-2);
}
.case-bottom-cta .cta-text h3::before {
  display: none;
}
.case-bottom-cta .cta-text p {
  margin: 0;
  font-size: 14px;
  color: var(--muted-2);
}
.cta-aside {
  background: linear-gradient(180deg, #fff 0%, #fff8fa 100%);
  border-color: rgba(255,20,69,0.15);
  text-align: center;
}
.cta-aside-ic {
  width: 48px; height: 48px; border-radius: 50%;
  background: linear-gradient(135deg, var(--red), var(--red-soft));
  color: #fff; font-size: 20px; display: grid; place-items: center;
  margin: 0 auto 16px;
  box-shadow: 0 8px 16px rgba(255,20,69,0.2);
}
.cta-aside h4 {
  font-size: 18px; margin-bottom: 8px;
}
.cta-aside p {
  font-size: 13px; color: var(--muted-2); margin: 0 0 20px; line-height: 1.6;
}
@media (max-width:640px){
  .case-bottom-cta { flex-direction: column; text-align: center; padding: 24px; }
}

@media (max-width:1080px){
  .case-summary{grid-template-columns:1fr}
  .body-grid{grid-template-columns:1fr}
}



#aside-cases-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.aside-case-item {
  display: block;
  text-decoration: none;
  background: #fbfbfd;
  border: 1px solid rgba(20,32,56,0.05);
  border-radius: 12px;
  padding: 16px;
  transition: all 0.25s ease;
  position: relative;
  overflow: hidden;
}
.aside-case-item:hover {
  background: #fff;
  border-color: rgba(255,20,69,0.15);
  box-shadow: 0 8px 24px rgba(20,32,56,0.06);
  transform: translateY(-2px);
}
.aside-case-item::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--red);
  opacity: 0;
  transition: opacity 0.25s ease;
}
.aside-case-item:hover::before {
  opacity: 1;
}
.aside-case-title {
  color: var(--ink-2);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
  margin-bottom: 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.2s;
}
.aside-case-item:hover .aside-case-title {
  color: var(--red-deep);
}
.aside-case-meta {
  color: var(--muted-2);
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.aside-case-meta i {
  color: var(--red);
  opacity: 0.6;
}
</style>
