<script setup>
import { fillMarquee as runFillMarquee, initReveal } from '~/composables/useSiteEffects'

useHead({
  title: "AI 人才体系解决方案 — 51CTO 企业学院",
  bodyAttrs: {
    'data-page': "ai-talent",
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
    const planData = [
      {audience:'全员及各业务线骨干，希望利用 AI 工具提升日常工作效率的职场人。', objective:'掌握 AI 原子能力，并能将其组合应用到具体的岗位工作场景中。', benefit:'能够独立完成岗位场景中的复杂任务，实现个人与团队的效能飞跃。', image:'/assets/ai-talent/plan_img_1.png'},
      {audience:'软件开发工程师、全栈工程师、AI 开发工程师。', objective:'提升在企业真实场景中设计、开发与部署智能体解决方案的能力。', benefit:'理解 Agent、多 Agent 协作及 RAG 系统原理；完成从场景分析到系统实现的完整开发流程。', image:'/assets/ai-talent/plan_img_2.png'},
      {audience:'业务骨干、业务条线负责人、业务型产品经理。', objective:'标准化挖掘并孵化高价值的 AI 业务场景，设计并验证 AI 落地解决方案。', benefit:'快速锁定高价值、易落地的 AI 场景，将想法转化为包含人机协作的、技术可行的解决方案。', image:'/assets/ai-talent/plan_img_3.png'}
    ];
    function renderPlanContent(index){
      const data = planData[index];
      const content = document.getElementById('plan-content');
      const bg = document.getElementById('plan-bg-image');
      if(!content || !bg) return;
      
      // 使用更平滑的过渡动画
      content.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      bg.style.transition = 'opacity 0.4s ease';
      
      content.style.opacity = '0';
      content.style.transform = 'translateY(10px)';
      bg.style.opacity = '0';
      
      setTimeout(() => {
        content.innerHTML = `<div class="plan-block"><h5>课程受众</h5><p>${data.audience}</p></div><div class="plan-block"><h5>课程目标</h5><p>${data.objective}</p></div><div class="plan-block"><h5>课程收益</h5><p>${data.benefit}</p></div>`;
        bg.src = data.image;
        
        // 稍微延迟一下再显示，确保DOM更新完毕
        requestAnimationFrame(() => {
          content.style.opacity = '1';
          content.style.transform = 'translateY(0)';
          bg.style.opacity = '1';
        });
      }, 300);
    }
    document.addEventListener('DOMContentLoaded', () => {
      renderPlanContent(0);
      document.querySelectorAll('.plan-tab').forEach((tab, index) => {
        tab.addEventListener('click', () => {
          document.querySelectorAll('.plan-tab').forEach(item => item.classList.remove('active'));
          tab.classList.add('active');
          renderPlanContent(index);
        });
      });
    });
  } finally {
    document.addEventListener = originalDocumentAdd
    window.addEventListener = originalWindowAdd
  }
})
</script>

<template>
<section class="hero ai-hero" data-screen-label="01 Hero">
  <div class="hero-video-wrap" aria-hidden="true">
    <video class="hero-video" autoplay muted loop playsinline preload="auto" poster="/assets/hero/ai-talent-hero.png">
      <source src="/assets/video/ai-talent-hero.mp4" type="video/mp4">
    </video>
  </div>
  <div class="container">
    <div class="hero-copy reveal in">
      <h1>AI人才体系解决方案</h1>
      <p class="hero-sub">提升 AI 核心素养，推动人才转型。</p>
      <div class="hero-actions">
        <a class="btn btn-primary js-trial-btn" href="#" data-type="consult">获取专属培养方案 <i class="fas fa-arrow-right"></i></a>
        <a class="btn btn-ghost" href="#model">查看人才模型</a>
      </div>
    </div>
  </div>
  <div class="hero-tags" aria-hidden="true">
    <span class="tag-float t1"><i class="fas fa-brain"></i>AI 通识</span>
    <span class="tag-float t2"><i class="fas fa-code"></i>AI 研发</span>
    <span class="tag-float t3"><i class="fas fa-cube"></i>AI 应用</span>
    <span class="tag-float t4"><i class="fas fa-flag"></i>AI 领军</span>
  </div>
</section>

<!-- ─── 数智时代的 AI 人才模型 ─── -->
<section class="section" id="model" data-screen-label="02 Model">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>数智时代的企业AI人才蜂巢模型<span class="bar"></span></h2>
      <p>构建企业 AI 人才梯队，赋能数智化转型</p>
    </div>
    <div class="model-figure reveal delay-1">
      <img src="/assets/ai-talent/honeycomb-model.png" alt="AI 人才蜂巢模型">
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 10px;">
      <a href="#" class="btn btn-light js-trial-btn" data-type="consult" style="padding: 0 40px; height: 48px; font-size: 16px;">获取企业 AI 人才盘点方案 <i class="fas fa-arrow-right" style="margin-left:8px;"></i></a>
    </div>
  </div>
</section>

<!-- ─── AI 人才梯队体系化建设 ─── -->
<section class="section alt" data-screen-label="03 Pipeline">
  <div class="container">
    <div class="section-head reveal"><h2><span class="bar"></span>AI 人才梯队体系化建设<span class="bar"></span></h2><p>明确角色定位，精准匹配培养重点与岗位需求</p></div>
    <div class="talent-compare reveal delay-1">
      <div class="compare-head" aria-hidden="true"><span>人才分层</span><span>角色</span><span>角色定位</span><span>培养重点</span><span>对应岗位</span></div>
      <div class="compare-group">
        <div class="compare-layer"><span class="eyebrow">Layer 01</span><strong>AI 管理人才</strong><span class="mark"></span></div>
        <div class="compare-rows">
          <div class="compare-row"><div class="compare-role">AI 战略引领者</div><div class="compare-cell">制定 AI 战略、推动组织建设、规划转型路径、把控风险和合规。</div><div class="compare-cell focus">将 AI 技术认知转化为战略协同等能力，实现企业数智化转型的全局把控与持续创新。</div><div class="compare-cell jobs">公司高管、数智化转型负责人、技术主管、业务负责人等。</div></div>
        </div>
      </div>
      <div class="compare-group">
        <div class="compare-layer"><span class="eyebrow">Layer 02</span><strong>AI 技术支撑人才</strong><span class="mark"></span></div>
        <div class="compare-rows">
          <div class="compare-row"><div class="compare-role">AI 模型调优者</div><div class="compare-cell">具备 AI 大模型底层技术能力，专注大模型的训练、微调和优化。</div><div class="compare-cell focus">掌握 AI 大模型的预训练、推理等技能，对已有大模型进行调优训练，支撑业务需求。</div><div class="compare-cell jobs">算法工程师、AI 研发人员等。</div></div>
          <div class="compare-row"><div class="compare-role">AI 工程部署者</div><div class="compare-cell">负责 AI 平台与架构的搭建和运维，能够进行模型选型、评估。</div><div class="compare-cell focus">掌握 AI 大模型与自身所处行业的结合点，完成大模型落地实施。</div><div class="compare-cell jobs">基础应用工程师、后端开发工程师、IT 运维专家等。</div></div>
        </div>
      </div>
      <div class="compare-group">
        <div class="compare-layer"><span class="eyebrow">Layer 03</span><strong>AI 应用落地人才</strong><span class="mark"></span></div>
        <div class="compare-rows">
          <div class="compare-row"><div class="compare-role">AI 应用研发者</div><div class="compare-cell">掌握产品服务 AI 化能力，研发面向业务与客户的智能应用。</div><div class="compare-cell focus">在智能体应用研发和 AI 基础设施领域形成行业领先的技术落地能力。</div><div class="compare-cell jobs">前后端开发工程师、AI 科技专项人才等。</div></div>
          <div class="compare-row"><div class="compare-role">AI 价值转化者</div><div class="compare-cell">懂业务、懂 AI，推动 AI 在业务场景落地。</div><div class="compare-cell focus">提炼高价值场景的 AI 场景；掌握 AI 落地判断分析能力和实现方案设计能力。</div><div class="compare-cell jobs">AI 产品经理、负责 AI 场景落地的业务骨干等。</div></div>
        </div>
      </div>
      <div class="compare-group">
        <div class="compare-layer"><span class="eyebrow">Layer 04</span><strong>AI 岗位应用人才</strong><span class="mark"></span></div>
        <div class="compare-rows">
          <div class="compare-row"><div class="compare-role">AI 应用实践者</div><div class="compare-cell">熟练使用 AI 工具，掌握 AI 面向岗位的最佳实践。</div><div class="compare-cell focus">掌握岗位 AI 最佳应用实践；在日常工作中起到示范带动作用。</div><div class="compare-cell jobs">营销人员、HR、财务、运营等一线员工。</div></div>
        </div>
      </div>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="#" class="btn btn-light js-trial-btn" data-type="consult" style="padding: 0 40px; height: 48px; font-size: 16px;">定制企业专属梯队方案 <i class="fas fa-arrow-right" style="margin-left:8px;"></i></a>
    </div>
  </div>
</section>

<!-- ─── 培养方案 ─── -->
<section class="section" data-screen-label="04 Plan">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>培养方案<span class="bar"></span></h2>
      <p>结合真实业务场景，提供系统化解决方案</p>
    </div>
    <div class="plan-switch reveal delay-1">
      <div class="plan-tabs" role="tablist" aria-label="培养方案切换">
        <button class="plan-tab active" data-plan="0" type="button"><span>AI 应用实践者<br>培养方案</span></button>
        <button class="plan-tab" data-plan="1" type="button"><span>AI 应用研发者<br>培养方案</span></button>
        <button class="plan-tab" data-plan="2" type="button"><span>AI 价值转化者<br>培养方案</span></button>
      </div>
      <div class="plan-panel">
        <div class="plan-bg"><img id="plan-bg-image" src="/assets/ai-talent/plan_img_1.png" alt=""></div>
        <div class="plan-content" id="plan-content"></div>
      </div>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="#" class="btn btn-light js-trial-btn" data-type="material" style="padding: 0 40px; height: 48px; font-size: 16px;">获取详细培养计划书 <i class="fas fa-arrow-right" style="margin-left:8px;"></i></a>
    </div>
  </div>
</section>

<!-- ─── AI 人才培养方案课程 ─── -->
<section class="section alt" data-screen-label="05 Courses">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>AI 人才培养方案课程<span class="bar"></span></h2>
      <p>涵盖前沿 AI 技术，打造硬核实战能力</p>
    </div>
    <div class="talent-course-grid reveal delay-1">
      <div class="ai-course-card"><div class="pic"><img src="/assets/ai-talent/course_img_1.png" alt="建设 AI 时代敏捷型组织工作坊"><span class="badge">组织管理</span><div class="title-on-pic"><div class="kicker">组织建设 · 敏捷管理</div><h4>建设 AI 时代敏捷型组织工作坊</h4></div></div><div class="info"><div class="chips"><span>组织重塑</span><span>文化建设</span><span>人才升级</span></div><div class="audience"><i class="fas fa-user-tie"></i>面向：中基层管理者</div></div></div>
      <div class="ai-course-card"><div class="pic"><img src="/assets/ai-talent/course_img_2.png" alt="业务团队如何用 OpenClaw 打造部门级工作流"><span class="badge">业务赋能</span><div class="title-on-pic"><div class="kicker">业务流 · 效率提升</div><h4>业务团队如何用 OpenClaw 打造部门级工作流</h4></div></div><div class="info"><div class="chips"><span>流程搭建</span><span>工具应用</span><span>效能提升</span></div><div class="audience"><i class="fas fa-user-tie"></i>面向：销售、市场、运营、客服等</div></div></div>
      <div class="ai-course-card"><div class="pic"><img src="/assets/ai-talent/course_img_3.png" alt="OpenClaw 如何重塑传媒内容生产力"><span class="badge">行业应用</span><div class="title-on-pic"><div class="kicker">传媒 · 业务决策</div><h4>OpenClaw 如何重塑传媒内容生产力</h4></div></div><div class="info"><div class="chips"><span>内容生产</span><span>战略价值</span><span>业务决策</span></div><div class="audience"><i class="fas fa-user-tie"></i>面向：运营人员</div></div></div>
      <div class="ai-course-card"><div class="pic"><img src="/assets/ai-talent/course_img_4.png" alt="业务流程梳理与 AI 场景挖掘工作坊"><span class="badge">场景创新</span><div class="title-on-pic"><div class="kicker">场景挖掘 · 创新赋能</div><h4>业务流程梳理与 AI 场景挖掘工作坊</h4></div></div><div class="info"><div class="chips"><span>流程重组</span><span>场景挖掘</span><span>创新落地</span></div><div class="audience"><i class="fas fa-user-tie"></i>面向：产品经理、需求工程师</div></div></div>
      <div class="ai-course-card"><div class="pic"><img src="/assets/ai-talent/course_img_5.png" alt="AI 辅助软开效率提升实训营"><span class="badge">研发提效</span><div class="title-on-pic"><div class="kicker">研发提效 · 代码生成</div><h4>AI 辅助软开效率提升实训营</h4></div></div><div class="info"><div class="chips"><span>代码生成</span><span>一次通过率</span><span>开发提速</span></div><div class="audience"><i class="fas fa-user-tie"></i>面向：开发人员</div></div></div>
      <div class="ai-course-card"><div class="pic"><img src="/assets/ai-talent/course_img_6.png" alt="生产力跃迁：OpenClaw 企业全员办公实战营"><span class="badge">全员通识</span><div class="title-on-pic"><div class="kicker">全员普及 · 办公效能</div><h4>生产力跃迁：OpenClaw 企业全员办公实战营</h4></div></div><div class="info"><div class="chips"><span>数字员工</span><span>日常办公</span><span>全员普及</span></div><div class="audience"><i class="fas fa-user-tie"></i>面向：全员</div></div></div>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="#" class="btn btn-light js-trial-btn" data-type="material" style="padding: 0 40px; height: 48px; font-size: 16px;">获取完整课程大纲 <i class="fas fa-arrow-right" style="margin-left:8px;"></i></a>
    </div>
  </div>
</section>



<section class="section" id="cta" data-screen-label="06 CTA">
  <div class="cta-banner reveal">
    <div class="cta-deco"><span></span><span></span><span></span><span></span><span></span></div>
    <div class="container cta-banner-inner">
      <div class="cta-banner-copy">
        <h3>定制企业专属 AI 人才体系方案，引领组织 AI 变革潮流</h3>
        <p>免费获取企业专属方案，专业顾问 1 对 1 服务。</p>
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
.ai-hero{
  min-height:500px;
  background:linear-gradient(180deg,
    rgba(255,255,255,1) 0%,
    rgba(248,250,253,1) 60%,
    rgba(243,246,250,1) 100%);
}
.ai-hero::before{display:none}
.ai-hero .container{position:relative;z-index:3}
.ai-hero .hero-copy{max-width:600px}
.ai-hero .hero-sub{max-width:620px}
.ai-hero .hero-video-wrap{
  position:absolute;top:0;right:6%;bottom:0;
  width:58%;
  overflow:hidden;pointer-events:none;z-index:1;
}
.ai-hero .hero-video{
  position:absolute;inset:0;width:100%;height:100%;
  object-fit:cover;object-position:center center;
  display:block;
  -webkit-mask-image:
    linear-gradient(to right, rgba(0,0,0,0) 0%, #000 18%, #000 80%, rgba(0,0,0,0) 100%),
    linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 12%, #000 86%, rgba(0,0,0,0) 100%);
  mask-image:
    linear-gradient(to right, rgba(0,0,0,0) 0%, #000 18%, #000 80%, rgba(0,0,0,0) 100%),
    linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 12%, #000 86%, rgba(0,0,0,0) 100%);
  -webkit-mask-composite:source-in;
  mask-composite:intersect;
}
.ai-hero .hero-video-wrap::before{
  content:'';position:absolute;inset:0;z-index:2;
  /* Use the EXACT page-bg vertical gradient so the left scrim disappears into the bg at any Y */
  background:linear-gradient(180deg,
    rgba(255,255,255,1) 0%,
    rgba(248,250,253,1) 60%,
    rgba(243,246,250,1) 100%);
  -webkit-mask-image:linear-gradient(to right,
    #000 0%, #000 10%, rgba(0,0,0,0.55) 22%, rgba(0,0,0,0) 38%);
  mask-image:linear-gradient(to right,
    #000 0%, #000 10%, rgba(0,0,0,0.55) 22%, rgba(0,0,0,0) 38%);
}
.ai-hero .hero-video-wrap::after{
  content:'';position:absolute;inset:0;z-index:2;
  background:linear-gradient(180deg,
    rgba(255,255,255,0) 72%,
    rgba(248,250,253,0.55) 92%,
    rgba(243,246,250,1) 100%);
}
.hero-tags{
  position:absolute;inset:0;pointer-events:none;z-index:3;
}
.tag-float{
  position:absolute;display:inline-flex;align-items:center;width:max-content;max-width:calc(100vw - 32px);
  padding:8px 16px;border-radius:999px;
  background:rgba(255,255,255,0.86);border:1px solid rgba(255,255,255,0.95);
  font-size:13px;font-weight:600;color:var(--ink-2);
  white-space:nowrap;
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  box-shadow:0 12px 30px rgba(20,32,56,0.10);
  animation:float-bob 5s ease-in-out infinite;
}
.tag-float i{color:var(--red);margin-right:6px}
.tag-float.t1{top:22%;left:55%;animation-delay:0s}
.tag-float.t2{top:36%;left:78%;animation-delay:-1.6s}
.tag-float.t3{top:58%;left:52%;animation-delay:-3.2s}
.tag-float.t4{top:70%;left:74%;animation-delay:-4.4s}
@keyframes float-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}


/* Section 2 — AI Talent Model: split with animated rings */
.ai-model{
  position:relative;display:grid;grid-template-columns:minmax(0,1fr) 480px;gap:48px;align-items:center;
  padding:34px;border-radius:28px;
  background:
    radial-gradient(circle at 12% 10%, rgba(255,20,69,0.08), transparent 28%),
    linear-gradient(135deg,#fff 0%,#fbfcff 100%);
  border:1px solid rgba(20,32,56,0.06);
  box-shadow:0 22px 60px rgba(20,32,56,0.07);
  overflow:hidden;
}
.ai-model::after{
  content:'';position:absolute;right:18px;top:18px;width:120px;height:120px;border-radius:40px;
  border:1px solid rgba(255,20,69,0.10);transform:rotate(12deg);
}
.ai-model h3{font-size:24px;font-weight:800;margin:0 0 14px;color:var(--ink-2)}
.ai-model > div > p{font-size:15px;line-height:1.85;color:var(--muted-2);margin:0 0 16px}
.ai-cap-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:22px;position:relative;z-index:1}
.ai-cap{
  background:rgba(255,255,255,0.86);border:1px solid rgba(20,32,56,0.06);border-radius:16px;padding:18px;
  display:flex;align-items:center;gap:14px;
  backdrop-filter:blur(12px);
  transition:transform .3s ease, box-shadow .3s ease, border-color .3s ease;
}
.ai-cap:hover{transform:translateY(-5px);box-shadow:0 18px 38px rgba(20,32,56,0.09);border-color:rgba(230,33,42,0.12)}
.ai-cap .ic{width:42px;height:42px;border-radius:12px;background:var(--red-light);color:var(--red-deep);
  display:grid;place-items:center;font-size:18px;flex:0 0 auto}
.ai-cap h5{margin:0;font-size:14px;font-weight:700;color:var(--ink-2)}
.ai-cap p{margin:3px 0 0;font-size:12px;color:var(--muted-2);line-height:1.5}

.ring-wrap{position:relative;height:460px;display:grid;place-items:center}
.ring{position:absolute;border-radius:999px;border:2px dashed rgba(148,163,184,0.40);left:50%;top:50%;transform:translate(-50%,-50%);
  animation:ring-spin 28s linear infinite}
.ring.r2{animation-direction:reverse;animation-duration:22s;border-color:rgba(148,163,184,0.55)}
.ring.r1{width:420px;height:420px}
.ring.r2{width:300px;height:300px}
.ring.r3{width:180px;height:180px;background:radial-gradient(circle, var(--red) 0%, var(--red-soft) 100%);border:0;
  box-shadow:0 28px 60px rgba(20,32,56,0.20);
  display:grid;place-items:center;color:#fff;font-weight:800;font-size:18px;text-align:center;line-height:1.4;
  animation:core-pulse 3s ease-in-out infinite}
@keyframes ring-spin{from{transform:translate(-50%,-50%) rotate(0)}to{transform:translate(-50%,-50%) rotate(360deg)}}
@keyframes core-pulse{
  0%,100%{transform:translate(-50%,-50%) scale(1);box-shadow:0 28px 60px rgba(20,32,56,0.20)}
  50%   {transform:translate(-50%,-50%) scale(1.05);box-shadow:0 36px 72px rgba(20,32,56,0.26)}
}
.ring-tag{position:absolute;padding:10px 16px;border-radius:999px;background:#fff;border:1px solid var(--line);
  font-size:13px;font-weight:600;color:var(--ink-2);box-shadow:0 14px 30px rgba(20,32,56,0.08);
  cursor:pointer;transition:transform .3s, background .3s, color .3s, box-shadow .3s}
.ring-tag i{color:var(--red);margin-right:6px;transition:transform .3s}
.ring-tag:hover{background:var(--red);color:#fff;transform:translateY(-3px) scale(1.04);box-shadow:0 18px 36px rgba(20,32,56,0.18)}
.ring-tag:hover i{color:#fff;transform:rotate(15deg)}

/* Section 3 — Pipeline: vertical staircase */
.stair{display:flex;flex-direction:column;gap:14px;max-width:980px;margin:0 auto}
.stair-item{
  display:grid;grid-template-columns:90px 1fr auto;gap:24px;align-items:center;
  padding:24px 28px;border-radius:18px;
  background:#fff;border:1px solid var(--line);
  position:relative;overflow:hidden;
  transition:transform .35s cubic-bezier(0.16,1,0.3,1), box-shadow .35s, background .35s;
  cursor:pointer;
}
.stair-item::before{
  content:'';position:absolute;left:0;top:0;bottom:0;width:4px;
  background:linear-gradient(180deg,var(--red),var(--red-soft));
  transform:scaleY(0);transform-origin:top;transition:transform .4s ease;
}
.stair-item:hover::before{transform:scaleY(1)}
.stair-item:hover{transform:translateX(8px);box-shadow:0 18px 40px rgba(20,32,56,0.08)}
.stair-item .lv{
  font-family:Inter,sans-serif;font-weight:800;font-size:36px;color:var(--red-deep);
  line-height:1;letter-spacing:-0.02em;text-align:center;
  position:relative;
}
.stair-item .lv::after{content:'';position:absolute;left:50%;bottom:-8px;width:32px;height:2px;
  background:var(--red);transform:translateX(-50%);border-radius:999px}
.stair-item .body h4{margin:0;font-size:20px;font-weight:800;color:var(--ink-2)}
.stair-item .body p{margin:8px 0 0;font-size:14px;line-height:1.7;color:var(--muted-2)}
.stair-item .body .tags{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.stair-item .body .tags span{
  font-size:12px;padding:4px 10px;border-radius:999px;
  background:var(--red-light);color:var(--red-deep);font-weight:600;
}
.stair-item .arrow{
  width:40px;height:40px;border-radius:999px;background:var(--bg-soft);color:var(--muted-2);
  display:grid;place-items:center;font-size:14px;transition:background .3s, color .3s, transform .3s;
}
.stair-item:hover .arrow{background:var(--red);color:#fff;transform:translateX(4px)}
/* Staircase visual indent */
.stair-item:nth-child(1){margin-left:0}
.stair-item:nth-child(2){margin-left:48px}
.stair-item:nth-child(3){margin-left:96px}
.stair-item:nth-child(4){margin-left:144px}

/* Section 4 — Plan: 6-step zigzag flow */
.talent-flow{
  position:relative;
  display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:24px;
  padding:60px 0 20px;
}
.talent-flow::before{
  content:'';position:absolute;left:6%;right:6%;top:90px;height:2px;
  background:repeating-linear-gradient(90deg,rgba(255,20,69,0.5) 0 8px, transparent 8px 16px);
  z-index:0;
}
.talent-flow-node{position:relative;z-index:1;text-align:center;transition:transform .35s ease}
.talent-flow-node:hover{transform:translateY(-6px)}
.talent-flow-node:nth-child(even){margin-top:36px}
.talent-flow-node:nth-child(even)::after{content:'';position:absolute;left:50%;top:-26px;width:1px;height:24px;
  background:rgba(255,20,69,0.4);transform:translateX(-50%)}
.talent-flow-circle{
  width:62px;height:62px;border-radius:999px;
  background:#fff;border:2px solid var(--red);
  display:grid;place-items:center;color:var(--red);font-size:22px;
  margin:0 auto 14px;
  box-shadow:0 12px 24px rgba(20,32,56,0.08);
  transition:transform .35s cubic-bezier(0.34,1.56,0.64,1), background .35s, color .35s;
}
.talent-flow-node:hover .talent-flow-circle{
  transform:rotate(8deg) scale(1.12);
  background:linear-gradient(135deg,var(--red),var(--red-soft));
  color:#fff;
  box-shadow:0 18px 38px rgba(20,32,56,0.16);
}
.talent-flow-node h4{margin:0;font-size:15px;font-weight:700;color:var(--ink-2)}
.talent-flow-node p{margin:6px 0 0;font-size:12px;line-height:1.6;color:var(--muted-2)}

/* Section 5 — Courses: asymmetric 1 big + 4 small */
.course-grid-mix{
  display:grid;grid-template-columns:1.3fr 1fr 1fr;grid-template-rows:auto auto;gap:18px;
}
.course-feat{
  grid-row:span 2;
  position:relative;border-radius:22px;padding:36px;color:var(--ink);
  background:
    radial-gradient(circle at 78% 16%, rgba(255,20,69,0.13), transparent 34%),
    linear-gradient(135deg,#fff 0%,#fff8fa 52%,#f7faff 100%);
  border:1px solid rgba(20,32,56,0.07);
  display:flex;flex-direction:column;justify-content:flex-end;
  overflow:hidden;transition:transform .35s ease;
  min-height:420px;cursor:pointer;
  box-shadow:0 18px 48px rgba(20,32,56,0.08);
}
.course-feat::after{
  content:'';position:absolute;right:-40px;top:-30px;
  width:240px;height:240px;border-radius:999px;
  background:radial-gradient(circle, rgba(255,20,69,0.10), transparent 70%);
}
.course-feat:hover{transform:translateY(-6px);box-shadow:0 26px 64px rgba(20,32,56,0.12)}
.course-feat .glyph{position:absolute;right:30px;top:30px;font-size:140px;line-height:1;
  color:rgba(230,33,42,0.07);font-weight:800;transition:transform .45s ease}
.course-feat:hover .glyph{transform:rotate(-8deg) scale(1.06)}
.course-feat .badge{
  display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;
  background:rgba(230,33,42,0.08);color:var(--red-deep);font-size:12px;font-weight:700;letter-spacing:0.04em;
  align-self:flex-start;margin-bottom:14px;
}
.course-feat h4{margin:0;font-size:28px;font-weight:800;line-height:1.3;color:var(--ink)}
.course-feat p{margin:14px 0 22px;font-size:14px;line-height:1.7;color:var(--muted-2);max-width:380px}
.course-feat .more{
  display:inline-flex;align-items:center;gap:8px;padding:10px 22px;border-radius:999px;
  background:linear-gradient(135deg,#FC2412 0%,#FF1445 100%);color:#fff;font-size:14px;font-weight:700;
  align-self:flex-start;
  box-shadow:0 12px 26px rgba(230,33,42,0.16);
  transition:transform .25s ease, gap .25s ease, box-shadow .25s ease;
}
.course-feat .more:hover{transform:translateY(-2px);gap:12px;box-shadow:0 16px 34px rgba(230,33,42,0.22)}

.course-mini{
  background:#fff;border:1px solid var(--line);border-radius:16px;padding:24px;
  display:flex;flex-direction:column;gap:10px;
  transition:transform .3s ease, box-shadow .3s ease;
  cursor:pointer;position:relative;overflow:hidden;
}
.course-mini::before{
  content:'';position:absolute;right:-20px;bottom:-30px;font-size:100px;color:rgba(230,33,42,0.05);
  font-family:'Font Awesome 6 Free';font-weight:900;
}
.course-mini:hover{transform:translateY(-6px);box-shadow:0 22px 44px rgba(20,32,56,0.08)}
.course-mini .ic{width:48px;height:48px;border-radius:12px;background:var(--red-light);color:var(--red-deep);
  display:grid;place-items:center;font-size:20px;margin-bottom:6px}
.course-mini h4{margin:0;font-size:16px;font-weight:700;color:var(--ink-2);line-height:1.4}
.course-mini p{margin:0;font-size:13px;line-height:1.6;color:var(--muted-2);
  display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}


.role-map{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.role-card{
  position:relative;min-height:270px;padding:24px;border-radius:22px;overflow:hidden;
  background:#fff;border:1px solid rgba(20,32,56,0.07);
  box-shadow:0 16px 42px rgba(20,32,56,0.06);
  transition:transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s, border-color .35s;
}
.role-card::before{
  content:'';position:absolute;inset:0 0 auto;height:5px;
  background:linear-gradient(90deg,var(--red),rgba(255,107,138,0.55),rgba(255,255,255,0));
  transform:scaleX(.28);transform-origin:left;transition:transform .35s ease;
}
.role-card::after{
  content:attr(data-index);position:absolute;right:20px;top:18px;
  font-family:Inter,sans-serif;font-size:56px;font-weight:800;line-height:1;color:rgba(230,33,42,0.05);
}
.role-card:hover{transform:translateY(-8px);box-shadow:0 28px 64px rgba(20,32,56,0.11);border-color:rgba(230,33,42,0.14)}
.role-card:hover::before{transform:scaleX(1)}
.role-card .role-icon{
  width:52px;height:52px;border-radius:16px;display:grid;place-items:center;
  background:linear-gradient(135deg,#fff0f2,#fff);color:var(--red-deep);
  border:1px solid rgba(230,33,42,0.10);font-size:21px;margin-bottom:18px;
  transition:transform .35s ease;
}
.role-card:hover .role-icon{transform:rotate(-6deg) scale(1.06)}
.role-card h4{margin:0;font-size:19px;font-weight:800;color:var(--ink)}
.role-card .role-sub{margin:8px 0 14px;font-size:13px;color:var(--red-deep);font-weight:700}
.role-card p{margin:0;font-size:13px;line-height:1.75;color:var(--muted-2)}
.role-card ul{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:8px}
.role-card li{display:flex;gap:8px;font-size:12px;line-height:1.55;color:var(--muted-3)}
.role-card li i{color:var(--red);margin-top:3px;font-size:11px}
.role-card.wide{grid-column:span 2}
.plan-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.plan-card{
  background:#fff;border:1px solid rgba(20,32,56,0.07);border-radius:22px;padding:28px;
  transition:transform .35s,box-shadow .35s,border-color .35s;position:relative;overflow:hidden;
}
.plan-card::before{
  content:'';position:absolute;right:-38px;top:-38px;width:118px;height:118px;border-radius:36px;
  background:linear-gradient(135deg,rgba(255,20,69,0.10),rgba(255,255,255,0));transform:rotate(15deg);
}
.plan-card:hover{transform:translateY(-8px);box-shadow:0 24px 54px rgba(20,32,56,0.10);border-color:rgba(230,33,42,0.13)}
.plan-card h4{position:relative;margin:0 0 18px;font-size:20px;color:var(--ink)}
.plan-card h4::after{content:'';display:block;width:34px;height:3px;border-radius:999px;background:var(--red);margin-top:12px;opacity:.65}
.plan-card dl{position:relative;margin:0;display:grid;gap:14px}
.plan-card dt{font-weight:800;color:var(--ink-2);font-size:14px}
.plan-card dd{margin:4px 0 0;color:var(--muted-2);font-size:13px;line-height:1.7}

.model-figure{
  position:relative;display:flex;justify-content:center;padding:20px 0 6px;
}
.model-figure::before{
  content:'';position:absolute;inset:10% 8%;
  background:radial-gradient(circle,rgba(255,20,69,0.10),transparent 62%);
  filter:blur(24px);pointer-events:none;
}
.model-figure img{
  position:relative;width:100%;max-width:1080px;object-fit:contain;
  filter:drop-shadow(0 16px 28px rgba(20,32,56,0.08));
  transition:filter .35s ease, transform .35s ease;
}
.model-figure:hover img{transform:translateY(-4px);filter:drop-shadow(0 22px 34px rgba(20,32,56,0.12))}
.talent-table-wrap{
  position:relative;padding:20px;border-radius:28px;overflow:hidden;
  background:
    radial-gradient(circle at 10% 0%,rgba(255,20,69,0.05),transparent 34%),
    linear-gradient(135deg,#fff 0%,#f7faff 100%);
  border:1px solid rgba(20,32,56,0.08);
  box-shadow:0 22px 58px rgba(20,32,56,0.08);
}
.talent-table-wrap::before{
  content:'';position:absolute;inset:18px;pointer-events:none;
  background-image:
    linear-gradient(rgba(148,163,184,0.09) 1px,transparent 1px),
    linear-gradient(90deg,rgba(148,163,184,0.09) 1px,transparent 1px);
  background-size:34px 34px;
  mask-image:linear-gradient(180deg,#000,transparent 72%);
  -webkit-mask-image:linear-gradient(180deg,#000,transparent 72%);
}
.talent-table-wrap .table-scroll{position:relative;z-index:1;overflow-x:auto;border-radius:22px}
.talent-table{
  width:100%;border-collapse:separate;border-spacing:0 12px;min-width:1080px;
}
.talent-table thead th{
  background:linear-gradient(180deg,#f8fafc 0%,#eef3f8 100%);
  color:#334155;padding:18px 16px;text-align:center;font-size:14px;font-weight:800;
  border-right:1px solid rgba(20,32,56,0.07);border-top:1px solid rgba(20,32,56,0.07);border-bottom:2px solid rgba(230,33,42,0.16);
}
.talent-table thead th:first-child{border-left:1px solid rgba(20,32,56,0.06);border-radius:18px 0 0 18px}
.talent-table thead th:last-child{border-right:1px solid rgba(20,32,56,0.06);border-radius:0 18px 18px 0}
.talent-table tbody tr{transition:transform .25s ease}
.talent-table tbody tr:hover{transform:translateY(-3px)}
.talent-table td{
  padding:20px 16px;background:rgba(255,255,255,0.96);
  border-top:1px solid rgba(20,32,56,0.06);border-bottom:1px solid rgba(20,32,56,0.06);
  font-size:14px;line-height:1.75;color:var(--ink-2);vertical-align:middle;
  box-shadow:0 8px 20px rgba(20,32,56,0.04);
  transition:background .25s ease, box-shadow .25s ease, border-color .25s ease;
}
.talent-table .position-cell{background:rgba(248,250,252,0.96)}
.talent-table .focus-cell{background:rgba(255,250,251,0.84)}
.talent-table .jobs-cell{background:rgba(247,250,255,0.96)}
.talent-table td:first-child{border-left:1px solid rgba(20,32,56,0.06);border-radius:18px 0 0 18px}
.talent-table td:last-child{border-right:1px solid rgba(20,32,56,0.06);border-radius:0 18px 18px 0}
.talent-table tr:hover td{background:#fff;border-color:rgba(230,33,42,0.14);box-shadow:0 14px 30px rgba(20,32,56,0.08)}
.talent-table .layer{
  position:relative;font-weight:800;color:var(--red-deep);
  background:linear-gradient(180deg,#fff 0%,#fff8fa 100%)!important;text-align:center;font-size:17px;
  box-shadow:inset 4px 0 0 rgba(230,33,42,0.28),0 8px 20px rgba(20,32,56,0.04);
}
.talent-table .layer::before{
  content:'人才分层';display:block;width:auto;height:auto;margin:0 0 10px;
  background:transparent;color:#94a3b8;font-size:11px;letter-spacing:0.08em;font-weight:800;
}
.talent-table .role{
  font-weight:800;color:var(--red-deep);text-align:center;background:#fff!important;
}
.talent-table .role b{
  display:inline-flex;align-items:center;justify-content:center;
  padding:8px 12px;border-radius:999px;background:#fff;border:1px solid rgba(230,33,42,0.16);
  box-shadow:0 6px 14px rgba(20,32,56,0.04);
}
.talent-compare{
  position:relative;display:grid;gap:8px;padding:12px;border-radius:8px;
  background:rgba(255,255,255,0.55);border:1px solid rgba(255,255,255,1);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  box-shadow:inset 0 1px 0 rgba(255,255,255,0.95);
}
.compare-head{
  display:grid;grid-template-columns:150px 170px 1.1fr 1.25fr 1.1fr;gap:0;
  margin:4px 8px 6px;color:#fff;font-size:14px;font-weight:800;
  position:sticky;top:0;z-index:2;
  background:linear-gradient(90deg, var(--red-deep) 0%, #ff9eb0 100%);
  border-radius:12px;
  box-shadow:0 6px 16px rgba(255,20,69,0.15);
}
.compare-head span{
  position:relative;
  padding:14px 10px;
  border-right:1px solid rgba(255,255,255,0.25);
  text-align:center;
}
.compare-head span:last-child{
  border-right:none;
}
.compare-group{
  display:grid;grid-template-columns:150px minmax(0,1fr);gap:8px;
  padding:8px;border-radius:16px;background:#f8fafc;border:none;
  transition:transform .28s ease, box-shadow .28s ease;
}
.compare-group:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(20,32,56,0.08);}
.compare-layer{
  display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:8px;
  min-height:80px;padding:16px;border-radius:12px;
  background:linear-gradient(135deg,var(--red-deep),var(--red-soft));
  border:none;
  box-shadow:0 14px 30px rgba(230,33,42,0.16);
}
.compare-layer .eyebrow{font-size:11px;color:rgba(255,255,255,0.72);font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.compare-layer strong{font-size:15px;line-height:1.35;color:#fff;font-weight:800}
.compare-layer .mark{width:46px;height:4px;border-radius:999px;background:rgba(255,255,255,0.42)}
.compare-rows{display:grid;gap:6px}
.compare-row{
  display:grid;grid-template-columns:170px 1.1fr 1.25fr 1.1fr;gap:6px;
}
.compare-role,.compare-cell{
  min-height:80px;padding:14px;border-radius:12px;background:#fff;border:none;
  display:flex;align-items:center;line-height:1.6;color:var(--ink-2);font-size:13px;
}
.compare-role{
  justify-content:center;text-align:center;color:var(--red-deep);font-weight:800;
  background:linear-gradient(180deg,#fff 0%,#fff9fa 100%);
}
.compare-cell.focus{background:#fffdfd}
.compare-cell.jobs{background:#fbfdff;color:var(--muted-3)}

.talent-map{
  position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;
}
.talent-map::before{
  content:'';position:absolute;inset:28px;pointer-events:none;
  background:
    radial-gradient(circle at 20% 20%,rgba(255,20,69,0.08),transparent 30%),
    radial-gradient(circle at 86% 70%,rgba(148,163,184,0.14),transparent 34%);
  filter:blur(18px);
}
.talent-layer-card{
  position:relative;z-index:1;min-height:300px;padding:26px;border-radius:26px;
  background:rgba(255,255,255,0.88);border:1px solid rgba(20,32,56,0.07);
  box-shadow:0 18px 46px rgba(20,32,56,0.07);
  overflow:hidden;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,border-color .35s;
}
.talent-layer-card::before{
  content:attr(data-no);position:absolute;right:22px;top:18px;
  font-family:Inter,sans-serif;font-weight:800;font-size:64px;line-height:1;
  color:rgba(230,33,42,0.055);letter-spacing:-0.05em;
}
.talent-layer-card::after{
  content:'';position:absolute;left:0;right:0;top:0;height:5px;
  background:linear-gradient(90deg,var(--red),rgba(255,107,138,0.45),transparent);
}
.talent-layer-card:hover{transform:translateY(-8px);box-shadow:0 28px 64px rgba(20,32,56,0.12);border-color:rgba(230,33,42,0.14)}
.talent-layer-card .layer-head{position:relative;display:flex;align-items:center;gap:14px;margin-bottom:20px}
.talent-layer-card .layer-icon{
  width:54px;height:54px;border-radius:18px;background:linear-gradient(135deg,#fff0f2,#fff);
  border:1px solid rgba(230,33,42,0.10);color:var(--red-deep);
  display:grid;place-items:center;font-size:22px;transition:transform .35s;
}
.talent-layer-card:hover .layer-icon{transform:rotate(-8deg) scale(1.06)}
.talent-layer-card h4{margin:0;font-size:22px;font-weight:800;color:var(--ink)}
.talent-layer-card .layer-desc{margin:6px 0 0;color:var(--muted-2);font-size:13px;line-height:1.6}
.talent-roles{display:grid;gap:14px}
.talent-role{
  position:relative;padding:16px 18px;border-radius:18px;
  background:#fff;border:1px solid rgba(20,32,56,0.06);
  box-shadow:0 8px 20px rgba(20,32,56,0.04);
  transition:transform .25s,border-color .25s,box-shadow .25s;
}
.talent-role:hover{transform:translateX(4px);border-color:rgba(230,33,42,0.12);box-shadow:0 14px 30px rgba(20,32,56,0.08)}
.talent-role h5{margin:0 0 8px;font-size:16px;font-weight:800;color:var(--red-deep)}
.talent-role p{margin:0;color:var(--ink-2);font-size:13px;line-height:1.7}
.talent-role .focus{margin-top:10px;color:var(--muted-2)}
.talent-role .jobs{
  margin-top:12px;display:inline-flex;align-items:center;gap:7px;
  padding:6px 10px;border-radius:999px;background:#f8fafc;color:var(--muted-3);
  font-size:12px;font-weight:700;
}
.talent-role .jobs i{color:var(--red-deep);font-size:11px}
.plan-switch{display:grid;grid-template-columns:256px minmax(0,1fr);gap:34px;align-items:stretch}
.plan-tabs{display:flex;flex-direction:column;gap:12px}
.plan-tab{
  min-height:86px;padding:16px 20px;border-radius:16px;background:#f4f6f9;color:var(--muted-3);
  font-size:15px;font-weight:800;position:relative;transition:background .4s ease,color .4s ease,box-shadow .4s ease,transform .4s ease;
  flex:1;display:flex;align-items:center;justify-content:center;text-align:center;
  line-height:1.5;
  overflow:hidden;
}
.plan-tab::before{
  content:'';position:absolute;inset:0;
  background:linear-gradient(135deg, var(--red-deep) 0%, #ff9eb0 100%);
  opacity:0;transition:opacity .4s ease;z-index:0;
}
.plan-tab span{position:relative;z-index:1;}
.plan-tab:hover{transform:translateX(4px);background:#eef1f6;color:var(--ink)}
.plan-tab.active{color:#fff;box-shadow:0 12px 26px rgba(230,33,42,0.18);background:transparent;}
.plan-tab.active::before{opacity:1;}
.plan-tab.active::after{
  content:'';position:absolute;right:-8px;top:50%;transform:translateY(-50%);
  width:0;height:0;border-top:8px solid transparent;border-bottom:8px solid transparent;border-left:8px solid #ff9eb0;
  transition:border-left-color .4s ease;
}
.plan-panel{
  min-height:420px;position:relative;overflow:hidden;border-radius:24px;background:#fff;
  border:1px solid rgba(20,32,56,0.07);box-shadow:0 18px 44px rgba(20,32,56,0.08);
  padding:44px 48px;display:flex;align-items:center;
}
.plan-panel .plan-bg{position:absolute;inset:0 0 0 auto;width:65%;pointer-events:none}
.plan-panel .plan-bg img{width:100%;height:100%;object-fit:cover;opacity:.9;transition:opacity .35s ease}
.plan-panel .plan-bg::after{
  content:'';position:absolute;inset:0;
  background:linear-gradient(90deg,#fff 0%,rgba(255,255,255,0.96) 35%,rgba(255,255,255,0.74) 62%,rgba(255,255,255,0.30) 100%);
}
.plan-content{position:relative;z-index:1;max-width:50%;transition:opacity .28s ease}
.plan-content .plan-block{margin-bottom:28px}
.plan-content .plan-block:last-child{margin-bottom:0}
.plan-content h5{margin:0 0 10px;display:flex;align-items:center;gap:9px;font-size:16px;color:var(--ink)}
.plan-content h5::before{content:'';width:4px;height:16px;border-radius:999px;background:var(--red)}
.plan-content p{margin:0;color:var(--muted-2);font-size:15px;line-height:1.75}
.talent-course-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}
.ai-course-card{
  background:#fff;border:1px solid rgba(20,32,56,0.07);border-radius:22px;overflow:hidden;
  box-shadow:0 10px 28px rgba(20,32,56,0.05);transition:transform .35s ease, box-shadow .35s ease;
}
.ai-course-card:hover{transform:translateY(-8px);box-shadow:0 24px 52px rgba(20,32,56,0.11)}
.ai-course-card .pic{height:220px;position:relative;overflow:hidden;background:#f6f7fb}
.ai-course-card .pic img{width:100%;height:100%;object-fit:cover;transition:transform .7s ease}
.ai-course-card:hover .pic img{transform:scale(1.06)}
.ai-course-card .pic::after{
  content:'';position:absolute;inset:0;
  background:linear-gradient(180deg,rgba(15,23,42,0.08),rgba(15,23,42,0.70));
  transition:background .35s ease;
}
.ai-course-card:hover .pic::after{background:linear-gradient(180deg,rgba(15,23,42,0.14),rgba(15,23,42,0.78))}
.ai-course-card .badge{
  position:absolute;right:16px;top:16px;z-index:2;padding:6px 12px;border-radius:999px;
  background:rgba(255,255,255,0.90);border:1px solid rgba(255,255,255,0.70);
  color:var(--red-deep);font-size:12px;font-weight:800;backdrop-filter:blur(10px);
}
.ai-course-card .title-on-pic{
  position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;
  padding:28px;color:#fff;transition:transform .35s ease;
}
.ai-course-card:hover .title-on-pic{transform:translateY(-4px)}
.ai-course-card .kicker{font-size:12px;color:rgba(255,255,255,0.90);margin-bottom:9px;display:flex;align-items:center;gap:8px}
.ai-course-card .kicker::before{content:'';width:4px;height:14px;border-radius:999px;background:var(--red)}
.ai-course-card h4{margin:0;font-size:19px;font-weight:800;line-height:1.35;color:#fff}
.ai-course-card .info{padding:22px 24px 24px}
.ai-course-card .chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px}
.ai-course-card .chips span{font-size:12px;padding:5px 10px;border-radius:8px;background:var(--red-light);color:var(--red-deep);border:1px solid rgba(230,33,42,0.08)}
.ai-course-card .audience{display:flex;align-items:center;gap:9px;font-size:13px;color:var(--muted-3);font-weight:600}
.ai-course-card .audience i{width:24px;height:24px;border-radius:999px;background:#f6f7fb;border:1px solid var(--line);display:grid;place-items:center;color:#94a3b8;font-size:11px}




/* Background textures for the two .section.alt modules */
body[data-page="ai-talent"] .section[data-screen-label="03 Pipeline"]::before{
  background-image:url('/assets/bg/section-clients.jpg')!important;
  opacity:0.25!important;
}
body[data-page="ai-talent"] .section[data-screen-label="05 Courses"]::before{
  background-image:url('/assets/bg/section-cert.jpg')!important;
  opacity:0.25!important;
}

/* Bottom CTA banner — same style as homepage */
#cta{padding:140px 0 0;overflow:visible}
.cta-banner{
  position:relative;color:#fff;
  background:linear-gradient(120deg, #FC2412 0%, #FF1445 55%, #E31136 100%);
  overflow:visible;
}
/* layered light glows for depth */
.cta-banner::before{
  content:"";position:absolute;inset:0;z-index:0;pointer-events:none;
  background:
    radial-gradient(620px 420px at 88% 120%, rgba(255,255,255,0.30), rgba(255,255,255,0) 60%),
    radial-gradient(520px 380px at 12% -30%, rgba(255,255,255,0.22), rgba(255,255,255,0) 62%),
    radial-gradient(360px 360px at 60% 50%, rgba(255,80,90,0.30), rgba(255,80,90,0) 70%);
}
/* floating decorative geometry */
.cta-deco{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.cta-deco span{position:absolute;display:block}
/* ring */
.cta-deco span:nth-child(1){
  width:220px;height:220px;right:30%;top:-90px;border-radius:50%;
  border:1.5px solid rgba(255,255,255,0.28);
}
/* soft glow circle */
.cta-deco span:nth-child(2){
  width:130px;height:130px;left:8%;bottom:-60px;border-radius:50%;
  background:radial-gradient(circle at 35% 30%, rgba(255,255,255,0.32), rgba(255,255,255,0) 70%);
}
/* tilted square outline */
.cta-deco span:nth-child(3){
  width:64px;height:64px;left:44%;top:22%;
  border:1.5px solid rgba(255,255,255,0.30);
  transform:rotate(28deg);
}
/* small solid diamond */
.cta-deco span:nth-child(4){
  width:26px;height:26px;left:18%;top:30%;
  background:rgba(255,255,255,0.16);
  transform:rotate(45deg);
}
/* outlined triangle */
.cta-deco span:nth-child(5){
  right:44%;bottom:20%;width:0;height:0;
  border-left:22px solid transparent;border-right:22px solid transparent;
  border-bottom:36px solid rgba(255,255,255,0.16);
  transform:rotate(-12deg);
}
.cta-banner-inner{
  position:relative;z-index:1;
  display:flex;flex-direction:column;align-items:flex-start;gap:18px;
  padding:34px 24px;min-height:128px;
}
.cta-banner-copy h3{
  margin:0;font-size:30px;font-weight:700;line-height:1.3;color:#fff;letter-spacing:0.02em;
}
.cta-banner-copy p{margin:12px 0 0;font-size:15px;color:rgba(255,255,255,0.88)}
.cta-banner .actions{position:relative;z-index:3}
.cta-banner .btn-white{
  background:transparent;color:#fff;
  padding:13px 30px;font-size:16px;font-weight:700;
  border-radius:999px;letter-spacing:0.02em;
  border:1.5px solid rgba(255,255,255,0.9);box-shadow:none;
  transition:background .25s ease, color .25s ease, transform .25s ease, box-shadow .25s ease;
}
.cta-banner .btn-white i{margin-left:6px;transition:transform .25s ease}
.cta-banner .btn-white:hover{
  background:#fff;color:#E31136;border-color:#fff;
  box-shadow:0 10px 24px rgba(15,15,40,0.22);transform:translateY(-2px);
}
.cta-banner .btn-white:hover i{transform:translateX(4px)}
.cta-banner-illust{
  position:absolute;right:3%;bottom:0;
  width:auto;height:320px;
  pointer-events:none;z-index:2;
  filter:drop-shadow(0 16px 30px rgba(20,32,56,0.22));
}

/* Remove card shadows across AI talent modules */
.ai-solution,
.ai-cap,
.ring-tag,
.stair-item,
.talent-flow-node .ic,
.course-feat,
.course-mini,
.role-card,
.plan-card,
.talent-table-wrap,
.talent-table td,
.talent-table tr:hover td,
.talent-table .layer,
.talent-table .tag,
.talent-compare,
.compare-head span,
.compare-group,
.compare-layer,
.talent-layer-card,
.talent-role,
.plan-tab.active,
.plan-panel,
.ai-course-card,
.ai-solution:hover,
.ai-cap:hover,
.ring-tag:hover,
.stair-item:hover,
.talent-flow-node:hover .ic,
.course-feat:hover,
.course-mini:hover,
.role-card:hover,
.plan-card:hover,
.compare-group:hover,
.talent-layer-card:hover,
.talent-role:hover,
.ai-course-card:hover{
  box-shadow:none;
}
body[data-page="ai-talent"] .talent-compare{
  box-shadow:inset 0 1px 0 rgba(255,255,255,0.95);
}



</style>
