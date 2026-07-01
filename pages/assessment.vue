<script setup>
import {
  assessmentModelLibraries,
  assessmentPlatform,
  assessmentRoleGroups,
  assessmentScenes,
  assessmentTechCards,
} from '~/data/assessment'
import { fillMarquee as runFillMarquee, initReveal } from '~/composables/useSiteEffects'

useHead({
  title: "AI 人才测评 — 51CTO 企业学院",
  bodyAttrs: {
    'data-page': "assessment",
    id: "top",
  },
})

onMounted(() => {
  initReveal()
  const fillMarquee = runFillMarquee
  const originalDocumentAdd = document.addEventListener
  const originalWindowAdd = window.addEventListener
  document.addEventListener = function(type, listener, options) {
    if (type === 'DOMContentLoaded' && typeof listener === 'function') {
      listener.call(document, new Event('DOMContentLoaded'))
      return
    }
    return originalDocumentAdd.call(document, type, listener, options)
  }
  window.addEventListener = function(type, listener, options) {
    if (type === 'load' && typeof listener === 'function') {
      window.setTimeout(() => listener.call(window, new Event('load')), 0)
      return
    }
    return originalWindowAdd.call(window, type, listener, options)
  }
  try {
    // Scene accordion
    document.querySelectorAll('.scene-item').forEach(item => {
      item.addEventListener('click', () => {
        const list = item.parentElement;
        const wasOpen = item.classList.contains('open');
        list.querySelectorAll('.scene-item').forEach(x => x.classList.remove('open'));
        if(!wasOpen) item.classList.add('open');
      });
    });
  } finally {
    document.addEventListener = originalDocumentAdd
    window.addEventListener = originalWindowAdd
  }
})
</script>

<template>
<section class="hero assessment-hero" data-screen-label="01 Hero">
  <div class="container reveal in">
    <h1>AI人才测评</h1>
    <p class="hero-sub">51CTO 企业学院，打造可落地的智能人才测评方案。</p>
    <div class="hero-actions">
      <a class="btn btn-primary js-trial-btn" href="#" data-type="consult">获取专属测评方案 <i class="fas fa-arrow-right"></i></a>
      <a class="btn btn-ghost" href="#platform">获取平台演示</a>
    </div>
  </div>
</section>

<!-- ─── 技术优势 ─── -->
<section class="section" data-screen-label="02 Tech">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>技术优势<span class="bar"></span></h2>
      <p>依托先进算法，打造智能化测评底座</p>
    </div>
    <div class="tech-grid reveal delay-1">
      <div
        v-for="card in assessmentTechCards"
        :key="card.num"
        class="tech-card"
        :data-num="card.num"
      >
        <div class="ic"><img :src="card.icon" alt=""></div>
        <h4>{{ card.title }}</h4>
        <p>{{ card.description }}</p>
      </div>
    </div>
    <p class="muted reveal delay-2" style="text-align:center;margin-top:28px">联合北师大、江西师大研发 | 7 项国家发明专利 | 3 年迭代至 3.0</p>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="#" class="btn btn-light js-trial-btn" data-type="consult" style="padding: 0 40px; height: 48px; font-size: 16px;">预约团队能力评估 <i class="fas fa-arrow-right" style="margin-left:8px;"></i></a>
    </div>
  </div>
</section>

<!-- ─── 岗位覆盖 ─── -->
<section class="section alt" data-screen-label="03 Roles">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>岗位覆盖<span class="bar"></span></h2>
      <p>全面覆盖 IT 与 AI 核心岗位，满足多样化需求</p>
    </div>
    <div class="roles-cluster reveal delay-1">
      <div v-for="group in assessmentRoleGroups" :key="group.title" class="role-chip">
        <h5>{{ group.title }}</h5>
        <div class="ic"><img :src="group.icon" alt=""></div>
        <div class="role-tags">
          <span v-for="tag in group.tags" :key="tag">{{ tag }}</span>
        </div>
      </div>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="#" class="btn btn-light js-trial-btn" data-type="material" style="padding: 0 40px; height: 48px; font-size: 16px;">获取完整能力模型 <i class="fas fa-arrow-right" style="margin-left:8px;"></i></a>
    </div>
  </div>
</section>

<!-- ─── 典型应用场景 — 手风琴 ─── -->
<section class="section" data-screen-label="04 Scenes">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>典型应用场景<span class="bar"></span></h2>
      <p>从招聘到培养，覆盖人才发展全生命周期</p>
    </div>
    <div class="scene-list reveal delay-1" id="scene-list">
      <template v-for="(scene, index) in assessmentScenes" :key="scene.number">
        <div class="scene-item" :class="{ open: index === 0 }" :data-i="index">
          <div class="num">{{ scene.number }}</div>
          <div>
            <h4>{{ scene.title }}</h4>
            <div class="meta">{{ scene.description }}</div>
          </div>
          <div class="chev"><i class="fas fa-plus"></i></div>
        </div>
        <div class="scene-detail">
          <ul v-for="(column, columnIndex) in scene.points" :key="columnIndex">
            <li v-for="point in column" :key="point"><i class="fas fa-check"></i>{{ point }}</li>
          </ul>
        </div>
      </template>
    </div>
  </div>
</section>

<!-- ─── 智能测评平台 ─── -->
<section class="section alt" id="platform" data-screen-label="05 Platform">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>智能测评平台<span class="bar"></span></h2>
      <p>一站式测评管理，提升评估效率与体验</p>
    </div>
    <div class="platform-tabs-shell reveal delay-1">
      <div class="platform-panels">
    <!-- 新增模块 1：不止于标准化的岗位模型库 -->
    <div class="platform-show platform-compact platform-tab-panel">
      <div class="report-visual">
        <div
          v-for="library in assessmentModelLibraries"
          :key="library.title"
          class="report-card model-library"
        >
          <h4 class="report-title">{{ library.title }}</h4>
          <div class="model-list">
            <div v-for="model in library.models" :key="model.name" class="model-card">
              <strong>{{ model.name }}</strong>
              <div class="meta">
                <span><b>{{ model.coreAbilities }}</b>核心能力</span>
                <span><b>{{ model.keySkills }}</b>关键技能</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="anti-cheat-wrapper">
        <h3 style="margin: 0;">{{ assessmentPlatform.modelLibrary.title }}</h3>
        <div class="anti-cheat-box" style="border:none; padding: 24px 0;">
          <ul class="anti-cheat-list" style="align-items: flex-start;">
            <li v-for="feature in assessmentPlatform.modelLibrary.features" :key="feature">{{ feature }}</li>
          </ul>
        </div>
        <a class="btn btn-primary js-trial-btn" href="#" data-type="consult" style="padding: 12px 40px;">立即咨询 <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>

    <div class="platform-show platform-tab-panel active desc-right">
      <div class="anti-cheat-wrapper">
        <h3 style="margin: 0;">{{ assessmentPlatform.antiCheat.title }}</h3>
        <div class="anti-cheat-box">
          <ul class="anti-cheat-list">
            <li v-for="feature in assessmentPlatform.antiCheat.features" :key="feature">{{ feature }}</li>
          </ul>
        </div>
        <a class="btn btn-primary js-trial-btn" href="#" data-type="consult" style="padding: 12px 40px;">立即咨询 <i class="fas fa-arrow-right"></i></a>
      </div>
      <div class="report-visual">
        <div class="report-card env-check-panel">
          <h4 class="report-title">{{ assessmentPlatform.antiCheat.envCheck.title }}</h4>
          <div class="detect-list">
            <div
              v-for="item in assessmentPlatform.antiCheat.checks"
              :key="item.title"
              class="detect-item"
            >
              <i :class="item.icon"></i>
              <div><strong>{{ item.title }}</strong><span>{{ item.description }}</span></div>
              <button>{{ item.action }}</button>
            </div>
          </div>
          <div style="text-align:center;margin-top:12px"><span class="visual-action-btn">{{ assessmentPlatform.antiCheat.envCheck.action }}</span></div>
        </div>
        <div class="report-card camera-panel">
          <h4 class="report-title">{{ assessmentPlatform.antiCheat.camera.title }}</h4>
          <div class="camera-box">
            <img :src="assessmentPlatform.antiCheat.camera.image" :alt="assessmentPlatform.antiCheat.camera.alt">
          </div>
          <div class="camera-select"><strong>{{ assessmentPlatform.antiCheat.camera.label }}</strong><span class="select-box">{{ assessmentPlatform.antiCheat.camera.value }}</span></div>
          <div class="panel-bottom-action"><span class="visual-action-btn">{{ assessmentPlatform.antiCheat.camera.action }}</span></div>
        </div>
        <div class="report-card screen-alert">
          <h4 class="report-title">{{ assessmentPlatform.antiCheat.screenAlert.title }}</h4>
          <p>{{ assessmentPlatform.antiCheat.screenAlert.text }}<em>{{ assessmentPlatform.antiCheat.screenAlert.threshold }}</em>{{ assessmentPlatform.antiCheat.screenAlert.suffix }}</p>
          <div class="panel-bottom-action"><span class="visual-action-btn">{{ assessmentPlatform.antiCheat.screenAlert.action }}</span></div>
        </div>
        <div class="report-card screen-record-panel">
          <h4 class="report-title">{{ assessmentPlatform.antiCheat.screenRecord.title }}</h4>
          <p class="report-note">{{ assessmentPlatform.antiCheat.screenRecord.note }}</p>
          <div style="display:grid;grid-template-columns:12px 1fr;gap:14px;align-items:start;margin-top:14px">
            <span style="width:12px;height:12px;border-radius:50%;background:#dfe4ec;margin-top:12px"></span>
            <div style="padding:18px 20px;border:1px solid #edf0f5;border-radius:8px;background:#fff;font-weight:800;color:var(--ink-2)">{{ assessmentPlatform.antiCheat.screenRecord.event }}</div>
          </div>
          <div style="margin:14px 0 0 26px;color:#9aa3b2;font-size:13px">{{ assessmentPlatform.antiCheat.screenRecord.time }}</div>
        </div>
      </div>
    </div>

    <!-- 新增模块 2：个人全景能力报告 -->
    <div class="platform-show platform-compact platform-tab-panel">
      <div class="anti-cheat-wrapper">
        <h3 style="margin: 0;">{{ assessmentPlatform.personalReport.title }}</h3>
        <div class="anti-cheat-box" style="border:none; padding: 24px 0;">
          <ul class="anti-cheat-list" style="align-items: flex-start;">
            <li v-for="feature in assessmentPlatform.personalReport.features" :key="feature">{{ feature }}</li>
          </ul>
        </div>
        <a class="btn btn-primary js-trial-btn" href="#" data-type="consult" style="padding: 12px 40px;">立即咨询 <i class="fas fa-arrow-right"></i></a>
      </div>
      <div class="report-visual">
        <div class="report-card">
          <h4 class="report-title">{{ assessmentPlatform.personalReport.advice.title }}</h4>
          <div class="advice-row" style="margin-top:18px">
            <strong>{{ assessmentPlatform.personalReport.advice.skill }}</strong>
            <span>{{ assessmentPlatform.personalReport.advice.from }}</span>
            <i class="fas fa-caret-right" style="color:#FFB7C4"></i>
            <span>{{ assessmentPlatform.personalReport.advice.to }}</span>
          </div>
          <p class="report-note">{{ assessmentPlatform.personalReport.advice.note }}</p>
          <div class="radar-wrap">
            <div class="radar-label">{{ assessmentPlatform.personalReport.advice.radarTitle }}</div>
            <svg class="radar-svg" viewBox="0 0 200 170">
              <polygon points="100,12 170,52 170,128 100,160 30,128 30,52" fill="none" stroke="#eef2f7"/>
              <polygon points="100,40 142,62 156,112 100,132 45,112 58,70" fill="rgba(255,20,69,.10)" stroke="#FF1445" stroke-width="3"/>
              <g fill="#a0a7b3" font-size="13" font-weight="700">
                <text
                  v-for="label in assessmentPlatform.personalReport.advice.radarLabels"
                  :key="label.text"
                  :x="label.x"
                  :y="label.y"
                >{{ label.text }}</text>
              </g>
            </svg>
          </div>
        </div>
        <div class="report-card">
          <h4 class="report-title">{{ assessmentPlatform.personalReport.skillAnalysis.title }}</h4>
          <p class="report-note">{{ assessmentPlatform.personalReport.skillAnalysis.note }}</p>
          <strong style="font-size:13px">{{ assessmentPlatform.personalReport.skillAnalysis.summary }}</strong>
          <div class="matrix-box" style="margin-top:10px">
            <span style="position:absolute;left:30px;top:22px;color:#9aa3b2">优势</span><span style="position:absolute;left:30px;bottom:22px;color:#9aa3b2">弱势</span>
            <span
              v-for="tag in assessmentPlatform.personalReport.skillAnalysis.tags"
              :key="tag.label"
              class="matrix-tag"
              :class="tag.tone"
              :style="tag.style"
            >{{ tag.label }}</span>
          </div>
        </div>
        <div class="report-card skill-level-panel">
          <h4 class="report-title">{{ assessmentPlatform.personalReport.skillLevels.title }}</h4>
          <p class="report-note">{{ assessmentPlatform.personalReport.skillLevels.note }}</p>
          <div class="skill-stack">
            <div
              v-for="skill in assessmentPlatform.personalReport.skillLevels.items"
              :key="skill.name"
              class="skill-track"
            >
              <div class="skill-name">{{ skill.name }}</div>
              <div class="skill-line"></div>
              <div class="skill-level">{{ skill.level }}</div>
            </div>
          </div>
        </div>
        <div class="report-card">
          <h4 class="report-title">{{ assessmentPlatform.personalReport.recommendations.title }}</h4>
          <table class="course-table" style="margin-top:12px">
            <thead>
              <tr>
                <th v-for="column in assessmentPlatform.personalReport.recommendations.columns" :key="column">{{ column }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in assessmentPlatform.personalReport.recommendations.rows" :key="`${row.skill}-${row.knowledge}-${row.course}`">
                <td>{{ row.skill }}</td>
                <td>{{ row.knowledge }}</td>
                <td>
                  <span class="course-thumb" :class="{ soft: row.thumb === 'soft' }"></span>
                  <span :class="{ 'course-link': row.link }">{{ row.course }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- 新增模块 3：团队全景能力报告 -->
    <div class="platform-show platform-compact platform-tab-panel desc-right">
      <div class="report-visual">
        <div class="report-card">
          <h4 class="report-title">{{ assessmentPlatform.teamReport.levelDistribution.title }}</h4>
          <div class="bar-chart">
            <div
              v-for="row in assessmentPlatform.teamReport.levelDistribution.rows"
              :key="row.label"
              class="bar-line"
            >
              <span>{{ row.label }}</span>
              <div class="bar-bg">
                <div v-if="row.percent" class="bar-fill" :style="{ width: `${row.percent}%` }">{{ row.text }}</div>
              </div>
              <strong>{{ row.count }}</strong>
            </div>
          </div>
        </div>
        <div class="report-card skill-quadrant-panel">
          <h4 class="report-title">{{ assessmentPlatform.teamReport.skillAdvice.title }}</h4>
          <div class="quadrant">
            <span
              v-for="label in assessmentPlatform.teamReport.skillAdvice.labels"
              :key="label.text"
              class="quad-label"
              :style="label.style"
            >{{ label.text }}</span>
            <span style="position:absolute;left:50%;top:-2px;transform:translateX(-50%);font-size:11px;color:#a0a7b3">总体水平</span>
            <span style="position:absolute;right:-18px;top:50%;transform:translateY(-50%);font-size:13px;color:#a0a7b3">相似度</span>
            <span
              v-for="dot in assessmentPlatform.teamReport.skillAdvice.dots"
              :key="dot.label"
              class="quad-dot"
              :style="dot.style"
            >{{ dot.label }}</span>
          </div>
        </div>
        <div class="report-card">
          <h4 class="report-title">{{ assessmentPlatform.teamReport.match.title }}</h4>
          <p class="report-note match-note">{{ assessmentPlatform.teamReport.match.note }}</p>
          <div class="donut-wrap">
            <div class="donut"></div>
            <div class="donut-labels">
              <template v-for="item in assessmentPlatform.teamReport.match.labels" :key="item.label">
                {{ item.label }}<br><strong :style="{ color: item.color }">{{ item.value }}</strong><br>
              </template>
            </div>
          </div>
        </div>
        <div class="report-card">
          <h4 class="report-title">{{ assessmentPlatform.teamReport.skillDistribution.title }}</h4>
          <p class="report-note">{{ assessmentPlatform.teamReport.skillDistribution.note }}</p>
          <div class="legend">
            <span v-for="item in assessmentPlatform.teamReport.skillDistribution.legend" :key="item.label">
              <i :style="{ background: item.color }"></i>{{ item.label }}
            </span>
          </div>
          <div class="stack-bar">
            <div
              v-for="row in assessmentPlatform.teamReport.skillDistribution.rows"
              :key="row.name"
              class="stack-row"
            >
              <strong>{{ row.name }}</strong>
              <div>
                <div class="stack">
                  <span
                    v-for="(width, index) in row.segments"
                    :key="index"
                    :style="{ width: `${width}%` }"
                  ></span>
                </div>
                <small>{{ row.text }}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="anti-cheat-wrapper">
        <h3 style="margin: 0;">{{ assessmentPlatform.teamReport.title }}</h3>
        <div class="anti-cheat-box" style="border:none; padding: 24px 0;">
          <ul class="anti-cheat-list" style="align-items: flex-start;">
            <li v-for="feature in assessmentPlatform.teamReport.features" :key="feature">{{ feature }}</li>
          </ul>
        </div>
        <a class="btn btn-primary js-trial-btn" href="#" data-type="consult" style="padding: 12px 40px;">立即咨询 <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>
      </div>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="#" class="btn btn-light js-trial-btn" data-type="trial" style="padding: 0 40px; height: 48px; font-size: 16px;">申请平台试用 <i class="fas fa-arrow-right" style="margin-left:8px;"></i></a>
    </div>
  </div>
</section>

<section class="section alt" id="cta" data-screen-label="07 CTA">
  <div class="cta-banner reveal">
    <div class="cta-deco"><span></span><span></span><span></span><span></span><span></span></div>
    <div class="container cta-banner-inner">
      <div class="cta-banner-copy">
        <h3>申请体验 AI 智能测评，精准盘点企业技术人才</h3>
        <p>免费获取企业专属测评方案，量化团队技能模型。</p>
      </div>
      <div class="actions">
        <a class="btn btn-white js-trial-btn" href="#" data-type="consult">立即咨询 <i class="fas fa-arrow-right"></i></a>
      </div>
      <img class="cta-banner-illust" src="/assets/bg/cta-banner.png" alt="">
    </div>
  </div>
</section>
</template>

<style>
.assessment-hero{
  min-height:500px;
  background:#f8fbfd url('/assets/hero/assessment-hero.png') center / cover no-repeat;
}
.assessment-hero::before{display:none}
body[data-page="assessment"]{
  width:100%;
  min-width:0;
  overflow-x:hidden;
}
body[data-page="assessment"] .container{
  max-width:1200px;
}
body[data-page="assessment"] .nav .container{
  max-width:1400px;
}
body[data-page="assessment"] .section{
  padding:56px 0;
}
section[data-screen-label="03 Roles"]{
  background:linear-gradient(180deg, rgba(251,251,253,0.92) 0%, rgba(245,248,252,0.88) 100%);
}
section[data-screen-label="03 Roles"]::before{
  background:url('/assets/bg/section-clients.jpg') center / 100% auto no-repeat!important;
  opacity:0.25!important;
}
section[data-screen-label="05 Platform"]{
  background:linear-gradient(180deg, rgba(251,251,253,0.92) 0%, rgba(245,248,252,0.88) 100%);
}
section[data-screen-label="05 Platform"]::before{
  background:url('/assets/bg/section-courses.jpg') center / cover no-repeat!important;
  opacity:0.45!important;
}
/* Section 2 — Tech advantages: hexagonal/staggered grid */
.tech-grid{
  display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px;
  padding-top:28px;
}
.tech-card{
  position:relative;background:#fff;border:1px solid rgba(20,32,56,0.06);border-radius:18px;
  min-height:168px;padding:34px 112px 26px 24px;
  text-align:left;transition:transform .35s cubic-bezier(0.16,1,0.3,1), box-shadow .35s,border-color .35s;overflow:visible;
}
.tech-card::before{
  content:'';position:absolute;inset:0;border-radius:inherit;
  background:
    radial-gradient(circle at 88% 0%, rgba(255,20,69,0.08), transparent 48%),
    linear-gradient(180deg,#fff 0%,#fbfcff 100%);
  pointer-events:none;z-index:0;
}
.tech-card::after{
  content:attr(data-num);position:absolute;right:18px;bottom:8px;font-family:Inter,sans-serif;
  font-weight:800;font-size:54px;color:rgba(230,33,42,0.06);line-height:1;letter-spacing:-0.04em;pointer-events:none;
  transition:color .3s, transform .35s ease;
}
.tech-card:hover{transform:translateY(-8px);box-shadow:none;border-color:rgba(230,33,42,0.10)}
.tech-card:hover::after{color:rgba(230,33,42,0.12);transform:scale(1.1)}
.tech-card .ic{
  position:absolute;right:14px;top:-18px;z-index:2;
  width:96px;height:96px;border-radius:0;background:transparent;color:inherit;
  display:grid;place-items:center;margin:0;
  transition:transform .55s cubic-bezier(0.34,1.56,0.64,1);
}
.tech-card .ic img{
  width:92px;height:92px;object-fit:contain;display:block;
  transition:filter .35s ease;
}
.tech-card:hover .ic{transform:translateY(-5px) rotate(-4deg) scale(1.06)}
.tech-card h4{margin:0;font-size:19px;font-weight:800;color:var(--ink-2);position:relative;z-index:1}
.tech-card p{margin:10px 0 0;font-size:14px;line-height:1.75;color:var(--muted-2);position:relative;z-index:1}

/* Section 3 — Role coverage: chips + center label */
.roles-cluster{
  position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;
}
.role-chip{
  --rc:var(--red-deep);
  --rc-soft:var(--red-soft);
  --rc-tint:rgba(255,20,69,0.08);
  position:relative;
  background:rgba(255,255,255,0.55);
  border:1px solid rgba(255,255,255,1);
  border-radius:20px;
  padding:38px 28px 34px;text-align:center;
  overflow:hidden;isolation:isolate;cursor:default;
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  box-shadow:inset 0 1px 0 rgba(255,255,255,0.95);
  transition:transform .45s cubic-bezier(0.16,1,0.3,1),
             box-shadow .45s ease,
             border-color .45s ease,
             background .45s ease;
}
.role-chip::before{
  content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;
  background:linear-gradient(135deg,rgba(255,255,255,0.62),rgba(255,255,255,0.18));
}
.role-chip:hover{
  transform:translateY(-8px);
  background:rgba(255,255,255,0.78);
  border-color:rgba(255,255,255,0.98);
  box-shadow:inset 0 1px 0 rgba(255,255,255,0.98);
}
/* Icon disk with rotating dashed halo on hover */
.role-chip .ic{
  position:relative;
  width:82px;height:82px;border-radius:50%;
  margin:0 auto 18px;
  display:grid;place-items:center;
  background:var(--rc-tint);color:var(--rc);
  font-size:28px;
  transition:transform .45s cubic-bezier(0.34,1.56,0.64,1),
             background .35s ease;
}
.role-chip .ic::before{
  content:'';position:absolute;inset:-7px;border-radius:50%;
  border:2px dashed #d9dde6;opacity:0;
  animation:role-spin 8s linear infinite paused;
  transition:opacity .35s ease;
}
@keyframes role-spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
.role-chip:hover .ic{transform:scale(1.08) rotate(-6deg)}
.role-chip:hover .ic::before{opacity:0.45;animation-play-state:running}
.role-chip .ic img{width:78px;height:78px;object-fit:contain;display:block}
/* Title with growing underline */
.role-chip h5{
  position:relative;margin:0 0 18px;
  font-size:22px;font-weight:800;color:var(--ink-2);letter-spacing:0.02em;
  transition:color .35s ease, transform .35s cubic-bezier(0.34,1.56,0.64,1);display:inline-block;
  transform-origin:center bottom;
}
.role-chip h5::after{
  content:'';position:absolute;left:50%;bottom:-3px;transform:translateX(-50%);
  width:0;height:2px;border-radius:999px;
  background:linear-gradient(90deg, var(--rc), var(--rc-soft));
  transition:width .45s ease;
}
.role-chip:hover h5{color:var(--rc);transform:translateY(-6px) scale(1.08)}
.role-chip:hover h5::after{width:28px}
/* Role tag chips */
.role-chip .role-tags{
  display:flex;flex-wrap:wrap;justify-content:center;gap:6px;
  margin-top:18px;
}
.role-chip .role-tags span{
  display:inline-flex;align-items:center;
  padding:6px 12px;border-radius:999px;
  background:#f5f6fa;color:var(--muted-2);
  font-size:13px;font-weight:600;
  transition:background .35s ease, color .35s ease;
}
.role-chip:hover .role-tags span{
  background:#f5f6fa;color:var(--muted-2);
  animation:role-tag-pop .55s ease both;
}
.role-chip:hover .role-tags span:nth-child(1){animation-delay:0.05s}
.role-chip:hover .role-tags span:nth-child(2){animation-delay:0.12s}
.role-chip:hover .role-tags span:nth-child(3){animation-delay:0.19s}
.role-chip:hover .role-tags span:nth-child(4){animation-delay:0.26s}
.role-chip:hover .role-tags span:nth-child(5){animation-delay:0.33s}
@keyframes role-tag-pop{
  0%{transform:translateY(0) scale(1)}
  45%{transform:translateY(-5px) scale(1.04)}
  100%{transform:translateY(0) scale(1)}
}

/* Section 4 — Scenes: tabbed accordion */
.scene-list{
  background:#fff;border:1px solid var(--line);border-radius:20px;overflow:hidden;
}
.scene-item{
  display:grid;grid-template-columns:64px 1fr auto;gap:24px;align-items:center;
  padding:24px 28px;cursor:pointer;
  border-bottom:1px solid var(--line);
  transition:background .3s ease;
}
.scene-item:last-child{border-bottom:0}
.scene-item:hover{background:#FBFBFD}
.scene-item.open{background:linear-gradient(90deg,#FFF6F8,#fff)}
.scene-item .num{
  width:48px;height:48px;border-radius:14px;background:var(--red-light);color:var(--red-deep);
  display:grid;place-items:center;font-size:18px;font-weight:800;
  transition:background .3s, color .3s, transform .3s;
}
.scene-item.open .num{background:linear-gradient(135deg,var(--red),var(--red-soft));color:#fff;transform:scale(1.08)}
.scene-item h4{margin:0;font-size:18px;font-weight:700;color:var(--ink-2)}
.scene-item .meta{margin-top:6px;font-size:13px;color:var(--muted-2)}
.scene-item .chev{
  width:32px;height:32px;border-radius:999px;background:var(--bg-soft);color:var(--ink-2);
  display:grid;place-items:center;font-size:12px;transition:transform .3s, background .3s, color .3s;
}
.scene-item.open .chev{background:var(--red);color:#fff;transform:rotate(45deg)}
.scene-detail{
  display:grid;grid-template-columns:1fr 1fr;gap:24px;
  padding:0 28px;
  max-height:0;overflow:hidden;
  transition:max-height .45s ease, padding .35s ease;
}
.scene-item.open + .scene-detail{max-height:240px;padding:16px 28px 28px}
.scene-detail p{margin:0 0 12px;font-size:14px;line-height:1.8;color:var(--muted-2);grid-column:span 2}
.scene-detail ul{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px}
.scene-detail ul li{font-size:13px;color:var(--ink-2);display:flex;align-items:center;gap:8px}
.scene-detail ul li i{color:var(--red);font-size:12px}

/* Section 5 — Platform showcase */
.platform-show{
  display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;
  background:#fff;border:1px solid var(--line);border-radius:24px;padding:48px;
  box-shadow:0 14px 40px rgba(20,32,56,0.06);
}
.platform-show h3{font-size:24px;font-weight:800;margin:0 0 14px;color:var(--ink-2)}
.platform-show p{margin:0 0 16px;font-size:15px;line-height:1.8;color:var(--muted-2)}
.platform-show ul{list-style:none;padding:0;margin:0 0 22px;display:grid;gap:10px;grid-template-columns:1fr 1fr}
.platform-show ul li{font-size:14px;color:var(--ink-2);display:flex;align-items:center;gap:8px}
.platform-show ul li i{color:var(--red)}
.anti-cheat-wrapper{display:flex;flex-direction:column;align-items:center;text-align:center;padding:10px 0}
.anti-cheat-box{border:none;padding:24px 0;margin:16px 0 24px;display:inline-block;background:transparent}
.anti-cheat-list{list-style:none!important;padding:0!important;margin:0!important;display:flex!important;flex-direction:column!important;gap:24px!important}
.anti-cheat-list li{font-size:16px!important;color:var(--ink-2)!important;display:flex!important;align-items:center!important;gap:14px!important;justify-content:flex-start!important}
.anti-cheat-list li::before{content:'';display:block;width:6px;height:6px;background-color:#A0A0A0;border-radius:50%}
.platform-mock{
  position:relative;border-radius:18px;overflow:hidden;
  background:linear-gradient(135deg,#FFF6F8,#F5F8FE);
  padding:18px;
}
.mock-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px}
.mock-card{
  position:relative;background:#fff;border-radius:14px;padding:16px 16px 15px;overflow:hidden;
  min-height:118px;display:flex;flex-direction:column;
  opacity:0;transform:translateY(16px);
  box-shadow:0 1px 3px rgba(20,32,56,0.05);
  transition:opacity .55s ease, transform .45s cubic-bezier(0.16,1,0.3,1), box-shadow .35s ease;
}
.platform-show.in .mock-card{opacity:1;transform:translateY(0)}
.platform-show.in .mock-row:nth-child(1) .mock-card:nth-child(1){transition-delay:.08s}
.platform-show.in .mock-row:nth-child(1) .mock-card:nth-child(2){transition-delay:.16s}
.platform-show.in .mock-row:nth-child(2) .mock-card:nth-child(1){transition-delay:.24s}
.platform-show.in .mock-row:nth-child(2) .mock-card:nth-child(2){transition-delay:.32s}
/* accent strip grows on hover */
.mock-card::before{
  content:'';position:absolute;left:0;top:0;height:100%;width:3px;
  background:linear-gradient(180deg,var(--red),var(--red-soft));
  transform:scaleY(0);transform-origin:top;
  transition:transform .4s cubic-bezier(0.16,1,0.3,1);
}
/* soft corner glow */
.mock-card::after{
  content:'';position:absolute;right:-30px;top:-30px;width:90px;height:90px;border-radius:50%;
  background:radial-gradient(circle, rgba(255,20,69,0.10), transparent 70%);
  opacity:0;transition:opacity .4s ease;pointer-events:none;
}
.mock-card:hover{
  transform:translateY(-5px);transition-delay:0s;
  box-shadow:0 16px 34px rgba(20,32,56,0.12);
}
.mock-card:hover::before{transform:scaleY(1)}
.mock-card:hover::after{opacity:1}
.mc-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.mock-card .l{font-size:12px;color:var(--muted-2);font-weight:600;letter-spacing:.02em}
.mc-ic{
  flex:none;width:30px;height:30px;border-radius:9px;display:grid;place-items:center;
  font-size:14px;color:var(--red);background:rgba(255,20,69,0.08);
  transition:transform .35s cubic-bezier(0.34,1.56,0.64,1), background .3s ease, color .3s ease;
}
.mock-card:hover .mc-ic{transform:rotate(-6deg) scale(1.08);
  background:linear-gradient(160deg,var(--red),var(--red-soft));color:#fff}
.mock-card .v{font-size:26px;font-weight:800;color:var(--red-deep);margin-top:10px;
  display:flex;align-items:baseline;gap:8px;transform-origin:left;
  transition:transform .35s cubic-bezier(0.34,1.56,0.64,1)}
.mock-card:hover .v{transform:scale(1.04)}
.mock-card .v .delta{font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;line-height:1.4}
.mock-card .v .delta.up{color:#1B9E5A;background:rgba(27,158,90,0.12)}
.mock-card .v .delta.up::before{content:'\2191';margin-right:2px;font-weight:800}
.mock-card .v .delta.down{color:#1B9E5A;background:rgba(27,158,90,0.12)}
.mock-card .v .delta.down::before{content:'\2193';margin-right:2px;font-weight:800}
.mc-foot{margin-top:auto;padding-top:10px;font-size:11px;color:var(--muted-2);letter-spacing:.01em}
.mock-bar{height:8px;border-radius:999px;background:#FFE3E9;margin-top:auto;overflow:hidden}
.mock-bar > div{height:100%;background:linear-gradient(90deg,var(--red),var(--red-soft));border-radius:999px;
  animation:bar-grow 2.2s ease-out forwards;transform-origin:left;transform:scaleX(0)}
@keyframes bar-grow{to{transform:scaleX(1)}}
.platform-stats{
  padding:14px;
  display:grid;grid-template-columns:repeat(2,minmax(0,1fr));
  column-gap:10px;row-gap:10px;
}
.platform-stats .mock-row{display:contents}
.platform-stats .mock-card{
  min-height:78px;padding:12px 13px;
  display:grid;grid-template-columns:1fr auto;grid-template-rows:auto auto;
  align-items:center;row-gap:6px;
}
.platform-stats .mock-row .mock-card:nth-child(2){margin-top:16px}
.platform-stats .mc-top{display:contents}
.platform-stats .mc-ic{
  grid-column:2;grid-row:1 / span 2;
  width:28px;height:28px;border-radius:8px;font-size:12px;
}
.platform-stats .mock-card .l{grid-column:1;grid-row:1;font-size:11px}
.platform-stats .mock-card .v{
  grid-column:1;grid-row:2;
  font-size:24px;margin-top:0;gap:6px;line-height:1.1;
}
.platform-stats .mock-card .v .delta{padding:1px 7px}
.platform-stats .mc-foot{
  grid-column:1 / -1;margin-top:0;padding-top:0;
  font-size:10px;line-height:1.4;
}
.platform-stats .mock-bar{
  grid-column:1 / -1;margin-top:0;
}
.platform-stats .mock-chart{
  grid-column:1 / -1;margin-top:6px;
}
.platform-compact{
  padding:32px;gap:28px;align-items:center;
}
.platform-compact .platform-mock{
  padding:18px!important;gap:10px!important;
}
.platform-compact .mock-row{
  gap:10px;margin-bottom:10px;
}
.platform-compact .mock-card{
  min-height:64px;padding:12px 14px;
}
.platform-compact .mock-card .l{
  font-size:12px;line-height:1.35;
}
.platform-compact .mock-card .v{
  margin-top:4px;line-height:1.35;
}
.platform-compact .mock-bar{
  margin-top:6px!important;
}
.platform-compact .mock-chart{
  min-height:104px!important;height:120px;
  padding:12px;
}
.platform-compact .anti-cheat-wrapper{
  padding:0;
}
.platform-compact .anti-cheat-wrapper h3{
  margin:0!important;font-size:22px;
}
.platform-compact .anti-cheat-box{
  padding:16px 0!important;margin:10px 0 18px!important;
}
.platform-compact .anti-cheat-list{
  gap:14px!important;
}
.platform-compact .anti-cheat-list li{
  font-size:15px!important;
}
.platform-compact .btn{
  padding:10px 32px!important;
}
.platform-tabs-shell{
  display:block;background:rgba(255,255,255,0.55);border-radius:8px;
  padding:20px;border:1px solid rgba(255,255,255,1);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  box-shadow:inset 0 1px 0 rgba(255,255,255,0.95);
  overflow:hidden;
  max-width:100%;
}
.platform-tab-nav{
  counter-reset:platform-tab;
  display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;
  padding:0;margin-bottom:16px;
}
.platform-tab-btn{
  counter-increment:platform-tab;
  min-height:62px;padding:12px 14px;border-radius:8px;
  background:linear-gradient(180deg,#fff 0%,#FBFCFE 100%);
  border:1px solid rgba(20,32,56,0.06);
  color:var(--ink-2);
  font-size:14px;font-weight:800;text-align:left;
  display:flex;align-items:center;gap:10px;
  transition:background .25s ease,color .25s ease,transform .25s ease,border-color .25s ease;
}
.platform-tab-btn::before{
  content:'0' counter(platform-tab);
  flex:none;width:28px;height:28px;border-radius:8px;
  display:grid;place-items:center;
  background:var(--red-50);color:var(--red-deep);
  font:800 12px/1 Inter,sans-serif;
}
.platform-tab-btn:hover{
  transform:translateY(-4px);
  background:#fff;
  border-color:rgba(255,20,69,0.18);
}
.platform-tab-btn.active{
  background:linear-gradient(135deg,#FC2412 0%,#FF1445 100%);color:#fff;
  border-color:transparent;
}
.platform-tab-btn.active::before{
  background:rgba(255,255,255,0.22);color:#fff;
}
.platform-panels{
  min-width:0;
  display:flex;
  flex-direction:column;
  gap:18px;
}
.platform-tabs-shell .platform-show{
  position:relative;
  display:grid;grid-template-columns:minmax(0,.56fr) minmax(0,1.44fr);
  gap:18px;align-items:center;
  background:transparent;border:0;border-radius:0;padding:0;box-shadow:none;
  min-width:0;
}
.platform-tabs-shell .platform-show.active{animation:platform-panel-in .34s ease both}
.platform-tabs-shell .platform-show + .platform-show{
  margin-top:14px;
  padding-top:34px;
  border-top:0;
}
@keyframes platform-panel-in{
  from{opacity:0;transform:translateY(10px)}
  to{opacity:1;transform:translateY(0)}
}
.platform-tabs-shell .platform-show .anti-cheat-wrapper{
  order:1;
  justify-self:center;
  width:max-content;
  max-width:100%;
  align-items:flex-start;
  text-align:left;
}
.platform-tabs-shell .platform-show .report-visual{order:2;width:100%}
.platform-tabs-shell .anti-cheat-wrapper,
.platform-tabs-shell .report-visual,
.platform-tabs-shell .report-card,
.platform-tabs-shell .model-grid,
.platform-tabs-shell .model-library,
.platform-tabs-shell .model-analysis,
.platform-tabs-shell .skill-stack{
  min-width:0;
}
.platform-tabs-shell .anti-cheat-list{align-items:flex-start!important}
.platform-tabs-shell .anti-cheat-box{margin:10px 0 14px!important;padding:8px 0!important}
.platform-tabs-shell .anti-cheat-wrapper{padding-left:0}
.platform-tabs-shell .platform-show.desc-right .report-visual{
  order:1;
  grid-column:1;
}
.platform-tabs-shell .platform-show.desc-right .anti-cheat-wrapper{
  order:2;
  grid-column:2;
  padding-left:0;
  padding-right:44px;
}
/* When swapping sides, also swap column widths:
   wide content on left, narrow description on right. */
.platform-tabs-shell .platform-show.desc-right{
  grid-template-columns:minmax(0,1.44fr) minmax(0,.56fr);
}
.platform-tabs-shell .btn{align-self:flex-start}
.platform-tabs-shell .btn-primary{
  height:46px!important;padding:0 24px!important;border-radius:999px;
  background:linear-gradient(135deg,#FC2412 0%,#FF1445 100%);
  box-shadow:0 4px 12px rgba(252,36,18,0.22);
}
.platform-tabs-shell .btn-primary:hover{box-shadow:0 8px 18px rgba(252,36,18,0.28)}
.report-visual{
  display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;
  background:linear-gradient(135deg,#FFF8FA,#FBFBFD);
  border-radius:8px;
  padding:12px;
  color:var(--ink-2);
  transform:none;
  zoom:.9;
  margin:0 0 -3%;
}
.report-card{
  background:rgba(255,255,255,0.92);
  border:1px solid rgba(233,237,245,0.9);
  border-radius:8px;
  padding:22px;
  overflow:hidden;
}
.report-card + .report-card{margin-top:0}
.report-title{
  display:flex;align-items:center;gap:8px;
  margin:0 0 18px;font-size:15px;font-weight:800;color:var(--ink);
}
.report-title::before{content:'';width:3px;height:18px;border-radius:999px;background:var(--red)}
.report-note{margin:0 0 10px;font-size:11px;line-height:1.55;color:var(--muted-2)}
.report-note::before{content:'• ';color:var(--red-soft);font-weight:800}
.match-note{font-size:10px;line-height:1.35}
.visual-pill{
  display:inline-flex;align-items:center;gap:6px;
  padding:6px 12px;border-radius:999px;background:var(--red-50);color:var(--red-deep);
  font-weight:800;font-size:13px;
}
.detect-list{display:grid;gap:6px}
.detect-item{
  display:grid;grid-template-columns:24px minmax(0,1fr) 52px;gap:10px;align-items:center;
  padding:16px;border:1px solid #eef1f6;border-radius:8px;background:#fff;
}
.detect-item i{color:#a8b0bd}
.detect-item strong{display:block;font-size:12px;color:var(--ink-2)}
.detect-item span{display:block;margin-top:3px;font-size:10px;color:#9aa3b2;line-height:1.45}
.detect-item button,.visual-action-btn{
  height:28px;border-radius:8px;
  background:#f3f5f9;
  border:1px solid #dfe5ee;
  color:#6b7280;
  font-size:11px;
  font-weight:700;
  box-shadow:none;
  cursor:default;
}
.visual-action-btn{
  display:inline-flex;align-items:center;justify-content:center;
  padding:0 16px;height:34px;font-size:12px;
}
.rule-tip{margin-top:8px;padding:9px;border-radius:8px;background:#FFF4F6;font-size:10px;line-height:1.45;color:#8A3A45}
.camera-panel{text-align:center;padding:22px;display:flex;flex-direction:column;align-items:center;}
.camera-panel .camera-box{margin-top:auto}
.camera-panel .panel-bottom-action{margin-bottom:auto}
.camera-panel h4{margin:0 0 10px}
.camera-panel .report-title{align-self:flex-start;margin:0 0 18px}
.camera-box{
  width:260px;max-width:100%;height:156px;
  border-radius:8px;
  margin:0 auto 10px;
  position:relative;overflow:hidden;
  background:transparent;
  border:1px solid #e4eaf2;
}
.camera-box img{
  width:100%;height:100%;object-fit:contain;object-position:center top;display:block;
  background:transparent;
  transform:scale(1.38);
  transform-origin:center top;
}
.camera-box::after{
  content:'';position:absolute;inset:0;pointer-events:none;
}
.camera-select{display:inline-flex;gap:10px;align-items:center;font-size:12px;color:#4b5563;margin-bottom:10px}
.panel-bottom-action{margin-top:12px;text-align:center}
.select-box{padding:8px 12px;border:1px solid #dce2ec;border-radius:6px;color:#6b7280;background:#fff}
.screen-alert{padding:22px;display:flex;flex-direction:column}
.screen-alert p{margin-top:auto}
.screen-alert .panel-bottom-action{margin-bottom:auto}
.screen-alert h4{margin:0 0 12px;font-size:18px;color:#394356}
.screen-alert h4::before{content:'!';display:inline-grid;place-items:center;width:22px;height:22px;margin-right:10px;border-radius:50%;background:var(--red);color:#fff;font-size:14px}
.screen-alert h4.report-title{font-size:15px;color:var(--ink);font-weight:800}
.screen-alert h4.report-title::before{
  content:'';display:block;place-items:unset;
  width:3px;height:18px;margin-right:0;border-radius:999px;
  background:var(--red);color:unset;font-size:unset;
}
.camera-panel h4.report-title{
  font-size:15px;color:var(--ink);font-weight:800;
}
.screen-alert p{margin:auto 0 0;font-size:13px;line-height:1.7;color:#394356}
.screen-alert em{font-style:normal;color:var(--red);font-size:18px;font-weight:800}
.env-check-panel,
.screen-record-panel{
  display:flex;
  flex-direction:column;
}
.env-check-panel .detect-list{
  margin-top:auto;
}
.env-check-panel > div:last-child{
  margin-bottom:auto;
}
.screen-record-panel .report-note{
  margin-top:auto;
}
.screen-record-panel > div:last-child{
  margin-bottom:auto;
}
.skill-level-panel,
.skill-quadrant-panel{
  display:flex;
  flex-direction:column;
}
.skill-level-panel .report-note{
  margin-top:auto;
}
.skill-level-panel .skill-stack{
  margin-bottom:auto;
}
.skill-quadrant-panel .quadrant{
  margin-top:auto!important;
  margin-bottom:auto;
}
.model-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:center}
.radar-wrap{text-align:center}
.radar-label{display:inline-block;padding:6px 14px;background:#f5f5f5;font-weight:800;color:#333;margin-bottom:8px}
.radar-svg{width:150px;height:124px;max-width:100%;margin:auto}
.skill-stack{display:grid;gap:8px}
.skill-track{display:grid;grid-template-columns:86px 1fr 42px;gap:8px;align-items:center}
.skill-name{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:var(--red-deep)}
.skill-name::before{content:'';width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,var(--red),var(--red-soft))}
.skill-line{height:3px;background:var(--red-soft);position:relative}
.skill-line::after{content:'';position:absolute;left:38%;top:-4px;border-left:5px solid transparent;border-right:5px solid transparent;border-top:8px solid var(--red-deep)}
.skill-level{padding:5px 9px;background:#f0f1f5;border-radius:5px;font-size:12px;color:#6b7280}
.model-library{
  display:grid;gap:8px;
  padding:22px;
}
.model-library .report-title{
  margin-bottom:6px;
}
.model-library .model-list{
  display:grid;grid-template-columns:1fr;gap:8px;
}
.model-card{
  position:relative;padding:13px 20px;border-radius:8px;
  background:#fff;border:1px solid rgba(233,237,245,0.95);
  min-height:64px;overflow:hidden;
}
.model-card::after{
  content:'';position:absolute;right:-6px;bottom:-9px;width:24px;height:24px;
  background:linear-gradient(135deg,rgba(255,20,69,0.028),rgba(20,32,56,0.016));
  transform:rotate(45deg);
}
.model-card strong{position:relative;z-index:1;display:block;font-size:13px;color:var(--ink-2);line-height:1.4}
.model-card .meta{position:relative;z-index:1;display:flex;gap:14px;margin-top:8px;font-size:11px;color:#9aa3b2}
.model-card .meta b{font-size:16px;color:var(--ink-2);margin-right:4px}
.model-analysis{display:grid;grid-template-columns:.9fr 1.1fr;gap:12px}
.model-analysis .report-card{margin:0}
.model-analysis .radar-wrap{text-align:left}
.model-analysis .radar-label{margin-left:18px}
.model-analysis .radar-svg{width:170px;height:132px}
.model-analysis .skill-stack{gap:18px}
.advice-row{display:flex;align-items:center;gap:10px;margin-bottom:12px;font-size:12px}
.advice-row strong{color:#394356}.advice-row span{padding:5px 12px;border-radius:5px;background:#f4f4f4;color:#555;font-weight:700}
.matrix-box{height:104px;background:linear-gradient(180deg,#FFF8FA,#fff);border-top:2px solid rgba(255,20,69,0.16);position:relative;padding:14px}
.matrix-box::before{content:'';position:absolute;left:10%;right:6%;top:50%;border-top:1px dashed #d8dde6}
.matrix-tag{position:absolute;padding:7px 13px;border-radius:5px;font-size:12px;font-weight:700}
.matrix-tag.primary{background:#FFF1F4;color:var(--red-deep)}.matrix-tag.muted{background:#F4F5F7;color:#6b7280}
.course-table{width:100%;border-collapse:collapse;font-size:11px}
.course-table th{background:#f7f8fa;color:#9aa3b2;text-align:left;padding:6px}
.course-table td{border:1px solid #edf0f5;padding:6px;color:#333}
.course-thumb{display:inline-block;width:48px;height:28px;border-radius:2px;margin-right:8px;vertical-align:middle;background:var(--red)}
.course-thumb.soft{background:var(--red-soft)}
.course-link{color:var(--red-deep)}
.bar-chart{display:grid;gap:12px;padding:8px 4px}
.bar-line{display:grid;grid-template-columns:62px 1fr 36px;gap:8px;align-items:center;font-size:12px;color:#555}
.bar-bg{height:20px;background:#f5f7fb;position:relative}
.bar-fill{height:100%;background:var(--red-soft);color:#fff;font-size:11px;text-align:right;padding-right:5px;line-height:20px}
.quadrant{position:relative;height:150px;background:linear-gradient(90deg,#FFF3F6 0 50%,#F8F9FB 50% 100%);border-radius:4px;overflow:hidden}
.quadrant::before{content:'';position:absolute;left:0;right:0;top:50%;border-top:1px solid #e2e5ec}
.quadrant::after{content:'';position:absolute;top:0;bottom:0;left:50%;border-left:1px solid #e2e5ec}
.quad-label{position:absolute;font-size:11px;color:#a0a7b3}.quad-dot{position:absolute;width:20px;height:20px;border-radius:50%;background:var(--red);color:#fff;font-size:11px;display:grid;place-items:center}
.donut-wrap{display:flex;align-items:center;justify-content:center;gap:16px}
.donut{
  width:130px;height:130px;border-radius:50%;
  background:conic-gradient(var(--red) 0 50%, #F3A1AF 50% 100%);
  position:relative;
}
.donut::after{content:'';position:absolute;inset:36px;border-radius:50%;background:#fff}
.donut-labels{font-size:12px;line-height:1.8;color:#555}
.stack-bar{display:grid;gap:10px}
.stack-row{display:grid;grid-template-columns:120px 1fr;gap:10px;align-items:center;font-size:12px;color:#44546f}
.stack{height:14px;display:flex;border-radius:999px;overflow:hidden;background:#f1f5f9}
.stack span:nth-child(1){background:#F3F4F6}.stack span:nth-child(2){background:#FFE4E9}.stack span:nth-child(3){background:#FFC4D0}.stack span:nth-child(4){background:#FF8EA3}.stack span:nth-child(5){background:#FF5170}.stack span:nth-child(6){background:var(--red-deep)}
.legend{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin-bottom:10px;font-size:11px;color:#6b7280}
.legend i{width:10px;height:10px;display:inline-block;margin-right:4px}
.mock-chart{background:#fff;border-radius:12px;padding:16px;border:1px solid rgba(0,0,0,0.04);height:160px;position:relative}
.mock-chart svg{width:100%;height:100%}
.mock-chart path{stroke-dasharray:1000;stroke-dashoffset:1000;animation:draw 2.5s ease-out forwards}
@keyframes draw{to{stroke-dashoffset:0}}

/* Section 6 — Cases (light feature row) */
.case-dark{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.case-d{
  position:relative;border-radius:20px;padding:30px 28px;overflow:hidden;
  background:linear-gradient(180deg,#ffffff 0%,#fbfcff 100%);
  border:1px solid rgba(20,32,56,0.06);
  box-shadow:0 12px 30px rgba(20,32,56,0.05);
  transition:transform .4s cubic-bezier(0.16,1,0.3,1), box-shadow .4s ease, border-color .4s ease;
  cursor:pointer;isolation:isolate;
}
.case-d::before{
  content:'';position:absolute;left:0;top:0;width:100%;height:4px;
  background:linear-gradient(90deg, var(--red-deep), var(--red-soft));
  transform-origin:left center;transform:scaleX(0);
  transition:transform .45s cubic-bezier(0.16,1,0.3,1);
}
.case-d::after{
  content:'';position:absolute;right:-50px;top:-50px;width:160px;height:160px;border-radius:50%;
  background:radial-gradient(circle, rgba(255,20,69,0.10), transparent 70%);
  pointer-events:none;
}
.case-d:hover{
  transform:translateY(-6px);
  border-color:rgba(255,20,69,0.18);
  box-shadow:0 24px 50px rgba(20,32,56,0.09);
}
.case-d:hover::before{transform:scaleX(1)}
.case-d .ic{
  width:52px;height:52px;border-radius:14px;
  background:rgba(255,20,69,0.08);color:var(--red-deep);
  display:grid;place-items:center;font-size:22px;margin-bottom:18px;
  transition:background .3s ease, color .3s ease, transform .35s ease;
}
.case-d:hover .ic{
  background:linear-gradient(135deg, var(--red-deep), var(--red-soft));color:#fff;
  transform:scale(1.05) rotate(-4deg);
}
.case-d h4{margin:0;font-size:18px;font-weight:800;color:var(--ink-2);position:relative;z-index:1;letter-spacing:0.01em}
.case-d p{margin:10px 0 0;font-size:13px;line-height:1.75;color:var(--muted-2);position:relative;z-index:1}

/* Bottom CTA banner — same style as AI talent page */
#cta{padding:140px 0 0;overflow:visible;background:transparent}
.cta-banner{position:relative;color:#fff;background:linear-gradient(120deg,#FC2412 0%,#FF1445 55%,#E31136 100%);overflow:visible}
.cta-banner::before{
  content:"";position:absolute;inset:0;z-index:0;pointer-events:none;
  background:
    radial-gradient(620px 420px at 88% 120%, rgba(255,255,255,0.30), rgba(255,255,255,0) 60%),
    radial-gradient(520px 380px at 12% -30%, rgba(255,255,255,0.22), rgba(255,255,255,0) 62%),
    radial-gradient(360px 360px at 60% 50%, rgba(255,80,90,0.30), rgba(255,80,90,0) 70%);
}
.cta-deco{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.cta-deco span{position:absolute;display:block}
.cta-deco span:nth-child(1){width:220px;height:220px;right:30%;top:-90px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.28)}
.cta-deco span:nth-child(2){width:130px;height:130px;left:8%;bottom:-60px;border-radius:50%;background:radial-gradient(circle at 35% 30%, rgba(255,255,255,0.32), rgba(255,255,255,0) 70%)}
.cta-deco span:nth-child(3){width:64px;height:64px;left:44%;top:22%;border:1.5px solid rgba(255,255,255,0.30);transform:rotate(28deg)}
.cta-deco span:nth-child(4){width:26px;height:26px;left:18%;top:30%;background:rgba(255,255,255,0.16);transform:rotate(45deg)}
.cta-deco span:nth-child(5){right:44%;bottom:20%;width:0;height:0;border-left:22px solid transparent;border-right:22px solid transparent;border-bottom:36px solid rgba(255,255,255,0.16);transform:rotate(-12deg)}
.cta-banner-inner{position:relative;z-index:1;display:flex;flex-direction:column;align-items:flex-start;gap:18px;padding:34px 24px;min-height:128px}
.cta-banner-copy h3{margin:0;font-size:30px;font-weight:700;line-height:1.3;color:#fff;letter-spacing:0.02em}
.cta-banner-copy p{margin:12px 0 0;font-size:15px;color:rgba(255,255,255,0.88)}
.cta-banner .actions{position:relative;z-index:3}
.cta-banner .btn-white{background:transparent;color:#fff;padding:13px 30px;font-size:16px;font-weight:700;border-radius:999px;letter-spacing:0.02em;border:1.5px solid rgba(255,255,255,0.9);box-shadow:none;transition:background .25s ease,color .25s ease,transform .25s ease,box-shadow .25s ease}
.cta-banner .btn-white i{margin-left:6px;transition:transform .25s ease}
.cta-banner .btn-white:hover{background:#fff;color:#E31136;border-color:#fff;box-shadow:0 10px 24px rgba(15,15,40,0.22);transform:translateY(-2px)}
.cta-banner .btn-white:hover i{transform:translateX(4px)}
.cta-banner-illust{position:absolute;right:3%;bottom:0;width:auto;height:320px;pointer-events:none;z-index:2;filter:drop-shadow(0 16px 30px rgba(20,32,56,0.22))}



</style>
