<script setup>
import { fillMarquee as runFillMarquee, initReveal } from '~/composables/useSiteEffects'

useHead({
  title: "AI 智研会 — 51CTO 企业学院",
  bodyAttrs: {
    'data-page': "ai-research",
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
    document.addEventListener('DOMContentLoaded', function() {
      const carousel = document.getElementById('experts-carousel');
      const prevBtn = document.getElementById('expert-prev');
      const nextBtn = document.getElementById('expert-next');
      const dots = document.querySelectorAll('#expert-dots .dot');
      
      if(!carousel) return;
    
      function updateDots() {
        const scrollLeft = carousel.scrollLeft;
        const width = carousel.offsetWidth;
        const index = Math.round(scrollLeft / width);
        dots.forEach((dot, i) => {
          dot.classList.toggle('active', i === index);
        });
      }
    
      carousel.addEventListener('scroll', updateDots);
    
      prevBtn.addEventListener('click', () => {
        carousel.scrollBy({ left: -carousel.offsetWidth, behavior: 'smooth' });
      });
    
      nextBtn.addEventListener('click', () => {
        carousel.scrollBy({ left: carousel.offsetWidth, behavior: 'smooth' });
      });
    
      dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
          const index = parseInt(e.target.getAttribute('data-index'));
          carousel.scrollTo({ left: index * carousel.offsetWidth, behavior: 'smooth' });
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
<section class="hero ai-research-hero" data-screen-label="01 Hero">
  <div class="container reveal in">
    <h1>AI 智研会</h1>
    <p class="hero-sub">产业 AI 实践高端智囊社群，共探 AI 落地最佳实践</p>
      <div class="hero-actions">
        <a class="btn btn-primary js-trial-btn" href="#" data-type="consult">立即加入 <i class="fas fa-arrow-right"></i></a>
        <a class="btn btn-ghost" href="#intro">了解更多</a>
      </div>
  </div>
</section>

<section class="section" id="intro" data-screen-label="02 Intro">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>关于 AI 智研会<span class="bar"></span></h2>
      <p>汇聚产业精英，共探 AI 落地最佳实践</p>
    </div>
    <div class="intro reveal delay-1" style="grid-template-columns:1fr; text-align:center; padding: 40px 24px;">
      <div><p style="font-size:18px; margin:0; color:var(--ink-2); line-height:1.6;">AI 智研会是 51CTO 旗下的产业 AI 实践平台，汇聚行业精英，探索 AI 落地路径与最佳实践，助力成员把握 AI 时代机遇。</p></div>
    </div>
  </div>
</section>

<section class="section alt" data-screen-label="03 Position">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>核心定位<span class="bar"></span></h2>
      <p>搭建 AI 领域资源与服务枢纽</p>
    </div>
    <div class="pos-grid reveal delay-1">
      <div class="pos-card" data-step="01"><div class="ic"><img src="/assets/ai-research/position-1.png" alt=""></div><h4>高端智库</h4><p>汇聚 AI 领域顶尖专家，提供权威行业洞察、前瞻趋势研判，为企业 AI 战略决策提供智力支持。</p></div>
      <div class="pos-card" data-step="02"><div class="ic"><img src="/assets/ai-research/position-2.png" alt=""></div><h4>实战研究所</h4><p>深度解析真实业务场景，沉淀可复用落地方法论，通过“AI问诊”工作坊解决企业应用痛点。</p></div>
      <div class="pos-card" data-step="03"><div class="ic"><img src="/assets/ai-research/position-3.png" alt=""></div><h4>生态连接器</h4><p>链动技术商与需求方，构建 AI 产业生态圈，促进产学研深度融合。</p></div>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="#" class="btn btn-light js-trial-btn" data-type="consult" style="padding: 0 40px; height: 48px; font-size: 16px;">预约专家咨询 <i class="fas fa-arrow-right" style="margin-left:8px;"></i></a>
    </div>
  </div>
</section>

<!-- ─── 活动体系 — 1 大 + 6 小 ─── -->
<section class="section" data-screen-label="04 Activities">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>深度活动体系<span class="bar"></span></h2>
      <p>线上线下联动，打造沉浸式交流平台</p>
    </div>
    <div class="act-grid reveal delay-1">
      <div class="act-feat"><span class="glyph"><i class="fas fa-handshake"></i></span><span class="badge"><i class="fas fa-star"></i> 深度交流</span><h4>企业走访交流会</h4><p>走进标杆企业，围绕真实 AI 应用场景、组织机制和落地效果开展深度交流。</p></div>
      <div class="act-mini"><div class="ic"><i class="fas fa-users"></i></div><h4>闭门工作会</h4><p>小范围高质量研讨，聚焦共性难题。</p></div>
      <div class="act-mini"><div class="ic"><i class="fas fa-lightbulb"></i></div><h4>AI 问诊工作坊</h4><p>围绕企业真实问题做场景诊断。</p></div>
      <div class="act-mini"><div class="ic"><i class="fas fa-microphone-alt"></i></div><h4>公开高峰论坛</h4><p>发布行业洞察与优秀实践案例。</p></div>
      <div class="act-mini"><div class="ic"><i class="fas fa-book"></i></div><h4>研究报告</h4><p>沉淀 AI 落地方法论与趋势观察。</p></div>
      <div class="act-mini"><div class="ic"><i class="fas fa-comments"></i></div><h4>私域社群</h4><p>持续连接同行专家与生态伙伴。</p></div>
      <div class="act-mini"><div class="ic"><i class="fas fa-route"></i></div><h4>标杆访学</h4><p>链接产业一线 AI 实践样本。</p></div>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="#" class="btn btn-light js-trial-btn" data-type="material" style="padding: 0 40px; height: 48px; font-size: 16px;">获取详细活动日历 <i class="fas fa-arrow-right" style="margin-left:8px;"></i></a>
    </div>
  </div>
</section>

<section class="section visit-section" data-screen-label="04b Visits">
  <div class="container">
    <div class="section-head reveal"><h2><span class="bar"></span>计划走访交流企业<span class="bar"></span></h2><p>持续走进产业一线，连接真实 AI 实践现场</p></div>
    <div class="visit-grid reveal delay-1" aria-label="计划走访交流企业">
      <span class="visit-chip">字节跳动</span>
      <span class="visit-chip">三一重工</span>
      <span class="visit-chip">科大讯飞</span>
      <span class="visit-chip">智谱AI</span>
      <span class="visit-chip">歌尔股份</span>
      <span class="visit-chip">腾讯</span>
      <span class="visit-chip">泸州老窖</span>
      <span class="visit-chip">宇树科技</span>
      <span class="visit-chip">中国广核</span>
      <span class="visit-chip">51Talk</span>
      <span class="visit-chip">东风汽车</span>
      <span class="visit-chip">大兴机场</span>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="#" class="btn btn-light js-trial-btn" data-type="consult" style="padding: 0 40px; height: 48px; font-size: 16px;">申请参与走访 <i class="fas fa-arrow-right" style="margin-left:8px;"></i></a>
    </div>
  </div>
</section>

<section class="section alt" data-screen-label="05 Members">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>核心成员<span class="bar"></span></h2>
      <p>行业顶尖专家领衔，提供权威智力支持</p>
    </div>
    <div class="experts-carousel-wrap reveal delay-1">
      <button class="expert-nav-btn prev" id="expert-prev"><i class="fas fa-chevron-left"></i></button>
      <div class="experts-carousel" id="experts-carousel">
        <div class="expert-page">
          <div class="research-expert">
            <div class="member-photo">
              <div class="img" style="background-image:url('/assets/teachers/刘江.png')"></div>
            </div>
            <div class="member-body">
              <div class="head"><h4>刘老师</h4></div>
              <div class="role">图灵研究院院长 · 前智谱AI首席生态官</div>
              <p class="blurb">拥有20余年人工智能领域深耕经验，中国大模型产业生态建设核心推手。曾任北京智源人工智能研究院副院长，后出任智谱AI首席生态官。</p>
              <div class="skills"><span class="skill">大模型生态</span><span class="skill">AGI演进</span><span class="skill">Agent应用</span></div>
            </div>
          </div>
          <div class="research-expert">
            <div class="member-photo">
              <div class="img" style="background-image:url('/assets/teachers/陈军.png')"></div>
            </div>
            <div class="member-body">
              <div class="head"><h4>陈老师</h4></div>
              <div class="role">复合型AI创新专家 · 企业数字化转型顾问</div>
              <p class="blurb">拥有超过30年IT行业从业经验，精通Transformer架构与RAG演进，专注于AI技术落地与AI Agent开发。</p>
              <div class="skills"><span class="skill">数字化转型</span><span class="skill">AI落地</span><span class="skill">Agent开发</span></div>
            </div>
          </div>
          <div class="research-expert">
            <div class="member-photo">
              <div class="img" style="background-image:url('/assets/teachers/姜宁.png')"></div>
            </div>
            <div class="member-body">
              <div class="head"><h4>姜老师</h4></div>
              <div class="role">前字节跳动开源办公室首席布道师</div>
              <p class="blurb">连任Apache软件基金会董事局董事，深度聚焦AI原生应用与大模型工程落地，主导推动了字节跳动AI Agent框架Eino等核心项目的开源。</p>
              <div class="skills"><span class="skill">开源治理</span><span class="skill">AI原生应用</span><span class="skill">多智能体架构</span></div>
            </div>
          </div>
          <div class="research-expert">
            <div class="member-photo">
              <div class="img" style="background-image:url('/assets/teachers/沈飞.png')"></div>
            </div>
            <div class="member-body">
              <div class="head"><h4>沈老师</h4></div>
              <div class="role">中国人力资源开发研究会智能分会副秘书长</div>
              <p class="blurb">原贝壳找房效率工程中心负责人。18年企业数字化转型经验，千亿上市企业AI实践专家，前百度/美团/毕博管理咨询资深专家。</p>
              <div class="skills"><span class="skill">数字化转型</span><span class="skill">AI实践</span><span class="skill">效率工程</span></div>
            </div>
          </div>
          <div class="research-expert">
            <div class="member-photo">
              <div class="img" style="background-image:url('/assets/teachers/陶万杰.png')"></div>
            </div>
            <div class="member-body">
              <div class="head"><h4>陶老师</h4></div>
              <div class="role">马上消费AI研究院算法副总监</div>
              <p class="blurb">前阿里资深工程师。专注在AI大模型技术应用于金融行业的核心场景，成功研发并部署了多款创新的AI Agent产品解决方案。</p>
              <div class="skills"><span class="skill">大模型应用</span><span class="skill">智能决策</span><span class="skill">算法研究</span></div>
            </div>
          </div>
          <div class="research-expert">
            <div class="member-photo">
              <div class="img" style="background-image:url('/assets/teachers/吴昊宇.png')"></div>
            </div>
            <div class="member-body">
              <div class="head"><h4>吴老师</h4></div>
              <div class="role">明略集团高级技术总监</div>
              <p class="blurb">前宜信技术总监、阿里云技术专家。10年+大数据与人工智能相关产品研发经验，擅长机器学习、自然语言处理、知识图谱等算法应用。</p>
              <div class="skills"><span class="skill">大数据</span><span class="skill">机器学习</span><span class="skill">知识图谱</span></div>
            </div>
          </div>
        </div>
        <div class="expert-page">
          <div class="research-expert">
            <div class="member-photo">
              <div class="img" style="background-image:url('/assets/teachers/应阔浩.png')"></div>
            </div>
            <div class="member-body">
              <div class="head"><h4>应老师</h4></div>
              <div class="role">自如技术平台保障中心总监</div>
              <p class="blurb">先后就职于京东、阿里，10年一线互联网大厂架构经验。推进公司云原生、CI/CD、服务治理、监控报警、SRE体系变革。</p>
              <div class="skills"><span class="skill">云原生</span><span class="skill">基础架构</span><span class="skill">SRE体系</span></div>
            </div>
          </div>
        </div>
      </div>
      <button class="expert-nav-btn next" id="expert-next"><i class="fas fa-chevron-right"></i></button>
      <div class="expert-dots" id="expert-dots">
        <button class="dot active" data-index="0"></button>
        <button class="dot" data-index="1"></button>
      </div>
    </div>
  </div>
</section>


<section class="section" data-screen-label="06 Partners">
  <div class="container">
    <div class="section-head reveal"><h2><span class="bar"></span>生态合作伙伴<span class="bar"></span></h2><p>连接 AI 产业生态，共同推动实践落地</p></div>
    <div class="partner-lite reveal delay-1">
      <div class="partner-card">
        <div class="partner-logo">
          <img class="mono" src="/assets/partners/turing.png" alt="图灵智能研究院" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'">
          <span class="partner-logo-fallback" style="display:none"><i class="fas fa-brain"></i></span>
        </div>
        <span class="partner-name">图灵智能研究院</span>
      </div>
      <div class="partner-card">
        <div class="partner-logo">
          <img class="color" src="/assets/partners/tencent-cloud.webp" alt="腾讯云 TVP" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'">
          <span class="partner-logo-fallback" style="display:none"><i class="fas fa-cloud"></i></span>
        </div>
        <span class="partner-name">腾讯云 TVP</span>
      </div>
      <div class="partner-card">
        <div class="partner-logo">
          <img class="mono" src="/assets/partners/ptpress.png" alt="人民邮电社区" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'">
          <span class="partner-logo-fallback" style="display:none"><i class="fas fa-book-open"></i></span>
        </div>
        <span class="partner-name">人民邮电社区</span>
      </div>
      <div class="partner-card">
        <div class="partner-logo">
          <img class="color" src="/assets/partners/tsinghua-pbc.jpg" alt="清华五道口 AI 项目" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'">
          <span class="partner-logo-fallback" style="display:none"><i class="fas fa-university"></i></span>
        </div>
        <span class="partner-name">清华五道口 AI 项目<br>&amp; 数字中国项目</span>
      </div>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="#" class="btn btn-light js-trial-btn" data-type="consult" style="padding: 0 40px; height: 48px; font-size: 16px;">申请成为生态伙伴 <i class="fas fa-arrow-right" style="margin-left:8px;"></i></a>
    </div>
  </div>
</section>

<section class="section" data-screen-label="07 Entry">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>准入机制<span class="bar"></span></h2>
      <p>严格审核，确保社群质量与价值密度</p>
    </div>
    <div class="entry reveal delay-1">
      <div class="entry-conditions">
        <h3>谁能加入 AI 智研会</h3>
        <ul>
          <li><span class="icn"><i class="fas fa-check"></i></span>认同 AI 智研会的理念与价值观，愿意积极参与社群活动，共享资源与经验。</li>
          <li><span class="icn"><i class="fas fa-check"></i></span>在 AI 领域有一定实践经验或研究成果，能够提供有价值的解决方案或洞察。</li>
          <li><span class="icn"><i class="fas fa-check"></i></span>通过智研会审核，确保成员质量与高端定位相符。</li>
        </ul>
      </div>
      <div class="entry-flow">
        <h3>申请加入流程</h3>
        <ol>
          <li><span class="step">01</span><span class="txt">提交申请表，附自我介绍与主导项目</span></li>
          <li><span class="step">02</span><span class="txt">智研会秘书处 1 对 1 沟通核实</span></li>
          <li><span class="step">03</span><span class="txt">核心成员评审委员会审议</span></li>
          <li><span class="step">04</span><span class="txt">通过审议后获得正式邀请函</span></li>
          <li class="done"><span class="step"><i class="fas fa-check"></i></span><span class="txt">参与下一次定期活动，正式融入社群</span></li>
        </ol>
      </div>
    </div>
  </div>
</section>

<section class="section alt" id="cta" data-screen-label="08 CTA">
  <div class="cta-banner reveal">
    <div class="cta-deco"><span></span><span></span><span></span><span></span><span></span></div>
    <div class="container cta-banner-inner">
      <div class="cta-banner-copy">
        <h3>加入 AI 智研会，与行业精英共探 AI 落地最佳实践</h3>
        <p>提交申请信息，我们的专属顾问将会在1个工作日内与您联系，为您介绍入会详情。</p>
      </div>
      <div class="actions">
        <a class="btn btn-white js-trial-btn" href="#" data-type="consult">立即申请加入 <i class="fas fa-arrow-right"></i></a>
      </div>
      <img class="cta-banner-illust" src="/assets/bg/cta-banner.png" alt="">
    </div>
  </div>
</section>
</template>

<style>
.ai-research-hero{
  min-height:500px;
  background:#f8fbfd url('/resources/assets/hero/ai-research-hero.png') center / cover no-repeat;
}
.ai-research-hero::before{display:none}
/* Section 2 — Intro: split layout */
.intro{display:grid;grid-template-columns:1.1fr 1fr;gap:48px;align-items:center;
  background:#fff;border:1px solid var(--line);border-radius:24px;padding:48px;
  box-shadow:0 14px 36px rgba(20,32,56,0.06)}
.intro h3{margin:0 0 14px;font-size:24px;font-weight:800;color:var(--ink-2)}
.intro p{margin:0 0 14px;font-size:15px;line-height:1.85;color:var(--muted-2)}
.intro-art{
  position:relative;height:320px;border-radius:18px;overflow:hidden;
  background:radial-gradient(circle at 30% 30%, rgba(255,167,185,0.25), transparent 50%),
    linear-gradient(135deg,#FFE3E9,#F5F8FE);
  display:grid;place-items:center;
}
.intro-art .core{
  position:relative;z-index:2;width:140px;height:140px;border-radius:999px;
  background:linear-gradient(135deg,var(--red),var(--red-soft));color:#fff;
  display:grid;place-items:center;font-weight:800;font-size:18px;text-align:center;line-height:1.4;
  box-shadow:0 24px 50px rgba(20,32,56,0.20);
  animation:pulse 3s ease-in-out infinite;
}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.intro-art svg{position:absolute;inset:0;width:100%;height:100%;animation:spin 50s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

/* Section 3 — Position: 3 cards with hover swap */
.pos-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.pos-card{
  position:relative;background:#fff;border:1px solid var(--line);border-radius:20px;padding:36px 30px;
  transition:transform .35s, box-shadow .35s;overflow:hidden;cursor:default;
}
.pos-card::before{
  content:attr(data-step);position:absolute;left:30px;top:76px;z-index:2;
  font-family:Inter,sans-serif;font-weight:800;font-size:48px;color:rgba(230,33,42,0.08);
  line-height:1;letter-spacing:-0.04em;transition:transform .4s ease, color .4s ease;
}
.pos-card:hover{transform:translateY(-8px);box-shadow:0 22px 48px rgba(20,32,56,0.10)}
.pos-card:hover::before{color:rgba(230,33,42,0.18);transform:scale(1.1) rotate(-6deg)}
.pos-card .ic{
  width:64px;height:64px;border-radius:18px;
  background:linear-gradient(135deg,var(--red),var(--red-soft));color:#fff;
  display:grid;place-items:center;font-size:26px;margin-bottom:20px;
  transition:transform .35s cubic-bezier(0.34,1.56,0.64,1);
}
.pos-card:hover .ic{transform:rotate(-8deg) scale(1.08)}
.pos-card h4{margin:0;font-size:22px;font-weight:800;color:var(--ink-2)}
.pos-card p{margin:10px 0 0;font-size:14px;line-height:1.75;color:var(--muted-2)}

/* Section 4 — Activities: interactive constellation */
.act-grid{
  position:relative;display:grid;grid-template-columns:1.05fr repeat(3,minmax(0,1fr));gap:18px;
  padding:18px;border-radius:30px;
  background:
    radial-gradient(circle at 22% 30%,rgba(255,20,69,0.08),transparent 30%),
    linear-gradient(135deg,#fff 0%,#f8fbff 100%);
  border:1px solid rgba(20,32,56,0.06);
  box-shadow:none;
  overflow:hidden;
}
.act-grid::before{
  content:'';position:absolute;inset:18px;pointer-events:none;
  background-image:
    linear-gradient(rgba(148,163,184,0.11) 1px,transparent 1px),
    linear-gradient(90deg,rgba(148,163,184,0.11) 1px,transparent 1px);
  background-size:34px 34px;
  mask-image:radial-gradient(circle at 50% 50%,#000 0%,transparent 72%);
  -webkit-mask-image:radial-gradient(circle at 50% 50%,#000 0%,transparent 72%);
}
.act-feat,.act-mini{
  position:relative;z-index:1;border-radius:24px;padding:26px 24px;
  background:rgba(255,255,255,0.86);border:1px solid rgba(20,32,56,0.07);
  box-shadow:none;overflow:hidden;cursor:pointer;
  transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,border-color .35s,background .35s;
}
.act-feat{
  grid-row:span 2;min-height:420px;
  display:flex;flex-direction:column;justify-content:flex-end;
  background:
    radial-gradient(circle at 76% 18%,rgba(255,20,69,0.10),transparent 34%),
    rgba(255,255,255,0.9);
}
.act-feat::after,.act-mini::after{
  content:'';position:absolute;right:-56px;top:-56px;width:128px;height:128px;border-radius:40px;
  border:1px solid rgba(230,33,42,0.08);transform:rotate(18deg);transition:transform .45s ease,opacity .35s;
}
.act-feat:hover,.act-mini:hover{transform:translateY(-8px);box-shadow:none;border-color:rgba(230,33,42,0.14);background:#fff}
.act-feat:hover::after,.act-mini:hover::after{transform:rotate(28deg) scale(1.08);opacity:.9}
.act-feat .glyph,.act-mini .ic{
  width:58px;height:58px;border-radius:18px;background:linear-gradient(135deg,#fff0f2,#fff);
  display:grid;place-items:center;color:var(--red-deep);font-size:24px;
  border:1px solid rgba(230,33,42,0.10);transition:transform .35s,background .35s;
}
.act-feat .glyph{width:72px;height:72px;border-radius:22px;font-size:30px;margin-bottom:24px}
.act-feat:hover .glyph,.act-mini:hover .ic{transform:rotate(-8deg) scale(1.08);background:var(--red-light)}
.act-feat .badge{
  display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;
  background:rgba(230,33,42,0.08);color:var(--red-deep);font-size:12px;font-weight:800;
  align-self:flex-start;margin-bottom:14px;order:-1;
}
.act-feat h4,.act-mini h4{margin:0;color:var(--ink);font-weight:800;line-height:1.35}
.act-feat h4{font-size:26px}.act-mini h4{font-size:18px;margin-top:16px}
.act-feat p,.act-mini p{margin:12px 0 0;font-size:13px;line-height:1.75;color:var(--muted-2)}
.act-mini{min-height:196px}
.act-mini::before{
  content:'';position:absolute;left:26px;top:0;width:1px;height:26px;
  background:linear-gradient(180deg,rgba(230,33,42,0.28),transparent);
}
.visit-grid{margin-top:30px;display:flex;flex-wrap:wrap;justify-content:center;gap:20px}
.visit-chip{
  flex:0 0 auto;min-width:130px;padding:16px 20px;border-radius:18px;
  background:rgba(255,255,255,0.92);border:1px solid rgba(20,32,56,0.07);
  box-shadow:0 10px 24px rgba(20,32,56,0.06);
  display:flex;align-items:center;justify-content:center;gap:9px;
  color:var(--ink-2);font-weight:800;transition:transform .25s,border-color .25s,color .25s,box-shadow .25s;
}
.visit-chip::before{content:'';width:7px;height:7px;border-radius:999px;background:rgba(230,33,42,0.34)}
.visit-chip:hover{transform:translateY(-5px);color:var(--red-deep);border-color:rgba(230,33,42,0.16);box-shadow:0 16px 32px rgba(20,32,56,0.10)}
/* 生态合作伙伴 logo 卡片 */
.partner-lite{
  display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;margin-top:28px;
}
.partner-lite .partner-card{
  position:relative;
  min-height:158px;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;
  padding:24px 18px;
  background:linear-gradient(180deg,#fbfcfe 0%,#ffffff 100%);
  border:1px solid rgba(20,32,56,0.07);
  border-radius:20px;
  box-shadow:none;
  transition:transform .35s cubic-bezier(0.16,1,0.3,1), box-shadow .35s ease, border-color .35s ease, background .35s ease;
}
.partner-lite .partner-card:hover{
  transform:translateY(-5px);
  background:#ffffff;
  border-color:rgba(20,32,56,0.12);
  box-shadow:none;
}
.partner-logo{
  height:54px;width:100%;
  display:flex;align-items:center;justify-content:center;
}
.partner-logo img{
  max-height:100%;max-width:140px;object-fit:contain;
  transition:opacity .3s, transform .35s ease;
}
/* 白色/单色 logo：转灰 */
.partner-logo img.mono{filter:grayscale(100%) brightness(0);opacity:.55}
/* 彩色 logo：去白底 */
.partner-logo img.color{mix-blend-mode:multiply;opacity:.85}
.partner-lite .partner-card:hover .partner-logo img{opacity:1;transform:scale(1.04)}
.partner-logo-fallback{
  width:54px;height:54px;border-radius:16px;
  background:rgba(20,32,56,0.06);color:var(--ink-2);
  display:grid;place-items:center;font-size:22px;
}
.partner-name{
  font-size:14px;font-weight:700;color:var(--ink-2);line-height:1.45;text-align:center;
  transition:color .3s;
}
.partner-lite .partner-card:hover .partner-name{color:var(--ink)}


/* Section 5 — 核心成员：浅色大卡，左图右文 */
section[data-screen-label="05 Members"]{overflow:visible}

/* Experts Carousel */
.experts-carousel-wrap {
  position: relative;
  margin: 0 -24px;
  padding: 0 24px;
}
.experts-carousel {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
  scroll-behavior: smooth;
}
.experts-carousel::-webkit-scrollbar { 
  display: none;
}
.expert-page {
  flex: 0 0 100%;
  min-width: 100%;
  scroll-snap-align: start;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
  padding: 20px 0;
  align-content: start;
}
.expert-nav-btn {
  position: absolute;
  top: calc(50% - 24px);
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #fff;
  border: 1px solid var(--line);
  color: var(--ink-2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  box-shadow: 0 4px 12px rgba(20,32,56,0.06);
  z-index: 10;
  cursor: pointer;
  transition: all .3s ease;
  outline: none;
}
.expert-nav-btn:hover {
  color: var(--red);
  border-color: var(--red);
  box-shadow: 0 6px 16px rgba(230,33,42,0.12);
}
.expert-nav-btn.prev {
  left: -20px;
}
.expert-nav-btn.next {
  right: -20px;
}
.expert-dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
}
.expert-dots .dot {
  width: 32px;
  height: 4px;
  border-radius: 4px;
  background: rgba(20,32,56,0.1);
  transition: background .3s, width .3s;
  padding: 0;
  border: none;
  cursor: pointer;
}
.expert-dots .dot.active {
  background: var(--red);
  width: 48px;
}

.research-expert{
  position:relative;display:grid;grid-template-columns:200px 1fr;gap:0;
  min-height:210px;border-radius:24px;overflow:visible;
  background:#ffffff;
  border:0;
  box-shadow:none;
  transition:transform .45s cubic-bezier(.16,1,.3,1), box-shadow .45s ease, border-color .35s ease;
}
.research-expert:hover{
  transform:translateY(-6px);
  border-color:transparent;
  box-shadow:none;
}
.member-photo{
  position:relative;overflow:visible;
  isolation:isolate;
}
.member-photo::after{
  display:none;
}
.member-photo .img{
  position:absolute;left:-8px;right:-8px;bottom:0;top:auto;
  height:238px;
  background-size:auto 100%;background-position:center bottom;background-repeat:no-repeat;
  transition:transform .6s cubic-bezier(.16,1,.3,1);
  z-index:1;
  filter:drop-shadow(0 14px 24px rgba(20,32,56,0.14));
}
.research-expert:hover .member-photo .img{transform:translateY(-4px) scale(1.04)}
.member-photo .badge{
  position:absolute;top:14px;left:14px;z-index:2;
  padding:5px 11px;border-radius:999px;
  background:#ffffff;border:1px solid rgba(20,32,56,0.08);
  font-size:11px;font-weight:700;color:var(--ink-2);letter-spacing:.04em;
}
.member-body{
  padding:24px 30px;display:flex;flex-direction:column;justify-content:center;gap:12px;
  background:#ffffff;
  border-radius:0 24px 24px 0;
}
.member-body .head{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}
.member-body h4{
  margin:0;font-size:25px;font-weight:800;color:var(--ink);letter-spacing:.02em;
  position:relative;padding-left:0;line-height:1.2;
}
.member-body h4::before{
  display:none;
}
.member-body .role{
  align-self:flex-start;margin:0;
  padding:5px 11px;border-radius:999px;
  background:transparent;border:1px solid rgba(230,33,42,0.25);
  font-size:12px;line-height:1.45;color:var(--red-deep);font-weight:700;
}
.member-body .blurb{
  margin:2px 0 0;padding-left:14px;border-left:3px solid #e6eaf0;
  font-size:13.5px;line-height:1.75;color:var(--muted-3);
}
.member-body .skills{
  margin-top:4px;display:flex;flex-wrap:wrap;gap:8px;
}
.member-body .skill{
  display:inline-flex;align-items:center;gap:6px;
  padding:5px 10px;border-radius:999px;
  font-size:12px;font-weight:600;
  transition:transform .3s ease, filter .3s ease;
}
.member-body .skill:nth-child(3n+1){
  background:rgba(0,102,255,0.06);border:1px solid rgba(0,102,255,0.12);color:#0055ff;
}
.member-body .skill:nth-child(3n+2){
  background:rgba(255,136,0,0.06);border:1px solid rgba(255,136,0,0.12);color:#e67300;
}
.member-body .skill:nth-child(3n+3){
  background:rgba(0,184,148,0.06);border:1px solid rgba(0,184,148,0.12);color:#00997a;
}
.member-body .skill:hover{transform:translateY(-2px);filter:brightness(0.95)}

/* Section 6 — Entry */
.entry{
  position:relative;background:rgba(255,255,255,0.55);
  border:1px solid rgba(255,255,255,1);border-radius:24px;padding:42px;
  display:grid;grid-template-columns:1fr 1.1fr;gap:34px;align-items:stretch;
  box-shadow:inset 0 1px 0 rgba(255,255,255,0.95);overflow:hidden;
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
}
.entry::before{display:none}
.entry > *{position:relative;z-index:1}
.entry h3{margin:0 0 18px;font-size:22px;font-weight:800;color:var(--ink-2);display:flex;align-items:center;gap:10px}
.entry h3::before{content:'';width:10px;height:10px;border-radius:999px;background:var(--red);box-shadow:0 0 0 6px rgba(255,20,69,0.08)}
.entry-conditions{
  background:rgba(255,255,255,0.62);
  border:1px solid rgba(255,255,255,0.95);
  border-radius:20px;padding:26px;
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  box-shadow:inset 0 1px 0 rgba(255,255,255,0.95);
}
.entry-conditions ul{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:12px}
.entry-conditions li{display:flex;gap:12px;align-items:flex-start;font-size:14px;color:var(--ink-2);line-height:1.7}
.entry-conditions .icn{color:var(--red-deep);background:var(--red-light);width:26px;height:26px;border-radius:9px;display:grid;place-items:center;font-size:11px;flex:0 0 auto;margin-top:1px}
.entry-flow{
  background:rgba(255,255,255,0.62);
  border:1px solid rgba(255,255,255,0.95);
  border-radius:20px;padding:26px;
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  box-shadow:inset 0 1px 0 rgba(255,255,255,0.95);
}
.entry-flow ol{list-style:none;margin:0;padding:0;display:grid;gap:14px}
.entry-flow li{display:grid;grid-template-columns:42px 1fr;gap:14px;align-items:center;position:relative}
.entry-flow li + li::before{content:'';position:absolute;left:20px;top:-14px;width:2px;height:14px;background:linear-gradient(180deg,rgba(255,20,69,0.30),rgba(255,20,69,0))}
.entry-flow .step{width:42px;height:42px;border-radius:14px;background:linear-gradient(135deg,var(--red),var(--red-soft));color:#fff;display:grid;place-items:center;font-family:Inter,sans-serif;font-weight:800;font-size:14px;box-shadow:0 12px 24px rgba(230,33,42,0.18)}
.entry-flow li.done::before{background:linear-gradient(180deg,rgba(255,20,69,0.30),rgba(34,197,94,0.24))}
.entry-flow li.done .step{background:linear-gradient(135deg,#22c55e,#16a34a);box-shadow:0 12px 24px rgba(34,197,94,0.18);font-size:16px}
.entry-flow .txt{font-size:14px;color:var(--ink-2);line-height:1.7;padding-top:0}



/* 计划走访交流企业 — section background same as homepage 合作客户 */
.visit-section{
  position:relative;isolation:isolate;
  background:linear-gradient(180deg, rgba(251,251,253,0.92) 0%, rgba(245,248,252,0.88) 100%);
}
.visit-section::before{
  content:'';position:absolute;inset:0;z-index:-1;
  background:url('/assets/bg/section-clients.jpg') center / 100% auto no-repeat;
  opacity:0.25;pointer-events:none;
}

/* ═══════════ Premium polish & clearer hierarchy (page-scoped) ═══════════ */
body[data-page="ai-research"] .section{padding:54px 0}

/* Section headers — refined flanking accents + tighter type scale */
body[data-page="ai-research"] .section-head{margin-bottom:26px}
body[data-page="ai-research"] .section-head h2{
  font-size:32px;font-weight:800;letter-spacing:0.01em;color:var(--ink);gap:16px;
}
body[data-page="ai-research"] .section-head h2 .bar{
  width:26px;height:3px;border-radius:999px;border:0;box-shadow:none;
  background:linear-gradient(90deg, rgba(255,20,69,0), var(--red));
}
body[data-page="ai-research"] .section-head h2 .bar:last-child{
  background:linear-gradient(90deg, var(--red), rgba(255,20,69,0));
}
body[data-page="ai-research"] .section-head p{
  font-size:15.5px;color:var(--muted-2);margin-top:8px;letter-spacing:0.02em;font-weight:400;
}

/* 关于 AI 智研会 — elevated statement block */
body[data-page="ai-research"] #intro .intro{
  position:relative;max-width:920px;margin:0 auto;
  padding:58px 56px 52px!important;
  background:linear-gradient(160deg,#ffffff 0%,#fbfcff 58%,#fff6f8 100%);
  border:1px solid rgba(20,32,56,0.06);
  box-shadow:none;
}
body[data-page="ai-research"] #intro .intro::before{
  content:'';position:absolute;left:50%;top:30px;transform:translateX(-50%);
  width:48px;height:4px;border-radius:999px;
  background:linear-gradient(90deg,var(--red),var(--red-soft));
}
body[data-page="ai-research"] #intro .intro p{
  font-size:20px!important;line-height:1.9!important;color:var(--ink-2)!important;
  font-weight:500;max-width:760px;margin:14px auto 0!important;
}

/* 核心定位 — layered surface + reveal accent stroke + deeper icon */
body[data-page="ai-research"] .pos-card{
  background:linear-gradient(180deg,#ffffff 0%,#fcfdff 100%);
  border:1px solid rgba(20,32,56,0.06);
  box-shadow:0 10px 30px rgba(20,32,56,0.05);
  min-height:150px;
  padding:32px 22px 22px 126px;
  overflow:visible;
}
body[data-page="ai-research"] .pos-card::after{
  content:'';position:absolute;left:0;top:0;width:100%;height:3px;z-index:2;
  background:linear-gradient(90deg,var(--red),var(--red-soft));
  transform:scaleX(0);transform-origin:left;transition:transform .45s cubic-bezier(.2,.8,.2,1);
}
body[data-page="ai-research"] .pos-card:hover::after{transform:scaleX(1)}
body[data-page="ai-research"] .pos-card .ic{
  position:absolute;left:14px;top:-18px;z-index:3;
  width:92px;height:92px;border-radius:0;margin:0;
  background:transparent;border:0;color:inherit;font-size:0;
  box-shadow:none;
}
body[data-page="ai-research"] .pos-card .ic img{
  width:88px;height:88px;object-fit:contain;display:block;
}
body[data-page="ai-research"] .pos-card:hover .ic{transform:translateY(-5px) rotate(-4deg) scale(1.06)}
body[data-page="ai-research"] .pos-card h4{font-size:20px}
body[data-page="ai-research"] .pos-card p{margin-top:8px;font-size:13px;line-height:1.65}

/* Activity feature icon — soft depth */
body[data-page="ai-research"] .act-feat .glyph{box-shadow:0 14px 28px rgba(230,33,42,0.12)}

/* 核心成员 — sharpen text hierarchy */
body[data-page="ai-research"] .member-body h4{font-size:22px}

/* 准入机制 — glass panels */
body[data-page="ai-research"] .entry{box-shadow:inset 0 1px 0 rgba(255,255,255,0.95)}
body[data-page="ai-research"] .entry-conditions,
body[data-page="ai-research"] .entry-flow{box-shadow:inset 0 1px 0 rgba(255,255,255,0.95)}

/* 核心定位 — background same as homepage 资质认证 */
body[data-page="ai-research"] .section[data-screen-label="03 Position"]::before{
  background-image:url('/assets/bg/section-cert.jpg')!important;
  background-size:100% auto!important;
  opacity:0.25!important;
}
/* 准入机制 — background same as homepage 客户案例 */
body[data-page="ai-research"] .section[data-screen-label="07 Entry"]{
  position:relative;isolation:isolate;
  background:linear-gradient(180deg, rgba(251,251,253,0.92) 0%, rgba(245,248,252,0.88) 100%);
}
body[data-page="ai-research"] .section[data-screen-label="07 Entry"]::before{
  content:'';position:absolute;inset:0;z-index:-1;
  background:url('/assets/bg/section-cases.png') center / 100% auto no-repeat;
  opacity:0.25;pointer-events:none;
}

/* Bottom CTA banner */
#cta{padding:140px 0 0 !important; margin-bottom: 0 !important; overflow:visible; background:transparent !important;}
.cta-banner{
  position:relative;color:#fff;
  background:linear-gradient(120deg, #FC2412 0%, #FF1445 55%, #E31136 100%);
  overflow:visible;
}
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



</style>
