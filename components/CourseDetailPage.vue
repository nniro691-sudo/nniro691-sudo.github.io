<script setup>
import { getCourseApi, postCourseApi } from '~/utils/courseApi'

const route = useRoute()
const config = useRuntimeConfig()

const contentNav = [
  { title: '首页', href: '/' },
  { title: '课程内容', href: '/online-course', active: true },
  { title: '运营服务', href: '/online-operation' },
  { title: '客户案例', href: '/online-cases' },
  { title: '训练营', href: '/online-bootcamp' },
  { title: 'IT职业认证', href: '/pro-certification' },
]

const loading = ref(false)
const errorText = ref('')
const course = ref({})
const courseIntro = ref({})
const openMap = ref({})
const showTryDialog = ref(false)

const title = computed(() => course.value?.title || course.value?.name || '课程详情')
const cover = computed(() => course.value?.thumbnail || course.value?.websiteCover || course.value?.cover || '')
const lecturers = computed(() => normalizeLecturers(course.value?.lecturers || []))
const firstLecturer = computed(() => lecturers.value[0] || {})
const directory = computed(() => normalizeDirectory(course.value?.children || course.value?.chapters || course.value?.chapterList || []))
const lessonCount = computed(() => directory.value.reduce((sum, item) => {
  if (item.dataType === 'LESSON') return sum + 1
  return sum + (Array.isArray(item.children) ? item.children.length : 0)
}, 0))
const introBlocks = computed(() => [
  { title: '适合人群', text: courseIntro.value?.who },
  { title: '课程目标', text: courseIntro.value?.target || course.value?.target },
  { title: '课程简介', html: courseIntro.value?.description || course.value?.description },
].filter((item) => item.text || item.html))

function normalizeLecturers(list) {
  return (Array.isArray(list) ? list : []).map((item) => ({
    id: item.userId || item.id || item.lecturerId || item.realName || item.nickName,
    realName: item.realName || item.nickName || item.name || '51CTO讲师',
    avatar: item.avatar || item.headImg || item.photo || '',
    duty: item.duty || item.title || '',
    field: item.field || item.goodAt || '',
    description: stripHtml(item.description || item.introduction || item.intro || ''),
  }))
}

function normalizeDirectory(list) {
  return (Array.isArray(list) ? list : []).map((item, index) => ({
    ...item,
    id: item.id || `${item.dataType || 'item'}-${index}`,
    title: item.title || item.name || `第 ${index + 1 } 节`,
    dataType: item.dataType || (Array.isArray(item.children) ? 'CHAPTER' : 'LESSON'),
    children: Array.isArray(item.children) ? item.children.map((child, childIndex) => ({
      ...child,
      id: child.id || `${index}-${childIndex}`,
      title: child.title || child.name || `课时 ${childIndex + 1}`,
    })) : [],
  }))
}

function stripHtml(value) {
  return String(value || '').replace(/<[^>]*>/g, '').trim()
}

function difficultyLabel(value) {
  const map = {
    EASY: '初级',
    MEDIUM: '中级',
    HARD: '高级',
    0: '初级',
    1: '中级',
    2: '高级',
    3: '高级',
  }
  return map[value] || value || '初级'
}

function secondsToHM(seconds) {
  const value = Number(seconds || 0)
  const hours = Math.floor(value / 3600)
  const minutes = Math.floor((value % 3600) / 60)
  if (!hours && !minutes) return '0分钟'
  return `${hours ? `${hours}小时` : ''}${minutes}分钟`
}

function itemKey(item, index) {
  return item.id || `${item.title}-${index}`
}

function isOpen(item, index) {
  return openMap.value[itemKey(item, index)] !== false
}

function toggleChapter(item, index) {
  const key = itemKey(item, index)
  openMap.value = { ...openMap.value, [key]: !isOpen(item, index) }
}

const hasChapters = computed(() => directory.value.some((item) => item.dataType === 'CHAPTER'))
const allOpen = ref(true)

function toggleAll() {
  allOpen.value = !allOpen.value
  openMap.value = Object.fromEntries(directory.value.map((item, index) => [itemKey(item, index), allOpen.value]))
}

// 与旧版 formatSecondHISIS_Zh 一致：≥1小时显示 x小时y分钟z秒，否则 y分钟z秒
function lessonDuration(lesson) {
  if (lesson.fileType === 'DOCUMENT' || lesson.fileType === 'EXAM') return ''
  const total = Number(lesson.duration || 0)
  if (!total) return ''
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = Math.floor(total % 60)
  return h ? `${h}小时${m}分钟${s}秒` : `${m}分钟${s}秒`
}

function lessonIconClass(lesson) {
  if (lesson.fileType === 'DOCUMENT') return 'doc'
  if (lesson.trial) return 'try'
  return ''
}

function openTry() {
  showTryDialog.value = true
}

async function loadCourse() {
  const id = route.query.id
  if (!id) {
    errorText.value = '缺少课程 ID'
    return
  }

  loading.value = true
  errorText.value = ''
  try {
    const res = await postCourseApi('/course/courses/contents', {
      contentIds: [
        {
          contentId: String(id),
          type: route.query.type || 'COURSE_PLATFORM',
        },
      ],
    }, config.public.courseApiBase)
    if (res?.errCode !== 0) throw new Error(res?.message || '接口返回异常')
    course.value = Array.isArray(res.data) ? res.data[0] || {} : res.data || {}

    const introRes = await getCourseApi(`/course/courses/platform/${id}/course-desc`, {}, config.public.courseApiBase).catch(() => null)
    if (introRes?.errCode === 0) courseIntro.value = introRes.data || {}
  } catch (error) {
    errorText.value = '课程详情接口暂时不可用'
  } finally {
    loading.value = false
  }
}

onMounted(loadCourse)

useHead({ title })
</script>

<template>
  <main class="b-course-detail">
    <header class="b-header">
      <div class="b-header-inner">
        <a class="b-logo" href="/">
          <img src="/assets/pc/logo.png" alt="51CTO学堂 企业版">
        </a>
        <nav class="b-nav">
          <a
            v-for="item in contentNav"
            :key="item.title"
            :href="item.href"
            :class="{ active: item.active }"
          >
            {{ item.title }}
          </a>
        </nav>
      </div>
    </header>

    <div v-if="loading" class="detail-loading">正在加载课程详情...</div>
    <div v-else-if="errorText" class="detail-loading">{{ errorText }}</div>

    <template v-else>
      <section class="detail-hero">
        <div class="hero-inner">
          <h1 class="hero-title" :title="title">{{ title }}</h1>
          <div class="hero-meta">
            <img
              v-if="firstLecturer.avatar"
              class="avatar"
              :src="`${firstLecturer.avatar}?x-oss-process=image/resize,limit_0,m_fixed,w_44,h_44`"
              :alt="firstLecturer.realName"
            >
            <span v-if="firstLecturer.realName" class="teacher-name" :title="firstLecturer.realName">讲师：{{ firstLecturer.realName }}</span>
            <span class="meta">课时：{{ course.lessonCount || lessonCount || '0' }}</span>
            <span v-if="course.duration" class="meta">时长：{{ secondsToHM(course.duration) }}</span>
            <span v-if="course.score" class="meta">评分：{{ Number(course.score).toFixed(1) }}分</span>
            <span class="meta">难度：{{ difficultyLabel(course.difficulty) }}</span>
          </div>
        </div>
      </section>

      <section class="detail-content">
        <div class="directory-card">
          <div class="dir-head">
            <span class="dir-title">章节目录</span>
            <button v-if="hasChapters" type="button" class="dir-toggle" @click="toggleAll">
              {{ allOpen ? '收起全部' : '展开全部' }}<i :class="{ open: allOpen }"></i>
            </button>
          </div>
          <ul v-if="directory.length" class="dir-list">
            <li
              v-for="(chapter, chapterIndex) in directory"
              :key="itemKey(chapter, chapterIndex)"
              :class="{ 'is-chapter': chapter.dataType === 'CHAPTER' }"
            >
              <template v-if="chapter.dataType === 'CHAPTER'">
                <div class="chapter-row" @click="toggleChapter(chapter, chapterIndex)">
                  <span class="t">{{ chapter.title }}</span>
                  <i class="arrow" :class="{ open: isOpen(chapter, chapterIndex) }"></i>
                </div>
                <div v-show="isOpen(chapter, chapterIndex)">
                  <div
                    v-for="(lesson, lessonIndex) in chapter.children"
                    :key="lesson.id || lessonIndex"
                    class="lesson-row"
                    @click="openTry"
                  >
                    <span class="lesson-icon" :class="lessonIconClass(lesson)"></span>
                    <span class="lesson-t">{{ lesson.title }}</span>
                    <span class="rtime">{{ lessonDuration(lesson) }}</span>
                  </div>
                </div>
              </template>
              <div v-else class="lesson-row" @click="openTry">
                <span class="lesson-icon" :class="lessonIconClass(chapter)"></span>
                <span class="lesson-t">{{ chapter.title }}</span>
                <span class="rtime">{{ lessonDuration(chapter) }}</span>
              </div>
            </li>
          </ul>
          <p v-else class="empty-tip">暂无章节明细</p>
        </div>

        <aside class="side-panel">
          <div class="player-card">
            <button type="button" class="player-cover" @click="openTry">
              <img v-if="cover" :src="cover" :alt="title">
              <span v-else>51CTO课程</span>
              <i></i>
            </button>
            <div class="signup-box">
              <p>现在注册 领取7天<span>免费学习</span>权益</p>
              <button type="button" @click="openTry">立即注册</button>
            </div>
          </div>

          <div v-if="introBlocks.length" class="info-card course-intro-card">
            <div class="card-title">
              <img src="/assets/pc/new-course/course-title-icon@2x.png" alt="">
              <strong>课程介绍</strong>
            </div>
            <div class="card-body">
              <template v-for="block in introBlocks" :key="block.title">
                <h3>{{ block.title }}</h3>
                <p v-if="block.text">{{ block.text }}</p>
                <div v-else class="html-content" v-html="block.html"></div>
              </template>
            </div>
          </div>

          <div v-if="firstLecturer.id" class="info-card teacher-card">
            <div class="card-title">
              <img src="/assets/pc/new-course/teacher-title-icon@2x.png" alt="">
              <strong>讲师介绍</strong>
            </div>
            <div class="card-body">
              <h3>简介</h3>
              <div class="teacher-line">
                <img v-if="firstLecturer.avatar" :src="firstLecturer.avatar" :alt="firstLecturer.realName">
                <span v-else>{{ firstLecturer.realName.slice(0, 1) }}</span>
                <p>{{ firstLecturer.realName }}<template v-if="firstLecturer.duty">，{{ firstLecturer.duty }}</template></p>
              </div>
              <template v-if="firstLecturer.field">
                <h3>精通方向</h3>
                <p>{{ firstLecturer.field }}</p>
              </template>
              <template v-if="firstLecturer.description">
                <h3>讲师介绍</h3>
                <p>{{ firstLecturer.description }}</p>
              </template>
            </div>
          </div>
        </aside>
      </section>
    </template>

    <div v-if="showTryDialog" class="try-mask" @click.self="showTryDialog = false">
      <div class="try-dialog">
        <button type="button" class="try-close" @click="showTryDialog = false">×</button>
        <h3>领取试看权益</h3>
        <p>添加课程小助手，回复课程名称<br>获取本课程学习权益</p>
        <img src="/assets/qrcode/course-info.png" alt="课程小助手二维码">
        <strong>6000+课程免费试看</strong>
      </div>
    </div>
  </main>
</template>

<style scoped>
:global(body[data-page="course-detail"]){
  padding-top:0 !important;
}
.b-course-detail{
  min-width:1200px;
  min-height:100vh;
  background:#f4f7fa;
  color:#000;
  font-family:"PingFang SC","Microsoft YaHei",Arial,sans-serif;
}
.b-header{
  height:80px;
  background:#fff;
  border-bottom:1px solid #eef1f7;
}
.b-header-inner{
  width:1200px;
  height:80px;
  margin:0 auto;
  display:flex;
  align-items:center;
}
.b-logo{
  display:block;
  width:222px;
  height:30px;
  overflow:hidden;
}
.b-logo img{
  width:264px;
  height:auto;
  transform:translateY(-1px);
}
.b-nav{
  height:80px;
  margin-left:72px;
  display:flex;
  align-items:center;
  gap:44px;
}
.b-nav a{
  position:relative;
  height:80px;
  color:#333;
  font-size:16px;
  font-weight:500;
  line-height:80px;
  white-space:nowrap;
}
.b-nav a.active{
  color:#111;
}
.b-nav a.active::after{
  content:'';
  position:absolute;
  left:50%;
  bottom:17px;
  width:26px;
  height:3px;
  border-radius:3px;
  background:#315dff;
  transform:translateX(-50%);
}
.detail-loading{
  width:1200px;
  margin:0 auto;
  padding:120px 0;
  color:#666;
  text-align:center;
}
/* 标题区：对齐新版 content/course detail-top（165px 横幅 + 标题 + 单行信息） */
.detail-hero{
  height:165px;
  background:#125cfb url('/assets/pc/new-course/DetailTop.jpg') top center no-repeat;
}
.hero-inner{
  width:1200px;
  margin:0 auto;
}
.hero-title{
  max-width:745px;
  margin:0;
  padding-top:40px;
  color:#fff;
  font-size:24px;
  font-weight:500;
  line-height:33px;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}
.hero-meta{
  margin-top:16px;
  display:flex;
  color:#fff;
  font-size:14px;
  line-height:44px;
}
.hero-meta .avatar{
  width:44px;
  height:44px;
  margin-right:12px;
  border-radius:50%;
  object-fit:cover;
}
.hero-meta .teacher-name{
  max-width:130px;
  margin-right:36px;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}
.hero-meta .meta{
  margin-right:36px;
}
.detail-content{
  width:1200px;
  min-height:calc(100vh - 245px);
  margin:0 auto;
  padding:24px 0 90px;
  display:flex;
  align-items:flex-start;
}
.directory-card{
  flex:1;
  min-width:0;
  padding:24px 0;
  border-radius:6px;
  background:#fff;
}
.dir-head{
  padding:0 24px;
  display:flex;
  align-items:center;
  justify-content:space-between;
}
.dir-title{
  color:#3c4558;
  font-size:20px;
  font-weight:600;
  line-height:32px;
}
.dir-toggle{
  display:flex;
  align-items:center;
  color:#777d82;
  font-size:14px;
}
.dir-toggle i{
  width:8px;
  height:8px;
  margin:2px 0 0 7px;
  border-right:1px solid #777d82;
  border-bottom:1px solid #777d82;
  transform:rotate(45deg);
  transition:transform .2s linear;
}
.dir-toggle i.open{
  margin-top:6px;
  transform:rotate(225deg);
}
.dir-list{
  margin:24px 0 0;
  padding:0;
  list-style:none;
}
.dir-list>li.is-chapter{
  padding:0 0 20px;
  margin-bottom:20px;
  border-bottom:1px solid #f3f2f2;
}
.dir-list>li.is-chapter:last-child{
  padding-bottom:0;
  margin-bottom:0;
  border-bottom:0;
}
.chapter-row{
  padding:20px 24px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  cursor:pointer;
}
.chapter-row .t{
  min-width:0;
  color:#3c4558;
  font-size:18px;
  font-weight:500;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}
.chapter-row .arrow{
  width:9px;
  height:9px;
  margin-right:2px;
  border-right:1px solid #777d82;
  border-bottom:1px solid #777d82;
  transform:rotate(45deg);
  transition:transform .2s linear;
}
.chapter-row .arrow.open{
  margin-top:6px;
  transform:rotate(225deg);
}
.lesson-row{
  height:56px;
  padding:0 24px 0 22px;
  display:flex;
  align-items:center;
  cursor:pointer;
}
.lesson-row:hover{
  background:#f3f7ff;
}
.lesson-icon{
  width:32px;
  height:28px;
  min-width:32px;
  background:url('/assets/pc/icon-play-default.png') center / contain no-repeat;
}
.lesson-icon.try{
  background-image:url('/assets/pc/icon-play-try.png');
}
.lesson-icon.doc{
  background-image:url('/assets/pc/icon-doc-default.png');
}
.lesson-row:hover .lesson-icon:not(.doc){
  background-image:url('/assets/pc/icon-play-hover.png');
}
.lesson-t{
  flex:1;
  min-width:0;
  padding-left:16px;
  color:#333;
  font-size:14px;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}
.lesson-row:hover .lesson-t{
  color:#125cfb;
}
.rtime{
  margin-left:16px;
  color:#777d82;
  font-size:14px;
}
.empty-tip{
  padding:0 24px;
  color:#777d82;
  font-size:14px;
}
.side-panel{
  width:300px;
  margin-left:24px;
  margin-bottom:24px;
}
.player-card{
  width:300px;
  margin-top:-100px;
  padding:10px 0 18px;
  border:1px solid #ececec;
  border-radius:2px;
  background:#fff;
}
.player-cover{
  position:relative;
  width:280px;
  height:157px;
  margin:0 auto;
  display:block;
  overflow:hidden;
  border-radius:2px;
  background:#1d2f6f;
}
.player-cover img,
.player-cover>span{
  width:100%;
  height:100%;
  display:grid;
  place-items:center;
  object-fit:cover;
  color:#fff;
  font-size:24px;
  font-weight:700;
}
.player-cover i{
  position:absolute;
  left:50%;
  top:50%;
  width:36px;
  height:36px;
  border:1px solid rgba(255,255,255,.5);
  border-radius:50%;
  background:rgba(255,255,255,.3) url('/assets/pc/new-course/course-player-icon@2x.png') center / 14px no-repeat;
  backdrop-filter:blur(1px);
  transform:translate(-50%,-50%);
}
.signup-box{
  padding:18px 20px 0;
}
.signup-box p{
  margin:0 0 14px;
  color:#333;
  font-size:14px;
  line-height:22px;
}
.signup-box p span{
  color:#125cfb;
}
.signup-box button{
  width:100%;
  height:40px;
  border-radius:20px;
  background:#125cfb;
  color:#fff;
  font-size:15px;
  font-weight:600;
}
.info-card{
  margin-top:56px;
}
.card-title{
  position:relative;
  min-height:32px;
  margin-bottom:14px;
  padding-left:40px;
  display:flex;
  align-items:center;
}
.card-title img{
  position:absolute;
  left:0;
  bottom:-2px;
  width:32px;
  height:32px;
}
.card-title strong{
  color:#000;
  font-size:16px;
  font-weight:500;
  line-height:22px;
}
.card-body{
  width:300px;
  padding:24px 12px 24px 34px;
  border:1px solid #ececec;
  border-radius:2px;
  background:#fff;
}
.card-body h3{
  position:relative;
  margin:0 0 6px;
  color:#333;
  font-size:14px;
  font-weight:500;
  line-height:20px;
}
.card-body h3::before{
  content:'';
  position:absolute;
  left:-22px;
  bottom:3px;
  width:16px;
  height:16px;
  background:url('/assets/pc/new-course/course-teacher-icon@2x.png') center / 16px no-repeat;
}
.card-body p,
.html-content{
  margin:0 0 32px;
  color:#333;
  font-size:12px;
  line-height:22px;
}
.card-body p:last-child,
.html-content:last-child{
  margin-bottom:0;
}
.teacher-line{
  margin:8px 0 32px;
  display:flex;
}
.teacher-line img,
.teacher-line span{
  width:55px;
  height:55px;
  min-width:55px;
  margin-right:16px;
  border-radius:50%;
}
.teacher-line img{
  object-fit:cover;
}
.teacher-line span{
  display:grid;
  place-items:center;
  background:#125cfb;
  color:#fff;
  font-size:22px;
  font-weight:700;
}
.teacher-line p{
  margin:0;
}
.try-mask{
  position:fixed;
  inset:0;
  z-index:100;
  display:grid;
  place-items:center;
  background:rgba(0,0,0,.45);
}
.try-dialog{
  position:relative;
  width:360px;
  padding:34px 34px 30px;
  border-radius:10px;
  background:#fff;
  text-align:center;
  box-shadow:0 18px 48px rgba(0,0,0,.2);
}
.try-close{
  position:absolute;
  right:14px;
  top:10px;
  color:#999;
  font-size:30px;
  line-height:1;
}
.try-dialog h3{
  margin:0 0 10px;
  color:#111;
  font-size:22px;
}
.try-dialog p{
  margin:0 0 18px;
  color:#666;
  font-size:14px;
  line-height:24px;
}
.try-dialog img{
  width:168px;
  height:168px;
  margin:0 auto 16px;
}
.try-dialog strong{
  color:#125cfb;
  font-size:16px;
}
</style>
