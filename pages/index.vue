<script setup>
import { fillMarquee as runFillMarquee, initReveal } from '~/composables/useSiteEffects'

useHead({
  title: "51CTO 企业学院 — 数智化人才发展解决方案领导者",
  bodyAttrs: {
    'data-page': "index",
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
    (function slowHeroVideo(){
        const v = document.querySelector('.home-hero .hero-video');
        if(!v) return;
        const rate = 0.4;
        const apply = () => { try { v.playbackRate = rate; } catch(e){} };
        apply();
        v.addEventListener('loadedmetadata', apply);
        v.addEventListener('play', apply);
      })();
    
      // Client logos
      const logos = ['yidong','liantong','dianxin','gongshang','zhaoshang','zhongguoyinhang','nongye','guangda','pingan','huawei','baidu','tencent','jd','xiaomi','didi','shunfeng','meidi','haier','mengniu','guojia','zhonghaiyou','zhongchuanbo','zhongguangshe','yiqi','dongfeng','sanyi','kunlun','jingang','tsinghua','wuhan'];
      fillMarquee('logo-row1', logos.slice(0, 12));
      fillMarquee('logo-row2', logos.slice(9, 21));
      fillMarquee('logo-row3', logos.slice(18));
    
      // Stats counter animation — counts up when scrolled into view, stops when leaving
      (function initStats(){
        const nums = document.querySelectorAll('.stat .num');
        if(!nums.length) return;
        const targets = new Map();
        nums.forEach(el => {
          const small = el.querySelector('small');
          const suffix = small ? small.outerHTML : '';
          // Get the leading numeric value
          const raw = el.firstChild ? el.firstChild.textContent.trim() : el.textContent.trim();
          const n = parseInt(raw.replace(/\D/g,''), 10) || 0;
          targets.set(el, { n, suffix, current: 0 });
          el.innerHTML = '0' + suffix;
        });
        let raf = 0, animating = false;
        function animate(){
          let stillRunning = false;
          targets.forEach((t, el) => {
            if(t.current < t.n){
              // Easing: faster at start, decel
              const step = Math.max(1, Math.ceil((t.n - t.current) / 18));
              t.current = Math.min(t.n, t.current + step);
              el.innerHTML = t.current.toLocaleString() + t.suffix;
              stillRunning = true;
            }
          });
          if(stillRunning) raf = requestAnimationFrame(animate);
          else animating = false;
        }
        function start(){
          if(animating) return;
          animating = true;
          // Reset and animate
          targets.forEach((t, el) => {
            t.current = 0;
            el.innerHTML = '0' + t.suffix;
          });
          raf = requestAnimationFrame(animate);
        }
        function stop(){
          animating = false;
          cancelAnimationFrame(raf);
        }
        const io = new IntersectionObserver((entries) => {
          entries.forEach(e => {
            if(e.isIntersecting) start();
            else stop();
          });
        }, { threshold: 0.25 });
        document.querySelectorAll('section [data-screen-label="06 Stats"], section[data-screen-label="06 Stats"]').forEach(s => io.observe(s));
        // fallback if section selector misses
        const statsSection = document.querySelector('.stats')?.closest('section');
        if(statsSection) io.observe(statsSection);
      })();
    
      // Experts poster: click + hover to expand
      const posters = document.querySelectorAll('.expert-poster');
      posters.forEach(p => {
        p.addEventListener('mouseenter', () => {
          posters.forEach(x => x.classList.remove('is-open'));
          p.classList.add('is-open');
        });
        p.addEventListener('click', () => {
          posters.forEach(x => x.classList.remove('is-open'));
          p.classList.add('is-open');
        });
      });
    
      // Cases data
      const caseData = [
        { name:'某运营商', title:'AI 技能竞赛', p1:'设置提示词应用和智能体开发双赛道。', p2:'推动围绕业务痛点开发 AI 应用。', p3:'沉淀多类智能体和业务方案。', bg:'/assets/case_bg/case-7.jpeg', link: '/cases/14' },
        { name:'某国有行', title:'大数据应用建模实战培训', p1:'面向管理者及跨条线团队。', p2:'围绕真实业务分组开展理论学习、行动学习、课后辅导和答辩路演。', p3:'形成课题报告和汇报成果。', bg:'/assets/case_bg/case-2.jpg', link: '/cases/2' },
        { name:'某国有行', title:'金融业务 AI 落地场景识别', p1:'切入银行对公和信贷核心场景。', p2:'完成流程梳理、痛点识别、机会点挖掘。', p3:'产出技术需求分析和试点规划。', bg:'/assets/case_bg/case-3.jpg', link: '/cases/3' },
        { name:'某能源企业', title:'AI 专业人才体系化培养项目', p1:'包含角色划分、能力模型。', p2:'覆盖线上筛选、线下实训和训后实践。', p3:'形成从人员盘点、能力提升到实践转化的完整路径。', bg:'/assets/case_bg/case-4.jpg', link: '/cases/4' },
        { name:'某保险公司', title:'大模型调优训练营', p1:'面向数据中心技术人员。', p2:'覆盖大模型部署、开发框架、垂直领域微调。', p3:'掌握模型剪枝和压缩等关键工程环节。', bg:'/assets/case_bg/case-5.jpg', link: '/cases/5' },
      ];
      const iconMapping = {
        '某运营商': 'fa-satellite-dish',
        '某国有行': 'fa-landmark-flag',
        '某能源企业': 'fa-bolt',
        '某保险公司': 'fa-shield-halved',
        '某能源科技公司': 'fa-solar-panel',
        '某银行': 'fa-piggy-bank',
        '某大型云服务商': 'fa-cloud'
      };
    
      const tabsEl = document.getElementById('case-tabs');
      tabsEl.innerHTML = caseData.map((c,i) => {
        let iconClass = iconMapping[c.name] || 'fa-tag';
        // Fallbacks if mapping fails
        if (iconClass === 'fa-tag') {
          if (c.name.includes('银行') || c.name.includes('股份行') || c.name.includes('国有行')) iconClass = 'fa-building-columns';
          else if (c.name.includes('能源')) iconClass = 'fa-bolt';
          else if (c.name.includes('保险')) iconClass = 'fa-shield-halved';
        }
        return `<button class="case-tab ${i===0?'active':''}" data-i="${i}"><span><i class="fas ${iconClass}"></i>${c.name}</span></button>`;
      }).join('');
      function renderCase(i){
        const d = caseData[i];
        const content = document.getElementById('case-content');
        const panel = document.getElementById('case-panel');
        
        content.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        panel.style.transition = 'background-image 0.4s ease, box-shadow 0.35s';
        
        content.style.opacity = '0';
        content.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
          content.innerHTML = `
            <h3>${d.title}</h3>
            <div class="pts">
              <div class="pt"><p>${d.p1}</p></div>
              <div class="pt"><p>${d.p2}</p></div>
              <div class="pt"><p>${d.p3}</p></div>
            </div>`;
          if(d.link) { panel.href = d.link; } else { panel.removeAttribute('href'); }
          panel.style.backgroundImage = `linear-gradient(135deg,rgba(0,0,0,0.55) 0%,rgba(0,0,0,0.25) 60%,rgba(0,0,0,0.05) 100%), url('${d.bg}')`;
          panel.style.backgroundSize = 'cover';
          panel.style.backgroundPosition = 'center';
          
          requestAnimationFrame(() => {
            content.style.opacity = '1';
            content.style.transform = 'translateY(0)';
          });
        }, 250);
      }
      tabsEl.addEventListener('click', e => {
        const b = e.target.closest('.case-tab'); if(!b) return;
        tabsEl.querySelectorAll('.case-tab').forEach(t=>t.classList.remove('active'));
        b.classList.add('active');
        renderCase(+b.dataset.i);
      });
      // Initial paint with first bg (remove the ::after fallback by overriding)
      document.getElementById('case-panel').style.background = '#1c1c24';
      renderCase(0);
  } finally {
    document.addEventListener = originalDocumentAdd
    window.addEventListener = originalWindowAdd
  }
})
</script>

<template>
<!-- ─── Hero ─── -->
<section class="hero home-hero" data-screen-label="01 Hero">
  <div class="hero-video-wrap" aria-hidden="true">
    <video class="hero-video" autoplay muted loop playsinline preload="auto">
      <source src="/assets/video/home-hero.mp4" type="video/mp4">
    </video>
  </div>
  <div class="container">
    <div class="hero-copy reveal in">
      <h1>数智化人才发展<br>解决方案领导者</h1>
      <p class="hero-sub">2000 + 企业的数智化人才培养伙伴</p>
      <div class="hero-actions">
        <a class="btn btn-primary js-trial-btn" href="#" data-type="consult">免费预约咨询 <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>

    <div class="industry-cards reveal delay-1">
      <div class="ind-card"><div class="ic-icon op"></div><div><div class="ic-title">运营商</div><div class="ic-desc">运营商数智人才建设实战伙伴</div></div></div>
      <div class="ind-card"><div class="ic-icon fi"></div><div><div class="ic-title">金融业</div><div class="ic-desc">金融合规人才赋能专家</div></div></div>
      <div class="ind-card"><div class="ic-icon gv"></div><div><div class="ic-title">其他国央企</div><div class="ic-desc">国央企人才体系落地服务商</div></div></div>
    </div>
  </div>
</section>

<!-- ─── 产品服务体系 ─── -->
<section class="section" id="services" data-screen-label="02 Services">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>产品服务体系<span class="bar"></span></h2>
      <p>围绕企业“学、练、评、用”的人才发展链路，提供平台、课程与咨询组合方案。</p>
    </div>
    <div class="services-panel reveal delay-1">
      <div class="service">
        <div class="bg-glyph"><i class="fas fa-laptop-code"></i></div>
        <div class="s-img platform"></div>
        <div class="s-body">
          <h3>在线学习平台</h3>
          <p>企业级智能学习底座，支撑从课程学习到能力追踪的闭环运营。</p>
          <a class="more" href="#">了解更多 <i class="fas fa-arrow-right"></i></a>
        </div>
      </div>
      <div class="service featured">
        <div class="bg-glyph"><i class="fas fa-graduation-cap"></i></div>
        <div class="s-img training"></div>
        <div class="s-body">
          <h3>实战培训</h3>
          <p>围绕真实业务课题设计训练营，让学习结果直接服务岗位提效。</p>
          <a class="more" href="/course">了解更多 <i class="fas fa-arrow-right"></i></a>
        </div>
      </div>
      <div class="service">
        <div class="bg-glyph"><i class="fas fa-chart-line"></i></div>
        <div class="s-img consult"></div>
        <div class="s-body">
          <h3>人才咨询</h3>
          <p>从人才标准、能力盘点到培养方案，帮助企业搭建可落地体系。</p>
          <a class="more" href="/consulting">了解更多 <i class="fas fa-arrow-right"></i></a>
        </div>
      </div>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="#" class="btn btn-primary js-trial-btn btn-sweep" data-type="demo" style="padding: 0 40px; height: 48px; font-size: 16px;">预约演示 <i class="fas fa-arrow-right" style="margin-left:8px;"></i></a>
    </div>
  </div>
</section>

<!-- ─── 实战项目课程 ─── -->
<section class="section alt" data-screen-label="03 Courses">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>实战项目课程<span class="bar"></span></h2>
      <p>课程不止于知识讲解，更强调真实业务问题拆解、项目产出和训后能力迁移。</p>
    </div>
    <div class="courses reveal delay-1">
      <article class="course">
        <div class="thumb" style="background-image:url('/assets/home/home-course-1.png')"><span class="industry-tag">通用</span></div>
        <div class="body">
          <h4>大模型工程化落地实战训练营</h4>
          <p class="course-desc">从需求识别、RAG 架构到模型部署，适合推进 AI 应用试点的技术团队。</p>
          <div class="meta">12 周 · 训战结合</div>
          <span class="tag">大模型 · LLM</span>
        </div>
      </article>
      <article class="course">
        <div class="thumb" style="background-image:url('/assets/home/home-course-2.png')"><span class="industry-tag">通用</span></div>
        <div class="body">
          <h4>数据治理与指标体系构建</h4>
          <p class="course-desc">围绕数据标准、指标口径和治理机制，帮助业务与数据团队形成统一语言。</p>
          <div class="meta">8 周 · 业务+数据+IT</div>
          <span class="tag">数据治理</span>
        </div>
      </article>
      <article class="course">
        <div class="thumb" style="background-image:url('/assets/home/home-course-3.png')"><span class="industry-tag">通用</span></div>
        <div class="body">
          <h4>云原生与 Kubernetes 架构实战</h4>
          <p class="course-desc">聚焦容器平台建设、服务治理和生产环境稳定性，提升架构落地能力。</p>
          <div class="meta">10 周 · 含生产环境演练</div>
          <span class="tag">云原生</span>
        </div>
      </article>
      <article class="course">
        <div class="thumb" style="background-image:url('/assets/home/home-course-4.png')"><span class="industry-tag">金融</span></div>
        <div class="body">
          <h4>金融合规人才能力提升计划</h4>
          <p class="course-desc">结合监管要求、风控场景和科技应用，提升金融团队合规与创新协同能力。</p>
          <div class="meta">6 周 · 监管视角 + 实战</div>
          <span class="tag">合规风控</span>
        </div>
      </article>
      <article class="course">
        <div class="thumb" style="background-image:url('/assets/home/home-course-5.png')"><span class="industry-tag">通用</span></div>
        <div class="body">
          <h4>B 端产品经理进阶训练营</h4>
          <p class="course-desc">覆盖需求洞察、方案设计、数据验证和跨部门协作，沉淀产品方法论。</p>
          <div class="meta">10 周 · 真实需求</div>
          <span class="tag">产品经理</span>
        </div>
      </article>
      <article class="course">
        <div class="thumb" style="background-image:url('/assets/home/home-course-6.png')"><span class="industry-tag">运营商</span></div>
        <div class="body">
          <h4>运营商一线数字化运营特训</h4>
          <p class="course-desc">面向一线经营、渠道运营和客户服务场景，提升数据化运营和问题拆解能力。</p>
          <div class="meta">8 周 · 一线场景</div>
          <span class="tag">数字化运营</span>
        </div>
      </article>
      <article class="course">
        <div class="thumb" style="background-image:url('/assets/home/home-course-7.png')"><span class="industry-tag">通用</span></div>
        <div class="body">
          <h4>企业级 DevOps 实战训练营</h4>
          <p class="course-desc">打通研发、测试、发布和运维流程，帮助团队建立持续交付实践体系。</p>
          <div class="meta">10 周 · 全流程演练</div>
          <span class="tag">DevOps</span>
        </div>
      </article>
      <article class="course">
        <div class="thumb" style="background-image:url('/assets/home/home-course-8.png')"><span class="industry-tag">通用</span></div>
        <div class="body">
          <h4>AI 产品经理 0-1 训练营</h4>
          <p class="course-desc">从 AI 场景判断、原型设计到商业闭环，适合产品与业务骨干快速转型。</p>
          <div class="meta">8 周 · AI 与业务结合</div>
          <span class="tag">AI 产品</span>
        </div>
      </article>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="/course" class="btn btn-ghost" style="background:#fff;border-color:var(--line);box-shadow:var(--shadow-card);">查看更多课程 <i class="fas fa-arrow-right"></i></a>
    </div>
  </div>
</section>

<!-- ─── 实战专家 ─── -->
<section class="section" data-screen-label="04 Experts">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>实战专家<span class="bar"></span></h2>
      <p>来自 AI、云原生、架构、产品与数据领域的一线专家，参与课程设计、授课和项目辅导。</p>
    </div>
    <div class="experts reveal delay-1" id="experts">
      <div class="expert-poster is-open" data-i="0">
        <div class="photo" style="background-image:url('/assets/teachers/1.png')"></div>
        <div class="info">
          <div class="name-row"><h4>齐老师</h4></div>
          <div class="role">资深架构设计师</div>
          <div class="blurb">21年金融与互联网软件研发、设计、架构、管理经验，先后在多家头部机构任职架构与管理工作。</div>
        </div>
      </div>
      <div class="expert-poster" data-i="1">
        <div class="photo" style="background-image:url('/assets/teachers/2.png')"></div>
        <div class="info">
          <div class="name-row"><h4>刘老师</h4></div>
          <div class="role">原58同城、京东商城资深架构师</div>
          <div class="blurb">16年以上头部互联网大厂工作及授课经验，9年企业软件、7年互联网软件开发。</div>
        </div>
      </div>
      <div class="expert-poster" data-i="2">
        <div class="photo" style="background-image:url('/assets/teachers/3.png')"></div>
        <div class="info">
          <div class="name-row"><h4>卢老师</h4></div>
          <div class="role">原平安子公司AI团队负责人</div>
          <div class="blurb">具有10年培训经验，13年技术从业经验，具备AI算法-性能加速-业务落地技术栈；专注AI算法研发与工程落地。</div>
        </div>
      </div>
      <div class="expert-poster" data-i="3">
        <div class="photo" style="background-image:url('/assets/teachers/4.png')"></div>
        <div class="info">
          <div class="name-row"><h4>崔老师</h4></div>
          <div class="role">数秦科技首席科学家兼副总裁</div>
          <div class="blurb">十年跨国企业实战，主导能源行业AI转型，AI技术功底深厚。</div>
        </div>
      </div>
      <div class="expert-poster" data-i="4">
        <div class="photo" style="background-image:url('/assets/teachers/5.png')"></div>
        <div class="info">
          <div class="name-row"><h4>张老师</h4></div>
          <div class="role">100+企业办公自动化内训师</div>
          <div class="blurb">参与多个RPA（机器人流程自动化）项目，涉及金融、电商等多个行业，成功帮助企业实现业务流程的优化和效率的提升。</div>
        </div>
      </div>
      <div class="expert-poster" data-i="5">
        <div class="photo" style="background-image:url('/assets/teachers/6.png')"></div>
        <div class="info">
          <div class="name-row"><h4>彭老师</h4></div>
          <div class="role">原百度搜索-产品经理</div>
          <div class="blurb">武汉大学计算机系毕业，13年中国顶级互联网公司设计与管理经验。</div>
        </div>
      </div>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="/course" class="btn btn-ghost" style="background:#fff;border-color:var(--line);box-shadow:var(--shadow-card);">查看更多专家 <i class="fas fa-arrow-right"></i></a>
    </div>
  </div>
</section>

<!-- ─── 客户案例 (tabs) ─── -->
<section class="section alt" data-screen-label="05 Cases">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>客户案例<span class="bar"></span></h2>
      <p>沉淀金融、能源、国央企等行业实践，把培训项目与组织能力建设结合起来。</p>
    </div>
    <div class="cases-wrap reveal delay-1">
      <div class="case-tabs" id="case-tabs"></div>
      <a href="/cases/1" class="case-panel" id="case-panel">
        <div class="case-content" id="case-content"></div>
        <div class="case-panel-arrow"><i class="fas fa-arrow-right"></i></div>
      </a>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="/cases" class="btn btn-ghost" style="background:#fff;border-color:var(--line);box-shadow:var(--shadow-card);">查看更多案例 <i class="fas fa-arrow-right"></i></a>
    </div>
  </div>
</section>

<!-- ─── 关键数据 ─── -->
<section class="section" data-screen-label="06 Stats">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>关键数据<span class="bar"></span></h2>
      <p>依托 51CTO 长期积累的技术内容、专家生态与企业服务经验，为企业培养提供持续支撑。</p>
    </div>
    <div class="stats reveal delay-1" style="margin-bottom:36px">
      <div class="stat"><div class="num">3000<small>万+</small></div><div class="label">注册用户</div></div>
      <div class="stat"><div class="num">32000<small>+</small></div><div class="label">原创实战视频课程</div></div>
      <div class="stat"><div class="num">850<small>万+</small></div><div class="label">学习用户</div></div>
      <div class="stat"><div class="num">94<small>万+</small></div><div class="label">视频总数量</div></div>
      <div class="stat"><div class="num">12000<small>+</small></div><div class="label">汇聚技术专家</div></div>
    </div>
    <div class="stats reveal delay-2">
      <div class="stat"><div class="num">300<small>万+</small></div><div class="label">技术博文</div></div>
      <div class="stat"><div class="num">25000<small>+</small></div><div class="label">长期合作企业</div></div>
      <div class="stat"><div class="num">46<small>万+</small></div><div class="label">技术题库</div></div>
      <div class="stat"><div class="num">1800<small>+</small></div><div class="label">服务高校客户</div></div>
      <div class="stat"><div class="num">2000<small>+</small></div><div class="label">技术学习路径</div></div>
    </div>
  </div>
</section>

<!-- ─── 合作客户 ─── -->
<section class="section alt" data-screen-label="07 Clients">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>合作客户<span class="bar"></span></h2>
      <p>覆盖运营商、金融、互联网、制造、能源与高校等多类组织，服务不同阶段的人才发展需求。</p>
    </div>
    <div class="marquee-mask reveal delay-1">
      <div class="marquee" id="logo-row1"></div>
      <div class="marquee rev" id="logo-row2"></div>
      <div class="marquee" id="logo-row3"></div>
    </div>
  </div>
</section>

<!-- ─── 行业研究 & 白皮书 ─── -->
<section class="section" data-screen-label="08 Resources">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>行业研究 &amp; 白皮书<span class="bar"></span></h2>
      <p>通过行业报告、能力模型和实践案例，帮助企业判断技术趋势并制定培养规划。</p>
    </div>
    <div class="resources reveal delay-1">
      <div class="res-main">
        <div>
          <div class="tag"><span class="dot"></span>年度重磅发布</div>
          <h3>企业 AI 人才白皮书：<br>挑战、战略与实践</h3>
          <p>全面解析企业在 AI 时代的组织转型挑战，深入探讨 AI 人才的能力模型与培养战略，为您提供可落地的实战指引与标杆案例。</p>
          <a class="btn btn-white js-trial-btn" href="#" data-type="material"><i class="fas fa-download"></i> 立即获取</a>
        </div>
        <div><img src="/assets/whitepaper/企业AI人才白皮书.png" alt="白皮书封面"></div>
      </div>
      <div class="res-list">
        <div class="res-item nav-cta" data-type="material">
          <div class="thumb"><img src="/assets/whitepaper/企业数字人才发展一体化白皮书.png" alt=""></div>
          <div><h5>企业数字人才发展一体化白皮书</h5><div class="meta"><i class="fas fa-file-pdf" style="color:#E6212A"></i> PDF 报告</div></div>
          <span class="get-btn js-trial-btn" data-type="material">立即获取</span>
        </div>
        <div class="res-item nav-cta" data-type="material">
          <div class="thumb"><img src="/assets/whitepaper/2024数字人才白皮书.png" alt=""></div>
          <div><h5>2024 数字人才白皮书</h5><div class="meta"><i class="fas fa-file-pdf" style="color:#E6212A"></i> PDF 报告</div></div>
          <span class="get-btn js-trial-btn" data-type="material">立即获取</span>
        </div>
        <div class="res-item nav-cta" data-type="material">
          <div class="thumb"><img src="/assets/whitepaper/企业AI人才能力图谱.png" alt=""></div>
          <div><h5>企业AI人才能力图谱</h5><div class="meta"><i class="fas fa-file-pdf" style="color:#E6212A"></i> PDF 报告</div></div>
          <span class="get-btn js-trial-btn" data-type="material">立即获取</span>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ─── 培训资质 & 荣誉奖项 ─── -->
<section class="section alt" data-screen-label="09 Honors">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>培训资质 &amp; 荣誉奖项<span class="bar"></span></h2>
      <p>多项行业认证与生态合作资质，为课程交付、人才评价和企业项目实施提供背书。</p>
    </div>
    <div class="honors-cloud reveal delay-1">
      <div class="honor-chip"><i class="fas fa-medal"></i><span>国家高新技术企业</span></div>
      <div class="honor-chip"><i class="fas fa-award"></i><span>工信部新型信息消费示范项目百强</span></div>
      <div class="honor-chip"><i class="fas fa-id-card-clip"></i><span>工信部人才评价和能力提升承担机构</span></div>
      <div class="honor-chip"><i class="fas fa-flag"></i><span>工信部信创人才考试评价机构</span></div>
      <div class="honor-chip"><i class="fas fa-graduation-cap"></i><span>教育部产学合作协同育人项目单位</span></div>
      <div class="honor-chip"><i class="fas fa-building-columns"></i><span>北京市高精尖产业技能提升培训机构</span></div>
      <div class="honor-chip"><i class="fas fa-star"></i><span>北京市“专精特新”中小企业</span></div>
      <div class="honor-chip"><i class="fas fa-handshake"></i><span>中国企业教育培训联盟认证 (ETEA) 单位</span></div>
      <div class="honor-chip"><i class="fas fa-cube"></i><span>华为优选级授权培训合作伙伴</span></div>
      <div class="honor-chip"><i class="fas fa-mobile-screen"></i><span>华为 HarmonyOS 授权培训伙伴</span></div>
      <div class="honor-chip"><i class="fas fa-globe"></i><span>中国国际人才交流基金会授权培训机构</span></div>
      <div class="honor-chip"><i class="fab fa-java"></i><span>甲骨文 Oracle 中国区首家在线培训合作单位</span></div>
    </div>
  </div>
</section>

<!-- ─── 资质认证 ─── -->
<section class="section cert-section" data-screen-label="10 Cert">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>资质认证<span class="bar"></span></h2>
      <p>从质量管理、信息安全到行业许可，保障企业培训服务的稳定交付与合规要求。</p>
    </div>
    <div class="cert-board reveal delay-1">
      <article class="cert-medal">
        <div class="medal"><img src="/assets/cert/cert-1.png" alt="ISO 9001"></div>
        <span class="cert-tag">国际标准</span>
        <h4>ISO 9001</h4>
        <p>质量管理体系认证</p>
      </article>
      <article class="cert-medal">
        <div class="medal"><img src="/assets/cert/cert-2.png" alt="ISO 27001"></div>
        <span class="cert-tag">信息安全</span>
        <h4>ISO 27001</h4>
        <p>信息安全管理体系认证</p>
      </article>
      <article class="cert-medal">
        <div class="medal"><img src="/assets/cert/cert-3.png" alt="网络等级保护"></div>
        <span class="cert-tag">国家级</span>
        <h4>网络等级保护</h4>
        <p>国家信息安全三级认证</p>
      </article>
      <article class="cert-medal">
        <div class="medal"><img src="/assets/cert/cert-4.png" alt="人力资源许可"></div>
        <span class="cert-tag">行业资质</span>
        <h4>人力资源许可</h4>
        <p>人力资源服务许可证资质</p>
      </article>
    </div>
  </div>
</section>

<!-- ─── Grand CTA ─── -->
<section class="section" id="cta" data-screen-label="11 CTA">
  <div class="cta-banner reveal">
    <div class="container cta-banner-inner">
      <div class="cta-banner-copy">
        <h3>开启您的数智化人才发展之旅</h3>
        <p>从能力盘点到训战落地，与 51CTO 资深专家共创专属解决方案。</p>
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
/* Page-specific overrides */
body[data-page="index"],
body[data-page="index"] input,
body[data-page="index"] button,
body[data-page="index"] textarea,
body[data-page="index"] select{
  font-family:"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Helvetica Neue",Helvetica,Arial,sans-serif;
  -webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;
}
body[data-page="index"] .section{padding:48px 0}
body[data-page="index"] .section{
  overflow:hidden;
  background:linear-gradient(180deg,#fff 0%,#fff 100%);
}
body[data-page="index"] .section.alt{
  background:linear-gradient(180deg,#FBFBFD 0%,#F5F8FC 100%);
}
body[data-page="index"] .cert-section{
  position:relative;isolation:isolate;
  background:linear-gradient(180deg, rgba(251,251,253,0.92) 0%, rgba(244,246,251,0.88) 100%);
}
body[data-page="index"] .cert-section::before{
  content:'';position:absolute;inset:0;z-index:-1;
  background:url('/assets/bg/section-cert.jpg') center / 100% auto no-repeat;
  opacity:0.25;pointer-events:none;
}
body[data-page="index"] .section[data-screen-label="07 Clients"]{
  position:relative;isolation:isolate;
  background:linear-gradient(180deg, rgba(251,251,253,0.92) 0%, rgba(245,248,252,0.88) 100%);
}
body[data-page="index"] .section[data-screen-label="07 Clients"]::before{
  content:'';position:absolute;inset:0;z-index:-1;
  background:url('/assets/bg/section-clients.jpg') center / 100% auto no-repeat;
  opacity:0.25;pointer-events:none;
}
body[data-page="index"] .section[data-screen-label="05 Cases"]{
  position:relative;isolation:isolate;
  background:linear-gradient(180deg, rgba(251,251,253,0.92) 0%, rgba(245,248,252,0.88) 100%);
}
body[data-page="index"] .section[data-screen-label="05 Cases"]::before{
  content:'';position:absolute;inset:0;z-index:-1;
  background:url('/assets/bg/section-cases.png') center / 100% auto no-repeat;
  opacity:0.25;pointer-events:none;
}
body[data-page="index"] .section[data-screen-label="03 Courses"]{
  position:relative;isolation:isolate;
  background:linear-gradient(180deg, rgba(251,251,253,0.92) 0%, rgba(245,248,252,0.88) 100%);
}
body[data-page="index"] .section[data-screen-label="03 Courses"]::before{
  content:'';position:absolute;inset:0;z-index:-1;
  background:url('/assets/bg/section-courses.jpg') center / cover no-repeat;
  opacity:0.45;pointer-events:none;
}
body[data-page="index"] .section[data-screen-label="03 Courses"] .course{
  background:rgba(255,255,255,0.55);
  border:1px solid rgba(255,255,255,1);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  box-shadow:0 4px 12px rgba(28,39,64,0.05),inset 0 1px 0 rgba(255,255,255,0.95);
}
body[data-page="index"] .section[data-screen-label="03 Courses"] .course:hover{
  background:rgba(255,255,255,0.82);
  box-shadow:0 16px 28px rgba(28,39,64,0.10),inset 0 1px 0 rgba(255,255,255,0.98);
}
body[data-page="index"] .section[data-screen-label="03 Courses"] .course .thumb{
  background-color:rgba(255,255,255,0.4);
}
body[data-page="index"] .section .container{position:relative;z-index:1}
body[data-page="index"] .section-head{margin-bottom:26px}
body[data-page="index"] .section-head h2{font-size:32px;gap:14px;font-weight:500}
body[data-page="index"] .section-head p{max-width:620px;margin:8px auto 0;font-size:15px;line-height:1.65}
body[data-page="index"] .section-action{margin-top:28px!important}
.home-hero{min-height:460px;padding-bottom:28px;background:linear-gradient(180deg,
  rgba(255,255,255,1) 0%,
  rgba(248,250,253,1) 60%,
  rgba(243,246,250,1) 100%);
}
/* Hero video — main subject on the right, text on the left */
.home-hero .container{position:relative;z-index:3}
.home-hero .hero-video-wrap{
  position:absolute;top:-40px;bottom:0;
  right:max(0px, calc(50vw - 600px));
  width:55%;max-width:860px;height:auto;
  overflow:hidden;pointer-events:none;z-index:1;
}
.home-hero .hero-video{
  position:absolute;inset:0;width:100%;height:100%;
  object-fit:cover;object-position:center center;
  display:block;
  -webkit-mask-image:
    linear-gradient(to right, rgba(0,0,0,0) 0%, #000 20%, #000 80%, rgba(0,0,0,0) 100%),
    linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 12%, #000 86%, rgba(0,0,0,0) 100%);
  mask-image:
    linear-gradient(to right, rgba(0,0,0,0) 0%, #000 20%, #000 80%, rgba(0,0,0,0) 100%),
    linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 12%, #000 86%, rgba(0,0,0,0) 100%);
  -webkit-mask-composite:source-in;
  mask-composite:intersect;
}
.home-hero .hero-video-wrap::before{
  content:'';position:absolute;inset:0;z-index:2;
  background:linear-gradient(180deg,
    rgba(255,255,255,1) 0%,
    rgba(248,250,253,1) 60%,
    rgba(243,246,250,1) 100%);
  -webkit-mask-image:linear-gradient(to right,
    #000 0%, #000 10%, rgba(0,0,0,0.55) 22%, rgba(0,0,0,0) 38%);
  mask-image:linear-gradient(to right,
    #000 0%, #000 10%, rgba(0,0,0,0.55) 22%, rgba(0,0,0,0) 38%);
}
.home-hero .hero-video-wrap::after{
  content:'';position:absolute;inset:0;z-index:2;
  background:linear-gradient(180deg,
    rgba(255,255,255,0) 72%,
    rgba(248,250,253,0.55) 92%,
    rgba(243,246,250,1) 100%);
}
.home-hero .container > .hero-copy:not(.industry-cards){max-width:800px}


.home-hero::before{
  /* keep faint grid, dimmer over the image */
  opacity:0.5;
}
.industry-cards{
  position:relative;z-index:2;
  margin-top:36px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;
}
.ind-card{
  position:relative;display:grid;grid-template-columns:56px 1fr;align-items:center;gap:12px;
  height:104px;padding:14px 20px;border-radius:8px;
  background:rgba(255,255,255,0.55);border:1px solid rgba(255,255,255,1);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  box-shadow:0 4px 12px rgba(28,39,64,0.05),inset 0 1px 0 rgba(255,255,255,0.95);
  transition:transform .35s ease, box-shadow .35s ease, background .35s ease;
}
.ind-card:hover{transform:translateY(-8px);background:rgba(255,255,255,0.82);
  box-shadow:0 14px 28px rgba(28,39,64,0.10),inset 0 1px 0 rgba(255,255,255,0.98)}
.ind-card .ic-icon{width:52px;height:52px;background-size:contain;background-repeat:no-repeat;background-position:center}
.ind-card .ic-icon.op{background-image:url('/assets/icons/icon-operator.png')}
.ind-card .ic-icon.fi{background-image:url('/assets/icons/icon-finance.png')}
.ind-card .ic-icon.gv{background-image:url('/assets/icons/icon-govt.png')}
.ind-card .ic-title{font-weight:700;font-size:19px;color:var(--ink-3);margin-bottom:2px}
.ind-card .ic-desc{font-size:13px;line-height:1.45;color:rgba(9,18,33,0.7);white-space:nowrap}

/* Services panel */
.services-panel{
  position:relative;padding:0;border-radius:0;background:transparent;
  box-shadow:none;
  display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px;overflow:visible;
}
.service{
  position:relative;padding:32px 36px 28px;border-radius:8px;background:#fff;border:1px solid rgba(255,255,255,0.92);
  display:block;text-align:left;
  transition:transform .35s ease, box-shadow .35s ease, border-color .35s ease;overflow:hidden;
  min-height:200px;
}
.service .bg-glyph{
  position:absolute;right:-24px;bottom:-34px;font-size:170px;line-height:1;color:transparent;
  pointer-events:none;font-weight:900;
  transition:transform .55s cubic-bezier(0.34,1.56,0.64,1), color .35s, right .55s ease;
}
.service:hover .bg-glyph{transform:rotate(-12deg) scale(1.18);color:rgba(230,33,42,0.10);right:-14px}
.service .s-img{
  width:120px;height:120px;background-size:contain;background-repeat:no-repeat;background-position:center;
  position:absolute;right:20px;bottom:32px;z-index:1;
  transition:transform .55s cubic-bezier(0.34,1.56,0.64,1);
  will-change:transform;
}
.service:hover .s-img{
  transform:scale(1.06) rotate(-2deg);
}
.service.featured:hover .s-img{
  transform:scale(1.08) rotate(2deg);
}
.service::before{
  content:'';position:absolute;inset:0;
  background:radial-gradient(circle at 0% 0%, rgba(148,163,184,0.07), transparent 60%);
  opacity:1;transition:opacity .35s ease;pointer-events:none;z-index:1;
}
.service:hover::before{opacity:1}
.service .s-img.platform{background-image:url('/assets/icons/icon-platform.png')}
.service .s-img.training{background-image:url('/assets/icons/icon-training.png')}
.service .s-img.consult{background-image:url('/assets/icons/icon-consult.png')}
.s-body{position:relative;z-index:2;display:flex;flex-direction:column;align-items:flex-start;gap:12px;min-width:0;padding-right:130px}
.service h3{margin:0;font-size:24px;font-weight:800;color:var(--ink-3);position:relative;z-index:2;transition:color .3s ease, letter-spacing .3s ease}
.service:hover h3{color:var(--ink);letter-spacing:0.02em}
.service p{margin:0;font-size:15px;line-height:1.7;color:rgba(9,18,33,0.5);position:relative;z-index:2;font-weight:400}
.service .more{
  display:inline-flex;align-items:center;gap:10px;padding:10px 22px;border-radius:999px;color:var(--red);font-size:14px;font-weight:700;
  background:transparent; border:1px solid var(--red);
  box-shadow:none;transition:transform .3s ease, box-shadow .3s ease, gap .3s ease, background .3s ease, color .3s ease;
  position:relative;z-index:2;overflow:hidden;margin-top:4px;
}
.service .more:hover{
  background:rgba(255,20,69,0.05);
}
.service .more::before{
  content:'';position:absolute;top:0;left:-100%;width:60%;height:100%;
  background:linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent);
  transition:left .6s ease;
}
.service .more:hover{transform:translateY(-1px) scale(1.02);box-shadow:0 6px 14px rgba(230,33,42,0.22);gap:12px}
.service .more:hover::before{left:120%}
.service .more i{transition:transform .3s ease}
.service .more:hover i{transform:translateX(3px)}
.service{box-shadow:0 4px 12px rgba(20,32,56,0.04)}
.service:hover{transform:translateY(-10px);box-shadow:0 18px 32px rgba(20,32,56,0.10)}

/* Featured (实战培训) — subtly emphasized core card */
.service.featured{
  box-shadow:0 10px 24px rgba(20,32,56,0.08);
  transform:scale(1.06);
  z-index:2;
}
.service.featured:hover{
  transform:translateY(-6px) scale(1.06);
  box-shadow:0 18px 34px rgba(20,32,56,0.12);
}

/* Courses */
.courses{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.course{background:#fff;border:1px solid var(--line);border-radius:6px;overflow:hidden;
  transition:transform .3s ease, box-shadow .3s ease, border-color .3s ease;display:flex;flex-direction:column}
.course:hover{transform:translateY(-8px);box-shadow:0 16px 28px rgba(28,39,64,0.10)}
.course .thumb{height:140px;background:#FFF6F8;background-size:cover;background-position:center;position:relative}
.course .industry-tag, .course-card .industry-tag{position:absolute;top:10px;right:10px;background:#fff;color:var(--red);border:1px solid var(--red);font-size:12px;padding:3px 10px;border-radius:4px;z-index:2;line-height:1.2;font-weight:600;box-shadow:0 4px 12px rgba(0,0,0,0.1)}
.course .body{padding:14px 16px 16px}
.course h4{margin:0;font-size:15px;font-weight:700;color:var(--ink-2);line-height:1.45;
  display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:42px}
.course-desc{margin:8px 0 0;font-size:12px;line-height:1.55;color:var(--muted-2);
  display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:38px}
.course .meta{color:var(--muted-2);font-size:12px;margin-top:8px}
.course .tag{display:inline-block;margin-top:10px;padding:3px 9px;border-radius:6px;background:var(--red-50);color:var(--red);font-size:11px;font-weight:600}

/* Experts (poster cards with portrait + expand on hover) */
.experts{
  display:flex;gap:16px;align-items:stretch;
  height:400px;
}
.expert-poster{
  position:relative;flex:1 1 0;min-width:0;
  border-radius:8px;overflow:hidden;
  background:linear-gradient(180deg,#F6F8FB 0%,#EEF2F7 54%,#E7ECF3 100%);
  cursor:pointer;
  transition:flex .55s cubic-bezier(0.16,1,0.3,1);
}
.expert-poster.is-open{flex:2.4 1 0}
.expert-poster .photo{
  position:absolute;left:0;right:0;bottom:0;top:0;
  background-size:cover;
  background-position:center top;
  background-repeat:no-repeat;
  transition:transform .6s cubic-bezier(0.16,1,0.3,1), filter .4s ease;
  filter:saturate(0.9);
}
.expert-poster.is-open .photo{transform:scale(1.03);filter:saturate(1.05)}
.expert-poster::before{
  content:'';position:absolute;inset:0;
  background:linear-gradient(180deg,rgba(15,23,42,0) 30%,rgba(15,23,42,0.55) 78%,rgba(15,23,42,0.86) 100%);
  z-index:2;pointer-events:none;
  transition:opacity .35s ease;
}
.expert-poster .info{
  position:absolute;left:0;right:0;bottom:0;z-index:3;
  padding:18px 18px 20px;color:#fff;
}
.expert-poster .name-row{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.expert-poster .name-row::before{content:'';width:3px;height:18px;border-radius:999px;background:var(--red)}
.expert-poster h4{margin:0;font-size:20px;font-weight:800;color:#fff;letter-spacing:0.02em;
  text-shadow:0 2px 8px rgba(0,0,0,0.35)}
.expert-poster .role{font-size:13px;color:rgba(255,255,255,0.86);margin-bottom:0;
  text-shadow:0 1px 6px rgba(0,0,0,0.4)}
.expert-poster .blurb{
  max-height:0;opacity:0;margin:0;padding:0;
  font-size:13px;line-height:1.7;color:rgba(255,255,255,0.92);
  overflow:hidden;
  transition:max-height .45s ease, opacity .35s ease .05s, margin .35s ease;
}
.expert-poster .blurb b{color:#fff;font-weight:700}
.expert-poster.is-open .blurb{max-height:120px;opacity:1;margin:12px 0 0}
.expert-poster .badge{
  position:absolute;top:14px;left:14px;z-index:3;
  padding:4px 12px;border-radius:999px;
  background:rgba(255,255,255,0.18);color:#fff;
  font-size:11px;font-weight:700;letter-spacing:0.04em;
  backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
  border:1px solid rgba(255,255,255,0.22);
  transition:background .25s ease, color .25s ease;
}
.expert-poster.is-open .badge{background:var(--red);border-color:var(--red)}

/* Stats */
.stats{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}
.stats[style]{margin-bottom:24px!important}
.stat{position:relative;text-align:center;padding:16px 14px}
.stat + .stat::before{content:'';position:absolute;left:0;top:24px;bottom:24px;width:1px;
  background:linear-gradient(180deg,transparent,rgba(226,232,240,0.95),transparent)}
.stat .num{
  font-family:"Manrope","OPPO Sans","Helvetica Neue",Helvetica,Arial,sans-serif;
  font-weight:900;font-size:36px;line-height:1;color:var(--red-deep);letter-spacing:-0.02em;
}
.stat .num small{
  font-family:"Manrope","OPPO Sans","Helvetica Neue",Helvetica,Arial,sans-serif;
  font-size:18px;font-weight:800;
}
.stat .label{margin-top:10px;font-size:13px;color:var(--ink-2);font-weight:500}
.stats-note{
  margin-top:20px;padding:14px 18px;border-radius:8px;
  background:rgba(255,255,255,0.78);border:1px solid var(--line);
  color:var(--muted-3);font-size:13px;line-height:1.7;text-align:center;
}

/* Cases tabs (5 标杆案例) */
.cases-wrap{display:grid;grid-template-columns:220px 1fr;gap:16px}
.case-tabs{display:flex;flex-direction:column;gap:10px}
.case-tab{
  text-align:left;padding:15px 18px;border-radius:6px;
  background:rgba(255,255,255,0.55);
  border:1px solid rgba(255,255,255,1);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  color:var(--ink-2);
  font-size:14px;font-weight:600;cursor:pointer;
  display:flex;align-items:center;
  box-shadow:0 4px 12px rgba(28,39,64,0.05),inset 0 1px 0 rgba(255,255,255,0.95);
  transition:background .4s ease, color .4s ease, transform .4s ease, box-shadow .4s ease, border-color .4s ease;
  position:relative;
  flex:1;
  overflow:hidden;
  outline:none;
}
.case-tab::before{
  content:'';position:absolute;inset:0;
  background:linear-gradient(135deg, var(--red-deep) 0%, #ff9eb0 100%);
  opacity:0;transition:opacity .4s ease;z-index:0;
}
.case-tab span{position:relative;z-index:1;display:flex;align-items:center;gap:12px;width:100%;}
.case-tab:hover{
  background:rgba(255,255,255,0.78);
  box-shadow:0 8px 18px rgba(28,39,64,0.07),inset 0 1px 0 rgba(255,255,255,0.98);
}
.case-tab.active{
  color:#fff;border-color:transparent;
  box-shadow:0 8px 20px rgba(230,33,42,0.15);
  background:transparent;
}
.case-tab.active::before{opacity:1;}
.case-tab i{font-size:18px;opacity:0.75}
.case-tab.active i{opacity:1}
.case-panel{
  position:relative;border-radius:8px;overflow:hidden;background:#1c1c24;min-height:340px;
  display:flex;align-items:center;padding:32px;color:#fff;
  cursor:pointer;transition:box-shadow .35s;
}
.case-panel:hover{
  box-shadow:0 10px 22px rgba(20,32,56,0.08);
}
.case-panel-arrow{
  position:absolute;right:36px;bottom:36px;width:48px;height:48px;border-radius:50%;
  background:rgba(255,255,255,0.15);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
  border:1px solid rgba(255,255,255,0.2);display:grid;place-items:center;
  font-size:20px;color:#fff;opacity:0;transform:translateX(-10px);
  transition:all .35s ease;z-index:3;
}
.case-panel:hover .case-panel-arrow{
  opacity:1;transform:translateX(0);background:var(--red);border-color:var(--red);
}
.case-panel::before{
  content:'';position:absolute;inset:0;
  background:linear-gradient(135deg,rgba(0,0,0,0.55) 0%,rgba(0,0,0,0.25) 60%,rgba(0,0,0,0.05) 100%);
}
.case-panel::after{
  content:'';position:absolute;inset:0;
  background:url('/assets/case_bg/case-1.jpeg') center/cover no-repeat;
  z-index:-1;
}
.case-panel.with-bg{background-color:#1c1c24}
.case-content{position:relative;z-index:2;max-width:560px}
.case-content h3{margin:0 0 18px;font-size:24px;font-weight:800;line-height:1.4}
.case-content .pts{display:flex;flex-direction:column;gap:12px}
.case-content .pt{display:flex;gap:12px;align-items:flex-start}
.case-content .pt::before{
  content:'';width:3px;height:18px;background:var(--red);border-radius:999px;flex:0 0 auto;margin-top:4px;
}
.case-content .pt p{margin:0;font-size:14px;line-height:1.7;color:rgba(255,255,255,0.9)}

/* Whitepaper resource */
.resources{display:grid;grid-template-columns:1.4fr 1fr;gap:16px}
.res-main{
  position:relative;border-radius:10px;padding:28px;overflow:hidden;color:var(--ink-2);
  background:linear-gradient(135deg,#FFFFFF 0%,#F8FAFD 100%);
  border:1px solid var(--line);
  display:grid;grid-template-columns:1fr 260px;gap:28px;align-items:center;
  box-shadow:none;
}
.res-main img{filter:drop-shadow(0 14px 24px rgba(20,32,56,0.12));border-radius:6px;width:100%;max-width:260px;height:auto;display:block}
.res-main .tag{
  display:inline-flex;align-items:center;gap:8px;font-size:13px;margin-bottom:10px;
  color:var(--red-deep);font-weight:700;
}
.res-main .tag .dot{width:7px;height:7px;border-radius:999px;background:rgba(230,33,42,0.70)}
.res-main h3{margin:0 0 10px;font-size:23px;font-weight:800;line-height:1.35}
.res-main p{margin:0 0 18px;font-size:14px;line-height:1.65;color:var(--muted-2);max-width:340px}
.res-main .btn-white{
  background:linear-gradient(135deg,var(--red),var(--red-soft));
  color:#fff;
  box-shadow:0 10px 24px rgba(230,33,42,0.16);
}
.res-main .btn-white:hover{box-shadow:0 14px 30px rgba(230,33,42,0.20)}
.res-list{display:flex;flex-direction:column;gap:12px}
.res-item{
  background:#fff;border:1px solid var(--line);border-radius:6px;padding:12px;
  display:grid;grid-template-columns:64px 1fr auto;gap:14px;align-items:center;
  transition:transform .25s, box-shadow .25s, border-color .25s;cursor:pointer;
  flex:1;
  box-shadow:none;
}
.res-item.nav-cta{box-shadow:none}
.res-item:hover{transform:translateY(-2px);box-shadow:none}
.res-item .thumb{background:#FBFBFD;border-radius:6px;height:60px;display:grid;place-items:center;overflow:hidden}
.res-item .thumb img{max-height:54px;max-width:90%;object-fit:contain}
.res-item h5{margin:0;font-size:14px;font-weight:700;color:var(--ink-2);line-height:1.45;
  display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.res-item .meta{color:var(--muted-2);font-size:12px;margin-top:4px}
.res-item .meta i{color:#D86A76!important}
.res-item .get-btn{
  display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;
  background:var(--red-50);color:var(--red-deep);font-size:12px;font-weight:700;
  transition:background .25s, color .25s;white-space:nowrap;
}
.res-item:hover .get-btn{background:var(--red);color:#fff}

/* Client scenarios */
.client-scenarios{
  display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;
  margin-top:24px;
}
.client-scenario{
  padding:14px 16px;border-radius:8px;
  background:rgba(255,255,255,0.84);border:1px solid var(--line);
  box-shadow:0 3px 10px rgba(20,32,56,0.04);
}
.client-scenario strong{
  display:block;margin-bottom:5px;font-size:14px;color:var(--ink-2);
}
.client-scenario span{
  display:block;font-size:12px;line-height:1.55;color:var(--muted-2);
}

/* Honors — light pill cloud with floating animation */
.honors-cloud{
  display:flex;flex-wrap:wrap;gap:12px;justify-content:center;
  max-width:980px;margin:0 auto;
}
.honor-chip{
  display:inline-flex;align-items:center;gap:8px;
  padding:10px 18px;border-radius:999px;
  background:#fff;border:1px solid var(--line);
  font-size:13px;font-weight:600;color:var(--ink-2);
  cursor:default;position:relative;
  transition:transform .35s cubic-bezier(0.34,1.56,0.64,1), background .25s, color .25s, box-shadow .25s;
  opacity:0;transform:translateY(14px);
  animation:chip-rise .6s cubic-bezier(0.16,1,0.3,1) forwards;
}
.honor-chip i{color:var(--red);font-size:13px;transition:transform .4s cubic-bezier(0.34,1.56,0.64,1)}
.honor-chip:hover{
  transform:translateY(-2px) scale(1.03);
  background:linear-gradient(135deg, #FFF5F7 0%, #FFFFFF 100%);
  box-shadow:0 4px 12px rgba(20,32,56,0.06);
}
.honor-chip:hover i{transform:rotate(15deg) scale(1.2)}
@keyframes chip-rise{
  from{opacity:0;transform:translateY(14px)}
  to  {opacity:1;transform:translateY(0)}
}
/* gently varied float animation on chips */
.honor-chip{animation-fill-mode:both}
.honor-chip:nth-child(3n)  {animation-delay:.05s}
.honor-chip:nth-child(3n+1){animation-delay:.15s}
.honor-chip:nth-child(3n+2){animation-delay:.25s}

/* Cert section — premium medal design */
.cert-section{
  background:
    radial-gradient(circle at 16% 18%, rgba(255,20,69,0.05), transparent 28%),
    linear-gradient(180deg,#FBFBFD 0%,#F4F6FB 100%);
}
.cert-board{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
.cert-medal{
  --mc:#E0212A;
  --mc-soft:#FF5C6E;
  --mc-tint:rgba(224,33,42,0.10);
  position:relative;
  padding:30px 24px 26px;text-align:center;
  background:rgba(255,255,255,0.55);
  border:1px solid rgba(255,255,255,1);
  border-radius:10px;overflow:hidden;isolation:isolate;
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  box-shadow:0 4px 12px rgba(28,39,64,0.05),inset 0 1px 0 rgba(255,255,255,0.95);
  transition:transform .35s ease, box-shadow .35s ease, background .35s ease;
}
.cert-medal::before{
  content:'';position:absolute;left:50%;top:-46%;width:160%;height:90%;
  transform:translateX(-50%);
  background:radial-gradient(ellipse at center top, var(--mc-tint), transparent 70%);
  opacity:0.7;z-index:-1;pointer-events:none;
}
.cert-medal:hover{
  transform:translateY(-8px);
  background:rgba(255,255,255,0.82);
  box-shadow:0 14px 28px rgba(28,39,64,0.10),inset 0 1px 0 rgba(255,255,255,0.98);
}
.cert-medal:nth-child(2){--mc:#D6364F;--mc-soft:#FF7088;--mc-tint:rgba(214,54,79,0.10)}
.cert-medal:nth-child(3){--mc:#C94F43;--mc-soft:#FF8470;--mc-tint:rgba(201,79,67,0.10)}
.cert-medal:nth-child(4){--mc:#B9354A;--mc-soft:#FF6F86;--mc-tint:rgba(185,53,74,0.10)}

.medal{
  position:relative;
  width:96px;height:96px;margin:0 auto 16px;
  display:grid;place-items:center;
}
.medal img{
  display:block;width:88px;height:88px;object-fit:contain;
  transition:transform .45s cubic-bezier(0.16,1,0.3,1);
}
.cert-medal:hover .medal img{transform:scale(1.06)}

.cert-tag{
  display:inline-flex;align-items:center;
  padding:4px 11px;border-radius:999px;
  background:var(--mc-tint);color:var(--mc);
  font-size:11px;font-weight:700;letter-spacing:0.10em;
  margin-bottom:10px;text-transform:uppercase;
}
.cert-medal h4{margin:0 0 6px;font-size:18px;font-weight:800;color:var(--ink-2);letter-spacing:0.01em}
.cert-medal p{margin:0;font-size:13px;color:var(--muted-2);line-height:1.6}

body[data-page="index"] .logo-pill{height:76px;border-radius:6px;box-shadow:none}
body[data-page="index"] .logo-pill:hover{box-shadow:0 4px 12px rgba(20,32,56,0.05)}
body[data-page="index"] .marquee{margin-bottom:14px}
body[data-page="index"] .cta-strip{
  border-radius:10px;padding:40px 48px;
  box-shadow:0 6px 16px rgba(20,32,56,0.05);
}
body[data-page="index"] #cta{padding:140px 0 0;overflow:visible}
body[data-page="index"] .cta-banner{
  position:relative;color:#fff;
  background:linear-gradient(120deg, #FC2412 0%, #FF1445 55%, #E31136 100%);
  overflow:visible;
}
body[data-page="index"] .cta-banner-inner{
  position:relative;z-index:1;
  display:flex;flex-direction:column;align-items:flex-start;gap:18px;
  padding:34px 24px;min-height:128px;
}
body[data-page="index"] .cta-banner-copy h3{
  margin:0;font-size:30px;font-weight:700;line-height:1.3;color:#fff;
  letter-spacing:0.02em;
}
body[data-page="index"] .cta-banner-copy p{
  margin:12px 0 0;font-size:15px;color:rgba(255,255,255,0.88);
}
body[data-page="index"] .cta-banner .actions{position:relative;z-index:3}
body[data-page="index"] .cta-banner .btn-white{
  background:transparent;color:#fff;
  padding:13px 30px;font-size:16px;font-weight:700;
  border-radius:10px;letter-spacing:0.02em;
  border:1.5px solid rgba(255,255,255,0.9);
  box-shadow:none;
  transition:background .25s ease, color .25s ease, transform .25s ease, box-shadow .25s ease;
}
body[data-page="index"] .cta-banner .btn-white i{
  margin-left:6px;transition:transform .25s ease;
}
body[data-page="index"] .cta-banner .btn-white:hover{
  background:#fff;color:#E31136;
  border-color:#fff;
  box-shadow:0 10px 24px rgba(15,15,40,0.22);
  transform:translateY(-2px);
}
body[data-page="index"] .cta-banner .btn-white:hover i{transform:translateX(4px)}
body[data-page="index"] .cta-banner-illust{
  position:absolute;right:2%;bottom:0;
  width:auto;height:300px;
  pointer-events:none;z-index:2;
  filter:drop-shadow(0 12px 24px rgba(20,32,56,0.18));
}



body[data-page="index"] .btn-primary,
body[data-page="index"] .res-main .btn-white,
body[data-page="index"] .cta-strip .btn-white,
body[data-page="index"] .btn-grand{
  background:linear-gradient(135deg, #FC2412 0%, #FF1445 100%);
  color:#fff;
}
body[data-page="index"] .btn-primary{box-shadow:0 4px 12px rgba(252,36,18,0.22)}
body[data-page="index"] .btn-primary:hover{box-shadow:0 8px 18px rgba(252,36,18,0.28)}
body[data-page="index"] .section-action .btn-ghost{box-shadow:0 3px 10px rgba(20,32,56,0.05)!important}
body[data-page="index"] .section-action .btn-ghost:hover{box-shadow:0 6px 14px rgba(20,32,56,0.07)!important}
body[data-page="index"] .cta-strip .btn-white{box-shadow:0 4px 12px rgba(252,36,18,0.22)}
body[data-page="index"] .cta-strip .btn-white:hover{box-shadow:0 8px 18px rgba(252,36,18,0.28)}

/* Grand CTA — premium light-themed end-of-page block */
.home-cta-section{padding:96px 0 100px;background:#fff}
.grand-cta{
  position:relative;
  border-radius:14px;overflow:hidden;isolation:isolate;
  background:linear-gradient(135deg,#ffffff 0%,#fff8f9 50%,#fdf1f4 100%);
  border:1px solid rgba(255,255,255,0.92);
  box-shadow:0 8px 22px rgba(20,32,56,0.06), inset 0 1px 0 rgba(255,255,255,0.95);
}
.grand-cta-bg{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden}
.grand-cta-bg .orb{position:absolute;border-radius:50%;filter:blur(56px)}
.grand-cta-bg .orb.a{left:-100px;top:-120px;width:420px;height:420px;
  background:radial-gradient(circle, rgba(255,140,160,0.45), transparent 70%);
  animation:orb-drift 16s ease-in-out infinite}
.grand-cta-bg .orb.b{right:-140px;bottom:-160px;width:480px;height:480px;
  background:radial-gradient(circle, rgba(186,210,255,0.40), transparent 70%);
  animation:orb-drift 22s ease-in-out -10s infinite reverse}
.grand-cta-bg .orb.c{left:55%;top:-100px;width:260px;height:260px;
  background:radial-gradient(circle, rgba(255,210,225,0.40), transparent 70%);
  animation:orb-drift 26s ease-in-out -6s infinite}
@keyframes orb-drift{
  0%,100%{transform:translate(0,0) scale(1)}
  50%{transform:translate(28px,32px) scale(1.10)}
}
.grand-cta-bg .grid{
  position:absolute;inset:0;
  background-image:
    linear-gradient(rgba(15,23,42,0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(15,23,42,0.06) 1px, transparent 1px);
  background-size:96px 96px;
  -webkit-mask-image:radial-gradient(circle at 30% 50%, #000 30%, transparent 80%);
          mask-image:radial-gradient(circle at 30% 50%, #000 30%, transparent 80%);
  opacity:0.55;
}
.grand-cta-inner{
  position:relative;z-index:1;
  display:grid;grid-template-columns:1.55fr 1fr;gap:64px;
  padding:68px 76px;align-items:center;
}
.grand-cta-copy .cta-kicker{
  display:inline-flex;align-items:center;gap:10px;
  padding:7px 16px;border-radius:999px;
  background:rgba(255,255,255,0.78);border:1px solid rgba(255,20,69,0.18);
  color:var(--red-deep);font-size:13px;font-weight:700;letter-spacing:0.06em;
  box-shadow:0 10px 24px rgba(20,32,56,0.06);
  margin-bottom:22px;
}
.grand-cta-copy .cta-kicker .dot{
  width:7px;height:7px;border-radius:50%;background:var(--red);
  box-shadow:0 0 0 4px rgba(255,20,69,0.14);
}
.grand-cta-copy h2{
  font-size:46px;font-weight:800;line-height:1.18;letter-spacing:0.01em;
  margin:0 0 22px;color:var(--ink);
}
.grand-cta-copy h2 .accent{
  background:linear-gradient(135deg, var(--red-deep), var(--red-soft));
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
.grand-cta-copy > p{
  font-size:17px;line-height:1.75;color:var(--muted-3);
  margin:0 0 32px;max-width:540px;
}
.cta-stats{
  display:flex;gap:44px;flex-wrap:wrap;
  padding-top:26px;border-top:1px dashed rgba(20,32,56,0.10);
}
.cta-stats > div{display:flex;flex-direction:column}
.cta-stats strong{
  font-size:30px;font-weight:800;letter-spacing:0.01em;line-height:1.1;
  background:linear-gradient(135deg, var(--red-deep), var(--red-soft));
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
.cta-stats span{font-size:13px;color:var(--muted-3);margin-top:6px}
.grand-cta-actions{display:flex;flex-direction:column;gap:14px;align-items:flex-start}
.btn-grand{
  position:relative;
  display:inline-flex;align-items:center;gap:14px;
  padding:18px 36px;border-radius:8px;
  background:linear-gradient(135deg, var(--red-deep) 0%, var(--red-soft) 100%);
  color:#fff;font-size:17px;font-weight:700;letter-spacing:0.02em;
  box-shadow:0 6px 16px rgba(230,33,42,0.18), inset 0 1px 0 rgba(255,255,255,0.30);
  transition:transform .3s cubic-bezier(0.16,1,0.3,1), box-shadow .3s;
  overflow:hidden;
}
.btn-grand::before{
  content:'';position:absolute;left:-40%;top:0;width:35%;height:100%;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,0.42),transparent);
  transform:skewX(-22deg);
  animation:grand-sheen 4.5s ease-in-out infinite;
}
@keyframes grand-sheen{0%,35%{left:-40%}65%{left:140%}100%{left:140%}}
.btn-grand:hover{transform:translateY(-2px);box-shadow:0 10px 22px rgba(230,33,42,0.22)}
.btn-grand i{font-size:18px;transition:transform .3s ease}
.btn-grand:hover i{transform:translateX(6px)}
.btn-grand-ghost{
  display:inline-flex;align-items:center;gap:12px;
  padding:16px 30px;border-radius:8px;
  background:rgba(255,255,255,0.86);
  color:var(--ink-2);font-size:15px;font-weight:600;
  border:1px solid rgba(20,32,56,0.10);
  box-shadow:0 4px 12px rgba(20,32,56,0.04);
  backdrop-filter:blur(10px);
  transition:transform .3s ease, background .3s ease, color .3s ease, box-shadow .3s ease;
}
.btn-grand-ghost:hover{transform:translateY(-2px);background:#fff;color:var(--red-deep);box-shadow:0 8px 18px rgba(20,32,56,0.06)}
.cta-trust{
  display:inline-flex;align-items:center;gap:8px;
  font-size:12px;color:var(--muted-3);margin-top:6px;letter-spacing:0.04em;
}
.cta-trust i{color:#22c55e;font-size:14px}



.btn-sweep {
  position:relative; overflow:hidden;
}
.btn-sweep::before {
  content:'';position:absolute;top:0;left:-100%;width:60%;height:100%;
  background:linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent);
  transition:left .6s ease;
}
.btn-sweep:hover::before {
  left:120%;
}
</style>
