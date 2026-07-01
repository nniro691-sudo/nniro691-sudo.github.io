<script setup>
import { initReveal } from '~/composables/useSiteEffects'

useHead({
  title: '在线训练营 - 51CTO企业学堂',
  bodyAttrs: {
    'data-page': 'online-bootcamp',
    id: 'top',
  },
})

const featuredCamp = {
  badge: '2024年度01期',
  period: '营期4周',
  title: 'AIGC大模型训练营',
  goal: '课程目标：了解大模型及使用方法，解决业务场景核心问题',
  points: ['深度剖析大模型理论基础，了解核心概念', '掌握生成式大模型最新技术', '从入门到实战，覆盖多种实际业务应用场景'],
  teacher: '唐宇迪',
  role: '人工智能培训专家',
  org: '华东理工大学计算机博士',
  photo: '/assets/bootcamp-ref/teachers/5.png',
  theme: 'teal',
}

const camps = [
  { title: 'Python自动化办公训练营', kicker: '自动化办公', teacher: '张同乐', org: ['500强公司工程师', '资深Python全栈工程师'], photo: '/assets/bootcamp-ref/teachers/1.png', theme: 'blue' },
  { title: '沟通协作轻学营', kicker: '沟通协作', teacher: '卿杨剑', org: ['荔枝微课', '创业邦特邀讲师'], photo: '/assets/bootcamp-ref/teachers/6.png', theme: 'sunset' },
  { title: '产品经理训练营', kicker: '产品经理', teacher: '刘文智', org: ['国内知名产品讲师', '多家世界500强企业产品顾问'], photo: '/assets/bootcamp-ref/teachers/3.png', theme: 'indigo' },
]

const learningForms = [
  { icon: 'fas fa-arrow-trend-up', title: '学练测融合，全方位提升', desc: '系统学习，实战演练，即时测验，综合能力稳步提升。' },
  { icon: 'fas fa-users-gear', title: '讲师三位一体，专业护航全程', desc: '讲师+助教+班主任，每日温馨提醒，随时答疑解难，共同引领成长之路。' },
  { icon: 'fas fa-bolt', title: '分组 PK，激发潜能', desc: '团队竞技，良性竞争，相互激励，共同进步。' },
  { icon: 'fas fa-file-circle-check', title: '结营报告，见证蜕变', desc: '实时跟踪学习进度，结营颁发证书，见证每位学员的成长蜕变。' },
  { icon: 'fas fa-trophy', title: '推优选拔，荣耀加冕', desc: '优秀表彰，推优展示，激励学员追求卓越，勇攀高峰。' },
  { icon: 'fas fa-comments', title: '畅所欲言，交流无界', desc: '课堂内外，多重互动，思想碰撞，激发创新火花。' },
  { icon: 'fas fa-layer-group', title: '资源汇聚，拓展视野', desc: '行业资讯，人脉网络，了解更高更远的前沿动态。' },
  { icon: 'fas fa-location-crosshairs', title: '追踪服务，持续成长', desc: '结营不散场，持续跟踪指导，助力学员职业生涯长远发展。' },
]

const categories = [
  {
    key: '通用技能',
    items: ['PPT实战轻学营', 'Excel实战职场办公轻学营', 'Python自动化办公训练营', '沟通协作轻学营', '透过结构看思考轻学营', '透过结构看问题解决轻学营', '职业规划轻学营'],
    posters: [
      { theme: 'blue', kicker: '通用技能', title: 'PPT实战轻学营', photo: '/assets/bootcamp-ref/teachers/1.png' },
      { theme: 'violet', kicker: '办公效率', title: 'Excel实战职场办公轻学营', photo: '/assets/bootcamp-ref/teachers/2.png' },
      { theme: 'cyan', kicker: '自动化办公', title: 'Python自动化办公训练营', photo: '/assets/bootcamp-ref/teachers/3.png' },
    ],
  },
  {
    key: '软件开发',
    items: ['Python自动化测试训练营', 'Vue技能强化初级训练营', 'Vue技能强化进阶训练营', 'Web前端工程师训练营', 'Java框架开发实战营', 'Go基础训练营'],
    posters: [
      { theme: 'blue', kicker: '软件开发', title: 'Python自动化测试训练营', photo: '/assets/bootcamp-ref/teachers/3.png' },
      { theme: 'violet', kicker: '前端开发', title: 'Vue技能强化进阶训练营', photo: '/assets/bootcamp-ref/teachers/6.png' },
      { theme: 'cyan', kicker: 'Web前端', title: 'Web前端工程师训练营', photo: '/assets/bootcamp-ref/teachers/2.png' },
    ],
  },
  {
    key: 'AI&数据科学',
    items: ['深度学习实战营', 'ChatGPT实训营', '大数据实战训练营', '业务数据分析训练营', '数据治理精学营', 'PowerBI数据分析与可视化训练营'],
    posters: [
      { theme: 'violet', kicker: 'AI&数据科学', title: '深度学习实战营', photo: '/assets/bootcamp-ref/teachers/5.png' },
      { theme: 'blue', kicker: '生成式 AI', title: 'ChatGPT实训营', photo: '/assets/bootcamp-ref/teachers/1.png' },
      { theme: 'cyan', kicker: '数据分析', title: 'PowerBI数据分析与可视化训练营', photo: '/assets/bootcamp-ref/teachers/4.png' },
    ],
  },
  {
    key: '管理&产品',
    items: ['敏捷项目管理训练营', '项目管理实战训练营', '产品经理实战训练营', 'B端产品经理实战训练营', '技术人员沟通管理之道训练营'],
    posters: [
      { theme: 'violet', kicker: '管理&产品', title: '敏捷项目管理训练营', photo: '/assets/bootcamp-ref/teachers/1.png' },
      { theme: 'blue', kicker: '产品经理', title: '产品经理实战训练营', photo: '/assets/bootcamp-ref/teachers/3.png' },
      { theme: 'cyan', kicker: 'B端产品', title: 'B端产品经理实战训练营', photo: '/assets/bootcamp-ref/teachers/2.png' },
    ],
  },
  {
    key: '基础架构',
    items: ['微服务架构训练营', '分布式架构训练营', 'DDD实战训练营', 'K8S实战基础训练营', 'K8S实战进阶训练营', 'Docker实战训练营'],
    posters: [
      { theme: 'blue', kicker: '基础架构', title: '微服务架构训练营', photo: '/assets/bootcamp-ref/teachers/3.png' },
      { theme: 'violet', kicker: '架构设计', title: '分布式架构训练营', photo: '/assets/bootcamp-ref/teachers/6.png' },
      { theme: 'cyan', kicker: '容器技术', title: 'K8S实战进阶训练营', photo: '/assets/bootcamp-ref/teachers/4.png' },
    ],
  },
  {
    key: '安全&运维',
    items: ['网络安全训练营', '网络安全进阶训练营', 'Linux运维之性能调优训练营', 'Zabbix运维监控实战营', 'MySQL技能强化训练营', '大数据运维训练营', '红蓝对抗之靶机实战轻学营', 'SRE运维实战训练营'],
    posters: [
      { theme: 'blue', kicker: '安全&运维', title: '网络安全训练营', photo: '/assets/bootcamp-ref/teachers/3.png' },
      { theme: 'violet', kicker: '运维监控', title: 'Zabbix运维监控实战营', photo: '/assets/bootcamp-ref/teachers/6.png' },
      { theme: 'cyan', kicker: 'SRE', title: 'SRE运维实战训练营', photo: '/assets/bootcamp-ref/teachers/4.png' },
    ],
  },
]

const activeCategoryIndex = ref(0)
const browseDirection = ref('next')
const activeCategory = computed(() => categories[activeCategoryIndex.value])
const browseTransitionName = computed(() => browseDirection.value === 'next' ? 'shelf-next' : 'shelf-prev')

function selectCategory(index) {
  if (index === activeCategoryIndex.value) {
    return
  }
  browseDirection.value = index > activeCategoryIndex.value ? 'next' : 'prev'
  activeCategoryIndex.value = index
}

onMounted(() => {
  initReveal()
})

watch(activeCategoryIndex, () => {
  nextTick(() => initReveal())
})
</script>

<template>
  <main class="online-bootcamp-page">
    <section class="bc-hero" data-screen-label="01 Hero">
      <div class="container">
        <div class="bc-hero-copy">
          <h1>实战训练营</h1>
          <p>学练测融合，立体呵护跟学，全方位长效提升</p>
          <div class="bc-hero-cta">
            <a class="bc-btn" href="#camps"><i class="fas fa-fire"></i>查看开营计划</a>
            <a class="bc-ghost" href="#browse"><i class="fas fa-layer-group"></i>全部训练营分类</a>
          </div>
        </div>
      </div>
    </section>

    <section id="camps" class="bc-section" data-screen-label="02 FeaturedCamps">
      <div class="container">
        <div class="bc-head reveal">
          <h2><span class="bar"></span>每周开营，热门主题持续更新<span class="bar"></span></h2>
          <p>行业甄选优秀讲师，班主任全程跟进</p>
        </div>

        <div class="bc-featured reveal">
          <div class="bc-feat-text">
            <h3>{{ featuredCamp.title }}</h3>
            <div class="bc-feat-tags">
              <span class="bc-chip">{{ featuredCamp.badge }}</span>
              <span class="bc-sep"></span>
              <span class="bc-period">{{ featuredCamp.period }}</span>
            </div>
            <p class="bc-feat-goal">{{ featuredCamp.goal }}</p>
            <div class="bc-feat-tea">
              <strong>{{ featuredCamp.teacher }}</strong>
              <span>{{ featuredCamp.role }}</span>
              <span>{{ featuredCamp.org }}</span>
            </div>
            <a class="bc-btn" href="#"><i class="fas fa-wave-square"></i>查看详情</a>
          </div>

          <div class="bc-banner" :class="`theme-${featuredCamp.theme}`">
            <div class="bc-banner-copy">
              <span class="bc-banner-kicker">AI大模型 · 实战训练营</span>
              <h4>{{ featuredCamp.title }}</h4>
              <div class="bc-banner-badge"><i class="fas fa-image"></i>{{ featuredCamp.badge }}</div>
              <div class="bc-banner-goal">
                <strong>课程目标</strong>
                <span v-for="point in featuredCamp.points" :key="point">{{ point }}</span>
              </div>
            </div>
            <div class="bc-banner-tea">
              <img :src="featuredCamp.photo" :alt="featuredCamp.teacher">
              <div class="bc-banner-name"><strong>{{ featuredCamp.teacher }}</strong><em>人工智能<br>培训专家</em></div>
            </div>
          </div>
        </div>

        <div class="bc-camps">
          <article v-for="camp in camps" :key="camp.title" class="bc-camp">
            <div class="bc-poster" :class="`theme-${camp.theme}`">
              <span class="bc-poster-kicker">{{ camp.kicker }}</span>
              <strong class="bc-poster-title">{{ camp.title }}</strong>
              <img class="bc-poster-photo" :src="camp.photo" :alt="camp.teacher">
              <span class="bc-poster-name">{{ camp.teacher }}</span>
            </div>
            <div class="bc-camp-body">
              <h4>{{ camp.title }}</h4>
              <div class="bc-camp-tea">{{ camp.teacher }}</div>
              <div class="bc-camp-org">
                <span v-for="line in camp.org" :key="line">{{ line }}</span>
              </div>
              <a class="bc-btn sm" href="#"><i class="fas fa-wave-square"></i>查看详情</a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="bc-section bc-sec-forms" data-screen-label="03 LearningFormats">
      <div class="container">
        <div class="bc-head reveal">
          <h2><span class="bar"></span>多元灵活学习形式，高效学习助力成长<span class="bar"></span></h2>
          <p>立体呵护跟学，快速提升技术应用能力</p>
        </div>
        <div class="bc-forms">
          <article v-for="(item, index) in learningForms" :key="item.title" class="bc-form reveal" :style="{ '--d': `${(index % 2) * 0.08 + Math.floor(index / 2) * 0.04}s` }">
            <span class="bc-form-ic"><i :class="item.icon"></i></span>
            <div class="bc-form-copy">
              <h4>{{ item.title }}</h4>
              <p>{{ item.desc }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="browse" class="bc-section" data-screen-label="04 Browse">
      <div class="container">
        <div class="bc-head reveal">
          <h2><span class="bar"></span>每周开营，热门主题持续更新<span class="bar"></span></h2>
          <p>6 大分类，38 个细分方向</p>
        </div>
        <div class="bc-browse">
          <div class="reveal">
            <div class="bc-cat-tabs">
              <button
                v-for="(category, index) in categories"
                :key="category.key"
                class="bc-cat-tab"
                :class="{ active: activeCategoryIndex === index }"
                type="button"
                @click="selectCategory(index)"
              >
                {{ category.key }}
              </button>
            </div>
            <Transition name="cat-list-slide" mode="out-in">
              <ul :key="activeCategory.key" class="bc-cat-list">
                <li v-for="item in activeCategory.items" :key="item"><i class="fas fa-circle-check"></i>{{ item }}</li>
              </ul>
            </Transition>
          </div>

          <div class="bc-shelf reveal delay-1">
            <TransitionGroup :name="browseTransitionName" tag="div" class="bc-shelf-stage">
              <div
                v-for="(poster, index) in activeCategory.posters"
                :key="`${activeCategory.key}-${poster.title}`"
                class="bc-shelf-poster"
                :class="[`theme-${poster.theme}`, `pos-${index}`]"
                :style="{ '--delay-in': `${index * 54}ms`, '--delay-out': `${(activeCategory.posters.length - index - 1) * 34}ms` }"
              >
                <span class="bc-poster-kicker">{{ poster.kicker }}</span>
                <strong class="bc-poster-title">{{ poster.title }}</strong>
                <img class="bc-poster-photo" :src="poster.photo" :alt="poster.teacher">
                <div class="bc-shelf-name">
                  <strong>{{ poster.kicker }}</strong>
                  <em>训练营主题</em>
                </div>
              </div>
            </TransitionGroup>
          </div>
        </div>
      </div>
    </section>

    <section class="bc-section bc-cta-sec" data-screen-label="05 CTA">
      <div class="container">
        <div class="bc-cta-banner reveal">
          <div class="bc-cta-copy">
            <h3>没有找到合适的？</h3>
            <p>告诉我们你的培训需求，专属顾问为你定制适合的训练营方案。</p>
            <a class="bc-cta-btn js-trial-btn" href="#" data-type="trial"><i class="fas fa-headset"></i>联系我们，为您推荐适合的训练营</a>
          </div>
          <div class="bc-cta-art">
            <img src="/assets/bootcamp-ref/bg/cta-banner.png" alt="" aria-hidden="true">
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style>
body[data-page="online-bootcamp"]{
  font-family:"OPPO Sans","PingFang SC","Hiragino Sans GB","Microsoft YaHei","Helvetica Neue",Helvetica,Arial,sans-serif;
  background:#fff;
}
body[data-page="online-bootcamp"] .online-bootcamp-page{
  --camp:#E6212A;
  --camp-2:#FF1445;
  --camp-grad:linear-gradient(135deg,#FF3355 0%,#E6212A 100%);
  --camp-tint:rgba(255,20,69,0.08);
  min-height:100vh;
  padding-top:0;
  background:#fff;
  overflow:hidden;
}
.online-bootcamp-page .num{
  font-family:"Manrope","OPPO Sans",sans-serif;
  font-weight:800;
}
.bc-section{
  padding:60px 0;
}
.bc-head{
  text-align:center;
  margin-bottom:40px;
}
.bc-head h2{
  display:inline-flex;
  align-items:center;
  gap:16px;
  margin:0;
  color:var(--ink);
  font-size:34px;
  font-weight:800;
  line-height:1.28;
  letter-spacing:0.02em;
}
.bc-head h2 .bar{
  width:9px;
  height:9px;
  border:1px solid rgba(255,20,69,0.24);
  border-radius:999px;
  background:rgba(255,20,69,0.18);
  box-shadow:0 0 0 5px rgba(255,20,69,0.05);
  flex:0 0 auto;
}
.bc-head p{
  margin:14px 0 0;
  color:var(--muted-2);
  font-size:17px;
  line-height:1.7;
}
.bc-btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:9px;
  height:46px;
  padding:0 26px;
  border-radius:10px;
  background:var(--camp-grad);
  box-shadow:0 12px 26px rgba(230,33,42,0.28);
  color:#fff;
  font-size:15px;
  font-weight:700;
  letter-spacing:0.02em;
  transition:transform .28s ease, box-shadow .28s ease;
}
.bc-btn i{
  font-size:13px;
}
.bc-btn:hover{
  transform:translateY(-3px);
  box-shadow:0 18px 34px rgba(230,33,42,0.38);
}
.bc-btn.sm{
  height:40px;
  padding:0 20px;
  font-size:14px;
}
.bc-hero{
  position:relative;
  min-height:520px;
  display:flex;
  align-items:center;
  padding:120px 0 70px;
  overflow:hidden;
  background:#fff url('/assets/bootcamp-ref/hero/bg2.png') right -180px center / auto 100% no-repeat;
}
.bc-hero::before{
  content:'';
  position:absolute;
  inset:0;
  z-index:1;
  pointer-events:none;
  background:linear-gradient(90deg,#fff 0%,#fff 30%,rgba(255,255,255,0.85) 44%,rgba(255,255,255,0.2) 60%,rgba(255,255,255,0) 72%);
}
.bc-hero::after{
  content:'';
  position:absolute;
  left:0;
  right:0;
  bottom:0;
  z-index:1;
  height:90px;
  pointer-events:none;
  background:linear-gradient(180deg,rgba(255,255,255,0) 0%,#fff 92%);
}
.bc-hero .container{
  position:relative;
  z-index:2;
  display:block;
}
.bc-hero-copy{
  max-width:560px;
}
.bc-hero-copy h1{
  margin:0;
  color:var(--ink);
  font-size:56px;
  font-weight:900;
  line-height:1.15;
  letter-spacing:0.02em;
}
.bc-hero-copy p{
  margin:26px 0 0;
  color:var(--muted-2);
  font-size:20px;
  font-weight:400;
  line-height:1.7;
}
.bc-hero-copy .bc-hero-cta{
  display:flex;
  flex-wrap:wrap;
  gap:14px;
  margin-top:34px;
}
.bc-ghost{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:9px;
  height:46px;
  padding:0 24px;
  border:1px solid var(--line);
  border-radius:10px;
  background:#fff;
  color:var(--ink-2);
  font-size:15px;
  font-weight:600;
  transition:box-shadow .25s ease, transform .25s ease, color .25s ease, border-color .25s ease;
}
.bc-ghost:hover{
  transform:translateY(-2px);
  border-color:rgba(230,33,42,0.2);
  box-shadow:0 10px 22px rgba(20,32,56,0.08);
  color:var(--red-deep);
}
.bc-featured{
  display:grid;
  grid-template-columns:0.92fr 1.4fr;
  gap:0;
  overflow:hidden;
  border:1px solid var(--line);
  border-radius:18px;
  background:#fff;
  box-shadow:0 14px 40px rgba(20,32,56,0.07);
}
.bc-feat-text{
  display:flex;
  flex-direction:column;
  justify-content:center;
  padding:46px 44px;
}
.bc-feat-text h3{
  margin:0;
  color:var(--ink);
  font-size:28px;
  font-weight:800;
  line-height:1.35;
}
.bc-feat-tags{
  display:flex;
  align-items:center;
  gap:14px;
  margin:18px 0 0;
}
.bc-chip{
  display:inline-flex;
  align-items:center;
  height:28px;
  padding:0 14px;
  border-radius:7px;
  background:var(--camp-tint);
  color:var(--camp);
  font-size:14px;
  font-weight:700;
}
.bc-sep{
  width:1px;
  height:16px;
  background:var(--line);
}
.bc-period{
  color:var(--muted-2);
  font-size:15px;
  font-weight:600;
}
.bc-feat-goal{
  margin:22px 0 0;
  color:var(--muted-3);
  font-size:15px;
  line-height:1.7;
}
.bc-feat-tea{
  display:flex;
  flex-direction:column;
  gap:4px;
  margin:26px 0 0;
}
.bc-feat-tea strong{
  color:var(--ink-2);
  font-size:20px;
  font-weight:800;
}
.bc-feat-tea span{
  color:var(--muted-2);
  font-size:14px;
}
.bc-feat-text .bc-btn{
  align-self:flex-start;
  margin-top:30px;
}
.bc-banner{
  position:relative;
  display:flex;
  align-items:stretch;
  min-height:340px;
  overflow:hidden;
  padding:38px 40px;
}
.bc-banner.theme-teal{
  background:linear-gradient(125deg,#ff1445 0%,#ff4d6a 52%,#ff7e96 100%);
}
.bc-banner-copy{
  position:relative;
  z-index:2;
  display:flex;
  flex:1;
  flex-direction:column;
  color:#fff;
}
.bc-banner-kicker{
  color:rgba(255,255,255,0.7);
  font-size:13px;
  font-weight:600;
  letter-spacing:0.18em;
}
.bc-banner h4{
  margin:10px 0 0;
  color:#fff;
  font-size:40px;
  font-weight:900;
  line-height:1.2;
  letter-spacing:0.02em;
  text-shadow:0 2px 12px rgba(0,0,0,0.10);
}
.bc-banner-badge{
  display:inline-flex;
  align-items:center;
  align-self:flex-start;
  gap:8px;
  height:32px;
  margin:18px 0 0;
  padding:0 14px;
  border:1px solid rgba(255,255,255,0.28);
  border-radius:8px;
  background:rgba(255,255,255,0.16);
  font-size:14px;
  font-weight:700;
}
.bc-banner-goal{
  display:flex;
  flex-direction:column;
  gap:7px;
  margin-top:auto;
  padding-top:22px;
}
.bc-banner-goal strong{
  margin-bottom:2px;
  font-size:16px;
  font-weight:800;
}
.bc-banner-goal span{
  position:relative;
  padding-left:16px;
  color:rgba(255,255,255,0.88);
  font-size:13.5px;
  line-height:1.4;
}
.bc-banner-goal span::before{
  content:'';
  position:absolute;
  left:0;
  top:8px;
  width:7px;
  height:7px;
  border-radius:2px;
  background:rgba(255,255,255,0.85);
}
.bc-banner-tea{
  position:relative;
  z-index:2;
  display:flex;
  flex:0 0 auto;
  align-items:flex-end;
  justify-content:center;
  width:240px;
}
.bc-banner-tea img{
  align-self:flex-end;
  width:auto;
  height:330px;
  object-fit:contain;
  object-position:bottom;
  filter:drop-shadow(0 16px 26px rgba(0,0,0,0.16));
}
.bc-banner-name{
  position:absolute;
  top:14px;
  right:6px;
  display:flex;
  align-items:center;
  gap:6px;
  color:#fff;
  text-align:center;
  writing-mode:vertical-rl;
}
.bc-banner-name strong{
  font-size:22px;
  font-weight:800;
  letter-spacing:0.1em;
}
.bc-banner-name em{
  color:rgba(255,255,255,0.78);
  font-size:12px;
  font-style:normal;
  line-height:1.4;
  writing-mode:horizontal-tb;
}
.bc-camps{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:24px;
  margin-top:24px;
}
.bc-camp{
  display:grid;
  grid-template-columns:148px 1fr;
  overflow:hidden;
  border:1px solid var(--line);
  border-radius:14px;
  background:#fff;
  box-shadow:0 6px 18px rgba(20,32,56,0.05);
  transition:transform .35s ease, box-shadow .35s ease;
}
.bc-camp:hover{
  transform:translateY(-6px);
  box-shadow:0 18px 36px rgba(20,32,56,0.12);
}
.bc-camp-body{
  display:flex;
  flex-direction:column;
  padding:20px;
}
.bc-camp-body h4{
  margin:0;
  color:var(--ink-2);
  font-size:18px;
  font-weight:800;
  line-height:1.4;
}
.bc-camp-tea{
  margin-top:14px;
  color:var(--ink-2);
  font-size:15px;
  font-weight:700;
}
.bc-camp-org{
  display:flex;
  flex-direction:column;
  gap:3px;
  margin-top:8px;
}
.bc-camp-org span{
  color:var(--muted-2);
  font-size:13px;
  line-height:1.5;
}
.bc-camp-body .bc-btn{
  align-self:flex-start;
  margin-top:18px;
}
.bc-poster{
  position:relative;
  display:flex;
  flex-direction:column;
  overflow:hidden;
  padding:16px 14px;
}
.bc-poster.theme-blue{
  background:linear-gradient(160deg,#ff1445,#ff5a76);
}
.bc-poster.theme-sunset{
  background:linear-gradient(160deg,#ff7a4d,#ffab5c);
}
.bc-poster.theme-indigo{
  background:linear-gradient(160deg,#ff2d5a,#ff6b8a);
}
.bc-poster.theme-violet{
  background:linear-gradient(160deg,#ff3d63,#ff7e96);
}
.bc-poster.theme-cyan{
  background:linear-gradient(160deg,#ff4d4d,#ff8a6b);
}
.bc-poster-kicker{
  position:relative;
  z-index:2;
  color:rgba(255,255,255,0.8);
  font-size:11px;
  font-weight:600;
  letter-spacing:0.06em;
}
.bc-poster-title{
  position:relative;
  z-index:2;
  margin-top:4px;
  color:#fff;
  font-size:16px;
  font-weight:900;
  line-height:1.25;
  text-shadow:0 2px 6px rgba(0,0,0,0.12);
}
.bc-poster-photo{
  position:absolute;
  right:-6px;
  bottom:0;
  z-index:1;
  width:auto;
  height:96px;
  filter:drop-shadow(0 8px 12px rgba(0,0,0,0.16));
}
.bc-poster-name{
  position:relative;
  z-index:2;
  align-self:flex-start;
  margin-top:auto;
  padding:3px 9px;
  border-radius:5px;
  background:rgba(0,0,0,0.18);
  color:#fff;
  font-size:12px;
  font-weight:700;
}
.bc-sec-forms{
  background:linear-gradient(180deg,#FBFBFD 0%,#F7F3F4 100%);
}
.bc-forms{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:22px 28px;
}
.bc-form{
  display:flex;
  align-items:flex-start;
  gap:22px;
  padding:30px 32px;
  border:1px solid var(--line);
  border-radius:16px;
  background:#fff;
  box-shadow:0 6px 18px rgba(20,32,56,0.04);
  transition:transform .4s cubic-bezier(0.16,1,0.3,1), box-shadow .4s ease;
  transition-delay:var(--d,0s);
}
.bc-form:hover{
  transform:translateY(-7px);
  box-shadow:0 20px 40px rgba(230,33,42,0.12);
}
.bc-form-ic{
  display:grid;
  flex:0 0 auto;
  place-items:center;
  width:60px;
  height:60px;
  border-radius:16px;
  background:var(--camp-grad);
  box-shadow:0 12px 24px rgba(230,33,42,0.30);
  color:#fff;
  font-size:25px;
  transition:transform .4s cubic-bezier(0.34,1.56,0.64,1);
}
.bc-form:hover .bc-form-ic{
  transform:scale(1.08) rotate(-5deg);
}
.bc-form-copy h4{
  margin:0;
  color:var(--ink);
  font-size:20px;
  font-weight:800;
  line-height:1.35;
}
.bc-form-copy p{
  margin:12px 0 0;
  color:var(--muted-2);
  font-size:15px;
  line-height:1.75;
}
.bc-browse{
  display:grid;
  grid-template-columns:1fr 1fr;
  align-items:center;
  gap:40px;
}
.bc-cat-tabs{
  display:flex;
  flex-wrap:nowrap;
  align-items:center;
  gap:6px;
  width:100%;
  margin-bottom:30px;
  padding:6px;
  overflow-x:auto;
  border-radius:999px;
  background:#F8F4F5;
  box-shadow:inset 0 0 0 1px rgba(230,33,42,0.06);
  scrollbar-width:none;
}
.bc-cat-tabs::-webkit-scrollbar{
  display:none;
}
.bc-cat-tab{
  position:relative;
  flex:1 0 0;
  min-width:max-content;
  height:40px;
  padding:0 14px;
  border-radius:999px;
  color:var(--muted);
  font-size:15px;
  font-weight:700;
  line-height:40px;
  white-space:nowrap;
  transition:color .28s ease, background .28s ease, box-shadow .28s ease, transform .28s ease;
}
.bc-cat-tab:hover,
.bc-cat-tab.active{
  color:var(--camp);
}
.bc-cat-tab:hover{
  background:rgba(255,255,255,0.62);
}
.bc-cat-tab.active{
  background:#fff;
  box-shadow:0 8px 18px rgba(230,33,42,0.12);
  transform:translateY(-1px);
}
.bc-cat-tab.active::after{
  display:none;
}
.bc-cat-list{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:18px 28px;
  padding:0;
  margin:0;
  list-style:none;
}
.cat-list-slide-enter-active,
.cat-list-slide-leave-active{
  transition:opacity .34s ease, transform .34s cubic-bezier(0.16,1,0.3,1);
}
.cat-list-slide-enter-from{
  opacity:0;
  transform:translateY(14px);
}
.cat-list-slide-leave-to{
  opacity:0;
  transform:translateY(-10px);
}
.bc-cat-list li{
  display:flex;
  align-items:center;
  gap:11px;
  color:var(--ink-2);
  font-size:16px;
  font-weight:500;
  line-height:1.5;
}
.bc-cat-list li i{
  flex:0 0 auto;
  color:var(--camp);
  font-size:17px;
}
.bc-shelf{
  position:relative;
  height:480px;
}
.bc-shelf-stage{
  position:absolute;
  inset:0;
  z-index:2;
}
.bc-shelf-poster{
  position:absolute;
  display:flex;
  flex-direction:column;
  width:212px;
  height:330px;
  overflow:hidden;
  padding:20px 18px;
  border-radius:14px;
  box-shadow:0 20px 38px rgba(230,33,42,0.16);
  will-change:transform, opacity;
}
.bc-shelf-poster.theme-blue{
  background:linear-gradient(165deg,#ff1445,#ff5a76);
}
.bc-shelf-poster.theme-violet{
  background:linear-gradient(165deg,#ff3d63,#ff7e96);
}
.bc-shelf-poster.theme-cyan{
  background:linear-gradient(165deg,#ff4d4d,#ff8a6b);
}
.bc-shelf-poster .bc-poster-kicker{
  font-size:13px;
}
.bc-shelf-poster .bc-poster-title{
  margin-top:6px;
  font-size:22px;
}
.bc-shelf-poster .bc-poster-photo{
  right:-10px;
  bottom:54px;
  height:150px;
}
.bc-shelf-name{
  position:relative;
  z-index:2;
  margin-top:auto;
  color:#fff;
}
.bc-shelf-name strong{
  display:block;
  font-size:17px;
  font-weight:800;
}
.bc-shelf-name em{
  display:block;
  margin-top:4px;
  color:rgba(255,255,255,0.82);
  font-size:11.5px;
  font-style:normal;
  line-height:1.4;
}
.bc-shelf-poster.pos-0{
  left:6%;
  bottom:54px;
  z-index:1;
  transform:rotate(-3deg) scale(0.9);
  transform-origin:bottom center;
}
.shelf-next-enter-active,
.shelf-next-leave-active,
.shelf-prev-enter-active,
.shelf-prev-leave-active{
  transition:
    opacity .5s ease,
    transform .58s cubic-bezier(0.16,1,0.3,1),
    filter .5s ease;
  transition-delay:var(--delay-in,0ms);
}
.shelf-next-leave-active,
.shelf-prev-leave-active{
  position:absolute;
  transition-delay:var(--delay-out,0ms);
}
.shelf-next-enter-from{
  opacity:0;
  filter:blur(3px);
  transform:translateX(150px) translateY(28px) rotate(8deg) scale(.78) !important;
}
.shelf-next-leave-to{
  opacity:0;
  filter:blur(3px);
  transform:translateX(-150px) translateY(-18px) rotate(-8deg) scale(.78) !important;
}
.shelf-prev-enter-from{
  opacity:0;
  filter:blur(3px);
  transform:translateX(-150px) translateY(28px) rotate(-8deg) scale(.78) !important;
}
.shelf-prev-leave-to{
  opacity:0;
  filter:blur(3px);
  transform:translateX(150px) translateY(-18px) rotate(8deg) scale(.78) !important;
}
.bc-shelf-poster.pos-1{
  left:50%;
  bottom:62px;
  z-index:3;
  transform:translateX(-50%) scale(1.04);
  transform-origin:bottom center;
}
.bc-shelf-poster.pos-2{
  right:6%;
  bottom:54px;
  z-index:2;
  transform:rotate(3deg) scale(0.9);
  transform-origin:bottom center;
}
.bc-shelf::after{
  content:'';
  position:absolute;
  left:50%;
  bottom:18px;
  width:96%;
  height:34px;
  border-radius:8px;
  background:linear-gradient(180deg,#fff 0%,#e7ebf3 100%);
  box-shadow:0 22px 30px rgba(20,32,56,0.16), inset 0 1px 0 #fff;
  transform:translateX(-50%);
}
.bc-shelf::before{
  content:'';
  position:absolute;
  left:50%;
  bottom:0;
  width:80%;
  height:30px;
  border-radius:50%;
  background:radial-gradient(closest-side,rgba(255,20,69,0.13),transparent 72%);
  transform:translateX(-50%) perspective(400px) rotateX(58deg);
}
.bc-cta-sec{
  padding-top:20px;
  padding-bottom:72px;
}
.bc-cta-banner{
  position:relative;
  display:grid;
  grid-template-columns:1.2fr 1fr;
  align-items:center;
  gap:20px;
  overflow:hidden;
  padding:48px 56px;
  border-radius:20px;
  background:linear-gradient(120deg,#FF1445 0%,#FF3A5C 52%,#FF5A76 100%);
  box-shadow:0 20px 44px rgba(255,20,69,0.22);
}
.bc-cta-banner::before{
  content:'';
  position:absolute;
  inset:0;
  opacity:.5;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(255,255,255,0.10) 1px, transparent 1px),
    linear-gradient(90deg,rgba(255,255,255,0.10) 1px, transparent 1px);
  background-size:48px 48px;
  -webkit-mask-image:radial-gradient(circle at 18% 30%,#000 8%,transparent 64%);
  mask-image:radial-gradient(circle at 18% 30%,#000 8%,transparent 64%);
}
.bc-cta-copy{
  position:relative;
  z-index:2;
  color:#fff;
}
.bc-cta-copy h3{
  margin:0;
  font-size:34px;
  font-weight:900;
  line-height:1.3;
  letter-spacing:0.02em;
}
.bc-cta-copy p{
  max-width:460px;
  margin:14px 0 0;
  color:rgba(255,255,255,0.92);
  font-size:17px;
  line-height:1.7;
}
.bc-cta-btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:11px;
  height:56px;
  margin-top:28px;
  padding:0 32px;
  border-radius:12px;
  background:#fff;
  box-shadow:0 14px 30px rgba(20,32,56,0.18);
  color:var(--red-deep);
  font-size:17px;
  font-weight:800;
  letter-spacing:0.02em;
  transition:transform .28s ease, box-shadow .28s ease;
}
.bc-cta-btn i{
  font-size:18px;
}
.bc-cta-btn:hover{
  transform:translateY(-3px);
  box-shadow:0 20px 38px rgba(20,32,56,0.26);
}
.bc-cta-art{
  position:relative;
  z-index:2;
  display:flex;
  align-items:flex-end;
  justify-content:flex-end;
  height:230px;
}
.bc-cta-art img{
  width:auto;
  height:260px;
  margin-bottom:-48px;
  object-fit:contain;
  object-position:bottom right;
  filter:drop-shadow(0 16px 26px rgba(120,0,20,0.22));
}
@media (max-width:1080px){
  .bc-hero .container{
    display:block;
  }
  .bc-hero-copy h1{
    font-size:44px;
  }
  .bc-featured{
    grid-template-columns:1fr;
  }
  .bc-camps,
  .bc-forms,
  .bc-browse,
  .bc-cta-banner{
    grid-template-columns:1fr;
  }
  .bc-browse{
    gap:48px;
  }
  .bc-shelf{
    height:420px;
  }
  .bc-cta-art{
    justify-content:center;
    height:auto;
    margin-top:24px;
  }
  .bc-cta-art img{
    height:200px;
    margin-bottom:-48px;
  }
}
@media (max-width:640px){
  .bc-section{
    padding:48px 0;
  }
  .bc-head h2{
    gap:10px;
    font-size:26px;
  }
  .bc-hero{
    min-height:500px;
    padding:110px 0 56px;
    background-position:right -360px center;
  }
  .bc-hero-copy h1{
    font-size:36px;
  }
  .bc-hero-copy p{
    font-size:18px;
  }
  .bc-feat-text,
  .bc-banner,
  .bc-form,
  .bc-cta-banner{
    padding:28px 24px;
  }
  .bc-banner{
    flex-direction:column;
  }
  .bc-banner h4{
    font-size:30px;
  }
  .bc-banner-tea{
    width:100%;
    height:200px;
  }
  .bc-banner-tea img{
    height:200px;
  }
  .bc-camp{
    grid-template-columns:124px 1fr;
  }
  .bc-cat-list{
    grid-template-columns:1fr;
  }
  .bc-shelf{
    height:360px;
    transform:scale(.86);
    transform-origin:center top;
  }
}
</style>
