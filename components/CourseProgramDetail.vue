<script setup>
import { getCourseApi } from '~/utils/courseApi'

const props = defineProps({
  kind: {
    type: String,
    default: 'topic',
  },
})

const route = useRoute()
const config = useRuntimeConfig()

const endpoints = {
  topic: (id) => `/course/courses/platform/program/${id}`,
  job: (id) => `/course/browser/position/program/${id}`,
  skill: (id) => `/course/courses/skill/program/${id}`,
}

const typeInfo = [
  { type: 'NEW', name: '新课月刊', color: '#FF7600' },
  { type: 'WEEKLY', name: '每周推荐', color: '#FF7600' },
  { type: 'GUIDE', name: '前沿技术', color: '#6A47E5' },
  { type: 'HOT', name: '热门专题', color: '#0081FF' },
]

const levelInfo = {
  BASIC: '初级',
  INTERMEDIATE: '中级',
  ADVANCED: '高级',
}

const loading = ref(false)
const errorText = ref('')
const detailInfo = ref({})
const isCollected = ref(false)
const isFixed = ref(false)
const activeIndex = ref('')
const activeLevel = ref('')
const openMap = ref({})

const backgroundRef = ref(null)
const profitRef = ref(null)
const targetRef = ref(null)
const courseRef = ref(null)

const topicCourseList = computed(() => ensureArray(detailInfo.value.children))
const profitList = computed(() => splitLines(detailInfo.value.profit))
const targetList = computed(() => splitLines(detailInfo.value.target))
const topicTypes = computed(() => {
  const types = ensureArray(detailInfo.value.types)
  return typeInfo.filter((item) => types.includes(item.type))
})
const navList = computed(() => {
  const list = []
  if (detailInfo.value.background) list.push({ title: '专题背景', activeIndex: 'background' })
  if (profitList.value.length) list.push({ title: '你将获得', activeIndex: 'profit' })
  if (targetList.value.length) list.push({ title: '适用学员', activeIndex: 'target' })
  if (topicCourseList.value.length) list.push({ title: '专题课程', activeIndex: 'course', children: topicCourseList.value })
  return list
})
const detailPageClass = computed(() => {
  const types = ensureArray(detailInfo.value.types)
  if (types.includes('GUIDE')) return detailInfo.value.pcBackground ? 'job-detail-container2' : 'job-detail-container2 job-detail-container2-background'
  if (types.includes('WEEKLY') || types.includes('NEW')) return detailInfo.value.pcBackground ? 'job-detail-container3' : 'job-detail-container3 job-detail-container3-background'
  return detailInfo.value.pcBackground ? 'job-detail-container1' : 'job-detail-container1 job-detail-container1-background'
})
const conBoxStyle = computed(() => {
  const color = detailInfo.value.pcBackgroundValue
  if (!detailInfo.value.pcBackground || !color) return {}
  return {
    background: `linear-gradient(180deg, ${color} 0%, rgba(255,255,255,0) 100%) no-repeat`,
    backgroundSize: `100% ${detailInfo.value.pcBackgroundHeight || 0}px`,
  }
})

const skillChildren = computed(() => ensureArray(detailInfo.value.children))
const skillCourseCount = computed(() => countCourses(skillChildren.value))
const skillDuration = computed(() => countDuration(skillChildren.value))

const jobLevels = computed(() => ensureArray(detailInfo.value.level))
const jobCurrent = computed(() => {
  const key = String(activeLevel.value || jobLevels.value[0] || '').toLowerCase()
  return detailInfo.value[key] || { content: [], duration: 0, courseCount: 0, tagCount: 0 }
})
const radarModels = computed(() => ensureArray(detailInfo.value.models).slice(0, 8))

function ensureArray(value) {
  return Array.isArray(value) ? value : []
}

function splitLines(value) {
  if (!value) return []
  if (Array.isArray(value)) return value.filter(Boolean)
  return String(value).split(/\n|；|;/).map((item) => item.trim()).filter(Boolean)
}

function stripHtml(value) {
  return String(value || '').replace(/<[^>]*>/g, '').trim()
}

function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value).slice(0, 10).replace(/-/g, '.')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}.${month}.${day}`
}

function getTimeH(seconds) {
  const value = Number(seconds || 0)
  if (!value) return 0
  return Math.floor(value / 3600)
}

function getTimeM(seconds) {
  const value = Number(seconds || 0)
  if (!value) return 0
  return Math.floor((value % 3600) / 60)
}

function getTime(seconds) {
  return `${getTimeH(seconds)}小时${getTimeM(seconds)}分钟`
}

function countCourses(list) {
  return ensureArray(list).reduce((sum, item) => sum + ensureArray(item.children).length, 0)
}

function countDuration(list) {
  return ensureArray(list).reduce((sum, item) => sum + ensureArray(item.children).reduce((subSum, course) => subSum + Number(course.duration || 0), 0), 0)
}

function courseHref(item) {
  return `/course/detail?id=${encodeURIComponent(item.id || item.courseId || item.contentId || '')}&type=${encodeURIComponent(item.dataType || 'COURSE_PLATFORM')}`
}

function topicBackgroundText(value) {
  return stripHtml(value).replace(/\n/g, '<br>')
}

function toggleCollect() {
  isCollected.value = !isCollected.value
}

function directionKey(prefix, index) {
  return `${prefix}-${index}`
}

function isOpen(prefix, index) {
  const key = directionKey(prefix, index)
  return openMap.value[key] !== false
}

function toggleOpen(prefix, index) {
  const key = directionKey(prefix, index)
  openMap.value = { ...openMap.value, [key]: !isOpen(prefix, index) }
}

function scrollTop(anchor) {
  const map = {
    background: backgroundRef.value,
    profit: profitRef.value,
    target: targetRef.value,
    course: courseRef.value,
  }
  const dom = map[anchor]
  if (!dom) return
  window.scrollTo({ top: Math.max(0, dom.offsetTop - 40), behavior: 'smooth' })
}

function handleScroll() {
  if (props.kind !== 'topic') return
  const top = window.scrollY || document.documentElement.scrollTop || 0
  const backgroundTop = backgroundRef.value?.offsetTop || 0
  isFixed.value = top >= backgroundTop - 100
  const anchors = [
    ['background', backgroundRef.value],
    ['profit', profitRef.value],
    ['target', targetRef.value],
    ['course', courseRef.value],
  ].filter((item) => item[1])
  for (const [key, dom] of anchors) {
    if (top >= dom.offsetTop - 80) activeIndex.value = key
  }
}

async function loadDetail() {
  const id = route.query.id
  if (!id) {
    errorText.value = '缺少详情 ID'
    return
  }

  loading.value = true
  errorText.value = ''
  try {
    const endpoint = endpoints[props.kind] || endpoints.topic
    const res = await getCourseApi(endpoint(id), {}, config.public.courseApiBase)
    if (res?.errCode !== 0) throw new Error(res?.message || '接口返回异常')
    detailInfo.value = res.data || {}
    if (props.kind === 'job') activeLevel.value = ensureArray(res.data?.level)[0] || 'BASIC'
    await nextTick()
    handleScroll()
  } catch (error) {
    errorText.value = '详情接口暂时不可用'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadDetail()
  window.addEventListener('scroll', handleScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <main v-if="props.kind === 'topic'" class="legacy-topic-detail" :class="detailPageClass">
    <div class="legacy-loading" v-if="loading">正在加载...</div>
    <div class="legacy-error" v-else-if="errorText">{{ errorText }}</div>
    <template v-else>
      <div class="top-cons">
        <img v-if="detailInfo.pcBackground" :src="detailInfo.pcBackground" :alt="detailInfo.name">
        <div v-else-if="detailInfo.id" class="topic-top-box">
          <div class="cover">
            <img :src="detailInfo.cover" :alt="detailInfo.name">
          </div>
          <div class="right-con">
            <div class="type-box clear">
              <span v-for="item in topicTypes" :key="item.type" class="type-item" :style="{ background: item.color }">{{ item.name }}</span>
            </div>
            <div class="job-title ellipsis">{{ detailInfo.name }}</div>
            <div class="job-desc ellipsis-2" :title="detailInfo.description">{{ detailInfo.description }}</div>
            <div class="tab-box clear">
              <div class="tab-item"><span>{{ topicCourseList.length || 0 }}</span>个方向</div>
              <div class="tab-item"><span>{{ countCourses(topicCourseList) || 0 }}</span>门课程</div>
              <div class="tab-item"><span>{{ getTimeH(countDuration(topicCourseList)) || 0 }}</span>小时 {{ getTimeM(countDuration(topicCourseList)) || 0 }}分钟</div>
            </div>
            <div class="time">51CTO企校编辑中心 | {{ formatDate(detailInfo.modifyDate) }}</div>
          </div>
        </div>
        <div v-if="detailInfo.status === 'OFF_LINE'" class="off-line-tip">
          <p>当前专题由于内容设置或时效问题已经不再推荐使用，请前往内容中心首页了解最新热门内容。</p>
        </div>
      </div>

      <div class="con-box" :style="conBoxStyle">
        <div class="collection-box">
          <button class="collection-btn" :class="{ 'is-active': !isCollected }" type="button" @click="toggleCollect">
            <span class="collection-con">{{ isCollected ? '已收藏' : '加入收藏' }}</span>
          </button>
        </div>
        <div class="detail-con">
          <div class="detail-con-left">
            <div ref="backgroundRef" v-if="detailInfo.background">
              <div class="legacy-title"><span>专题背景</span><div class="line-box"><i></i><b></b></div></div>
              <div class="background-box" v-html="topicBackgroundText(detailInfo.background)"></div>
            </div>
            <div ref="profitRef" v-if="profitList.length">
              <div class="legacy-title"><span>你将获得</span><div class="line-box"><i></i><b></b></div></div>
              <div class="profit-box">
                <div v-for="item in profitList" :key="item" class="profit-item">{{ item }}</div>
              </div>
            </div>
            <div ref="targetRef" v-if="targetList.length">
              <div class="legacy-title"><span>适合学员</span><div class="line-box"><i></i><b></b></div></div>
              <div class="profit-box">
                <div v-for="item in targetList" :key="item" class="profit-item">{{ item }}</div>
              </div>
            </div>
            <div ref="courseRef" v-if="topicCourseList.length">
              <div class="legacy-title"><span>专题课程</span><div class="line-box"><i></i><b></b></div></div>
              <div class="legacy-direction">
                <section v-for="(item, index) in topicCourseList" :key="item.id || index" class="direction-item">
                  <button type="button" class="direction-header" @click="toggleOpen('topic', index)">
                    <span class="skill-direction-title ellipsis" :title="item.title">{{ item.title }}</span>
                    <i :class="{ open: isOpen('topic', index) }">›</i>
                  </button>
                  <div v-show="isOpen('topic', index)" class="direction-body">
                    <p v-if="item.description" class="skill-direction-desc">{{ item.description }}</p>
                    <div class="course-box">
                      <a v-for="course in ensureArray(item.children)" :key="course.id" class="topic-course-item" :href="courseHref(course)">
                        <span class="course-cover"><img :src="course.thumbnail || course.cover" :alt="course.title"></span>
                        <span class="course-con">
                          <strong class="course-title ellipsis">{{ course.title }}</strong>
                          <em><template v-if="course.chapterCount">{{ course.chapterCount }}章</template>{{ course.lessonCount || 0 }}节</em>
                          <em>{{ getTime(course.duration) }}</em>
                        </span>
                        <span class="course-btn">查看课程 <b>›</b></span>
                      </a>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
          <aside class="right-box">
            <div class="right-catalogue-box">
              <div class="right-catalogue">
                <div
                  v-for="item in navList"
                  :key="item.activeIndex"
                  class="catalogue-item"
                  :class="{ 'is-active': activeIndex === item.activeIndex }"
                  @click="scrollTop(item.activeIndex)"
                >
                  {{ item.title }}
                  <template v-if="item.children">
                    <div v-for="(courseItem, courseIndex) in item.children" :key="courseItem.id || courseIndex" class="catalogue-item ellipsis">
                      {{ courseItem.title }}
                    </div>
                  </template>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <div class="fixed-collection-title" v-if="isFixed && detailInfo.id">
        <div class="fixed-con">
          <div class="title ellipsis">{{ detailInfo.name }}</div>
          <button class="collection-btn" :class="{ 'is-active': !isCollected }" type="button" @click="toggleCollect">
            <span class="collection-con">{{ isCollected ? '已收藏' : '加入收藏' }}</span>
          </button>
        </div>
      </div>
    </template>
  </main>

  <main v-else-if="props.kind === 'skill'" class="legacy-skill-detail">
    <div class="legacy-loading" v-if="loading">正在加载...</div>
    <div class="legacy-error" v-else-if="errorText">{{ errorText }}</div>
    <template v-else>
      <div class="top-box" v-if="detailInfo.id">
        <div class="cover">
          <div class="cover-bg"><img :src="detailInfo.cover" :alt="detailInfo.name"></div>
        </div>
        <div class="right-con">
          <div class="type-box">
            <div class="type-icon">技能学习</div>
            <div class="type-txt">51CTO企校编辑中心 ｜ {{ formatDate(detailInfo.modifyDate) }}</div>
          </div>
          <div class="title-txt ellipsis" :title="detailInfo.name">{{ detailInfo.name }}</div>
          <div class="desc-txt ellipsis-2" v-if="detailInfo.description" :title="detailInfo.description">{{ detailInfo.description }}</div>
          <div class="tab-box clear">
            <div class="tab-item"><div class="label">技能方向</div><div class="num"><span>{{ skillChildren.length || 0 }}</span>项</div></div>
            <div class="tab-item"><div class="label">包含课程</div><div class="num"><span>{{ skillCourseCount }}</span>门</div></div>
            <div class="tab-item"><div class="label">总计</div><div class="num"><span>{{ getTimeH(skillDuration) }}</span>小时 <span>{{ getTimeM(skillDuration) }}</span>分钟</div></div>
          </div>
        </div>
      </div>
      <div v-if="profitList.length">
        <div class="legacy-title"><span>你将获取</span><div class="line-box"><i></i><b></b></div></div>
        <div class="profit-box">
          <div v-for="item in profitList" :key="item" class="con-item">{{ item }}</div>
        </div>
      </div>
      <div v-if="targetList.length">
        <div class="legacy-title"><span>适用学员</span><div class="line-box"><i></i><b></b></div></div>
        <div class="profit-box">
          <div v-for="item in targetList" :key="item" class="con-item">{{ item }}</div>
        </div>
      </div>
      <div v-if="skillChildren.length" class="legacy-title"><span>技能方向</span><div class="line-box"><i></i><b></b></div></div>
      <div class="legacy-course-direction">
        <section v-for="(item, index) in skillChildren" :key="item.id || index" class="skill-collapse-item">
          <button class="skill-collapse-head" type="button" @click="toggleOpen('skill', index)">
            <span>{{ item.title }}</span><i :class="{ open: isOpen('skill', index) }">›</i>
          </button>
          <div v-show="isOpen('skill', index)" class="skill-collapse-body">
            <p v-if="item.description" class="skill-direction-desc">{{ item.description }}</p>
            <a v-for="course in ensureArray(item.children)" :key="course.id" class="skill-course-item" :href="courseHref(course)">
              <span class="course-cover"><img :src="course.thumbnail || course.cover" :alt="course.title"></span>
              <span class="course-con">
                <span class="course-tags"><em v-for="tag in ensureArray(course.tags).filter(Boolean)" :key="tag">{{ tag }}</em></span>
                <strong class="course-title ellipsis-2">{{ course.title }}</strong>
                <span class="course-teacher">{{ course.lecturerNickName || '-' }} <i>{{ getTime(course.duration) }} ｜ <template v-if="course.chapterCount">{{ course.chapterCount }}章</template>{{ course.lessonCount || 0 }}小节</i></span>
              </span>
              <span class="course-required-icon" :class="{ 'is-required': course.required }">{{ course.required ? '必 修' : '选 修' }}</span>
            </a>
          </div>
        </section>
      </div>
    </template>
  </main>

  <main v-else class="legacy-job-detail">
    <div class="legacy-loading" v-if="loading">正在加载...</div>
    <div class="legacy-error" v-else-if="errorText">{{ errorText }}</div>
    <template v-else>
      <div class="top-box" v-if="detailInfo.id">
        <div class="cover">
          <div class="radar-box">
            <div class="radar-ring ring-1"></div>
            <div class="radar-ring ring-2"></div>
            <div class="radar-ring ring-3"></div>
            <span v-for="(item, index) in radarModels" :key="item.name" :class="`radar-label label-${index + 1}`">{{ item.name }}</span>
          </div>
        </div>
        <div class="right-con">
          <div class="type-box">
            <div class="type-icon">岗位学习</div>
            <div class="type-txt">51CTO企校编辑中心 ｜ {{ formatDate(detailInfo.modifyDate) }}</div>
          </div>
          <div class="title-box">
            <div class="title-txt ellipsis" :title="detailInfo.name">{{ detailInfo.name }}</div>
            <div class="levelBox">
              <span v-for="(key, index) in jobLevels" :key="key" :class="`item${index + 1}`">{{ levelInfo[key] || key }}</span>
            </div>
          </div>
          <div class="desc-txt ellipsis-4" v-if="detailInfo.introduce" :title="detailInfo.introduce">{{ detailInfo.introduce }}</div>
        </div>
      </div>
      <div class="job-tabs" :class="activeLevel">
        <div class="job-tab-head">
          <button
            v-for="key in jobLevels"
            :key="key"
            type="button"
            :class="{ active: activeLevel === key }"
            @click="activeLevel = key"
          >
            {{ levelInfo[key] || key }}
          </button>
        </div>
        <div class="tab-box clear">
          <div class="tab-item"><div class="label">技能方向</div><div class="num"><span>{{ ensureArray(jobCurrent.content).length || 0 }}</span>项</div></div>
          <div class="tab-item"><div class="label">技能点</div><div class="num"><span>{{ jobCurrent.tagCount || 0 }}</span>个</div></div>
          <div class="tab-item"><div class="label">包含课程</div><div class="num"><span>{{ jobCurrent.courseCount || 0 }}</span>门</div></div>
          <div class="tab-item"><div class="label">总计</div><div class="num"><span>{{ getTimeH(jobCurrent.duration) || 0 }}</span>小时 <span>{{ getTimeM(jobCurrent.duration) || 0 }}</span>分钟</div></div>
        </div>
        <div v-if="ensureArray(jobCurrent.content).length" class="legacy-title"><span>技能方向</span><div class="line-box"><i></i><b></b></div></div>
        <div class="legacy-course-direction">
          <section v-for="(item, index) in ensureArray(jobCurrent.content)" :key="item.id || index" class="skill-collapse-item">
            <button class="skill-collapse-head" type="button" @click="toggleOpen(activeLevel, index)">
              <span>{{ item.title }}</span><i :class="{ open: isOpen(activeLevel, index) }">›</i>
            </button>
            <div v-show="isOpen(activeLevel, index)" class="skill-collapse-body">
              <p v-if="item.description" class="skill-direction-desc">{{ item.description }}</p>
              <a v-for="course in ensureArray(item.children)" :key="course.id" class="skill-course-item" :href="courseHref(course)">
                <span class="course-cover"><img :src="course.thumbnail || course.cover" :alt="course.title"></span>
                <span class="course-con">
                  <span class="course-tags"><em v-for="tag in ensureArray(course.tags).filter(Boolean)" :key="tag">{{ tag }}</em></span>
                  <strong class="course-title ellipsis-2">{{ course.title }}</strong>
                  <span class="course-teacher">{{ course.lecturerNickName || '-' }} <i>{{ getTime(course.duration) }} ｜ <template v-if="course.chapterCount">{{ course.chapterCount }}章</template>{{ course.lessonCount || 0 }}小节</i></span>
                </span>
                <span class="course-required-icon" :class="{ 'is-required': course.required }">{{ course.required ? '必 修' : '选 修' }}</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </template>
  </main>
</template>

<style scoped>
.legacy-topic-detail,
.legacy-skill-detail,
.legacy-job-detail{
  min-width:1200px;
  padding-top:var(--nav-height, 72px);
  background:#fff;
  color:#222;
}
.legacy-loading,
.legacy-error{
  width:1200px;
  margin:0 auto;
  padding:80px 0;
  color:#666;
  text-align:center;
}
.ellipsis{
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}
.ellipsis-2,
.ellipsis-4{
  display:-webkit-box;
  overflow:hidden;
  -webkit-box-orient:vertical;
}
.ellipsis-2{-webkit-line-clamp:2}
.ellipsis-4{-webkit-line-clamp:4}
.clear::after{
  content:'';
  display:block;
  clear:both;
}

.legacy-topic-detail .top-cons{
  position:relative;
  min-width:1200px;
  overflow:hidden;
}
.legacy-topic-detail .top-cons>img{
  position:relative;
  left:50%;
  top:0;
  transform:translateX(-50%);
  vertical-align:top;
}
.topic-top-box{
  width:1200px;
  margin:0 auto;
  padding-top:44px;
  display:flex;
  align-items:center;
  text-align:left;
}
.topic-top-box .cover{
  width:303px;
  min-width:303px;
  height:303px;
  margin-right:36px;
  border-radius:8px;
  overflow:hidden;
  box-shadow:0 2px 13px 4px rgba(139,139,139,.16);
}
.topic-top-box .cover img{
  width:100%;
  height:100%;
  object-fit:cover;
}
.topic-top-box .right-con{flex:1}
.topic-top-box .type-item{
  float:left;
  height:30px;
  line-height:30px;
  padding:0 20px;
  margin-right:16px;
  border-radius:15px;
  color:#fff;
  font-weight:600;
}
.topic-top-box .job-title{
  margin-top:18px;
  color:#262626;
  font-weight:500;
  font-size:28px;
  line-height:38px;
}
.topic-top-box .job-desc{
  height:56px;
  margin-top:24px;
  color:#222;
  font-size:18px;
  line-height:28px;
}
.topic-top-box .tab-box{margin-top:16px}
.topic-top-box .tab-item{
  float:left;
  margin-right:120px;
  color:#333;
  font-size:18px;
  line-height:32px;
}
.topic-top-box .tab-item span{
  margin-right:2px;
  font-size:24px;
  font-weight:500;
}
.topic-top-box .time{
  margin-top:20px;
  color:#666;
  font-size:14px;
  line-height:20px;
}
.off-line-tip{
  position:absolute;
  top:0;
  left:0;
  width:100%;
  height:40px;
  line-height:40px;
  color:#3c4558;
  background:#fff4e8;
}
.off-line-tip p{
  width:1200px;
  margin:0 auto;
}
.legacy-topic-detail .con-box{
  padding-top:30px;
}
.legacy-topic-detail .detail-con,
.legacy-topic-detail .collection-box{
  width:1200px;
  margin:0 auto;
}
.collection-btn{
  width:304px;
  height:48px;
  padding:2px;
  border-radius:8px;
  background:url('/assets/course-center/btn-bg-3.png') center / 100% no-repeat;
  cursor:pointer;
}
.collection-con{
  display:block;
  height:44px;
  border-radius:8px;
  color:#0f98fe;
  font-size:18px;
  line-height:44px;
  font-weight:500;
  text-align:center;
}
.collection-btn.is-active{
  background:linear-gradient(180deg,#159dfd 0%,#b1dcfe 100%);
}
.collection-btn.is-active .collection-con{color:#fff}
.legacy-topic-detail .detail-con{
  display:flex;
  min-width:1200px;
}
.detail-con-left{
  width:800px;
  min-width:800px;
}
.right-box{position:relative}
.right-catalogue-box{
  position:sticky;
  top:100px;
  width:336px;
  max-height:calc(100vh - 130px);
  margin-top:170px;
  padding-left:56px;
  overflow:hidden;
}
.right-catalogue{
  max-height:calc(100vh - 130px);
  margin-right:-20px;
  padding-right:20px;
  overflow-y:auto;
  scrollbar-width:none;
}
.catalogue-item{
  position:relative;
  padding:16px 0 0 20px;
  color:#222;
  font-size:16px;
  line-height:20px;
  cursor:pointer;
}
.catalogue-item::before{
  content:'';
  position:absolute;
  left:6px;
  top:24px;
  width:4px;
  height:4px;
  border-radius:50%;
  background:#222;
}
.catalogue-item .catalogue-item{
  padding-top:10px;
  color:#666;
}
.catalogue-item .catalogue-item::before{
  top:18px;
  background:#666;
}
.catalogue-item.is-active{
  color:#0081ff;
}
.catalogue-item.is-active::before{
  background:#0081ff;
}
.background-box,
.legacy-topic-detail .profit-box,
.legacy-skill-detail .profit-box{
  padding:26px 32px;
  border-radius:8px;
  background:rgba(216,216,216,.1);
  color:#222;
  font-size:16px;
  line-height:32px;
  word-wrap:break-word;
}
.legacy-topic-detail .profit-box,
.legacy-skill-detail .profit-box{
  padding:26px 54px;
}
.profit-item,
.legacy-skill-detail .con-item{
  position:relative;
  margin-bottom:30px;
  color:#222;
  font-size:18px;
  line-height:25px;
  word-wrap:break-word;
}
.profit-item:last-child,
.legacy-skill-detail .con-item:last-child{margin-bottom:0}
.profit-item::before,
.legacy-skill-detail .con-item::before{
  content:'';
  position:absolute;
  left:-16px;
  top:10px;
  width:4px;
  height:4px;
  border-radius:50%;
  background:#0081ff;
}
.fixed-collection-title{
  position:fixed;
  top:0;
  z-index:100;
  width:100%;
  height:72px;
  background:#fff;
}
.fixed-con{
  width:1200px;
  height:100%;
  margin:0 auto;
  padding:0 94px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  overflow:hidden;
}
.fixed-con .title{
  flex:1;
  padding-right:30px;
  color:#666;
  font-size:16px;
}
.fixed-con .collection-btn{
  width:212px;
  min-width:212px;
  height:34px;
  padding:1px;
  border-radius:6px;
}
.fixed-con .collection-con{
  height:32px;
  border-radius:6px;
  font-size:14px;
  line-height:32px;
}
.job-detail-container1-background{
  background:linear-gradient(180deg,rgba(0,158,255,.3) 0%,rgba(255,255,255,0) 100%) center 72px / 100% 380px no-repeat;
}
.job-detail-container2-background{
  background:linear-gradient(180deg,rgba(147,126,255,.3) 0%,rgba(255,255,255,0) 100%) center 72px / 100% 380px no-repeat;
}
.job-detail-container3-background{
  background:linear-gradient(180deg,rgba(255,189,117,.3) 0%,rgba(255,255,255,0) 100%) center 72px / 100% 380px no-repeat;
}
.job-detail-container2 .collection-btn{
  background:url('/assets/course-center/btn-bg-1.png') center / 100% no-repeat;
}
.job-detail-container2 .collection-con{color:#6a47e5}
.job-detail-container2 .collection-btn.is-active{background:linear-gradient(180deg,#6a47e5 0%,#306eff 100%)}
.job-detail-container2 .profit-item::before{background:#6a47e5}
.job-detail-container2 .catalogue-item.is-active{color:#6a47e5}
.job-detail-container2 .catalogue-item.is-active::before{background:#6a47e5}
.job-detail-container3 .collection-btn{
  background:url('/assets/course-center/btn-bg-2.png') center / 100% no-repeat;
}
.job-detail-container3 .collection-con{color:#ffa400}
.job-detail-container3 .collection-btn.is-active{background:linear-gradient(180deg,#ffdb98 0%,#ffa700 100%)}
.job-detail-container3 .profit-item::before{background:#ffa400}
.job-detail-container3 .catalogue-item.is-active{color:#ffa400}
.job-detail-container3 .catalogue-item.is-active::before{background:#ffa400}

.legacy-title{
  position:relative;
  padding-top:54px;
  margin-bottom:50px;
  color:#6a47e5;
  font-size:24px;
  line-height:32px;
  font-weight:700;
}
.legacy-title .line-box{
  position:absolute;
  bottom:-10px;
  left:0;
  display:flex;
  align-items:center;
}
.legacy-title i{
  width:4px;
  height:4px;
  margin-right:3px;
  border-radius:50%;
  background:#6a47e5;
}
.legacy-title b{
  width:158px;
  height:4px;
  border-radius:2px 0 0 2px;
  background:linear-gradient(90deg,#6a47e5 0%,rgba(48,110,255,0) 100%);
}
.legacy-direction{
  margin-top:54px;
}
.direction-item,
.skill-collapse-item{
  margin-bottom:30px;
  padding:24px 40px;
  border-radius:8px;
  background:rgba(216,216,216,.1);
}
.direction-header,
.skill-collapse-head{
  width:100%;
  height:26px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  color:#222;
  font-size:18px;
  line-height:26px;
  font-weight:500;
  text-align:left;
}
.skill-direction-title,
.skill-collapse-head span{
  position:relative;
}
.skill-direction-title::before,
.skill-collapse-head span::before{
  content:'';
  position:absolute;
  left:-14px;
  top:50%;
  width:5px;
  height:16px;
  background:#0081ff;
  transform:translateY(-50%);
}
.direction-header i,
.skill-collapse-head i{
  color:#8c8c8c;
  font-size:22px;
  font-style:normal;
  font-weight:600;
  transform:rotate(-90deg);
}
.direction-header i.open,
.skill-collapse-head i.open{
  transform:rotate(90deg);
}
.skill-direction-desc{
  margin-top:24px;
  color:#222;
  font-size:16px;
  line-height:26px;
}
.course-box{margin-top:40px}
.topic-course-item{
  height:116px;
  margin-bottom:20px;
  padding:14px 0 14px 16px;
  display:flex;
  align-items:center;
  position:relative;
  overflow:hidden;
  border:1px solid #d8d8d8;
  border-radius:8px;
  background:#fff;
  color:inherit;
  text-decoration:none;
}
.topic-course-item:last-child{margin-bottom:0}
.topic-course-item .course-cover{
  width:156px;
  min-width:156px;
  height:88px;
  border-radius:4px;
  overflow:hidden;
}
.topic-course-item .course-cover img,
.skill-course-item .course-cover img{
  width:100%;
  height:100%;
  object-fit:cover;
}
.topic-course-item .course-con{
  flex:1;
  margin:0 16px;
  overflow:hidden;
}
.topic-course-item .course-title{
  display:block;
  margin-bottom:14px;
  color:#262626;
  font-size:16px;
  line-height:22px;
  font-weight:500;
}
.topic-course-item em{
  margin-right:30px;
  color:#8c8c8c;
  font-size:12px;
  font-style:normal;
}
.topic-course-item .course-btn{
  position:relative;
  width:152px;
  min-width:152px;
  height:116px;
  display:flex;
  align-items:center;
  justify-content:center;
  color:#0081ff;
  font-size:14px;
}
.topic-course-item .course-btn::before{
  content:'';
  position:absolute;
  left:152px;
  top:50%;
  width:232px;
  height:232px;
  border-radius:50%;
  background:rgba(0,129,255,.04);
  transform:translateY(-50%);
  transition:left .3s ease;
}
.topic-course-item:hover{
  border-color:rgba(0,129,255,.26);
}
.topic-course-item:hover .course-title{
  color:#0081ff;
}
.topic-course-item:hover .course-btn::before{
  left:0;
}

.legacy-skill-detail,
.legacy-job-detail{
  min-height:760px;
  padding-bottom:120px;
  background:#fff url('/assets/pc/course-center/scheme-deatil-bg.png') top center / auto 927px no-repeat;
  background-position-y:72px;
}
.legacy-skill-detail>.top-box,
.legacy-job-detail>.top-box,
.legacy-skill-detail>.legacy-title,
.legacy-skill-detail>.profit-box,
.legacy-skill-detail>.legacy-course-direction,
.legacy-job-detail>.job-tabs{
  width:1200px;
  margin-left:auto;
  margin-right:auto;
}
.legacy-skill-detail>.top-box,
.legacy-job-detail>.top-box{
  width:1200px;
  height:328px;
  padding-top:60px;
  padding-bottom:10px;
  display:flex;
  align-items:center;
}
.legacy-skill-detail .cover{
  width:206px;
  min-width:206px;
  height:206px;
  margin:auto 86px;
  padding:9px;
  border:2px solid rgba(120,75,197,.3);
  border-radius:50%;
  overflow:hidden;
}
.legacy-skill-detail .cover-bg{
  width:100%;
  height:100%;
  padding:17px;
  border-radius:50%;
  background:linear-gradient(180deg,rgba(106,71,229,.12) 0%,rgba(48,110,255,0) 100%);
}
.legacy-skill-detail .cover img{
  width:100%;
  height:100%;
  border-radius:50%;
  object-fit:cover;
}
.legacy-skill-detail .right-con,
.legacy-job-detail .right-con{
  flex:1;
  overflow:hidden;
}
.legacy-skill-detail .type-box,
.legacy-job-detail .type-box{
  display:flex;
  justify-content:space-between;
}
.type-icon{
  width:82px;
  height:24px;
  border-radius:12px;
  background:#0081ff;
  color:#fff;
  font-size:14px;
  line-height:24px;
  text-align:center;
}
.legacy-job-detail .type-icon{background:#6a47e5}
.type-txt{
  color:#666;
  font-size:14px;
  line-height:24px;
}
.legacy-skill-detail .title-txt,
.legacy-job-detail .title-txt{
  color:#262626;
  font-size:28px;
  font-weight:500;
  line-height:38px;
}
.legacy-skill-detail .title-txt{
  padding:32px 0 24px;
}
.legacy-job-detail .title-box{
  width:760px;
  padding:32px 0 24px;
  white-space:nowrap;
}
.legacy-job-detail .title-txt{
  display:inline-block;
  vertical-align:middle;
  max-width:550px;
}
.levelBox{
  display:inline-block;
  vertical-align:middle;
  margin-left:22px;
}
.levelBox span{
  display:inline-block;
  width:45px;
  height:20px;
  margin-right:16px;
  border-radius:2px;
  font-size:12px;
  line-height:18px;
  text-align:center;
}
.levelBox .item1{border:1px solid #0081ff;color:#0081ff;background:rgba(0,129,255,.05)}
.levelBox .item2{border:1px solid #6a47e5;color:#6a47e5;background:rgba(106,71,229,.05)}
.levelBox .item3{border:1px solid #9a00ff;color:#9a00ff;background:rgba(154,0,255,.05)}
.legacy-skill-detail .desc-txt,
.legacy-job-detail .desc-txt{
  color:#222;
  font-size:18px;
  line-height:28px;
}
.legacy-skill-detail .desc-txt{height:56px}
.legacy-job-detail .desc-txt{height:112px}
.legacy-skill-detail .tab-box,
.legacy-job-detail .tab-box{
  margin-top:28px;
}
.legacy-skill-detail .tab-item,
.legacy-job-detail .tab-item{
  float:left;
  margin-right:88px;
}
.legacy-skill-detail .label,
.legacy-job-detail .label{
  margin-bottom:12px;
  color:#3c4558;
  font-size:16px;
  line-height:22px;
}
.legacy-skill-detail .num,
.legacy-job-detail .num{
  color:#3c4558;
  font-size:16px;
  line-height:28px;
}
.legacy-skill-detail .num span,
.legacy-job-detail .num span{
  margin-right:4px;
  color:#784bc5;
  font-size:20px;
  font-weight:500;
}
.legacy-course-direction{
  margin-top:54px;
}
.skill-course-item{
  position:relative;
  min-height:189px;
  margin-bottom:20px;
  padding:14px 130px 14px 14px;
  display:flex;
  align-items:center;
  overflow:hidden;
  border:1px solid #d8d8d8;
  border-radius:10px;
  background:#fff;
  color:inherit;
  text-decoration:none;
  transition:background .3s ease,border-color .3s ease;
}
.skill-course-item:hover{
  border-color:transparent;
  background:rgba(106,71,229,.04);
}
.skill-course-item .course-cover{
  width:283px;
  min-width:283px;
  height:161px;
  margin-right:24px;
  border-radius:6px;
  overflow:hidden;
}
.skill-course-item .course-con{
  flex:1;
  min-width:0;
}
.course-tags{
  display:block;
  margin-bottom:15px;
}
.course-tags em{
  display:inline-block;
  max-width:210px;
  height:20px;
  margin-right:16px;
  padding:0 8px;
  overflow:hidden;
  border-radius:10px;
  background:rgba(106,71,229,.1);
  color:#6a47e5;
  font-size:12px;
  line-height:20px;
  font-style:normal;
  text-overflow:ellipsis;
  white-space:nowrap;
}
.skill-course-item .course-title{
  display:block;
  height:44px;
  margin-bottom:34px;
  color:#262626;
  font-size:16px;
  line-height:22px;
  font-weight:500;
}
.skill-course-item:hover .course-title{color:#6a47e5}
.course-teacher{
  display:flex;
  justify-content:space-between;
  color:#8c8c8c;
  font-size:14px;
  line-height:20px;
}
.course-teacher i{font-style:normal}
.course-required-icon{
  position:absolute;
  top:18px;
  right:-36px;
  width:126px;
  height:30px;
  background:#0081ff;
  box-shadow:0 3px 0 rgba(209,209,209,.5);
  color:#fff;
  font-size:18px;
  font-weight:500;
  line-height:30px;
  text-align:center;
  transform:rotate(50deg);
}
.course-required-icon.is-required{background:#6a47e5}

.legacy-job-detail .cover{
  width:405px;
  height:264px;
  margin-right:35px;
}
.radar-box{
  position:relative;
  width:405px;
  height:264px;
}
.radar-ring{
  position:absolute;
  left:50%;
  top:50%;
  border:1px dashed rgba(171,59,255,.2);
  border-radius:50%;
  transform:translate(-50%,-50%);
}
.ring-1{width:250px;height:250px;background:rgba(255,255,255,.72)}
.ring-2{width:180px;height:180px;background:rgba(106,71,229,.06)}
.ring-3{width:110px;height:110px;background:rgba(0,129,255,.08)}
.radar-label{
  position:absolute;
  color:#7b7c7c;
  font-size:13px;
}
.label-1{left:190px;top:6px}
.label-2{right:32px;top:54px}
.label-3{right:46px;bottom:48px}
.label-4{left:190px;bottom:2px}
.label-5{left:42px;bottom:48px}
.label-6{left:20px;top:54px}
.label-7{left:90px;top:18px}
.label-8{right:96px;top:18px}
.job-tabs{
  margin-bottom:20px;
}
.job-tab-head{
  margin:0 0 25px;
  border-bottom:1px solid #dcdfe6;
}
.job-tab-head button{
  position:relative;
  width:81px;
  height:40px;
  margin-right:16px;
  color:#303133;
  font-size:14px;
  text-align:left;
}
.job-tab-head button.active{
  color:#6a47e5;
}
.job-tab-head button.active::after{
  content:'';
  position:absolute;
  left:0;
  bottom:-1px;
  width:81px;
  height:2px;
  background:#6a47e5;
}
.job-tabs.BASIC .job-tab-head button.active{color:#0081ff}
.job-tabs.BASIC .job-tab-head button.active::after{background:#0081ff}
.job-tabs.ADVANCED .job-tab-head button.active{color:#9a00ff}
.job-tabs.ADVANCED .job-tab-head button.active::after{background:#9a00ff}
</style>
