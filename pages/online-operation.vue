<script setup>
import { casesData } from '~/data/cases'
import {
  activityCards,
  dataCards,
  managerService,
  moreServices,
  operationHero,
} from '~/data/onlineOperation'

useHead({
  title: '在线运营服务 - 51CTO企业学堂',
  bodyAttrs: {
    'data-page': 'online-operation',
    id: 'top',
  },
})

const caseCards = computed(() => casesData.slice(0, 3).map((item) => ({
  id: item.id,
  title: item.title,
  summary: stripHtml(item.summary),
  image: `/assets/case_picture/${item.id}.png`,
})))

function stripHtml(html = '') {
  return html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
}
</script>

<template>
  <main class="online-operation-page">
    <section class="operation-hero">
      <div class="operation-inner">
        <div class="operation-hero-copy">
          <h1>
            <span>专业团队托管式服务，</span>
            <span>更好取得培训成果</span>
          </h1>
          <p>{{ operationHero.subtitle }}</p>
          <a class="operation-primary-btn js-trial-btn" href="#" data-type="trial">{{ operationHero.cta }}</a>
        </div>
      </div>
    </section>

    <section class="managed-service-section">
      <div class="operation-inner managed-inner">
        <div class="managed-copy">
          <h2>{{ managerService.title }}</h2>
          <p>{{ managerService.desc }}</p>
        </div>
        <div class="managed-visual">
          <div class="managed-message">
            {{ managerService.greeting }}
            <p v-for="(item, index) in managerService.items" :key="item">{{ index + 1 }}、{{ item }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="operation-flow-section">
      <h2>全周期的学习服务流程 <span>对企业</span></h2>
      <div class="operation-flow-bg" aria-label="全周期的学习服务流程">
        <span>需求确认</span>
        <span>方案制定</span>
        <span>平台培训</span>
        <span>活动运营</span>
        <span>持续优化</span>
      </div>
    </section>

    <section class="operation-data-section">
      <h2>打造精密科学数据体系，精准把握运营脉搏</h2>
      <div class="operation-data-cards">
        <article
          v-for="(item, index) in dataCards"
          :key="item.title"
          class="operation-data-card"
          :class="`data-card-${index}`"
        >
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </article>
      </div>
    </section>

    <section class="activity-section">
      <h2>丰富的促学活动，持续提升学习兴趣</h2>
      <div class="activity-grid">
        <article v-for="item in activityCards" :key="item.title" class="activity-card">
          <img :src="item.icon" :alt="item.title">
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="more-service-section">
      <h2>更多服务，为合作伙伴长期成功提供持续动力</h2>
      <div class="more-service-grid">
        <article
          v-for="item in moreServices"
          :key="item.title"
          class="more-service-card"
          :style="{ '--service-bg': `url(${item.bg})`, '--service-hover-bg': `url(${item.hoverBg})` }"
        >
          <img :src="item.icon" :alt="item.title">
          <div>
            <h3>{{ item.title }}</h3>
            <p v-for="line in item.desc" :key="line">{{ line }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="operation-cases-section">
      <h2>与2000+领先企业携手进步</h2>
      <div class="operation-case-grid">
        <NuxtLink v-for="item in caseCards" :key="item.id" class="operation-case-card" :to="`/cases/${item.id}`">
          <img :src="item.image" :alt="item.title">
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.summary }}</p>
            <span>查看案例 <i class="fas fa-arrow-right"></i></span>
          </div>
        </NuxtLink>
      </div>
      <NuxtLink class="operation-more-btn" to="/cases">了解更多客户案例</NuxtLink>
    </section>
  </main>
</template>

<style>
body[data-page="online-operation"]{
  background:#fff;
}
body[data-page="online-operation"] .online-operation-page{
  padding-top:0;
  background:#fff;
}
.operation-inner{
  width:min(1200px, calc(100vw - 48px));
  margin:0 auto;
}
.operation-hero{
  height:468px;
  background:#050505 url('/assets/pc/service/banner-bg.png') center / auto 468px no-repeat;
}
.operation-hero-copy{
  padding-top:140px;
  color:#fff;
}
.operation-hero-copy h1{
  margin:0;
  color:#fff;
  font-size:40px;
  font-weight:600;
  line-height:78px;
}
.operation-hero-copy p{
  margin:16px 0 0;
  color:#fff;
  font-size:18px;
  line-height:25px;
}
.operation-primary-btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  width:177px;
  height:48px;
  margin-top:32px;
  border-radius:6px;
  color:#fff;
  font-size:21px;
  line-height:48px;
  background:linear-gradient(133deg,#9f22b3 0%,#2576cb 100%);
  transition:transform .25s ease, box-shadow .25s ease;
}
.operation-primary-btn:hover{
  transform:translateY(-2px);
  box-shadow:0 14px 28px rgba(37,118,203,.28);
}
.managed-service-section{
  height:540px;
  background:#fafafa;
}
.managed-inner{
  position:relative;
  display:flex;
  justify-content:flex-end;
  align-items:center;
  height:100%;
}
.managed-copy{
  position:absolute;
  left:0;
  width:424px;
}
.managed-copy h2{
  margin:0;
  min-width:430px;
  color:#333;
  font-size:30px;
  font-weight:600;
  line-height:42px;
}
.managed-copy p{
  margin:20px 0 0;
  color:#333;
  font-size:16px;
  line-height:36px;
}
.managed-visual{
  width:789px;
  min-width:789px;
  height:540px;
  background:url('/assets/pc/service/page1-right.png') center / auto 540px no-repeat;
}
.managed-message{
  padding:208px 314px 0 226px;
  color:#333;
  font-size:12px;
  line-height:22px;
}
.managed-message p{margin:0}
.operation-flow-section{
  height:472px;
  padding-top:64px;
  text-align:center;
  background:#fff;
}
.operation-flow-section h2{
  position:relative;
  display:inline-block;
  margin:0;
  padding-right:6px;
  color:#333;
  font-size:30px;
  font-weight:600;
  line-height:42px;
}
.operation-flow-section h2 span{
  position:absolute;
  right:0;
  top:0;
  width:67px;
  height:26px;
  padding-right:10px;
  color:#fff;
  background:url('/assets/pc/service/page2-icon.png') center / auto 26px no-repeat;
  font-size:14px;
  font-weight:400;
  line-height:26px;
  text-align:right;
  transform:translateX(100%);
}
.operation-flow-bg{
  height:258px;
  margin-top:52px;
  background:url('/assets/pc/service/page2-bg.png') center / auto 258px no-repeat;
}
.operation-data-section{
  min-height:790px;
  padding-bottom:70px;
  background:url('/assets/pc/service/page3-bg.png') center / cover no-repeat;
}
.operation-data-section h2,
.activity-section h2,
.more-service-section h2,
.operation-cases-section h2{
  margin:0;
  padding:60px 0;
  color:#333;
  font-size:30px;
  font-weight:600;
  line-height:42px;
  text-align:center;
}
.operation-data-cards{
  display:flex;
  justify-content:center;
  align-items:center;
  gap:64px;
}
.operation-data-card{
  width:474px;
  height:554px;
  padding:30px 40px 0 44px;
  border-radius:15px;
  color:#333;
  background:url('/assets/pc/service/page3-card-bg.png') center / auto 554px no-repeat;
  box-shadow:0 4px 20px #c7c7c7;
  transition:transform .35s ease;
}
.operation-data-card.data-card-1{
  background-image:url('/assets/pc/service/page3-card-bg1.png');
}
.operation-data-card:hover{
  transform:translateY(-30px);
}
.operation-data-card h3{
  position:relative;
  margin:0 0 22px;
  padding-left:13px;
  color:#333;
  font-size:24px;
  font-weight:600;
  line-height:35px;
}
.operation-data-card h3::before{
  content:'';
  position:absolute;
  left:-5px;
  top:50%;
  width:7px;
  height:22px;
  background:#a875ff;
  transform:translateY(-50%);
}
.operation-data-card p{
  margin:0;
  color:#333;
  font-size:18px;
  line-height:33px;
}
.activity-section{
  min-height:560px;
  background:url('/assets/pc/service/page4-bg.png') center / cover no-repeat;
}
.activity-grid{
  width:min(1200px, calc(100vw - 48px));
  margin:0 auto;
  display:grid;
  grid-template-columns:repeat(2, 1fr);
  gap:30px 40px;
}
.activity-card{
  position:relative;
  z-index:1;
  display:flex;
  align-items:center;
  min-height:153px;
  padding:0 44px 0 50px;
  border-radius:11px;
  background:#fff;
  box-shadow:0 4px 7px rgba(135,122,253,.08);
  overflow:hidden;
}
.activity-card::after{
  content:'';
  position:absolute;
  inset:0;
  z-index:-1;
  opacity:0;
  background:url('/assets/pc/service/page4-item-hover-bg.png') center / 100% no-repeat;
  transition:opacity .3s ease;
}
.activity-card:hover::after{opacity:1}
.activity-card img{
  flex:none;
  width:72px;
  height:72px;
  margin-right:46px;
}
.activity-card h3{
  margin:0 0 10px;
  color:#333;
  font-size:18px;
  font-weight:600;
  line-height:25px;
}
.activity-card p{
  margin:0;
  color:#333;
  font-size:14px;
  line-height:22px;
}
.more-service-section{
  min-height:380px;
  background:url('/assets/pc/service/page5_bg.png') center / cover no-repeat;
}
.more-service-grid{
  width:min(1200px, calc(100vw - 48px));
  margin:0 auto;
  display:grid;
  grid-template-columns:repeat(4, 1fr);
  gap:18px;
}
.more-service-card{
  height:156px;
  display:flex;
  align-items:center;
  justify-content:center;
  color:#fff;
  border-radius:11px;
  cursor:pointer;
  background:var(--service-bg) center / 100% no-repeat;
  box-shadow:0 4px 7px rgba(135,122,253,.08);
  overflow:hidden;
  transition:background .3s ease;
}
.more-service-card:hover{
  background-image:var(--service-hover-bg);
}
.more-service-card img{
  width:62px;
  height:100%;
  object-fit:contain;
  margin-right:19px;
  transition:width .35s ease, margin .35s ease, opacity .35s ease;
}
.more-service-card div{
  width:auto;
  height:34px;
  overflow:hidden;
  transition:height .45s ease, width .45s ease;
}
.more-service-card h3{
  margin:0;
  color:#fff;
  font-size:24px;
  font-weight:600;
  line-height:34px;
}
.more-service-card p{
  margin:10px 0 0;
  color:#fff;
  font-size:16px;
  line-height:26px;
}
.more-service-card p + p{margin-top:0}
.more-service-card:hover img{
  width:0;
  margin-right:0;
  opacity:0;
}
.more-service-card:hover div{
  width:242px;
  height:auto;
}
.operation-cases-section{
  padding-bottom:60px;
  background:#fff;
  text-align:center;
}
.operation-case-grid{
  width:min(1200px, calc(100vw - 48px));
  margin:0 auto 64px;
  display:grid;
  grid-template-columns:repeat(3, 1fr);
  gap:30px;
  text-align:left;
}
.operation-case-card{
  display:block;
  min-height:420px;
  border-radius:8px;
  background:#fff;
  box-shadow:0 12px 30px rgba(20,32,56,.09);
  overflow:hidden;
  transition:transform .25s ease, box-shadow .25s ease;
}
.operation-case-card:hover{
  transform:translateY(-6px);
  box-shadow:0 18px 38px rgba(20,32,56,.14);
}
.operation-case-card img{
  width:100%;
  height:190px;
  object-fit:cover;
}
.operation-case-card div{
  padding:24px;
}
.operation-case-card h3{
  margin:0 0 14px;
  color:#1f2937;
  font-size:18px;
  font-weight:700;
  line-height:1.5;
}
.operation-case-card p{
  height:92px;
  margin:0;
  color:#64748b;
  font-size:14px;
  line-height:1.65;
  overflow:hidden;
}
.operation-case-card span{
  display:inline-flex;
  align-items:center;
  gap:8px;
  margin-top:18px;
  color:#6a47e5;
  font-size:14px;
  font-weight:600;
}
.operation-more-btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  height:70px;
  padding:0 24px;
  border-radius:8px;
  color:#fff;
  font-size:26px;
  line-height:70px;
  background:linear-gradient(133deg,#9f22b3 0%,#2576cb 100%);
  transition:transform .25s ease, box-shadow .25s ease;
}
.operation-more-btn:hover{
  transform:translateY(-2px);
  box-shadow:0 14px 28px rgba(37,118,203,.22);
}

/* visual alignment with the main 51CTO Enterprise Academy pages */
body[data-page="online-operation"] .online-operation-page{
  background:#fff;
}
.operation-hero{
  position:relative;
  min-height:430px;
  height:430px;
  overflow:hidden;
  background:#f8fbfd url('/assets/hero/online-operation-bg3.png') center / auto 410px no-repeat;
}
.operation-hero::before{
  content:'';
  position:absolute;
  inset:0;
  z-index:1;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(15,23,42,.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(15,23,42,.04) 1px, transparent 1px);
  background-size:64px 64px;
  mask-image:linear-gradient(180deg,#000 0%,rgba(0,0,0,.62) 58%,transparent 94%);
  -webkit-mask-image:linear-gradient(180deg,#000 0%,rgba(0,0,0,.62) 58%,transparent 94%);
}
.operation-hero::after{
  content:'';
  position:absolute;
  inset:0;
  z-index:1;
  pointer-events:none;
  background:
    linear-gradient(90deg,
      #f8fbfd 0%,
      rgba(248,251,253,.96) 6%,
      rgba(248,251,253,.72) 14%,
      rgba(248,251,253,0) 27%,
      rgba(248,251,253,0) 73%,
      rgba(248,251,253,.72) 86%,
      rgba(248,251,253,.96) 94%,
      #f8fbfd 100%),
    linear-gradient(180deg,
      #f8fbfd 0%,
      rgba(248,251,253,.70) 7%,
      rgba(248,251,253,0) 20%,
      rgba(255,255,255,0) 62%,
      rgba(255,255,255,.72) 88%,
      #fff 100%);
}
.operation-hero .operation-inner{
  position:relative;
  z-index:2;
}
.operation-hero-copy{
  max-width:620px;
  padding-top:126px;
  color:var(--ink);
}
.operation-hero-copy h1{
  color:transparent;
  font-size:52px;
  font-weight:900;
  line-height:1.2;
  letter-spacing:-.02em;
  background:linear-gradient(90deg,#0b1220 0%,#ff1445 10%,#0b1220 50%);
  background-size:200% auto;
  -webkit-background-clip:text;
  background-clip:text;
  animation:textShine 6s ease-in-out infinite;
}
.operation-hero-copy h1 span{
  display:block;
}
.operation-hero-copy p{
  max-width:560px;
  color:var(--muted-3);
  font-size:18px;
  line-height:1.7;
}
.operation-primary-btn,
.operation-more-btn{
  height:46px;
  min-width:148px;
  padding:0 24px;
  border-radius:999px;
  background:linear-gradient(135deg,#FC2412 0%,#FF1445 100%);
  box-shadow:0 12px 28px rgba(20,32,56,.12);
  color:#fff;
  font-size:15px;
  font-weight:700;
  line-height:46px;
}
.operation-primary-btn:hover,
.operation-more-btn:hover{
  box-shadow:0 16px 34px rgba(20,32,56,.18);
}
.managed-service-section,
.operation-flow-section,
.operation-data-section,
.activity-section,
.more-service-section,
.operation-cases-section{
  height:auto;
  min-height:0;
  padding:58px 0;
}
.managed-service-section,
.operation-data-section,
.more-service-section{
  position:relative;
  isolation:isolate;
  background:linear-gradient(180deg,rgba(251,251,253,.90),rgba(246,249,252,.90));
}
.managed-service-section::before,
.operation-data-section::before,
.more-service-section::before{
  content:'';
  position:absolute;
  inset:0;
  z-index:-1;
  pointer-events:none;
  background:url('/assets/bg/section-courses.jpg') center / cover no-repeat;
  opacity:.30;
}
.managed-inner{
  min-height:460px;
}
.managed-copy h2,
.operation-flow-section h2,
.operation-data-section h2,
.activity-section h2,
.more-service-section h2,
.operation-cases-section h2{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:14px;
  margin:0 0 36px;
  padding:0;
  color:var(--ink);
  font-size:32px;
  font-weight:800;
  line-height:1.25;
  letter-spacing:.02em;
}
.managed-copy h2{
  justify-content:flex-start;
}
.managed-copy h2::before,
.managed-copy h2::after,
.operation-flow-section h2::before,
.operation-flow-section h2::after,
.operation-data-section h2::before,
.operation-data-section h2::after,
.activity-section h2::before,
.activity-section h2::after,
.more-service-section h2::before,
.more-service-section h2::after,
.operation-cases-section h2::before,
.operation-cases-section h2::after{
  content:'';
  width:9px;
  height:9px;
  border:1px solid rgba(255,20,69,.22);
  border-radius:999px;
  background:rgba(255,20,69,.18);
  box-shadow:0 0 0 5px rgba(255,20,69,.05);
}
.operation-flow-section h2 span{
  position:static;
  width:auto;
  height:26px;
  padding:0 10px;
  border-radius:999px;
  background:var(--red-50);
  color:var(--red-deep);
  font-size:13px;
  font-weight:800;
  line-height:26px;
  transform:none;
}
.managed-copy p{
  color:var(--muted-2);
}
.managed-visual,
.operation-flow-bg{
  border:1px solid rgba(20,32,56,.06);
  border-radius:24px;
  background-color:#fff;
  box-shadow:0 18px 48px rgba(20,32,56,.08);
  overflow:hidden;
}
.operation-flow-bg{
  width:min(1040px,calc(100vw - 120px));
  height:300px;
  margin:0 auto;
  background-color:#fff;
  background-size:auto 258px;
}
.operation-data-cards{
  gap:24px;
}
.operation-data-card{
  height:auto;
  min-height:300px;
  padding:34px 32px;
  border:1px solid rgba(20,32,56,.06);
  border-radius:22px;
  background:
    radial-gradient(circle at 88% 0%,rgba(255,20,69,.08),transparent 46%),
    linear-gradient(180deg,#fff,#fbfcff);
  box-shadow:0 10px 28px rgba(20,32,56,.06);
}
.operation-data-card:hover{
  transform:translateY(-6px);
  box-shadow:0 22px 48px rgba(20,32,56,.10);
}
.operation-data-card h3{
  color:var(--ink-2);
  font-weight:800;
}
.operation-data-card h3::before{
  background:var(--red);
}
.operation-data-card p{
  color:var(--muted-2);
  font-size:16px;
  line-height:1.8;
}
.activity-section,
.operation-cases-section{
  background:#fff;
}
.activity-card,
.more-service-card,
.operation-case-card{
  border:1px solid rgba(20,32,56,.06);
  border-radius:18px;
  box-shadow:0 10px 28px rgba(20,32,56,.06);
  transition:transform .32s cubic-bezier(.16,1,.3,1), box-shadow .32s ease, border-color .32s ease, background .32s ease;
}
.activity-card:hover,
.more-service-card:hover,
.operation-case-card:hover{
  border-color:rgba(230,33,42,.14);
  box-shadow:0 22px 48px rgba(20,32,56,.10);
  transform:translateY(-6px);
}
.activity-card::after{
  display:none;
}
.activity-card h3,
.more-service-card h3,
.operation-case-card h3{
  color:var(--ink-2);
  font-weight:800;
}
.activity-card p,
.more-service-card p,
.operation-case-card p{
  color:var(--muted-2);
}
.more-service-card{
  height:180px;
  justify-content:flex-start;
  padding:24px;
  color:var(--ink);
  background:
    radial-gradient(circle at 88% 0%,rgba(255,20,69,.08),transparent 46%),
    linear-gradient(180deg,#fff,#fbfcff) !important;
}
.more-service-card img{
  height:68px;
  width:68px;
  margin-right:18px;
}
.more-service-card div{
  height:auto;
  overflow:visible;
}
.more-service-card:hover img{
  width:68px;
  margin-right:18px;
  opacity:1;
}
.more-service-card:hover div{
  width:auto;
}
.operation-case-card span{
  color:var(--red-deep);
}

/* final red-white rebuild pass: remove old blue/purple service artwork */
.managed-visual{
  position:relative;
  display:flex;
  align-items:center;
  justify-content:center;
  width:min(680px, 58vw);
  min-width:0;
  height:380px;
  padding:34px;
  background:
    radial-gradient(circle at 72% 24%,rgba(255,20,69,.13),transparent 34%),
    linear-gradient(135deg,#fff,#fbfcff) !important;
}
.managed-visual::before,
.managed-visual::after{
  content:'';
  position:absolute;
  border:1px solid rgba(230,33,42,.14);
  border-radius:999px;
  pointer-events:none;
}
.managed-visual::before{
  inset:42px;
}
.managed-visual::after{
  inset:92px;
  background:rgba(255,20,69,.04);
}
.managed-message{
  position:relative;
  z-index:1;
  width:min(410px,100%);
  padding:26px 30px;
  border:1px solid rgba(230,33,42,.12);
  border-left:6px solid var(--red);
  border-radius:18px;
  background:#fff;
  box-shadow:0 16px 36px rgba(20,32,56,.08);
  color:var(--ink-2);
  font-size:14px;
  line-height:1.8;
}
.operation-flow-bg{
  position:relative;
  display:grid;
  grid-template-columns:repeat(5,1fr);
  gap:14px;
  padding:38px;
  background:
    radial-gradient(circle at 82% 18%,rgba(255,20,69,.10),transparent 40%),
    linear-gradient(135deg,#fff,#fbfcff) !important;
}
.operation-flow-bg::before{
  content:'需求确认  ·  方案制定  ·  平台培训  ·  活动运营  ·  持续优化';
  display:flex;
  align-items:center;
  justify-content:center;
  grid-column:1 / -1;
  height:100%;
  border:1px dashed rgba(230,33,42,.24);
  border-radius:22px;
  color:var(--red-deep);
  font-size:22px;
  font-weight:900;
  letter-spacing:.08em;
  background:rgba(255,255,255,.72);
}
.operation-data-card,
.operation-data-card.data-card-1{
  background:
    radial-gradient(circle at 88% 0%,rgba(255,20,69,.08),transparent 46%),
    linear-gradient(180deg,#fff,#fbfcff) !important;
}
.activity-section,
.more-service-section,
.operation-data-section{
  background-image:none !important;
}
.activity-card img,
.more-service-card img{
  filter:none !important;
}
.operation-case-card img{
  filter:none !important;
}
.activity-card,
.more-service-card,
.operation-case-card,
.operation-data-card,
.managed-visual,
.operation-flow-bg{
  border-color:rgba(230,33,42,.10) !important;
}
.operation-data-card h3::before{
  background:var(--red) !important;
}
.operation-flow-section h2 span,
.operation-case-card span{
  color:var(--red-deep) !important;
}
.operation-primary-btn,
.operation-more-btn{
  background:linear-gradient(135deg,#fc2412,#ff1445) !important;
}

/* match homepage card radius and interaction style */
.managed-visual,
.managed-message,
.operation-flow-bg,
.operation-data-card,
.activity-card,
.more-service-card,
.operation-case-card,
.operation-case-card img{
  border-radius:8px !important;
}
.operation-primary-btn,
.operation-more-btn,
.operation-flow-section h2 span{
  border-radius:999px !important;
}
.operation-data-card,
.activity-card,
.more-service-card,
.operation-case-card,
.managed-visual,
.operation-flow-bg{
  border:1px solid var(--line) !important;
  box-shadow:0 4px 12px rgba(20,32,56,0.04) !important;
  transition:transform .3s ease, box-shadow .3s ease, border-color .3s ease !important;
}
.operation-data-card:hover,
.activity-card:hover,
.more-service-card:hover,
.operation-case-card:hover{
  transform:translateY(-8px) !important;
  border-color:rgba(230,33,42,.16) !important;
  box-shadow:0 16px 28px rgba(28,39,64,0.10) !important;
}

@media (max-width: 1100px){
  .operation-hero{
    background-size:auto 370px;
  }
}

@media (max-width: 768px){
  .operation-hero{
    min-height:520px;
    height:520px;
    background-position:center bottom 26px;
    background-size:min(92vw, 760px) auto;
  }
  .operation-hero-copy{
    padding-top:104px;
  }
}

/* focused refinement: blend hero edges and remove boxed feeling from service/flow sections */
.operation-hero{
  background-size:auto 430px;
  background-position:calc(50% + 120px) calc(50% + 24px);
}
.operation-hero::after{
  background:
    linear-gradient(90deg,
      #f8fbfd 0%,
      rgba(248,251,253,.99) 16%,
      rgba(248,251,253,.78) 24%,
      rgba(248,251,253,.28) 33%,
      rgba(248,251,253,0) 43%,
      rgba(248,251,253,0) 57%,
      rgba(248,251,253,.28) 67%,
      rgba(248,251,253,.78) 76%,
      rgba(248,251,253,.99) 84%,
      #f8fbfd 100%),
    linear-gradient(180deg,
      #f8fbfd 0%,
      rgba(248,251,253,.55) 12%,
      rgba(248,251,253,0) 30%,
      rgba(255,255,255,0) 58%,
      rgba(255,255,255,.76) 84%,
      #fff 100%);
}
.managed-service-section{
  padding:24px 0 72px;
  background:
    linear-gradient(180deg,#fff 0%,#fbfcff 54%,#fff 100%);
}
.managed-service-section::before{
  opacity:.16;
  background:
    radial-gradient(circle at 78% 36%,rgba(255,20,69,.12),transparent 32%),
    url('/assets/bg/section-courses.jpg') center / cover no-repeat;
}
.managed-inner{
  min-height:330px;
  align-items:flex-start;
  gap:42px;
  padding-top:8px;
}
.managed-copy{
  position:relative;
  width:min(560px,46vw);
  margin-top:100px;
}
.managed-copy h2{
  display:block;
  margin:0 0 22px;
  color:var(--ink);
  font-size:32px;
  line-height:1.32;
}
.managed-copy h2::before{
  display:block;
  width:42px;
  height:4px;
  margin:0 0 22px;
  border:0;
  border-radius:999px;
  background:linear-gradient(90deg,#fc2412,#ff1445);
  box-shadow:none;
}
.managed-copy h2::after{
  display:none;
}
.managed-copy p{
  color:var(--muted-2);
  font-size:17px;
  line-height:2;
}
.managed-visual{
  flex:1;
  width:auto;
  max-width:590px;
  height:360px;
  padding:0 0 0 78px;
  border:0 !important;
  border-radius:0 !important;
  box-shadow:none !important;
  background:
    radial-gradient(circle at 48% 50%,rgba(255,20,69,.10),transparent 34%),
    linear-gradient(90deg,rgba(255,20,69,.10),rgba(255,20,69,0) 1px) left 42px center / 1px 72% no-repeat !important;
  overflow:visible;
}
.managed-visual::before{
  inset:auto;
  left:38px;
  top:50%;
  width:220px;
  height:220px;
  border:1px solid rgba(255,20,69,.12);
  background:transparent;
  transform:translateY(-50%);
}
.managed-visual::after{
  inset:auto;
  left:90px;
  top:50%;
  width:120px;
  height:120px;
  border:1px solid rgba(255,20,69,.10);
  background:rgba(255,20,69,.035);
  transform:translateY(-50%);
}
.managed-message{
  width:min(470px,100%);
  padding:0;
  border:0 !important;
  border-radius:0 !important;
  background:transparent;
  box-shadow:none !important;
  color:var(--ink-2);
  font-size:15px;
  line-height:1.8;
}
.managed-message p{
  position:relative;
  margin:16px 0 0;
  padding-left:28px;
  color:var(--muted-2);
}
.managed-message p::before{
  content:'';
  position:absolute;
  left:0;
  top:.72em;
  width:8px;
  height:8px;
  border-radius:999px;
  background:#ff1445;
  box-shadow:0 0 0 7px rgba(255,20,69,.08);
}
.operation-flow-section{
  padding:82px 0 92px;
  background:linear-gradient(180deg,#fff 0%,#fbfcff 100%);
}
.operation-flow-section h2{
  margin-bottom:58px;
}
.operation-flow-bg{
  width:min(1080px,calc(100vw - 96px));
  height:auto;
  margin:0 auto;
  padding:0;
  border:0 !important;
  border-radius:0 !important;
  box-shadow:none !important;
  overflow:visible;
  display:grid;
  grid-template-columns:repeat(5,minmax(0,1fr));
  gap:0;
  background:transparent !important;
}
.operation-flow-bg::before{
  content:'';
  position:absolute;
  left:8%;
  right:8%;
  top:29px;
  height:2px;
  border:0;
  border-radius:999px;
  background:linear-gradient(90deg,rgba(255,20,69,0),rgba(255,20,69,.32),rgba(255,20,69,0));
}
.operation-flow-bg span{
  position:relative;
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:18px;
  color:var(--ink-2);
  font-size:17px;
  font-weight:800;
  letter-spacing:0;
}
.operation-flow-bg span::before{
  content:'0' counter(flow-step);
  counter-increment:flow-step;
  display:grid;
  place-items:center;
  width:58px;
  height:58px;
  border-radius:50%;
  color:#fff;
  font-size:15px;
  font-weight:900;
  background:linear-gradient(135deg,#fc2412,#ff1445);
  box-shadow:0 14px 30px rgba(255,20,69,.20), 0 0 0 12px rgba(255,20,69,.06);
}
.operation-flow-bg{
  counter-reset:flow-step;
}
.operation-flow-bg span::after{
  content:'';
  width:34px;
  height:3px;
  border-radius:999px;
  background:rgba(255,20,69,.16);
}

@media (max-width: 900px){
  .managed-inner{
    gap:34px;
  }
  .managed-copy{
    width:100%;
  }
  .managed-visual{
    width:100%;
    max-width:none;
    height:auto;
    padding:18px 0 0 38px;
  }
  .operation-flow-bg{
    grid-template-columns:1fr;
    gap:26px;
  }
  .operation-flow-bg::before{
    left:29px;
    right:auto;
    top:20px;
    bottom:20px;
    width:2px;
    height:auto;
    background:linear-gradient(180deg,rgba(255,20,69,0),rgba(255,20,69,.32),rgba(255,20,69,0));
  }
  .operation-flow-bg span{
    min-height:58px;
    flex-direction:row;
    justify-content:flex-start;
    gap:22px;
  }
}

/* align data and more-service cards with homepage cert-medal cards */
.operation-data-section,
.more-service-section{
  background:
    radial-gradient(circle at 16% 18%, rgba(255,20,69,0.05), transparent 28%),
    linear-gradient(180deg,#FBFBFD 0%,#F4F6FB 100%) !important;
}
.operation-data-section::before,
.more-service-section::before{
  display:none !important;
}
.operation-data-cards{
  width:min(960px, calc(100vw - 48px));
  margin:0 auto;
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:18px !important;
}
.more-service-grid{
  width:min(1200px, calc(100vw - 48px));
  margin:0 auto;
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:18px;
}
.operation-data-card,
.more-service-card{
  --mc:#E0212A;
  --mc-soft:#FF5C6E;
  --mc-tint:rgba(224,33,42,0.10);
  position:relative;
  isolation:isolate;
  overflow:hidden;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:flex-start;
  min-height:260px;
  height:auto !important;
  padding:30px 24px 26px !important;
  border:1px solid rgba(255,255,255,1) !important;
  border-radius:10px !important;
  background:rgba(255,255,255,0.55) !important;
  box-shadow:0 4px 12px rgba(28,39,64,0.05), inset 0 1px 0 rgba(255,255,255,0.95) !important;
  backdrop-filter:blur(14px);
  -webkit-backdrop-filter:blur(14px);
  text-align:center;
  color:var(--ink-2);
  transition:transform .35s ease, box-shadow .35s ease, background .35s ease !important;
}
.operation-data-card::before,
.more-service-card::before{
  content:'';
  position:absolute;
  left:50%;
  top:-46%;
  z-index:-1;
  width:160%;
  height:90%;
  transform:translateX(-50%);
  background:radial-gradient(ellipse at center top, var(--mc-tint), transparent 70%);
  opacity:.7;
  pointer-events:none;
}
.operation-data-card::after,
.more-service-card::after{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  order:2;
  margin:0 0 10px;
  padding:4px 11px;
  border-radius:999px;
  background:var(--mc-tint);
  color:var(--mc);
  font-size:11px;
  font-weight:700;
  letter-spacing:.10em;
  line-height:1.2;
}
.operation-data-card::after{
  content:'运营数据';
}
.more-service-card::after{
  content:'服务支持';
}
.operation-data-card:hover,
.more-service-card:hover{
  transform:translateY(-8px) !important;
  background:rgba(255,255,255,0.82) !important;
  border-color:rgba(255,255,255,1) !important;
  box-shadow:0 14px 28px rgba(28,39,64,0.10), inset 0 1px 0 rgba(255,255,255,0.98) !important;
}
.operation-data-card.data-card-1,
.more-service-card:nth-child(2){
  --mc:#D6364F;
  --mc-soft:#FF7088;
  --mc-tint:rgba(214,54,79,0.10);
}
.more-service-card:nth-child(3){
  --mc:#C94F43;
  --mc-soft:#FF8470;
  --mc-tint:rgba(201,79,67,0.10);
}
.more-service-card:nth-child(4){
  --mc:#B9354A;
  --mc-soft:#FF6F86;
  --mc-tint:rgba(185,53,74,0.10);
}
.operation-data-card h3,
.more-service-card h3{
  order:3;
  margin:0 0 8px !important;
  padding:0 !important;
  color:var(--ink-2) !important;
  font-size:18px !important;
  font-weight:800 !important;
  line-height:1.4 !important;
  letter-spacing:.01em;
}
.operation-data-card h3::before{
  content:'';
  position:static;
  order:1;
  display:grid;
  place-items:center;
  width:112px;
  height:112px;
  margin:0 auto 16px;
  border:0;
  border-radius:0;
  background:none !important;
  transform:none;
}
.operation-data-card h3::after{
  content:'';
  display:block;
  width:104px;
  height:104px;
  margin:-128px auto 24px;
  background:url('/assets/online-operation/data-credit-c4d-icon.png') center / contain no-repeat;
  transition:transform .45s cubic-bezier(.16,1,.3,1);
}
.operation-data-card.data-card-1 h3::after{
  background-image:url('/assets/online-operation/data-health-c4d-icon.png');
}
.operation-data-card:hover h3::after,
.more-service-card:hover img{
  transform:scale(1.06);
}
.operation-data-card p,
.more-service-card p{
  order:4;
  margin:0 !important;
  color:var(--muted-2) !important;
  font-size:13px !important;
  line-height:1.7 !important;
}
.more-service-card img{
  order:1;
  display:block;
  width:88px !important;
  height:88px !important;
  margin:0 auto 16px !important;
  object-fit:contain;
  opacity:1 !important;
  transition:transform .45s cubic-bezier(.16,1,.3,1);
}
.more-service-card div{
  order:3;
  display:contents;
  width:auto !important;
  height:auto !important;
  overflow:visible !important;
}
.more-service-card p + p{
  margin-top:2px !important;
}

@media (max-width: 980px){
  .more-service-grid{
    grid-template-columns:repeat(2,minmax(0,1fr));
  }
}

@media (max-width: 680px){
  .operation-data-cards,
  .more-service-grid{
    grid-template-columns:1fr;
  }
}
</style>
