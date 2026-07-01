<script setup>
useHead({
  title: '在线课程内容 - 51CTO企业学堂',
  bodyAttrs: {
    'data-page': 'online-learning',
    id: 'top',
  },
})

const quickLinks = [
  { text: 'ITIL®运维管理', hot: true },
  { text: '信创认证' },
  { text: 'CKA认证' },
  { text: '鸿蒙' },
]

const categories = [
  { id: 'courses', label: '课程精选', icon: 'fas fa-file-lines', href: '#courses' },
  { id: 'skills', label: '技能专区', icon: 'fas fa-screwdriver-wrench', href: '#jobskill' },
  { id: 'jobs', label: '岗位学习', icon: 'fas fa-code', href: '#jobskill' },
  { id: 'topics', label: '前沿热门', icon: 'fas fa-rocket', href: '#topics' },
  { id: 'new', label: '新上好课', icon: 'fas fa-star', href: '#new' },
  { id: 'bootcamp', label: '训练营', icon: 'fas fa-flask', href: '/online-bootcamp' },
  { id: 'wot', label: 'WOT', icon: 'fas fa-map', href: 'https://wot.51cto.com/' },
]

const tagLinks = [
  'AIGC',
  'IT考试认证',
  '职业发展',
  '鸿蒙',
  '企业实践院',
  '云原生',
  '后端开发',
  '前端开发',
  '架构设计',
  '移动开发',
  '云计算',
  '新基建',
  '大数据',
  '人工智能',
  '区块链',
  '安全',
  '运维',
  '数据库',
  '测试',
  '考试认证',
  '网络技术',
  '物联网',
  '游戏开发',
  '研发管理',
  '产品/运营',
  '设计制作',
  '职场管理',
  '金融/财会',
  '办公软件',
  'WOT',
  '信创',
]

const newCourses = ref([
  { cover: '/assets/case_picture/1.png', badge: '新课月刊 202512期', title: 'AI精品课学习专题', source: '51CTO企校编辑中心' },
  { cover: 'dark-deepseek', badge: '新课月刊 202502期', title: 'DeepSeek学习专题', source: '51CTO企校编辑中心' },
  { cover: 'beige-hr', badge: '每周推荐 20240816期', title: '人力培训专题：HR的技能提升之路', source: '51CTO企校编辑中心' },
  { cover: '/assets/certified_course/bg-course-9.png', badge: '每周推荐 20240802期', title: '软考高项学习专题', source: '51CTO企校编辑中心' },
  { cover: '/assets/certified_course/bg-course-4.png', badge: '每周推荐 20240731期', title: '沟通协作学习专题', source: '51CTO企校编辑中心' },
])

const courseTabs = ['全部', '产品经理', '前端开发', 'ITIL®运维管理', 'OpenHarmony', '阿里云认证', 'Java']
const activeTab = ref('全部')

const courseSource = ref([
  { cover: '/assets/course/1.png', title: '爱出色系列课程1：如何写好需求类文档？', teacher: '谢星星', dur: '2小时58分', plays: '1.6万', chap: '6章14小节', cats: ['产品经理'] },
  { cover: '/assets/course/2.png', title: '人工智能产品实战经验分享', teacher: 'kingwu', dur: '2小时32分', plays: '1679', chap: '5章19小节', cats: ['产品经理'] },
  { cover: '/assets/course/3.png', title: '华为HCIE云服务专家级解决方案架构师认证（含实验考试题目）', teacher: 'Kevin老师', dur: '20小时40分', plays: '8183', chap: '10章37小节', cats: ['ITIL®运维管理', '阿里云认证'] },
  { cover: '/assets/course/4.png', title: '陈涛•阿里云实战-基础篇', teacher: '陈涛', dur: '19小时19分', plays: '12.5万', chap: '7章84小节', cats: ['阿里云认证'] },
  { cover: '/assets/course/5.png', title: 'SpringBoot技术整合快速上手教程', teacher: '张哥编程课', dur: '11小时59分', plays: '8737', chap: '9章71小节', cats: ['Java'] },
  { cover: '/assets/course/6.png', title: '极简JAVA一：JAVA入门视频课程', teacher: '夏昊', dur: '9小时57分', plays: '31.7万', chap: '15章130小节', cats: ['Java'] },
  { cover: '/assets/course/7.png', title: 'HarmonyOS/OpenHarmony应用开发基础', teacher: '51CTO企校编辑中心', dur: '6小时12分', plays: '3420', chap: '8章36小节', cats: ['OpenHarmony'] },
  { cover: '/assets/course/8.png', title: '前端工程化与组件化开发实践', teacher: '51CTO企校编辑中心', dur: '8小时26分', plays: '2.1万', chap: '9章48小节', cats: ['前端开发'] },
])

const topics = ref([
  { cover: 'dark-deepseek', name: 'DeepSeek 学习专题', tags: ['前沿技术', '热门专题'], dur: ['18', '15'], count: '5', source: '51CTO 企校编辑中心' },
  { cover: '/assets/certified_course/bg-course-11.png', kicker: 'AI 大模型技术专题', name: 'AI应用架构', tags: ['前沿技术'], dur: ['10', '31'], count: '10', source: '51CTO 企校编辑中心' },
  { cover: '/assets/case_picture/5.png', name: '【宁波银行】未来已来，"模"力全开', tags: ['热门专题'], dur: ['74', '58'], count: '5', source: '51CTO 企校编辑中心', dark: true },
  { cover: '/assets/certified_course/bg-course-7.png', kicker: 'AI 大模型技术专题', name: 'AI建模工程', tags: ['前沿技术'], dur: ['10', '1'], count: '10', source: '51CTO 企校编辑中心' },
  { cover: '/assets/certified_course/bg-course-1.png', kicker: 'AI 大模型技术专题', name: 'AI平台技术', tags: ['前沿技术'], dur: ['9', '38'], count: '10', source: '51CTO 企校编辑中心' },
  { cover: '/assets/certified_course/bg-course-8.png', name: 'AIGC 实战速通班', tags: ['热门专题'], dur: ['9', '51'], count: '9', source: '51CTO 企校编辑中心' },
])

const roles = [
  { name: '大数据开发工程师', bg: '/assets/certified_course/bg-course-1.png', stats: [['8', '技能方向'], ['40', '相关技能'], ['68', '包含课程'], ['397.7', '总计小时']] },
  { name: 'Android工程师', bg: '/assets/certified_course/bg-course-7.png', stats: [['6', '技能方向'], ['10', '相关技能'], ['11', '包含课程'], ['74', '总计小时']] },
  { name: '数据库运维工程师', bg: '/assets/certified_course/bg-course-6.png', stats: [['6', '技能方向'], ['15', '相关技能'], ['36', '包含课程'], ['190.9', '总计小时']] },
  { name: 'IOS工程师', bg: '/assets/certified_course/bg-course-9.png', stats: [['6', '技能方向'], ['9', '相关技能'], ['10', '包含课程'], ['71.1', '总计小时']] },
  { name: '系统运维工程师', bg: '/assets/certified_course/bg-course-4.png', stats: [['7', '技能方向'], ['22', '相关技能'], ['32', '包含课程'], ['282.8', '总计小时']] },
  { name: '产品经理', bg: '/assets/certified_course/bg-course-3.png', stats: [['4', '技能方向'], ['10', '相关技能'], ['12', '包含课程'], ['56.4', '总计小时']] },
]

const skills = [
  { name: '网络管理', icon: 'fas fa-globe', skills: '7', courses: '14', t: 'a' },
  { name: '思维导图', icon: 'fas fa-diagram-project', skills: '2', courses: '6', t: 'b' },
  { name: '路由交换', icon: 'fas fa-network-wired', skills: '5', courses: '20', t: 'c' },
  { name: '设计制作', icon: 'fas fa-pen-nib', skills: '3', courses: '15', t: 'a' },
  { name: '市场销售', icon: 'fas fa-bullhorn', skills: '3', courses: '12', t: 'b' },
  { name: '产品经理', icon: 'fas fa-pen-ruler', skills: '4', courses: '14', t: 'c' },
  { name: 'Excel', icon: 'fas fa-table', skills: '3', courses: '19', t: 'a' },
  { name: 'Word', icon: 'fas fa-file-word', skills: '2', courses: '10', t: 'b' },
  { name: '运营经理', icon: 'fas fa-chart-line', skills: '3', courses: '11', t: 'c' },
]

const newTrack = ref(null)

const filteredCourses = computed(() => {
  const list = courseSource.value.filter((course) => activeTab.value === '全部' || course.cats.includes(activeTab.value))
  return list.length ? list : courseSource.value.slice(0, 4)
})

function coverStyle(cover) {
  if (cover === 'dark-deepseek') {
    return { background: 'radial-gradient(circle at 30% 25%, #2b3550 0%, #11151f 70%)' }
  }
  if (cover === 'beige-hr') {
    return { background: 'linear-gradient(135deg,#efe7df 0%,#e3d6c8 100%)' }
  }
  return { backgroundImage: `url('${cover}')`, backgroundSize: 'cover', backgroundPosition: 'center' }
}

function shuffleList(listRef) {
  const list = [...listRef.value]
  for (let index = list.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[list[index], list[randomIndex]] = [list[randomIndex], list[index]]
  }
  listRef.value = list
}

function moveNew(direction) {
  const track = newTrack.value
  if (!track) return
  const step = Math.min(track.clientWidth * 0.6, 620)
  track.scrollBy({ left: direction * step, behavior: 'smooth' })
}
</script>

<template>
  <main class="online-learning-page">
    <section class="ol-hero" data-screen-label="01 Hero">
      <div class="container">
        <div class="ol-search-wrap">
          <form class="ol-search" @submit.prevent>
            <input type="text" placeholder="搜索你想学的课程 / 专题 / 技能" aria-label="搜索课程">
            <button aria-label="搜索" type="submit"><i class="fas fa-search"></i></button>
          </form>
          <div class="ol-quick">
            <a v-for="item in quickLinks" :key="item.text" href="#courses">
              <i v-if="item.hot" class="fas fa-fire"></i>{{ item.text }}
            </a>
          </div>
        </div>

        <div class="ol-cats">
          <a
            v-for="item in categories"
            :key="item.id"
            class="ol-cat"
            :href="item.href"
            :target="item.href.startsWith('http') ? '_blank' : undefined"
            :rel="item.href.startsWith('http') ? 'noopener noreferrer' : undefined"
          >
            <span class="ic"><i :class="item.icon"></i></span>
            <span>{{ item.label }}</span>
          </a>
        </div>

        <div class="ol-tagrow">
          <a v-for="item in tagLinks" :key="item" href="#courses">{{ item }}</a>
        </div>
      </div>
    </section>

    <section id="new" class="ol-section" data-screen-label="02 NewCourses">
      <div class="container">
        <div class="ol-head reveal">
          <h2><span class="dot"></span>新上好课<span class="dot"></span></h2>
          <div class="ol-actions ol-arrows">
            <button class="ol-arrow" type="button" aria-label="上一组" @click="moveNew(-1)"><i class="fas fa-chevron-left"></i></button>
            <button class="ol-arrow" type="button" aria-label="下一组" @click="moveNew(1)"><i class="fas fa-chevron-right"></i></button>
          </div>
        </div>

        <div ref="newTrack" class="ol-new reveal">
          <article v-for="item in newCourses" :key="`${item.badge}-${item.title}`" class="ol-new-card">
            <div class="ol-new-cover" :style="coverStyle(item.cover)">
              <div v-if="item.cover === 'dark-deepseek'" class="ol-cover-text dark">
                <span class="ds-logo">DeepSeek</span>
                <strong>学习专题</strong>
                <div class="ds-points">
                  <span>发展全景</span><span>本地化部署</span><span>智能编程</span><span>办公提效</span>
                </div>
              </div>
              <div v-else-if="item.cover === 'beige-hr'" class="ol-cover-text beige">
                <span class="hr-kick">人力培训专题</span>
                <strong>HR 的技能<br>提升之路</strong>
                <em>THE ROAD TO SKILL IMPROVEMENT FOR HR</em>
              </div>
            </div>
            <div class="ol-new-body">
              <span class="ol-badge">{{ item.badge }}</span>
              <h4>{{ item.title }}</h4>
              <div class="ol-new-meta">
                {{ item.source }}<template v-if="item.hours"><span class="sep">|</span>{{ item.hours }}</template>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="courses" class="ol-section" data-screen-label="03 Featured">
      <div class="container">
        <div class="ol-head reveal">
          <h2><span class="dot"></span>课程精选<span class="dot"></span></h2>
          <div class="ol-actions">
            <button class="ol-btn-line" type="button" @click="shuffleList(courseSource)"><i class="fas fa-rotate"></i>换一换</button>
            <a class="ol-btn-line ol-btn-more" href="/courseCenter/course"><i class="fas fa-chevron-right"></i>查看更多</a>
          </div>
        </div>

        <div class="ol-tabs reveal">
          <button
            v-for="item in courseTabs"
            :key="item"
            type="button"
            class="ol-tab"
            :class="{ active: activeTab === item }"
            @click="activeTab = item"
          >
            {{ item }}
          </button>
        </div>

        <div class="ol-courses reveal">
          <a v-for="item in filteredCourses" :key="item.title" class="ol-course" href="/courseCenter/course">
            <div class="ol-course-thumb" :style="{ backgroundImage: `url('${item.cover}')` }"></div>
            <div class="ol-course-body">
              <h4>{{ item.title }}</h4>
              <div class="ol-course-tea">
                <span><i class="far fa-user"></i>{{ item.teacher }}</span>
                <span class="dur">{{ item.dur }}</span>
              </div>
              <div class="ol-course-foot">
                <span><i class="fas fa-play-circle"></i>{{ item.plays }}</span>
                <span>{{ item.chap }}</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>

    <section id="topics" class="ol-section ol-sec-tech" data-screen-label="04 Topics">
      <div class="container">
        <div class="ol-head reveal">
          <h2><span class="dot"></span>前沿技术 &amp; 热门专题<span class="dot"></span></h2>
          <div class="ol-actions">
            <button class="ol-btn-line" type="button" @click="shuffleList(topics)"><i class="fas fa-rotate"></i>换一换</button>
            <a class="ol-btn-line ol-btn-more" href="/courseCenter/topic/guideHot"><i class="fas fa-chevron-right"></i>查看更多</a>
          </div>
        </div>

        <div class="ol-topics reveal">
          <a v-for="item in topics" :key="item.name" class="ol-topic" href="/courseCenter/topic/guideHot">
            <div class="ol-topic-cover" :style="coverStyle(item.cover)">
              <div v-if="item.cover === 'dark-deepseek'" class="ol-cover-text dark center">
                <span class="ds-logo">DeepSeek</span>
                <strong>学习专题</strong>
              </div>
              <div v-else-if="item.kicker" class="ol-topic-label">
                <span class="kick">{{ item.kicker }}</span>
                <strong>{{ item.name }}</strong>
              </div>
              <div v-else-if="item.dark" class="ol-topic-label dim">
                <strong>{{ item.name }}</strong>
              </div>
            </div>
            <div class="ol-topic-body">
              <div class="ol-topic-tags">
                <span v-for="tag in item.tags" :key="tag" class="ol-rtag" :class="{ hot: tag === '热门专题' }">{{ tag }}</span>
              </div>
              <h4>{{ item.name }}</h4>
              <div class="ol-topic-meta">
                <span class="num">{{ item.dur[0] }}</span> 小时 <span class="num">{{ item.dur[1] }}</span> 分钟
                <span class="gap"></span><span class="num">{{ item.count }}</span> 门课程
              </div>
              <div class="ol-topic-src">{{ item.source }}</div>
            </div>
          </a>
        </div>
      </div>
    </section>

    <section id="jobskill" class="ol-section" data-screen-label="05 JobsAndSkills">
      <div class="container">
        <div class="ol-jobskill">
          <div class="reveal">
            <div class="ol-col-head">
              <h3><span class="dot"></span>岗位学习</h3>
              <a class="more" href="/courseCenter/job/list">查看更多 <i class="fas fa-chevron-right"></i></a>
            </div>
            <div class="ol-roles">
              <a v-for="item in roles" :key="item.name" class="ol-role" href="/courseCenter/job/list">
                <h4>{{ item.name }}</h4>
                <div class="ol-role-path" :style="{ backgroundImage: `url('${item.bg}')` }">
                  <div class="ol-role-levels">
                    <span class="lv"><i></i>初级</span>
                    <span class="lv"><i></i>中级</span>
                    <span class="lv"><i></i>高级</span>
                  </div>
                </div>
                <div class="ol-role-stats">
                  <div v-for="stat in item.stats" :key="stat[1]">
                    <span class="num">{{ stat[0] }}</span>
                    <em>{{ stat[1] }}</em>
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div class="reveal delay-1">
            <div class="ol-col-head">
              <h3><span class="dot"></span>技能专区</h3>
              <a class="more" href="/courseCenter/skill/list">查看更多 <i class="fas fa-chevron-right"></i></a>
            </div>
            <div class="ol-skills">
              <a v-for="item in skills" :key="item.name" class="ol-skill" href="/courseCenter/skill/list">
                <span class="ol-blob" :class="`t-${item.t}`"><i :class="item.icon"></i></span>
                <span class="ol-skill-copy">
                  <strong>{{ item.name }}</strong>
                  <span><b>{{ item.skills }}</b> 项技能 <b>{{ item.courses }}</b> 门课程</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style>
body[data-page="online-learning"]{
  font-family:"OPPO Sans","PingFang SC","Hiragino Sans GB","Microsoft YaHei","Helvetica Neue",Helvetica,Arial,sans-serif;
  background:linear-gradient(180deg,#fff 0%,#fbfbfd 100%);
}
.online-learning-page{
  --red:#ff1445;
  --red-deep:#e6212a;
  --red-soft:#ff6b8a;
  --red-50:rgba(255,20,69,.05);
  --ink:#091221;
  --ink-2:#1f2937;
  --muted:#505050;
  --muted-2:#6b7280;
  --line:#e9edf5;
  --line-2:#f3f4f6;
  background:linear-gradient(180deg,#fff 0%,#fbfbfd 100%);
  color:var(--ink);
}
.online-learning-page *,
.online-learning-page *::before,
.online-learning-page *::after{box-sizing:border-box}
.num{font-family:"Manrope","OPPO Sans",sans-serif;font-weight:800}
.ol-section{padding:46px 0;position:relative}
.ol-head{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-bottom:24px}
.ol-head h2{
  margin:0;display:inline-flex;align-items:center;gap:14px;
  font-size:32px;font-weight:800;color:var(--ink);letter-spacing:.02em;
}
.ol-head h2 .dot,
.ol-col-head h3 .dot{
  width:9px;height:9px;border-radius:999px;background:rgba(255,20,69,.20);
  border:1px solid rgba(255,20,69,.24);box-shadow:0 0 0 5px rgba(255,20,69,.05);
}
.ol-head .ol-actions{display:flex;align-items:center;gap:12px}
.ol-btn-line{
  display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 18px;border-radius:8px;
  background:#fff;border:1px solid var(--line);color:var(--ink-2);font-size:14px;font-weight:600;
  transition:transform .25s ease, box-shadow .25s ease, color .25s ease, border-color .25s ease;
}
.ol-btn-line i{color:var(--red);font-size:13px}
.ol-btn-line:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(28,39,64,.08);color:var(--red-deep);border-color:rgba(230,33,42,.2)}
.ol-btn-more{color:var(--red-deep);border-color:rgba(230,33,42,.22)}
.ol-arrows{display:flex;gap:10px}
.ol-arrow{
  width:44px;height:44px;border-radius:8px;background:#fff;border:1px solid var(--line);
  display:grid;place-items:center;color:var(--ink-2);font-size:14px;
  transition:transform .25s ease, box-shadow .25s ease, color .25s ease, border-color .25s ease;
}
.ol-arrow:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(28,39,64,.10);color:var(--red);border-color:rgba(230,33,42,.2)}
.ol-hero{
  position:relative;overflow:hidden;padding:128px 0 60px;
  background:#f8fbfd url('/assets/hero/bg11.png') center bottom / cover no-repeat;
}
.ol-hero::before{
  content:'';position:absolute;inset:0;pointer-events:none;z-index:1;
  background:
    linear-gradient(90deg, #f8fbfd 0%, rgba(248,251,253,.85) 5%, rgba(248,251,253,0) 18%, rgba(248,251,253,0) 82%, rgba(248,251,253,.85) 95%, #f8fbfd 100%),
    linear-gradient(180deg, rgba(248,251,253,.9) 0%, rgba(248,251,253,0) 22%),
    linear-gradient(0deg, #f8fbfd 0%, rgba(248,251,253,.75) 14%, rgba(248,251,253,0) 38%);
}
.ol-hero .container{position:relative;z-index:2}
.ol-search-wrap{max-width:880px;margin:0 auto}
.ol-search{
  display:flex;align-items:center;gap:0;height:64px;padding:8px 8px 8px 28px;
  background:rgba(255,255,255,.92);border:0;border-radius:14px;
  box-shadow:none;
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  transition:box-shadow .25s ease, transform .25s ease, border-color .25s ease, background .25s ease;
}
.ol-search:hover,
.ol-search:focus-within{
  background:rgba(255,255,255,.96);
  box-shadow:0 18px 44px rgba(20,32,56,.12),inset 0 1px 0 rgba(255,255,255,.95);
}
.ol-search input{
  flex:1;border:0;outline:0;background:transparent;font-size:16px;color:var(--ink);font-family:inherit;
}
.ol-search input::placeholder{color:#aab4c2}
.ol-search button{
  width:48px;height:48px;border-radius:999px;flex:0 0 auto;
  background:linear-gradient(135deg,#fc2412 0%,#ff1445 100%);color:#fff;font-size:18px;
  display:grid;place-items:center;box-shadow:0 8px 20px rgba(230,33,42,.28);
  transition:transform .25s ease, box-shadow .25s ease;
}
.ol-search button:hover{transform:scale(1.05);box-shadow:0 12px 26px rgba(230,33,42,.34)}
.ol-quick{display:flex;flex-wrap:wrap;gap:12px;margin:16px auto 0;justify-content:center}
.ol-quick a{
  display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 16px;border-radius:8px;
  background:rgba(255,255,255,.7);border:1px solid var(--line);color:var(--ink-2);font-size:14px;font-weight:500;
  transition:transform .25s ease, box-shadow .25s ease, color .25s ease, border-color .25s ease;
}
.ol-quick a i{color:var(--red)}
.ol-quick a:hover{transform:translateY(-2px);box-shadow:0 8px 16px rgba(28,39,64,.07);color:var(--red-deep);border-color:rgba(230,33,42,.18)}
.ol-cats{
  max-width:1040px;margin:30px auto 0;
  display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:14px;
}
.ol-cat{
  display:flex;flex-direction:column;align-items:center;gap:12px;
  padding:22px 8px 18px;border-radius:10px;
  background:rgba(255,255,255,.46);border:1px solid #fff;
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  box-shadow:0 4px 12px rgba(28,39,64,.05),inset 0 1px 0 rgba(255,255,255,.95);
  transition:transform .35s ease, box-shadow .35s ease, background .35s ease;
}
.ol-cat:hover{transform:translateY(-8px);background:rgba(255,255,255,.9);box-shadow:0 16px 30px rgba(28,39,64,.12)}
.ol-cat .ic{
  width:52px;height:52px;border-radius:14px;display:grid;place-items:center;color:var(--red-deep);font-size:21px;
  background:#fff;box-shadow:0 10px 22px rgba(20,32,56,.12);
  transition:transform .35s cubic-bezier(.34,1.56,.64,1);
}
.ol-cat:hover .ic{transform:scale(1.08) rotate(-4deg)}
.ol-cat span{font-size:15px;font-weight:700;color:var(--red-deep)}
.ol-tagrow{
  max-width:1040px;margin:24px auto 0;display:flex;flex-wrap:wrap;gap:12px 14px;justify-content:center;
}
.ol-tagrow a{
  display:inline-flex;align-items:center;height:34px;padding:0 16px;border-radius:8px;
  background:rgba(255,255,255,.82);border:0;color:#596171;font-size:13px;font-weight:500;
  backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
  transition:transform .25s ease, color .25s ease, background .25s ease, border-color .25s ease, box-shadow .25s ease;
}
.ol-tagrow a:hover{transform:translateY(-2px);color:var(--red-deep);background:rgba(255,255,255,.94);box-shadow:none}
.ol-new{
  display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 2px 14px;
  scrollbar-width:none;
}
.ol-new::-webkit-scrollbar{display:none}
.ol-new-card{
  flex:0 0 auto;width:600px;scroll-snap-align:start;
  display:grid;grid-template-columns:230px 1fr;gap:0;
  background:#fff;border:1px solid var(--line);border-radius:10px;overflow:hidden;
  box-shadow:0 6px 16px rgba(28,39,64,.05);
  transition:transform .35s ease, box-shadow .35s ease;
}
.ol-new-card:hover{transform:translateY(-6px);box-shadow:0 18px 34px rgba(28,39,64,.10)}
.ol-new-cover{position:relative;min-height:184px;overflow:hidden}
.ol-new-body{padding:26px;display:flex;flex-direction:column;justify-content:center}
.ol-badge{
  align-self:flex-start;display:inline-flex;align-items:center;height:26px;padding:0 12px;border-radius:6px;
  background:linear-gradient(135deg,#fc2412,#ff1445);color:#fff;font-size:12px;font-weight:700;margin-bottom:14px;
}
.ol-new-body h4{margin:0;font-size:20px;font-weight:800;color:var(--ink-2);line-height:1.4}
.ol-new-meta{margin-top:16px;font-size:13px;color:var(--muted-2)}
.ol-new-meta .sep{margin:0 10px;color:var(--line)}
.ol-cover-text{position:absolute;inset:0;padding:22px;color:#fff;display:flex;flex-direction:column;justify-content:center}
.ol-cover-text.center{align-items:center;justify-content:center;text-align:center}
.ol-cover-text .ds-logo{font-family:"Manrope",sans-serif;font-size:30px;font-weight:900;letter-spacing:-.01em;line-height:1}
.ol-cover-text strong{font-size:26px;font-weight:900;line-height:1.1;margin-top:2px}
.ol-cover-text .ds-points{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;margin-top:16px;font-size:12px;color:rgba(255,255,255,.86)}
.ol-cover-text .ds-points span{position:relative;padding-left:14px}
.ol-cover-text .ds-points span::before{content:'';position:absolute;left:0;top:50%;transform:translateY(-50%);width:6px;height:6px;border-radius:999px;border:1.5px solid rgba(255,255,255,.8)}
.ol-cover-text.beige{color:#3f3a34}
.ol-cover-text.beige .hr-kick{align-self:flex-start;background:#4a4540;color:#fff;font-size:11px;font-weight:700;padding:3px 10px;border-radius:4px}
.ol-cover-text.beige strong{font-size:25px;color:#2b2620;margin-top:12px}
.ol-cover-text.beige em{font-style:normal;font-size:9px;letter-spacing:.08em;color:#8a8278;margin-top:10px;font-weight:600}
.ol-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:26px}
.ol-tab{
  height:38px;padding:0 18px;border-radius:8px;font-size:15px;font-weight:600;color:var(--muted);
  transition:background .2s ease, color .2s ease;
}
.ol-tab:hover{color:var(--red-deep)}
.ol-tab.active{background:var(--red-50);color:var(--red-deep);font-weight:700}
.ol-courses{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
.ol-course{
  display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:10px;overflow:hidden;
  box-shadow:0 4px 12px rgba(28,39,64,.04);
  transition:transform .35s ease, box-shadow .35s ease;
}
.ol-course:hover{transform:translateY(-8px);box-shadow:0 18px 32px rgba(28,39,64,.12)}
.ol-course-thumb{height:172px;background:#fff6f8 center/cover no-repeat}
.ol-course-body{padding:18px 18px 20px;display:flex;flex-direction:column;flex:1}
.ol-course-body h4{
  margin:0;font-size:17px;font-weight:700;color:var(--ink-2);line-height:1.5;
  display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:51px;
}
.ol-course-tea{display:flex;align-items:center;justify-content:space-between;margin-top:18px;font-size:14px;color:var(--ink-2);gap:10px}
.ol-course-tea span{display:inline-flex;align-items:center;gap:7px;min-width:0}
.ol-course-tea i{color:var(--muted-2)}
.ol-course-tea .dur{color:var(--ink-2);font-weight:500;white-space:nowrap}
.ol-course-foot{
  display:flex;align-items:center;justify-content:space-between;margin-top:14px;padding-top:14px;
  border-top:1px solid var(--line-2);font-size:13px;color:var(--muted-2);gap:10px;
}
.ol-course-foot i{color:#c9ccd3;margin-right:6px}
.ol-sec-tech{position:relative;isolation:isolate}
.ol-sec-tech::before{
  content:'';position:absolute;inset:0;z-index:-1;
  background:url('/assets/bg/section-courses.jpg') center/cover no-repeat;opacity:.4;
}
.ol-topics{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.ol-topic{
  display:grid;grid-template-columns:200px 1fr;background:#fff;border:1px solid var(--line);border-radius:10px;overflow:hidden;
  box-shadow:0 4px 14px rgba(28,39,64,.05);
  transition:transform .35s ease, box-shadow .35s ease;
}
.ol-topic:hover{transform:translateY(-6px);box-shadow:0 18px 34px rgba(28,39,64,.12)}
.ol-topic-cover{position:relative;min-height:200px;overflow:hidden;background-size:cover;background-position:center}
.ol-topic-body{padding:26px 28px;display:flex;flex-direction:column;justify-content:center}
.ol-topic-tags{display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap}
.ol-rtag{display:inline-flex;align-items:center;height:24px;padding:0 11px;border-radius:6px;background:linear-gradient(135deg,#fc2412,#ff1445);color:#fff;font-size:12px;font-weight:700}
.ol-rtag.hot{background:linear-gradient(135deg,#ff1445,#ff6b8a)}
.ol-topic-body h4{margin:0;font-size:21px;font-weight:800;color:var(--ink-2);line-height:1.4}
.ol-topic-meta{margin-top:16px;font-size:13px;color:var(--muted-2)}
.ol-topic-meta .num{color:var(--red-deep);font-size:18px}
.ol-topic-meta .gap{display:inline-block;width:22px}
.ol-topic-src{margin-top:12px;font-size:13px;color:var(--muted-2)}
.ol-topic-label{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:18px}
.ol-topic-label .kick{font-size:12px;letter-spacing:.22em;color:rgba(90,92,110,.7);font-weight:600;margin-bottom:8px}
.ol-topic-label strong{font-size:24px;font-weight:900;color:#5b6072;letter-spacing:.02em}
.ol-topic-label.dim strong{color:#fff;font-size:20px;text-shadow:0 2px 10px rgba(0,0,0,.5)}
.ol-jobskill{display:grid;grid-template-columns:1.7fr 1fr;gap:28px;align-items:start}
.ol-col-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px}
.ol-col-head h3{margin:0;display:inline-flex;align-items:center;gap:12px;font-size:24px;font-weight:800;color:var(--ink)}
.ol-col-head h3 .dot{width:8px;height:8px;box-shadow:0 0 0 4px rgba(255,20,69,.05)}
.ol-col-head .more{font-size:14px;color:var(--muted-2);display:inline-flex;align-items:center;gap:6px;transition:color .2s}
.ol-col-head .more:hover{color:var(--red)}
.ol-col-head .more i{font-size:12px}
.ol-roles{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.ol-role{
  display:block;background:#fff;border:1px solid var(--line);border-radius:10px;padding:22px 22px 18px;
  box-shadow:0 4px 12px rgba(28,39,64,.04);
  transition:transform .35s ease, box-shadow .35s ease;
}
.ol-role:hover{transform:translateY(-6px);box-shadow:0 16px 30px rgba(28,39,64,.10)}
.ol-role h4{margin:0 0 16px;font-size:19px;font-weight:800;color:var(--ink-2)}
.ol-role-path{
  position:relative;border-radius:8px;height:118px;overflow:hidden;background:#f3f4f8 center/cover no-repeat;
  display:flex;align-items:center;
}
.ol-role-path::before{content:'';position:absolute;inset:0;background:linear-gradient(120deg,rgba(255,20,69,.16) 0%,rgba(255,107,138,.06) 55%,rgba(255,255,255,0) 100%)}
.ol-role-levels{position:relative;z-index:1;display:flex;flex-direction:column;gap:10px;padding:0 22px}
.ol-role-levels .lv{display:inline-flex;align-items:center;gap:9px;font-size:14px;font-weight:700;color:var(--ink-2)}
.ol-role-levels .lv i{width:8px;height:8px;border-radius:999px;background:var(--red);box-shadow:0 0 0 4px rgba(255,20,69,.12)}
.ol-role-levels .lv:nth-child(2) i{background:var(--red-soft);box-shadow:0 0 0 4px rgba(255,107,138,.12)}
.ol-role-levels .lv:nth-child(3) i{background:#ffb3c1;box-shadow:0 0 0 4px rgba(255,179,193,.16)}
.ol-role-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:18px}
.ol-role-stats > div{text-align:center}
.ol-role-stats .num{display:block;font-size:20px;color:var(--red-deep);line-height:1.1}
.ol-role-stats em{font-style:normal;font-size:12px;color:var(--muted-2)}
.ol-skills{display:flex;flex-direction:column;gap:14px}
.ol-skill{
  display:flex;align-items:center;gap:16px;background:#fff;border:1px solid var(--line);border-radius:10px;padding:14px 18px;
  box-shadow:0 4px 12px rgba(28,39,64,.04);
  transition:transform .3s ease, box-shadow .3s ease;
}
.ol-skill:hover{transform:translateY(-4px);box-shadow:0 14px 26px rgba(28,39,64,.10)}
.ol-blob{
  flex:0 0 auto;width:56px;height:56px;display:grid;place-items:center;color:#fff;font-size:21px;
  border-radius:42% 58% 56% 44% / 50% 46% 54% 50%;
  box-shadow:0 8px 16px rgba(28,39,64,.12);
}
.ol-blob.t-a{background:linear-gradient(135deg,#5a6478,#79849a)}
.ol-blob.t-b{background:linear-gradient(135deg,#7d8aa6,#9aa6c0)}
.ol-blob.t-c{background:linear-gradient(135deg,#8a7f9e,#a99cb8)}
.ol-skill-copy{display:flex;flex-direction:column;gap:5px}
.ol-skill-copy strong{font-size:16px;font-weight:700;color:var(--ink-2)}
.ol-skill-copy span{font-size:13px;color:var(--muted-2)}
.ol-skill-copy b{color:var(--red-deep);font-weight:800;font-family:"Manrope",sans-serif}

/* Remove card shadows for a flatter, consistent online learning surface */
.online-learning-page .ol-cat,
.online-learning-page .ol-cat:hover,
.online-learning-page .ol-new-card,
.online-learning-page .ol-new-card:hover,
.online-learning-page .ol-course,
.online-learning-page .ol-course:hover,
.online-learning-page .ol-topic,
.online-learning-page .ol-topic:hover,
.online-learning-page .ol-role,
.online-learning-page .ol-role:hover,
.online-learning-page .ol-skill,
.online-learning-page .ol-skill:hover{
  box-shadow:none;
}

@media (max-width:1080px){
  .ol-cats{grid-template-columns:repeat(4,1fr)}
  .ol-courses{grid-template-columns:repeat(2,1fr)}
  .ol-topics{grid-template-columns:1fr}
  .ol-jobskill{grid-template-columns:1fr}
  .ol-new-card{width:84vw}
}
@media (max-width:640px){
  .ol-head{align-items:flex-start;flex-direction:column}
  .ol-head h2{font-size:24px}
  .ol-cats{grid-template-columns:repeat(2,1fr)}
  .ol-courses{grid-template-columns:1fr}
  .ol-roles{grid-template-columns:1fr}
  .ol-search{height:56px}
  .ol-topic{grid-template-columns:1fr}
}
</style>
