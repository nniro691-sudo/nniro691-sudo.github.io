import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const prototypeDir = '/Users/haichao/Downloads/企培官网0526'

const pageMap = [
  ['index.html', 'pages/index.vue', '/'],
  ['about.html', 'pages/about.vue', '/about'],
  ['ai-research.html', 'pages/ai-research.vue', '/ai-research'],
  ['ai-talent.html', 'pages/ai-talent.vue', '/ai-talent'],
  ['assessment.html', 'pages/assessment.vue', '/assessment'],
  ['consulting.html', 'pages/consulting.vue', '/consulting'],
  ['course.html', 'pages/course.vue', '/course'],
  ['online-bootcamp.html', 'pages/online-bootcamp.vue', '/online-bootcamp'],
  ['online-cases-mock.html', 'pages/online-cases.vue', '/online-cases'],
  ['online-course.html', 'pages/online-course.vue', '/online-course'],
  ['online-operation.html', 'pages/online-operation.vue', '/online-operation'],
  ['pro-certification.html', 'pages/pro-certification.vue', '/pro-certification'],
  ['cases.html', 'pages/cases/index.vue', '/cases'],
]

const routeReplacements = [
  ['case-detail.html?id=1', '/cases/1'],
  ['case-detail.html?id=2', '/cases/2'],
  ['case-detail.html?id=3', '/cases/3'],
  ['case-detail.html?id=4', '/cases/4'],
  ['case-detail.html?id=5', '/cases/5'],
  ['case-detail.html?id=6', '/cases/6'],
  ['case-detail.html?id=7', '/cases/7'],
  ['case-detail.html?id=8', '/cases/8'],
  ['case-detail.html?id=9', '/cases/9'],
  ['case-detail.html?id=10', '/cases/10'],
  ['case-detail.html?id=11', '/cases/11'],
  ['case-detail.html?id=12', '/cases/12'],
  ['case-detail.html?id=13', '/cases/13'],
  ['case-detail.html?id=14', '/cases/14'],
  ['case-detail.html?id=15', '/cases/15'],
  ['online-cases-mock.html', '/online-cases'],
  ['online-course.html', '/online-course'],
  ['online-operation.html', '/online-operation'],
  ['online-bootcamp.html', '/online-bootcamp'],
  ['pro-certification.html', '/pro-certification'],
  ['ai-research.html', '/ai-research'],
  ['ai-talent.html', '/ai-talent'],
  ['assessment.html', '/assessment'],
  ['consulting.html', '/consulting'],
  ['course.html', '/course'],
  ['cases.html', '/cases'],
  ['about.html', '/about'],
  ['index.html', '/'],
]

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
}

function transformReferences(input) {
  let output = input

  output = output.replace(/(^|[^/])assets\//g, '$1/assets/')
  output = output.replace(/\/assets\/site\.js/g, '/assets/site.js')

  for (const [from, to] of routeReplacements) {
    output = output.replaceAll(from, to)
  }

  return output
}

function extractAll(regex, source) {
  return Array.from(source.matchAll(regex)).map((match) => match[1])
}

function extractTitle(html, fallback) {
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim()
  return title || fallback
}

function extractBodyAttrs(html) {
  const bodyOpen = html.match(/<body([^>]*)>/i)?.[1] || ''
  return {
    page: bodyOpen.match(/data-page=["']([^"']+)["']/i)?.[1] || 'index',
    id: bodyOpen.match(/id=["']([^"']+)["']/i)?.[1] || 'top',
  }
}

function stripChrome(body) {
  return body
    .replace(/<nav\b[\s\S]*?<\/nav>/gi, '')
    .replace(/<footer\b[\s\S]*?<\/footer>/gi, '')
    .replace(/<aside\s+class=["']side["'][\s\S]*?<\/aside>/gi, '')
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '')
    .trim()
}

function makePageVue({ html, routePath }) {
  const title = extractTitle(html, '51CTO 企业学院')
  const attrs = extractBodyAttrs(html)
  const styles = transformReferences(extractAll(/<style[^>]*>([\s\S]*?)<\/style>/gi, html).join('\n\n')).trim()
  const inlineScripts = extractAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi, html)
    .map(transformReferences)
    .join('\n\n')
    .trim()

  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] || ''
  const template = transformReferences(stripChrome(body))

  const script = [
    "import { fillMarquee as runFillMarquee, initReveal } from '~/composables/useSiteEffects'",
    '',
    `useHead({`,
    `  title: ${JSON.stringify(title)},`,
    `  bodyAttrs: {`,
    `    'data-page': ${JSON.stringify(attrs.page)},`,
    `    id: ${JSON.stringify(attrs.id)},`,
    `  },`,
    `})`,
    '',
    'onMounted(() => {',
    '  initReveal()',
  ]

  if (inlineScripts) {
    script.push(
      '  const fillMarquee = runFillMarquee',
      '  const originalDocumentAdd = document.addEventListener',
      '  const originalWindowAdd = window.addEventListener',
      "  document.addEventListener = function(type, listener, options) {",
      "    if (type === 'DOMContentLoaded' && typeof listener === 'function') {",
      "      listener.call(document, new Event('DOMContentLoaded'))",
      '      return',
      '    }',
      '    return originalDocumentAdd.call(document, type, listener, options)',
      '  }',
      "  window.addEventListener = function(type, listener, options) {",
      "    if (type === 'load' && typeof listener === 'function') {",
      "      window.setTimeout(() => listener.call(window, new Event('load')), 0)",
      '      return',
      '    }',
      '    return originalWindowAdd.call(window, type, listener, options)',
      '  }',
      '  try {',
      inlineScripts
        .split('\n')
        .map((line) => `    ${line}`)
        .join('\n'),
      '  } finally {',
      '    document.addEventListener = originalDocumentAdd',
      '    window.addEventListener = originalWindowAdd',
      '  }',
    )
  }

  script.push('})')

  return `<script setup>\n${script.join('\n')}\n</script>\n\n<template>\n${template}\n</template>\n${styles ? `\n<style>\n${styles}\n</style>\n` : ''}`
}

function migratePages() {
  for (const [fileName, target, routePath] of pageMap) {
    const html = fs.readFileSync(path.join(prototypeDir, fileName), 'utf8')
    const targetPath = path.join(root, target)
    ensureDir(targetPath)
    fs.writeFileSync(targetPath, makePageVue({ html, routePath }))
  }
}

function migrateCasesData() {
  const source = fs.readFileSync(path.join(prototypeDir, 'assets/cases_data.js'), 'utf8')
  const literal = source
    .replace(/^window\.CASES_DATA\s*=\s*/m, '')
    .replace(/;\s*$/m, '')
    .trim()

  const target = path.join(root, 'data/cases.js')
  ensureDir(target)
  fs.writeFileSync(target, `export const casesData = ${literal}\n`)
}

function migrateCaseDetail() {
  const html = fs.readFileSync(path.join(prototypeDir, 'case-detail.html'), 'utf8')
  const styles = transformReferences(extractAll(/<style[^>]*>([\s\S]*?)<\/style>/gi, html).join('\n\n')).trim()
  const target = path.join(root, 'pages/cases/[id].vue')
  ensureDir(target)
  fs.writeFileSync(
    target,
    `<script setup>
import { casesData } from '~/data/cases'

const route = useRoute()

const caseItem = computed(() => {
  return casesData.find((item) => item.id === String(route.params.id)) || casesData[0]
})

const caseNumber = computed(() => Number.parseInt(caseItem.value.id, 10))

const heroBg = computed(() => {
  const bgNum = (caseNumber.value % 7) + 1
  const ext = bgNum === 1 || bgNum === 7 ? 'jpeg' : bgNum === 6 ? 'png' : 'jpg'
  return \`/assets/case_bg/case-\${bgNum}.\${ext}\`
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
    html += \`<div class="case-detail-picture"><img src="/assets/case_picture/\${caseNumber.value}.png" alt="\${item.title}"></div>\`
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
  title: \`\${caseItem.value.title} — 51CTO 企业学院\`,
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
                <NuxtLink :to="\`/cases/\${item.id}\`" class="aside-case-item">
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
${styles}
</style>
`,
  )
}

function patchSharedCss() {
  const cssPath = path.join(root, 'public/assets/site.css')
  const css = fs.readFileSync(cssPath, 'utf8')
  fs.writeFileSync(cssPath, transformReferences(css))
}

migrateCasesData()
migratePages()
migrateCaseDetail()
patchSharedCss()
