<script setup>
import {
  jobLearnList as fallbackJobs,
  selectedCourses as fallbackCourses,
  skillList as fallbackSkills,
  specialTopics as fallbackTopics,
} from '~/data/onlineCourse'
import { getCourseApi } from '~/utils/courseApi'

const props = defineProps({
  kind: {
    type: String,
    default: 'course',
  },
})

const route = useRoute()
const config = useRuntimeConfig()

const pageInfo = {
  course: {
    active: 'course',
    title: '在线课程内容',
    desc: '覆盖企业数字化人才培养所需的平台课程、专题与岗位学习内容。',
    endpoint: '/course/courses/browser/saas/platform',
    fallback: fallbackCourses,
    pageSize: 20,
  },
  topic: {
    active: 'topic',
    title: '前沿热门专题',
    desc: '围绕前沿技术、热门能力方向沉淀专题化学习方案。',
    endpoint: '/course/courses/platform/hot/programs',
    fallback: fallbackTopics,
    pageSize: 10,
  },
  new: {
    active: 'new',
    title: '新上好课',
    desc: '持续更新近期上新的平台课程与学习专题。',
    endpoint: '/course/browser/new/platform/programs',
    fallback: fallbackTopics,
    pageSize: 10,
  },
  job: {
    active: 'job',
    title: '岗位学习路径',
    desc: '按岗位能力模型组织课程、技能与学习路径。',
    endpoint: '/course/browser/position/programs',
    fallback: fallbackJobs,
    pageSize: 30,
  },
  skill: {
    active: 'skill',
    title: '技能学习专区',
    desc: '按技能方向聚合相关课程，便于快速补齐能力短板。',
    endpoint: '/course/courses/skill/simple/programs',
    fallback: fallbackSkills,
    pageSize: 40,
  },
}

const current = computed(() => pageInfo[props.kind] || pageInfo.course)
const loading = ref(false)
const errorText = ref('')
const page = ref(1)
const total = ref(0)
const items = ref(current.value.fallback)

const showPager = computed(() => ['course', 'topic', 'new'].includes(props.kind) && total.value > current.value.pageSize)
const pageCount = computed(() => Math.max(1, Math.ceil(total.value / current.value.pageSize)))

function ensureArray(value) {
  return Array.isArray(value) ? value : []
}

function listFromData(data) {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.content)) return data.content
  if (Array.isArray(data?.courses)) return data.courses
  if (Array.isArray(data?.list)) return data.list
  return []
}

function pickImage(item, fallback = '') {
  return item?.cover || item?.thumbnail || item?.image || item?.img || item?.logo || fallback
}

function secondsToHours(seconds) {
  const value = Number(seconds || 0)
  if (!value) return '0'
  return String(Math.floor((value / 3600) * 10) / 10)
}

function secondsToText(seconds, fallback = '') {
  const value = Number(seconds || 0)
  if (!value) return fallback || '0小时0分'
  const hours = Math.floor(value / 3600)
  const minutes = Math.floor((value % 3600) / 60)
  return `${hours}小时${minutes}分`
}

function numberToWan(value) {
  const num = Number(value || 0)
  if (!num) return '0'
  if (num >= 10000) return `${Math.round((num / 10000) * 10) / 10}万`
  return String(num)
}

function normalizeTypes(types = []) {
  const labels = []
  if (types.includes('GUIDE')) labels.push('前沿技术')
  if (types.includes('HOT')) labels.push('热门专题')
  if (types.includes('NEW')) labels.push('新课月刊')
  if (types.includes('WEEKLY')) labels.push('每周推荐')
  return labels.length ? labels : ['课程专题']
}

function normalizeCourse(raw, index) {
  const fallback = fallbackCourses[index % fallbackCourses.length]
  return {
    id: raw.id || raw.contentId || raw.courseId || fallback.id,
    title: raw.title || raw.name || fallback.title,
    cover: pickImage(raw, fallback.thumbnail),
    category: raw.categoryName || raw.firstCategoryName || raw.parentCategoryName || fallback.category,
    lecturer: raw.lecturers?.[0]?.nickName || raw.lecturerName || raw.teacherName || fallback.lecturer || '51CTO',
    duration: secondsToText(raw.duration, fallback.duration),
    studyNums: numberToWan(raw.studyNums || raw.studyNum || raw.learnCount),
    chapterCount: raw.chapterCount || fallback.chapterCount || 0,
    lessonCount: raw.lessonCount || fallback.lessonCount || 0,
  }
}

function normalizeTopic(raw, index) {
  const fallback = fallbackTopics[index % fallbackTopics.length]
  return {
    id: raw.id || fallback.id,
    title: raw.name || raw.title || fallback.title,
    cover: pickImage(raw, fallback.cover),
    desc: raw.description || raw.target || fallback.target?.[0] || '',
    tags: normalizeTypes(ensureArray(raw.types)),
    courseCount: raw.courseCount || raw.courseNum || fallback.courseCount || 0,
    duration: `${secondsToHours(raw.duration)}小时`,
    modifyDate: raw.modifyDate || raw.updateTime || '',
  }
}

function normalizeJob(raw, index) {
  const fallback = fallbackJobs[index % fallbackJobs.length]
  const levelMap = { BASIC: '初级', INTERMEDIATE: '中级', ADVANCED: '高级' }
  const levels = ensureArray(raw.level).map((level) => levelMap[level] || level).filter(Boolean)
  return {
    id: raw.id || fallback.id,
    name: raw.name || raw.title || fallback.name,
    cover: pickImage(raw, fallback.cover),
    levels: levels.length ? levels : fallback.levels,
    skillCount: raw.skillCount || fallback.skillCount || 0,
    tagCount: raw.tagCount || fallback.tagCount || 0,
    courseCount: raw.courseCount || raw.courseNum || fallback.courseCount || 0,
    duration: Number(secondsToHours(raw.duration)) || fallback.duration || 0,
  }
}

function normalizeSkill(raw, index) {
  const fallback = fallbackSkills[index % fallbackSkills.length]
  return {
    id: raw.id || fallback.id,
    name: raw.name || raw.title || fallback.name,
    cover: pickImage(raw, fallback.cover),
    skillCount: raw.skillNum || raw.skillCount || fallback.skillCount || 0,
    courseCount: raw.courseNum || raw.courseCount || fallback.courseCount || 0,
  }
}

function normalizeList(rawList) {
  if (props.kind === 'job') return rawList.map(normalizeJob)
  if (props.kind === 'skill') return rawList.map(normalizeSkill)
  if (props.kind === 'topic' || props.kind === 'new') return rawList.map(normalizeTopic)
  return rawList.map(normalizeCourse)
}

function detailHref(item) {
  if (props.kind === 'job') return `/courseCenter/job/detail?id=${encodeURIComponent(item.id)}`
  if (props.kind === 'skill') return `/courseCenter/skill/detail?id=${encodeURIComponent(item.id)}`
  if (props.kind === 'topic' || props.kind === 'new') return `/courseCenter/topic/detail?id=${encodeURIComponent(item.id)}`
  return `/course/detail?id=${encodeURIComponent(item.id)}&type=COURSE_PLATFORM`
}

async function loadList(nextPage = page.value) {
  loading.value = true
  errorText.value = ''
  page.value = nextPage

  try {
    const params = {
      page: nextPage - 1,
      size: current.value.pageSize,
    }
    if (props.kind === 'course') {
      params.categoryId = route.query.childId || route.query.parentId || ''
    }
    if (props.kind === 'topic') {
      params.domainId = route.query.domainId || 0
    }

    const res = await getCourseApi(current.value.endpoint, params, config.public.courseApiBase)
    if (res?.errCode !== 0) throw new Error(res?.message || '接口返回异常')
    const dataList = listFromData(res.data)
    const normalized = normalizeList(dataList)
    items.value = normalized.length ? normalized : current.value.fallback
    total.value = Number(res.data?.total || normalized.length || items.value.length)
  } catch (error) {
    errorText.value = '接口暂时不可用，已展示默认内容'
    items.value = current.value.fallback
    total.value = items.value.length
  } finally {
    loading.value = false
  }
}

function changePage(value) {
  if (value < 1 || value > pageCount.value || value === page.value) return
  loadList(value)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  loadList()
})
</script>

<template>
  <main class="legacy-list-page" :class="`legacy-${props.kind}`">
    <div class="ps-main">
      <CourseCenterNav :active="current.active" />

      <div v-if="props.kind !== 'course'" class="hot-title">{{ current.title }}</div>
      <div class="cc-state-row">
        <span v-if="loading">正在加载内容...</span>
        <span v-else-if="errorText">{{ errorText }}</span>
      </div>

      <section v-if="props.kind === 'job'" class="job-box clear">
        <a v-for="item in items" :key="item.id" class="job-item-container" :href="detailHref(item)">
          <div class="job-title ellipsis">{{ item.name }}</div>
          <div class="level-box">
            <div v-for="level in item.levels" :key="level" class="level-item">{{ level }}</div>
          </div>
          <div class="img-box"><img :src="item.cover" :alt="item.name"></div>
          <div class="con-info">
            <div class="con-item"><div class="item-label">技能方向</div><div class="item-num"><span>{{ item.skillCount }}</span>项</div></div>
            <div class="con-item"><div class="item-label">相关技能</div><div class="item-num"><span>{{ item.tagCount }}</span>项</div></div>
            <div class="con-item"><div class="item-label">包含课程</div><div class="item-num"><span>{{ item.courseCount }}</span>门</div></div>
            <div class="con-item"><div class="item-label">总计</div><div class="item-num"><span>{{ item.duration }}</span>小时</div></div>
          </div>
        </a>
      </section>

      <section v-else-if="props.kind === 'skill'" class="skill-box clear">
        <a v-for="item in items" :key="item.id" class="skill-item-container" :href="detailHref(item)">
          <span class="left-img"><img :src="item.cover" :alt="item.name"></span>
          <span class="right-con">
            <strong class="cc-skill-name ellipsis">{{ item.name }}</strong>
            <span class="skill-num">
              <em><b>{{ item.skillCount }}</b>项技能</em>
              <em><b>{{ item.courseCount }}</b>门课程</em>
            </span>
          </span>
        </a>
      </section>

      <section v-else-if="props.kind === 'new'" class="new-timeline">
        <a v-for="(item, index) in items" :key="item.id" class="timeline-item" :href="detailHref(item)">
          <span class="timeline-dot"></span>
          <span class="timeline-date">{{ item.modifyDate ? item.modifyDate.slice(5, 10).replace('-', '月') + '日' : '近期' }}</span>
          <span class="course-img"><img :src="item.cover" :alt="item.title"></span>
          <span class="slide-con">
            <span class="tag">新课月刊</span>
            <strong class="course-title ellipsis">{{ item.title }}</strong>
            <em class="course-des ellipsis-2">{{ item.desc }}</em>
            <small>51CTO企校编辑中心</small>
          </span>
        </a>
      </section>

      <section v-else-if="props.kind === 'topic'" class="hot-item-box clear">
        <a v-for="(item, index) in items" :key="item.id" class="special-topic-item" :href="detailHref(item)">
          <span class="item-box">
            <span class="item-img"><img :src="item.cover" :alt="item.title"></span>
            <span class="popover-content">
              <span class="tag-box">
                <em v-for="tag in item.tags" :key="tag" :class="{ blue: tag === '热门专题' }">{{ tag }}</em>
              </span>
              <strong class="topic-title ellipsis-2">{{ item.title }}</strong>
              <span class="course-num">
                <span><b>{{ item.duration }}</b></span>
                <span><b>{{ item.courseCount }}</b> 门课程</span>
              </span>
              <small>51CTO企校编辑中心</small>
            </span>
          </span>
        </a>
      </section>

      <section v-else class="course-list-container">
        <div class="con-title">
          <div class="title-left">课程精选</div>
        </div>
        <div class="course-box clear">
          <a v-for="item in items" :key="item.id" class="course-selected-item" :href="detailHref(item)">
            <span class="cc-selected-img"><img :src="item.cover" :alt="item.title"></span>
            <strong class="course-title ellipsis-2">{{ item.title }}</strong>
            <span class="cc-selected-meta">{{ item.lecturer }} · {{ item.duration }}</span>
            <span class="cc-selected-foot">{{ item.studyNums }} 人学习 · {{ item.chapterCount }}章{{ item.lessonCount }}小节</span>
          </a>
        </div>
      </section>

      <div v-if="showPager" class="cc-pager">
        <button type="button" :disabled="page <= 1" @click="changePage(page - 1)">上一页</button>
        <span>{{ page }} / {{ pageCount }}</span>
        <button type="button" :disabled="page >= pageCount" @click="changePage(page + 1)">下一页</button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.legacy-list-page{
  min-height:70vh;
  padding:1px 0 100px;
  background:#fff;
  color:#222;
}
.ps-main{
  width:1200px;
  margin:0 auto;
}
.hot-title{
  margin-top:26px;
  margin-bottom:34px;
  color:#222;
  font-size:20px;
  line-height:20px;
  font-weight:500;
}
.cc-state-row{
  min-height:20px;
  margin-top:-18px;
  margin-bottom:18px;
  color:#8c8c8c;
  font-size:13px;
}
.clear::after{content:'';display:block;clear:both}
.ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ellipsis-2{display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2}

.job-box{margin-bottom:140px}
.job-item-container{
  position:relative;
  float:left;
  width:368px;
  height:372px;
  margin:0 40px 30px 0;
  padding:26px 18px 0;
  background:#fff;
  box-shadow:0 4px 20px #f0edf6;
  color:inherit;
  text-decoration:none;
}
.job-item-container:nth-child(3n){margin-right:0}
.job-title{
  position:relative;
  z-index:2;
  color:#333;
  font-size:18px;
  line-height:25px;
  font-weight:500;
}
.job-item-container:hover .job-title{color:#6a47e5}
.level-box{
  position:relative;
  z-index:2;
  height:132px;
  margin:48px 0 54px;
}
.level-item{
  position:relative;
  padding-left:18px;
  color:#222;
  font-size:16px;
  line-height:44px;
}
.level-item::before{
  content:'';
  position:absolute;
  left:5px;
  top:50%;
  width:6px;
  height:6px;
  border-radius:50%;
  background:#6a47e5;
  transform:translateY(-50%);
}
.img-box{
  position:absolute;
  z-index:1;
  top:58px;
  left:73px;
  width:328px;
  height:214px;
  padding:38px 52px;
  background:url('/assets/pc/course-center/job-item-bg.png') center / 100% no-repeat;
}
.job-item-container:hover .img-box{background-image:url('/assets/pc/course-center/job-item-active-bg.png')}
.img-box img{width:100%;height:100%;object-fit:contain}
.con-info{
  position:relative;
  z-index:2;
  display:flex;
  padding:0 2px;
}
.con-item{
  flex:1;
  margin-right:18px;
}
.con-item:last-child{margin-right:0}
.item-label{
  margin-bottom:15px;
  color:#3c4558;
  font-size:14px;
  line-height:20px;
  text-align:center;
}
.item-num{
  height:22px;
  color:#3c4558;
  font-size:12px;
  line-height:22px;
  text-align:center;
}
.item-num span{
  margin-right:2px;
  color:#784bc5;
  font-size:16px;
  font-weight:500;
}

.skill-box{margin-bottom:115px}
.skill-item-container{
  float:left;
  width:288px;
  height:120px;
  margin:0 16px 14px 0;
  padding:20px;
  display:flex;
  align-items:center;
  border:1px solid #f2f2f2;
  border-radius:8px;
  background:#fff;
  color:inherit;
  text-decoration:none;
  transition:box-shadow .3s ease,border-color .3s ease;
}
.skill-item-container:nth-child(4n){margin-right:0}
.skill-item-container:hover{
  border-color:transparent;
  box-shadow:0 0 6px 2px rgba(0,0,0,.06);
}
.left-img{
  width:80px;
  min-width:80px;
  height:80px;
}
.left-img img{width:100%;height:100%;object-fit:contain}
.right-con{
  flex:1;
  min-width:0;
  margin-left:20px;
}
.cc-skill-name{
  display:block;
  margin-bottom:8px;
  color:#333;
  font-size:18px;
  line-height:26px;
  font-weight:500;
}
.skill-item-container:hover .cc-skill-name{color:#6a47e5}
.skill-num{
  display:flex;
  color:#3c4558;
  font-size:12px;
  line-height:26px;
}
.skill-num em{font-style:normal;margin-right:10px;white-space:nowrap}
.skill-num b{
  margin-right:4px;
  color:#784bc5;
  font-size:18px;
  font-weight:500;
}

.hot-item-box{padding-top:26px}
.special-topic-item{
  position:relative;
  float:left;
  width:590px;
  height:176px;
  margin-bottom:48px;
  color:inherit;
  text-decoration:none;
}
.special-topic-item:nth-child(2n){float:right}
.special-topic-item::before{
  content:'';
  position:absolute;
  left:226px;
  top:50%;
  z-index:1;
  width:13px;
  height:202px;
  background:url('/assets/pc/course-center/sanjiao-bg.png') center / 13px 100% no-repeat;
  transform:translateY(-50%);
}
.item-box{
  position:absolute;
  z-index:5;
  width:100%;
  height:100%;
  padding:15px 30px 0 25px;
  border-radius:8px;
  background:#fff;
  box-shadow:0 0 6px 2px rgba(0,0,0,.06);
  transition:background .5s ease;
}
.special-topic-item:hover .item-box{
  background:#fff linear-gradient(206deg,rgba(106,71,229,.1) 0%,rgba(48,110,255,0) 100%);
}
.item-img{
  position:absolute;
  left:24px;
  top:50%;
  width:202px;
  height:202px;
  background:#fff;
  box-shadow:1px 1px 4px rgba(32,35,58,.17);
  transform:translateY(-50%);
}
.item-img img{width:100%;height:100%;object-fit:cover}
.popover-content{
  display:block;
  padding-left:225px;
}
.tag-box{
  display:flex;
  gap:10px;
}
.tag-box em{
  width:76px;
  height:20px;
  border-radius:10px;
  background:#6a47e5;
  color:#fff;
  font-size:12px;
  line-height:20px;
  text-align:center;
  font-style:normal;
}
.tag-box em.blue{background:#0081ff}
.topic-title{
  display:block;
  height:50px;
  margin:10px 0 15px;
  color:#262626;
  font-size:18px;
  line-height:25px;
  font-weight:500;
}
.special-topic-item:hover .topic-title{color:#6a47e5}
.course-num{
  display:flex;
  justify-content:space-between;
  color:#333;
  font-size:12px;
}
.course-num b{
  margin-right:4px;
  color:#333;
  font-size:16px;
  font-weight:500;
}
.popover-content small{
  display:block;
  margin-top:15px;
  color:#8c8c8c;
  font-size:12px;
  line-height:17px;
}

.new-timeline{
  position:relative;
  padding-left:190px;
  margin-bottom:115px;
}
.new-timeline::before{
  content:'';
  position:absolute;
  left:120px;
  top:64px;
  bottom:64px;
  width:1px;
  background:#6a47e5;
}
.timeline-item{
  position:relative;
  display:block;
  width:973px;
  height:176px;
  margin:48px 0;
  color:inherit;
  text-decoration:none;
}
.timeline-dot{
  position:absolute;
  left:-74px;
  top:50%;
  width:17px;
  height:17px;
  border:4px solid rgba(106,71,229,.44);
  border-radius:50%;
  background:#6a47e5;
  transform:translateY(-50%);
}
.timeline-date{
  position:absolute;
  left:-174px;
  top:50%;
  color:#6a47e5;
  font-size:14px;
  transform:translateY(-50%);
}
.timeline-item::before{
  content:'';
  position:absolute;
  left:221px;
  top:50%;
  width:13px;
  height:202px;
  background:url('/assets/pc/course-center/sanjiao-bg.png') center / 100% no-repeat;
  transform:translateY(-50%);
}
.timeline-item .course-img{
  position:absolute;
  left:20px;
  top:50%;
  z-index:3;
  width:202px;
  height:202px;
  transform:translateY(-50%);
}
.timeline-item .course-img img{width:100%;height:100%;object-fit:cover}
.slide-con{
  position:absolute;
  left:0;
  top:0;
  z-index:2;
  width:973px;
  height:176px;
  padding:14px 26px 0 252px;
  border-radius:8px;
  background:#fff;
  box-shadow:0 0 6px 2px rgba(0,0,0,.06);
}
.timeline-item:hover .slide-con{
  background:#fff linear-gradient(206deg,rgba(106,71,229,.1) 0%,rgba(48,110,255,0) 100%);
}
.slide-con .tag{
  display:inline-block;
  height:20px;
  margin-bottom:10px;
  padding:0 8px;
  border-radius:10px;
  background:rgba(106,71,229,.1);
  color:#6a47e5;
  font-size:12px;
  line-height:20px;
}
.slide-con .course-title{
  display:block;
  height:25px;
  color:#262626;
  font-size:16px;
  line-height:25px;
  font-weight:500;
}
.timeline-item:hover .course-title{color:#6a47e5}
.course-des{
  display:block;
  height:50px;
  margin-top:10px;
  color:#262626;
  font-size:14px;
  line-height:25px;
  font-style:normal;
}
.slide-con small{
  display:block;
  margin-top:15px;
  color:#8c8c8c;
  font-size:12px;
}

.course-list-container{width:1200px;margin:0 auto}
.con-title{
  display:flex;
  justify-content:space-between;
  font-size:20px;
  line-height:20px;
  font-weight:500;
}
.course-box{padding:28px 9px 0}
.course-selected-item{
  position:relative;
  float:left;
  width:255px;
  min-height:326px;
  margin:0 44px 30px 0;
  padding:196px 16px 18px;
  border-radius:8px;
  background:#fff;
  color:inherit;
  text-decoration:none;
  box-shadow:0 0 6px 2px rgba(0,0,0,.06);
}
.course-selected-item:nth-child(4n){margin-right:0}
.cc-selected-img{
  position:absolute;
  left:50%;
  top:20px;
  width:282px;
  max-width:calc(100% + 20px);
  height:160px;
  background:#fff;
  box-shadow:1px 0 6px rgba(0,0,0,.24);
  transform:translateX(-50%);
}
.cc-selected-img::before,
.cc-selected-img::after{
  content:'';
  position:absolute;
  top:-8px;
  width:10px;
  height:176px;
  background:url('/assets/pc/course-center/course-img-bg.png') center / 100% 100% no-repeat;
}
.cc-selected-img::before{left:0;transform:rotate(180deg)}
.cc-selected-img::after{right:0}
.cc-selected-img img{
  position:relative;
  z-index:2;
  width:100%;
  height:100%;
  object-fit:cover;
}
.course-selected-item .course-title{
  display:block;
  height:50px;
  color:#262626;
  font-size:16px;
  line-height:25px;
  font-weight:500;
}
.course-selected-item:hover .course-title{color:#6a47e5}
.cc-selected-meta,
.cc-selected-foot{
  display:block;
  margin-top:14px;
  color:#8c8c8c;
  font-size:12px;
}
.cc-pager{
  margin:34px auto 0;
  display:flex;
  align-items:center;
  justify-content:center;
  gap:16px;
}
.cc-pager button{
  height:34px;
  padding:0 18px;
  border:1px solid #d8d8d8;
  border-radius:4px;
  background:#fff;
  color:#666;
}
.cc-pager button:disabled{
  color:#aaa;
  cursor:not-allowed;
}

</style>
