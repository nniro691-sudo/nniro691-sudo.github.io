<script setup>
import { fillMarquee as runFillMarquee, initReveal } from '~/composables/useSiteEffects'

useHead({
  title: "职业认证课程 — 51CTO 企业学院",
  bodyAttrs: {
    'data-page': "pro-certification",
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
    /* ─── Tabs：滑动指示器 + 切换 ─── */
    const tabBtns = document.querySelectorAll('.cert-tab-btn');
    const indicator = document.getElementById('tab-indicator');
    function positionIndicator(btn){
      if(!btn || !indicator) return;
      const r = btn.getBoundingClientRect();
      const pr = btn.parentElement.getBoundingClientRect();
      indicator.style.left = (r.left - pr.left) + 'px';
      indicator.style.width = r.width + 'px';
    }
    window.addEventListener('load', () => positionIndicator(document.querySelector('.cert-tab-btn.active')));
    window.addEventListener('resize', () => positionIndicator(document.querySelector('.cert-tab-btn.active')));
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.tab;
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        positionIndicator(btn);
        const cert = document.getElementById('course-cert');
        const camp = document.getElementById('course-camp');
        [cert,camp].forEach(g => g.style.opacity = '0');
        setTimeout(() => {
          cert.style.display = (t==='cert') ? 'grid' : 'none';
          camp.style.display = (t==='camp') ? 'grid' : 'none';
          const active = (t==='cert') ? cert : camp;
          active.style.opacity = '1';
          active.querySelectorAll('.cert-course').forEach(c => {
            c.style.animation = 'none'; void c.offsetWidth;
            c.style.animation = '';
          });
        }, 180);
      });
    });
    
    /* ─── 跑马灯素材：动态填充并复制以无缝循环 ─── */
    const brandsRow1 = ['b01','b17','b19','b02','b03','b30'];
    const brandsRow2 = ['b32','b33','b34','b35','b06','b09'];
    const certs = ['itil.png','oracle.png','postgresql.jpg','npdp.jpg','huawei-1.png','ctyun.png','redhat.jpg','pmi.png','huawei-2.png'];
    function buildBrand(id, list){
      const track = document.getElementById(id);
      const make = () => list.map(name => {
        return `<div class="brand-cell"><img src="/assets/cert/brands/${name}.png" alt="合作厂商" onerror="this.style.display='none'"></div>`;
      }).join('');
      track.innerHTML = make() + make() + make() + make();
    }
    function buildCert(id, list){
      const track = document.getElementById(id);
      const make = () => list.map(file => {
        return `<div class="cert-cell"><img src="/assets/cert/certs/${file}" alt="合作资质" onerror="this.style.display='none'"></div>`;
      }).join('');
      track.innerHTML = make() + make() + make() + make();
    }
    buildBrand('brand-row-1', brandsRow1);
    buildBrand('brand-row-2', brandsRow2);
    buildCert('cert-row', certs);
    
    /* ─── pill 点击：高亮闪烁 ─── */
    document.querySelectorAll('.cert-tags .pill').forEach(p => {
      p.addEventListener('click', () => {
        p.animate(
          [{transform:'scale(1)'},{transform:'scale(.94)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],
          {duration:380, easing:'cubic-bezier(.16,1,.3,1)'}
        );
      });
    });
  } finally {
    document.addEventListener = originalDocumentAdd
    window.addEventListener = originalWindowAdd
  }
})
</script>

<template>
<!-- ─── Hero ─── -->
<section class="hero pro-cert-hero" data-screen-label="01 Hero">
  <span class="hero-dots"></span>
  <span class="hero-blob b1"></span>
  <span class="hero-blob b2"></span>
  <span class="hero-blob b3"></span>
  <div class="container reveal in">
    <h1>职业认证一站式解决方案</h1>
    <p style="font-size:20px; line-height:1.6; color:var(--ink-2); max-width:700px; margin:16px 0 32px;">提供权威标准的认证体系与定制化培训</p>
    <div class="hero-actions" style="justify-content: flex-start;">
      <a class="btn btn-primary js-trial-btn" href="#" data-type="consult">获取专属认证方案 <i class="fas fa-arrow-right"></i></a>
      <a class="btn btn-ghost" href="#system">查看认证体系</a>
    </div>
  </div>
</section>

<!-- ─── 行业需求 ─── -->
<section class="section alt" id="need" data-screen-label="02 Need">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>认证价值<span class="bar"></span></h2>
      <p>企业认证培训的四大核心价值</p>
    </div>
    <div class="need-grid reveal delay-1">
      <div class="need-card">
        <div class="hd"><div class="ic"><i class="fas fa-bolt"></i></div><h3>技能提升</h3></div>
        <div class="bd"><p><span class="em">权威标准 + 业务场景</span>贴身定制化课程，培养聚合业务场景的应用实践能力。</p></div>
      </div>
      <div class="need-card">
        <div class="hd"><div class="ic"><i class="fas fa-trophy"></i></div><h3>投标加分</h3></div>
        <div class="bd"><p>企业核心能力证明，通过<span class="em">准入 + 加分</span>投标场景，赢得商机机会。</p></div>
      </div>
      <div class="need-card">
        <div class="hd"><div class="ic"><i class="fas fa-chart-pie"></i></div><h3>效果量化</h3></div>
        <div class="bd"><p>通过专业的职业认证体系，实施标准化测试评估，<span class="em">量化效果</span>。</p></div>
      </div>
      <div class="need-card">
        <div class="hd"><div class="ic"><i class="fas fa-user-tie"></i></div><h3>岗位认定</h3></div>
        <div class="bd"><p>融合外部权威认证，构建<span class="em">科学岗位体系</span>，实现精准培养与高效激励。</p></div>
      </div>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="#" class="btn btn-light js-trial-btn" data-type="material" style="padding: 0 40px; height: 48px; font-size: 16px;">获取完整认证指南 <i class="fas fa-arrow-right" style="margin-left:8px;"></i></a>
    </div>
  </div>
</section>

<!-- ─── 职业认证课程体系 ─── -->
<section class="section" id="system" data-screen-label="03 System">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>职业认证课程体系<span class="bar"></span></h2>
      <p>七大职业领域 × 多维认证路径：构建复合型 IT 人才能力成长图谱</p>
    </div>
    <div class="cert-cats reveal delay-1">
      <div class="cert-col-left">
        <div class="cert-cat">
          <div class="cat-hd">
            <div class="cat-hd-left"><span class="cat-ic"><i class="fas fa-brain"></i></span><h3>数据智能</h3></div>
            <span class="tag-badge new">NEW</span>
          </div>
          <div class="cert-tags">
            <span class="pill">华为 AI 人工智能工程师</span>
            <span class="pill">阿里云大模型工程师</span>
            <span class="pill">智谱 AI 编程工程师</span>
            <span class="pill">智谱大模型工程师</span>
            <span class="pill">数据库系统工程师</span>
            <span class="pill">华为大数据工程师</span>
            <span class="pill">阿里云大数据工程师</span>
            <span class="pill">Oracle 数据库专家</span>
          </div>
        </div>
        <div class="cert-cat">
          <div class="cat-hd">
            <div class="cat-hd-left"><span class="cat-ic"><i class="fas fa-server"></i></span><h3>信息系统</h3></div>
            <span class="tag-badge hot">HOT</span>
          </div>
          <div class="cert-tags">
            <span class="pill">系统架构设计师</span>
            <span class="pill">系统规划与管理师</span>
            <span class="pill">系统分析师</span>
            <span class="pill">软件设计师</span>
            <span class="pill">信息系统监理师</span>
            <span class="pill">RedHat Linux</span>
            <span class="pill">信息系统管理工程师</span>
            <span class="pill">一级/二级建造师</span>
          </div>
        </div>
        <div class="cert-cat">
          <div class="cat-hd">
            <div class="cat-hd-left"><span class="cat-ic"><i class="fas fa-network-wired"></i></span><h3>网络通信</h3></div>
            <span class="tag-badge hot">HOT</span>
          </div>
          <div class="cert-tags">
            <span class="pill">阿里云云计算工程师</span>
            <span class="pill">CKA Kubernetes 管理员</span>
            <span class="pill">华为云计算工程师</span>
            <span class="pill">华为云服务工程师</span>
            <span class="pill">通信工程师</span>
            <span class="pill">网络规划设计师</span>
            <span class="pill">网络工程师</span>
            <span class="pill">华为数通工程师</span>
          </div>
        </div>
      </div>
      <div class="cert-col-right">
        <div class="cert-cat">
          <div class="cat-hd">
            <div class="cat-hd-left"><span class="cat-ic"><i class="fas fa-gauge-high"></i></span><h3>管理提效</h3></div>
            <span class="tag-badge hot">HOT</span>
          </div>
          <div class="cert-tags">
            <span class="pill">信息系统项目管理师</span>
            <span class="pill">系统集成项目管理师</span>
            <span class="pill">PMP 国际项目管理师</span>
            <span class="pill">CSPM 项目管理师</span>
            <span class="pill">NPDP 新产品开发</span>
            <span class="pill">ACP 敏捷管理人士</span>
            <span class="pill">ITIL 基础架构库</span>
            <span class="pill">DAM 数据治理工程师</span>
          </div>
        </div>
        <div class="cert-cat">
          <div class="cat-hd">
            <div class="cat-hd-left"><span class="cat-ic"><i class="fas fa-lightbulb"></i></span><h3>信息创新</h3></div>
            <span class="tag-badge new">NEW</span>
          </div>
          <div class="cert-tags">
            <span class="pill">信创规划与管理师</span>
            <span class="pill">信创系统架构师</span>
            <span class="pill">信息系统运维工程师</span>
            <span class="pill">欧拉操作系统工程师</span>
            <span class="pill">高斯数据库工程师</span>
            <span class="pill">金仓数据库工程师</span>
            <span class="pill">信创系统集成项目管理师</span>
          </div>
        </div>
        <div class="cert-cat">
          <div class="cat-hd">
            <div class="cat-hd-left"><span class="cat-ic"><i class="fas fa-shield-halved"></i></span><h3>安全合规</h3></div>
          </div>
          <div class="cert-tags">
            <span class="pill">注册安全工程师</span>
            <span class="pill">一级消防工程师</span>
            <span class="pill">信息安全工程师</span>
            <span class="pill">CKS Kubernetes 安全专家</span>
            <span class="pill">CAISP 人工智能安全专家</span>
            <span class="pill">华为安全工程师</span>
            <span class="pill">阿里云安全工程师</span>
            <span class="pill">CCSK 云安全专家</span>
          </div>
        </div>
        <div class="cert-cat">
          <div class="cat-hd">
            <div class="cat-hd-left"><span class="cat-ic"><i class="fas fa-briefcase"></i></span><h3>职能办公</h3></div>
          </div>
          <div class="cert-tags">
            <span class="pill">经济专业技术资格（人力资源管理）</span>
            <span class="pill">经济专业技术资格（工商管理）</span>
            <span class="pill">经济专业技术资格（金融管理）</span>
            <span class="pill">会计专业技术资格</span>
            <span class="pill">法律职业资格考试</span>
            <span class="pill">统计专业技术资格</span>
          </div>
        </div>
      </div>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="#" class="btn btn-light js-trial-btn" data-type="consult" style="padding: 0 40px; height: 48px; font-size: 16px;">定制企业专属认证方案 <i class="fas fa-arrow-right" style="margin-left:8px;"></i></a>
    </div>
  </div>
</section>

<!-- ─── 热门课程 ─── -->
<section class="section alt" id="courses" data-screen-label="04 Courses">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>热门课程<span class="bar"></span></h2>
      <p>紧跟技术趋势，打造高含金量认证课程</p>
    </div>
    <div class="cert-tabs-bar reveal delay-1">
      <div class="group">
        <span class="tab-indicator" id="tab-indicator"></span>
        <button class="cert-tab-btn active" data-tab="cert">职业认证</button>
        <button class="cert-tab-btn" data-tab="camp">场景训练营</button>
      </div>
    </div>
    <div class="cert-course-grid reveal delay-1" id="course-cert">
      <div class="cert-course cat-national tier-premium"><span class="ribbon">HOT</span><div class="img" aria-hidden="true"><h3>软考 - 信息系统项目管理师</h3></div><div class="body"><div class="meta">系统掌握项目管理十大知识领域与五大过程组，覆盖立项、规划、执行、监控到收尾全流程，助力企业培养具备高级项目管理能力的复合型人才。</div><div class="meta meta-level">认证等级：国家高级职称</div></div></div>
      <div class="cert-course cat-vendor-huawei tier-premium"><div class="img" aria-hidden="true"><h3>华为 HCIE-AI 解决方案架构师</h3></div><div class="body"><div class="meta">深入学习AI全栈技术架构与行业解决方案设计，掌握大模型训练、推理部署及端到端优化技能，获取华为认证最高级别的AI专家资质证书。</div><div class="meta meta-level">认证等级：厂商专家级</div></div></div>
      <div class="cert-course cat-national"><div class="img" aria-hidden="true"><h3>软考中级 - 信息安全工程师</h3></div><div class="body"><div class="meta">系统学习信息安全基础理论、密码学应用、网络安全攻防与等级保护等核心技术，掌握风险评估与安全管理方法，通过国家软考中级认证。</div><div class="meta meta-level">认证等级：国家中级职称</div></div></div>
      <div class="cert-course cat-vendor-aliyun"><span class="ribbon new">NEW</span><div class="img" aria-hidden="true"><h3>阿里云 ACP - 人工智能大模型工程师</h3></div><div class="body"><div class="meta">掌握阿里云大模型平台核心能力，涵盖模型训练微调、提示词工程、RAG检索增强生成等前沿技术，获得阿里云人工智能专业级认证。</div><div class="meta meta-level">认证等级：厂商专业级</div></div></div>
      <div class="cert-course cat-national"><div class="img" aria-hidden="true"><h3>软考 - 系统集成项目管理工程师</h3></div><div class="body"><div class="meta">聚焦系统集成项目全生命周期管理，涵盖需求分析、招投标管理、合同执行与项目验收等关键环节，通过国家软考中级项目管理方向认证。</div><div class="meta meta-level">认证等级：国家中级职称</div></div></div>
      <div class="cert-course cat-international"><div class="img" aria-hidden="true"><h3>DAMA-CDGA 数据治理工程师</h3></div><div class="body"><div class="meta">系统掌握国际权威数据治理框架DMBOK核心知识，覆盖数据架构、数据质量、数据安全与元数据管理等关键领域，获取全球认可的数据治理专业认证。</div><div class="meta meta-level">认证等级：国际专业级</div></div></div>
      <div class="cert-course cat-national"><div class="img" aria-hidden="true"><h3>ITSS 服务工程师</h3></div><div class="body"><div class="meta">学习IT服务管理国家标准体系，覆盖服务规划设计、部署运营与持续改进全流程，掌握ITSS方法论与核心工具，获得国家级IT服务专业资格认证。</div><div class="meta meta-level">认证等级：国家级专业认证</div></div></div>
      <div class="cert-course cat-international tier-premium"><span class="ribbon">HOT</span><div class="img" aria-hidden="true"><h3>PMP 国际项目管理师</h3></div><div class="body"><div class="meta">系统学习PMI项目管理知识体系，覆盖范围、进度、成本、质量等十大管理领域，辅以敏捷与混合方法论，获取全球最具权威的项目管理国际认证。</div><div class="meta meta-level">认证等级：国际专业认证</div></div></div>
    </div>
    <div class="cert-course-grid reveal delay-1" id="course-camp" style="display:none">
      <div class="cert-course cat-camp"><span class="ribbon new">NEW</span><div class="img" aria-hidden="true"><h3>人人学 AI 人才认证训练营</h3></div><div class="body"><div class="meta">专为企业全员AI素养提升打造，覆盖AI基础认知、提示词技巧与AI工具实操等模块，通过分阶段认证考核，培养企业AI应用先锋人才。</div></div></div>
      <div class="cert-course cat-camp"><div class="img" aria-hidden="true"><h3>BASIC6 科创人才认证训练营</h3></div><div class="body"><div class="meta">围绕区块链、人工智能、信息安全、云计算、物联网、大数据六大前沿技术领域，构建系统化科创人才培养标准与多层级认证体系。</div></div></div>
      <div class="cert-course cat-camp"><div class="img" aria-hidden="true"><h3>数智化人才认证训练营</h3></div><div class="body"><div class="meta">聚焦企业数字化转型核心能力，涵盖数据分析、数字思维重塑与新技术应用等模块，培育具备数智化思维与新质生产力的复合型人才。</div></div></div>
      <div class="cert-course cat-camp"><div class="img" aria-hidden="true"><h3>效能管理人才认证训练营</h3></div><div class="body"><div class="meta">融合精益管理、敏捷实践、质量保障与效能提升四大维度，通过实战演练与多层级认证考核，打造企业高效能管理人才队伍。</div></div></div>
    </div>
  </div>
</section>

<!-- ─── 认证服务 ─── -->
<section class="section" data-screen-label="05 Services">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>认证服务<span class="bar"></span></h2>
      <p>全流程服务保障，让认证学习更轻松</p>
    </div>
    <div class="svc-orbit reveal delay-1">
      <span class="halo"></span>
      <span class="ring-outer"></span>
      <span class="ring-mid"></span>
      <div class="center">
        <div class="ic"><i class="fas fa-award"></i></div>
        <div class="title">一站式认证培训<br>全流程服务</div>
      </div>
      <div class="node n1">
        <div class="ic"><i class="fas fa-file-signature"></i></div>
        <h4>报考全流程指导</h4>
        <p>代报名服务、考点预约、材料审核、考试政策全解读</p>
      </div>
      <div class="node n2">
        <div class="ic"><i class="fas fa-sync-alt"></i></div>
        <h4>学练测考评闭环</h4>
        <p>课程精讲、题库练习、模拟考试、考前冲刺、真题解析</p>
      </div>
      <div class="node n3">
        <div class="ic"><i class="fas fa-building"></i></div>
        <h4>企业定制化内训</h4>
        <p>贴合企业业务需求、人才培养目标，定制课程体系与认证计划</p>
      </div>
      <div class="node n4">
        <div class="ic"><i class="fas fa-user-graduate"></i></div>
        <h4>双师全程伴学</h4>
        <p>资深讲师授课 + 班主任全程督学促考、1v1 答疑</p>
      </div>
    </div>
    <div class="svc-fallback reveal delay-1">
      <div class="item"><div class="ic"><i class="fas fa-file-signature"></i></div><h4>报考全流程指导</h4><p>代报名服务、考点预约、材料审核、考试政策全解读</p></div>
      <div class="item"><div class="ic"><i class="fas fa-sync-alt"></i></div><h4>学练测考评闭环</h4><p>课程精讲、题库练习、模拟考试、考前冲刺、真题解析</p></div>
      <div class="item"><div class="ic"><i class="fas fa-building"></i></div><h4>企业定制化内训</h4><p>贴合企业业务需求，定制课程体系与认证计划</p></div>
      <div class="item"><div class="ic"><i class="fas fa-user-graduate"></i></div><h4>双师全程伴学</h4><p>资深讲师授课 + 班主任督学促考、1v1 答疑</p></div>
    </div>
    <div class="section-action reveal delay-2" style="text-align: center; margin-top: 40px;">
      <a href="#" class="btn btn-light js-trial-btn" data-type="consult" style="padding: 0 40px; height: 48px; font-size: 16px;">预约专家咨询 <i class="fas fa-arrow-right" style="margin-left:8px;"></i></a>
    </div>
  </div>
</section>

<!-- ─── 合作资质：跑马灯 ─── -->
<section class="section alt brand-section" data-screen-label="06 Partners">
  <div class="container">
    <div class="section-head reveal">
      <h2><span class="bar"></span>合作资质<span class="bar"></span></h2>
      <p>携手顶尖机构，提供权威、专业的认证服务</p>
    </div>
    <div class="marquee-wrapper reveal delay-1">
      <div class="marquee-track marquee-l" id="brand-row-1"></div>
    </div>
    <div class="marquee-wrapper reveal delay-1" style="margin-top:18px">
      <div class="marquee-track marquee-r" id="brand-row-2"></div>
    </div>
    <div class="marquee-wrapper reveal delay-1" style="margin-top:22px">
      <div class="marquee-track marquee-l-slow" id="cert-row"></div>
    </div>
  </div>
</section>

<!-- ─── 底部 CTA ─── -->
<section class="section alt" id="cta" data-screen-label="07 CTA">
  <div class="cta-banner reveal">
    <div class="cta-deco"><span></span><span></span><span></span><span></span><span></span></div>
    <div class="container cta-banner-inner">
      <div class="cta-banner-copy">
        <h3>联系学习顾问，获取企业专属认证培训方案</h3>
        <p>免费获取企业专属学习计划，专业顾问 1 对 1 服务。</p>
      </div>
      <div class="actions">
        <a class="btn btn-white js-trial-btn" href="#" data-type="consult">获取课程方案 <i class="fas fa-arrow-right"></i></a>
      </div>
      <img class="cta-banner-illust" src="/assets/bg/cta-banner.png" alt="">
    </div>
  </div>
</section>
</template>

<style>
/* ════════════════════════════════════════════════════════════════
   全局工具：进入动画、闪烁高光、悬浮、脉冲
   ════════════════════════════════════════════════════════════════ */
@keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes floatXY{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(20px,-18px) rotate(8deg)}}
@keyframes spinSlow{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@keyframes pulseSoft{0%,100%{box-shadow:0 0 0 0 rgba(255,20,69,.45)}50%{box-shadow:0 0 0 12px rgba(255,20,69,0)}}
@keyframes pulseRing{0%{transform:scale(.92);opacity:.6}50%{opacity:.25}100%{transform:scale(1.4);opacity:0}}
@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
@keyframes popIn{0%{opacity:0;transform:translateY(8px) scale(.94)}100%{opacity:1;transform:none}}
@keyframes dash{to{stroke-dashoffset:-300}}
@keyframes bounceY{0%,100%{transform:translateY(0)}50%{transform:translateY(8px)}}
@keyframes glowSweep{0%{transform:translateX(-100%)}100%{transform:translateX(200%)}}
@keyframes textShine{0%{background-position:-200% 50%}100%{background-position:200% 50%}}

html{scroll-behavior:smooth}

/* ════════════════════════════════════════════════════════════════
   Hero
   ════════════════════════════════════════════════════════════════ */
.pro-cert-hero{
  position:relative;min-height:500px;overflow:hidden;
  background:#f8fbfd url('/assets/hero/course-hero.png') center / cover no-repeat;
}
.pro-cert-hero::before{display:none}
.pro-cert-hero .container{position:relative;z-index:2;}
/* 浮动装饰球 */
.hero-blob{
  position:absolute;border-radius:50%;filter:blur(60px);pointer-events:none;z-index:0;
  animation:floatXY 14s ease-in-out infinite;
}
.hero-blob.b1{width:380px;height:380px;background:rgba(255,20,69,.18);top:-80px;left:8%}
.hero-blob.b2{width:300px;height:300px;background:rgba(0,114,255,.10);top:120px;right:6%;animation-delay:-3s;animation-duration:16s}
.hero-blob.b3{width:220px;height:220px;background:rgba(255,180,200,.18);bottom:-40px;left:38%;animation-delay:-6s}
/* 粒子点阵背景 */
.hero-dots{
  position:absolute;inset:0;z-index:0;opacity:.5;
  background-image:radial-gradient(rgba(255,20,69,.18) 1px,transparent 1px);
  background-size:34px 34px;
  -webkit-mask-image:radial-gradient(ellipse 60% 60% at 50% 0%,#000 0%,transparent 80%);
          mask-image:radial-gradient(ellipse 60% 60% at 50% 0%,#000 0%,transparent 80%);
}
/* 渐变文字 */
.pro-cert-hero h1{
  margin: 0 0 24px;
}
.pro-cert-hero .hero-divider{
  display:inline-flex;align-items:center;gap:14px;margin:14px 0 26px;
  font-size:15px;color:var(--muted-2);font-weight:500;flex-wrap:wrap;justify-content:flex-start;
}
.pro-cert-hero .hero-divider .chip{
  display:inline-flex;align-items:center;gap:7px;padding:6px 14px;border-radius:999px;
  background:rgba(255,255,255,.7);border:1px solid rgba(20,32,56,.06);
  backdrop-filter:blur(8px);
  animation:popIn .6s ease-out backwards;
  transition:transform .3s ease, box-shadow .3s ease, background .3s ease;
}
.pro-cert-hero .hero-divider .chip i{color:var(--red);font-size:12px}
.pro-cert-hero .hero-divider .chip:hover{transform:translateY(-2px);background:#fff;box-shadow:0 8px 18px rgba(255,20,69,.10)}
.pro-cert-hero .hero-divider .chip:nth-child(1){animation-delay:.20s}
.pro-cert-hero .hero-divider .chip:nth-child(2){animation-delay:.32s}
.pro-cert-hero .hero-divider .chip:nth-child(3){animation-delay:.44s}
.pro-cert-hero .hero-divider .chip:nth-child(4){animation-delay:.56s}
/* CTA 按钮：发光 + 横扫 */
.pro-cert-hero .hero-actions .btn{position:relative;overflow:hidden}
.pro-cert-hero .hero-actions .btn::after{
  content:'';position:absolute;top:0;bottom:0;width:60%;
  background:linear-gradient(120deg,transparent,rgba(255,255,255,.4),transparent);
  transform:translateX(-150%);pointer-events:none;
}
.pro-cert-hero .hero-actions .btn:hover::after{animation:glowSweep .8s ease}
.pro-cert-hero .hero-actions .btn-primary{box-shadow:0 10px 28px rgba(255,20,69,.22)}
.pro-cert-hero .hero-actions .btn-primary:hover{box-shadow:0 14px 34px rgba(255,20,69,.32)}
/* 向下滚动提示 */
.hero-scroll{
  position:absolute;left:50%;bottom:24px;transform:translateX(-50%);
  display:flex;flex-direction:column;align-items:center;gap:6px;
  color:var(--muted-2);font-size:12px;letter-spacing:.12em;z-index:2;
}
.hero-scroll i{animation:bounceY 1.8s ease-in-out infinite;color:var(--red)}

/* ════════════════════════════════════════════════════════════════
   行业需求
   ════════════════════════════════════════════════════════════════ */
.need-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px;margin-top:28px}
.need-card{
  position:relative;background:rgba(255,255,255,.94);backdrop-filter:blur(6px);
  border:1px solid rgba(20,32,56,.06);border-radius:18px;overflow:hidden;
  display:flex;flex-direction:column;
  box-shadow:0 8px 26px rgba(20,32,56,.04);
  transition:transform .4s cubic-bezier(.16,1,.3,1), box-shadow .4s ease;
}
.need-card::before{
  content:'';position:absolute;left:0;right:0;top:0;height:3px;
  background:linear-gradient(90deg,transparent,var(--red),transparent);
  transform:scaleX(0);transform-origin:center;transition:transform .5s ease;
}
.need-card:hover{transform:translateY(-8px);box-shadow:0 22px 44px rgba(255,20,69,.10)}
.need-card:hover::before{transform:scaleX(1)}
.need-card .hd{
  position:relative;
  background:
    radial-gradient(circle at top right, rgba(255,255,255,0.8) 0%, transparent 60%),
    radial-gradient(circle at bottom left, rgba(255,20,69,0.08) 0%, transparent 60%),
    linear-gradient(rgba(255,20,69,0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,20,69,0.05) 1px, transparent 1px),
    linear-gradient(135deg, #fff0f3 0%, #ffe0e8 100%);
  background-size: 100% 100%, 100% 100%, 14px 14px, 14px 14px, 100% 100%;
  padding:18px 16px;text-align:center;overflow:hidden;
  border-bottom: 1px solid rgba(255,20,69,0.08);
}
.need-card .hd .ic{
  width:46px;height:46px;border-radius:14px;display:grid;place-items:center;
  margin:0 auto 8px;color:#fff;font-size:18px;
  background:linear-gradient(135deg,var(--red),var(--red-soft));
  box-shadow:0 8px 18px rgba(255,20,69,.28);
  transition:transform .5s cubic-bezier(.34,1.56,.64,1);
}
.need-card:hover .hd .ic{transform:rotate(-10deg) scale(1.1)}
.need-card .hd::before{
  content:'';position:absolute;top:-30%;left:-50%;width:60%;height:160%;
  background:linear-gradient(120deg,transparent,rgba(255,255,255,.6),transparent);
  transform:translateX(-100%);transition:transform .8s ease;
}
.need-card:hover .hd::before{transform:translateX(280%)}
.need-card .hd h3{margin:0;font-size:18px;font-weight:800;color:var(--ink);letter-spacing:.04em;position:relative;z-index:1}
.need-card .bd{padding:20px 22px;flex:1;display:flex;align-items:center;position:relative}
.need-card .bd p{margin:0;font-size:14.5px;line-height:1.75;color:var(--ink-2)}
.need-card .bd p .em{color:var(--red);font-weight:700}
.need-card .bd::after{
  content:'\f061';font-family:'Font Awesome 6 Free';font-weight:900;
  position:absolute;right:18px;bottom:16px;color:var(--red);font-size:12px;
  opacity:0;transform:translateX(-6px);transition:opacity .3s ease, transform .3s ease;
}
.need-card:hover .bd::after{opacity:1;transform:none}

/* ════════════════════════════════════════════════════════════════
   职业认证课程体系
   ════════════════════════════════════════════════════════════════ */
.cert-cats{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:22px}
.cert-col-left{grid-column:span 6;display:flex;flex-direction:column;gap:22px;align-self:stretch}
.cert-col-right{grid-column:span 6;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;align-self:stretch}
.cert-cat{
  position:relative;background:#fff;border:1px solid rgba(20,32,56,.06);border-radius:18px;
  padding:22px 22px 20px;box-shadow:0 6px 20px rgba(20,32,56,.04);
  display:flex;flex-direction:column;overflow:hidden;
  transition:transform .35s cubic-bezier(.16,1,.3,1), box-shadow .35s ease, border-color .35s ease;
  height:100%;
}
.cert-cat::before{
  content:'';position:absolute;left:0;top:0;bottom:0;width:3px;
  background:linear-gradient(180deg,var(--red),transparent);
  transform:scaleY(0);transform-origin:top;transition:transform .5s ease;
}
.cert-cat::after{
  content:'';position:absolute;right:-50px;top:-50px;width:120px;height:120px;border-radius:50%;
  background:radial-gradient(circle,rgba(255,20,69,.10),transparent 70%);
  opacity:0;transition:opacity .4s ease;
}
.cert-cat:hover{transform:translateY(-4px);box-shadow:0 18px 36px rgba(20,32,56,.10);border-color:rgba(255,20,69,.18)}
.cert-cat:hover::before{transform:scaleY(1)}
.cert-cat:hover::after{opacity:1}
.cert-cat .cat-hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;gap:10px;position:relative;z-index:1}
.cert-cat .cat-hd-left{display:flex;align-items:center;gap:12px;flex:1;min-width:0}
.cert-cat .cat-ic{
  width:38px;height:38px;border-radius:11px;display:grid;place-items:center;flex:0 0 auto;
  background:linear-gradient(135deg,rgba(255,20,69,.12),rgba(255,107,138,.10));
  color:var(--red);font-size:16px;
  transition:transform .5s cubic-bezier(.34,1.56,.64,1), background .35s ease, color .35s ease;
}
.cert-cat:hover .cat-ic{transform:rotate(-10deg);background:var(--red);color:#fff}
.cert-cat h3{
  margin:0;font-size:18px;font-weight:800;color:var(--ink);
  padding-left:12px;border-left:4px solid var(--red);line-height:1.3;
}
.cert-cat .tag-badge{
  font-size:11px;font-weight:800;letter-spacing:.08em;color:#fff;
  padding:4px 10px;border-radius:6px;position:relative;
}
.cert-cat .tag-badge.hot{
  background:linear-gradient(135deg,#ff1445,#ff5e5e);
  box-shadow:0 3px 8px rgba(255,20,69,.32);
  animation:pulseSoft 2.2s ease-in-out infinite;
}
.cert-cat .tag-badge.new{
  background:linear-gradient(135deg,#00c6ff,#0072ff);
  box-shadow:0 3px 8px rgba(0,114,255,.32);
}
.cert-tags{display:flex;flex-wrap:wrap;gap:8px;position:relative;z-index:1}
.cert-tags .pill{
  padding:6px 12px;border-radius:8px;background:#f5f7fa;color:var(--ink-2);
  font-size:13px;line-height:1.3;position:relative;overflow:hidden;
  transition:background .25s ease, color .25s ease, transform .25s ease, box-shadow .25s ease;
}
.cert-tags .pill::before{
  display:none;
}
.cert-tags .pill > *,.cert-tags .pill{position:relative;z-index:1}
.cert-tags .pill:hover{
  background: linear-gradient(135deg,var(--red),var(--red-soft)); color: #fff; transform:translateY(-2px);box-shadow:0 8px 16px rgba(255,20,69,.22);
}

/* ════════════════════════════════════════════════════════════════
   热门课程
   ════════════════════════════════════════════════════════════════ */
.cert-tabs-bar{display:flex;justify-content:center;margin-bottom:32px}
.cert-tabs-bar .group{
  position:relative;display:inline-flex;padding:5px;background:rgba(20,32,56,.05);
  border-radius:14px;
}
.cert-tabs-bar .tab-indicator{
  position:absolute;top:5px;bottom:5px;border-radius:10px;
  background:linear-gradient(135deg,#FC2412 0%,#FF1445 100%);box-shadow:0 6px 16px rgba(255,20,69,.22);
  transition:left .4s cubic-bezier(.16,1,.3,1), width .4s cubic-bezier(.16,1,.3,1);
  z-index:0;
}
.cert-tabs-bar button{
  position:relative;z-index:1;padding:11px 30px;border:0;border-radius:10px;cursor:pointer;
  font-size:15px;font-weight:700;color:var(--ink-2);background:transparent;
  transition:color .3s ease;
}
.cert-tabs-bar button.active{color:#fff}
.cert-tabs-bar button:not(.active):hover{color:var(--red)}

.cert-course-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}
.cert-course{
  position:relative;background:#fff;border:1px solid rgba(20,32,56,.06);border-radius:14px;
  overflow:hidden;box-shadow:0 6px 18px rgba(20,32,56,.04);
  transition:transform .4s cubic-bezier(.16,1,.3,1), box-shadow .4s ease;
  display:flex;flex-direction:column;
  animation:popIn .55s ease-out backwards;
}
.cert-course:nth-child(1){animation-delay:.05s}
.cert-course:nth-child(2){animation-delay:.12s}
.cert-course:nth-child(3){animation-delay:.19s}
.cert-course:nth-child(4){animation-delay:.26s}
.cert-course:nth-child(5){animation-delay:.33s}
.cert-course:nth-child(6){animation-delay:.40s}
.cert-course:nth-child(7){animation-delay:.47s}
.cert-course:nth-child(8){animation-delay:.54s}
.cert-course:hover{transform:translateY(-8px) scale(1.02);box-shadow:0 24px 48px rgba(20,32,56,.12)}
/* ── 课程卡片背景：纯 CSS 多层渐变 + 低透纹理（装饰层 opacity ≤ 20%）── */
.cert-course .img{
  height:160px;display:block;
  position:relative;overflow:hidden;isolation:isolate;
  background-color:#e8eef5;
  background-repeat:no-repeat;
  background-size:22px 22px, 22px 22px, 100% 100%;
}
/* 半透明蒙层：突出文字 */
.cert-course .img::before{
  content:'';position:absolute;inset:0;z-index:1;
  background:linear-gradient(180deg,rgba(15,23,42,0.08),rgba(15,23,42,0.70));
  transition:background .35s ease;
}
.cert-course:hover .img::before{
  background:linear-gradient(180deg,rgba(15,23,42,0.14),rgba(15,23,42,0.78));
}
/* 柔光点缀（低透，不抢文字） */
.cert-course .img::after{
  content:'';position:absolute;right:-28%;top:-35%;width:72%;height:72%;border-radius:50%;
  background:radial-gradient(circle, rgba(255,255,255,.24) 0%, transparent 68%);
  opacity:.25;filter:blur(10px);z-index:0;pointer-events:none;
  transition:opacity .4s ease, transform .6s ease;
}
.cert-course:hover .img::after{opacity:.35;transform:translate(-6px,6px) scale(1.05)}
.cert-course .img h3{
  margin:0;
  position:absolute;
  left:24px;
  right:24px;
  top:50%;
  transform:translateY(-50%);
  z-index:2;
  color:#fff;
  font-size:18px;
  font-weight:800;
  line-height:1.4;
  text-align:center;
  text-shadow: none;
  transition:transform .4s cubic-bezier(.16,1,.3,1);
}
.cert-course:hover .img h3{
  transform:translateY(-50%) scale(1.04);
}
/* ── 课程专属背景图（根据主题 AI 生成） ── */
#course-cert .cert-course:nth-child(1) .img{background-image:url('/assets/certified_course/bg-course-1.png');background-size:cover;background-position:center;}
#course-cert .cert-course:nth-child(2) .img{background-image:url('/assets/certified_course/bg-course-2.png');background-size:cover;background-position:center;}
#course-cert .cert-course:nth-child(3) .img{background-image:url('/assets/certified_course/bg-course-3.png');background-size:cover;background-position:center;}
#course-cert .cert-course:nth-child(4) .img{background-image:url('/assets/certified_course/bg-course-4.png');background-size:cover;background-position:center;}
#course-cert .cert-course:nth-child(5) .img{background-image:url('/assets/certified_course/bg-course-5.png');background-size:cover;background-position:center;}
#course-cert .cert-course:nth-child(6) .img{background-image:url('/assets/certified_course/bg-course-6.png');background-size:cover;background-position:center;}
#course-cert .cert-course:nth-child(7) .img{background-image:url('/assets/certified_course/bg-course-7.png');background-size:cover;background-position:center;}
#course-cert .cert-course:nth-child(8) .img{background-image:url('/assets/certified_course/bg-course-8.png');background-size:cover;background-position:center;}

#course-camp .cert-course:nth-child(1) .img{background-image:url('/assets/certified_course/bg-course-9.png');background-size:cover;background-position:center;}
#course-camp .cert-course:nth-child(2) .img{background-image:url('/assets/certified_course/bg-course-10.png');background-size:cover;background-position:center;}
#course-camp .cert-course:nth-child(3) .img{background-image:url('/assets/certified_course/bg-course-11.png');background-size:cover;background-position:center;}
#course-camp .cert-course:nth-child(4) .img{background-image:url('/assets/certified_course/bg-course-12.png');background-size:cover;background-position:center;}

/* HOT：暖色轻叠层（≤20%） */
.cert-course:has(> .ribbon:not(.new)) .img{
  box-shadow:inset 0 0 0 999px rgba(251,146,60,.12);
}
/* NEW：青绿轻叠层 */
.cert-course:has(> .ribbon.new) .img{
  box-shadow:inset 0 0 0 999px rgba(45,212,191,.14);
}
/* 高等级 · 玻璃拟态边框（卡片级，不改文案区） */
.cert-course.tier-premium{
  border-color:rgba(255,255,255,.55);
  background:linear-gradient(180deg, #fff 0%, #f8fafc 100%);
  box-shadow:
    0 6px 18px rgba(20,32,56,.06),
    inset 0 1px 0 rgba(255,255,255,.95);
}
.cert-course.tier-premium .img{
  border-bottom:1px solid rgba(255,255,255,.22);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.28);
}
.cert-course.tier-premium:has(> .ribbon:not(.new)) .img{
  box-shadow:inset 0 1px 0 rgba(255,255,255,.28), inset 0 0 0 999px rgba(251,146,60,.12);
}
.cert-course.tier-premium:has(> .ribbon.new) .img{
  box-shadow:inset 0 1px 0 rgba(255,255,255,.28), inset 0 0 0 999px rgba(45,212,191,.14);
}
.cert-course .body{padding:14px 18px 18px;position:relative}
.cert-course .body h4{margin:0 0 6px;font-size:14px;font-weight:700;color:var(--ink-2);line-height:1.5;transition:color .3s ease}
.cert-course:hover .body h4{color:var(--red)}
.cert-course .body .meta{font-size:12.5px;color:var(--muted-2);line-height:1.5}
.cert-course .body .meta-level{
  display:inline-block;font-size:11px;font-weight:700;color:var(--red);
  padding:4px 14px;border-radius:20px;margin-top:10px;
  border:1px solid rgba(255,20,69,.25);
  background:linear-gradient(135deg,rgba(255,20,69,.04),rgba(255,107,138,.06));
  letter-spacing:.04em;
  transition:background .3s ease, border-color .3s ease, box-shadow .3s ease;
}
.cert-course:hover .body .meta-level{
  background:linear-gradient(135deg,rgba(255,20,69,.10),rgba(255,107,138,.12));
  border-color:rgba(255,20,69,.40);
  box-shadow:0 4px 12px rgba(255,20,69,.12);
}
.cert-course .body .view{
  display:inline-flex;align-items:center;gap:6px;margin-top:10px;
  font-size:12px;font-weight:700;color:var(--red);
  opacity:0;transform:translateY(6px);transition:opacity .3s ease, transform .3s ease;
}
.cert-course:hover .body .view{opacity:1;transform:none}
.cert-course .ribbon{
  position:absolute;top:10px;right:10px;z-index:2;
  font-size:10px;font-weight:800;letter-spacing:.08em;color:#fff;
  padding:3px 8px;border-radius:6px;
  background:linear-gradient(135deg,#fbbf24,#f59e0b);box-shadow:0 4px 10px rgba(245,158,11,.35);
}
.cert-course .ribbon.new{background:linear-gradient(135deg,#00c6ff,#0072ff);box-shadow:0 4px 10px rgba(0,114,255,.35)}

/* ════════════════════════════════════════════════════════════════
   认证服务：圆形环绕 + 装饰旋转环
   ════════════════════════════════════════════════════════════════ */
.svc-orbit{
  position:relative;width:100%;max-width:880px;height:600px;margin:0 auto;
}
/* 中央外圈光环 */
.svc-orbit .halo{
  position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:520px;height:520px;border-radius:50%;pointer-events:none;z-index:0;
  background:
    radial-gradient(circle,rgba(255,20,69,.08) 0%,rgba(255,20,69,.04) 38%,transparent 70%);
  filter:blur(8px);
}
.svc-orbit .ring-outer,
.svc-orbit .ring-mid{
  display:none;
}
.svc-orbit .ring-outer{
  width:560px;height:560px;border:1px dashed rgba(255,20,69,.18);
  animation:spinSlow 60s linear infinite;
}
.svc-orbit .ring-mid{
  width:440px;height:440px;border:1px solid rgba(255,20,69,.12);
}
.svc-orbit .center{
  position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:300px;height:300px;border-radius:50%;
  background:rgba(255,20,69,.09);
  border:1px solid rgba(255,20,69,.16);
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:0 30px;text-align:center;
  box-shadow:0 8px 30px rgba(255,20,69,.07);
  transition:transform .5s ease;z-index:2;
}
.svc-orbit .center::before,
.svc-orbit .center::after{
  content:'';position:absolute;inset:-12px;border-radius:50%;
  border:1px dashed rgba(255,20,69,.30);
}
.svc-orbit .center::before{animation:spinSlow 28s linear infinite}
.svc-orbit .center::after{inset:-26px;border-color:rgba(255,20,69,.18);animation:spinSlow 40s linear infinite reverse}
.svc-orbit .center:hover{transform:translate(-50%,-50%) scale(1.05)}
.svc-orbit .center .ic{
  font-size:38px;margin-bottom:14px;
  background:linear-gradient(180deg,#ff1445,#ffb1c0);
  -webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 4px 8px rgba(255,20,69,.20));
}
.svc-orbit .center .title{font-size:22px;font-weight:800;color:var(--ink);line-height:1.5;letter-spacing:.06em}
.svc-orbit .node{
  position:absolute;width:220px;height:220px;border-radius:50%;
  background:rgba(255,255,255,.95);backdrop-filter:blur(6px);
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:0 24px;text-align:center;
  box-shadow:0 4px 18px rgba(20,32,56,.06);
  transition:transform .4s cubic-bezier(.16,1,.3,1), box-shadow .4s ease;
  z-index:2;animation:floatY 6s ease-in-out infinite;
}
.svc-orbit .node::before{
  content:'';position:absolute;inset:-10px;border-radius:50%;
  border:1px dashed rgba(255,20,69,.30);
  opacity:0;transition:opacity .35s ease;
  animation:spinSlow 14s linear infinite;
}
.svc-orbit .node:hover::before{opacity:1}
.svc-orbit .node:hover{transform:scale(1.08);box-shadow:0 18px 36px rgba(255,20,69,.14)}
.svc-orbit .node .ic{
  font-size:24px;margin-bottom:8px;
  background:linear-gradient(180deg,#ff1445,#ffb1c0);
  -webkit-background-clip:text;background-clip:text;color:transparent;
  transition:transform .4s ease;
}
.svc-orbit .node:hover .ic{transform:scale(1.15) rotate(-6deg)}
.svc-orbit .node h4{margin:0 0 4px;font-size:16px;font-weight:800;color:var(--ink);letter-spacing:.04em}
.svc-orbit .node p{margin:0;font-size:12.5px;line-height:1.6;color:var(--muted-2);letter-spacing:.02em}
.svc-orbit .n1{top:30px;left:0;animation-delay:0s}
.svc-orbit .n2{top:0;right:30px;animation-delay:-1.5s}
.svc-orbit .n3{bottom:30px;right:0;width:235px;height:235px;animation-delay:-3s}
.svc-orbit .n4{bottom:0;left:60px;animation-delay:-4.5s}

.svc-fallback{display:none;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.svc-fallback .item{
  background:#fff;border:1px solid var(--line);border-radius:18px;padding:24px;text-align:center;
  transition:transform .35s ease, box-shadow .35s ease;
}
.svc-fallback .item:hover{transform:translateY(-4px);box-shadow:0 14px 28px rgba(255,20,69,.10)}
.svc-fallback .item .ic{
  width:48px;height:48px;border-radius:14px;
  background:linear-gradient(135deg,var(--red),var(--red-soft));color:#fff;
  display:grid;place-items:center;font-size:20px;margin:0 auto 14px;
  transition:transform .4s ease;
}
.svc-fallback .item:hover .ic{transform:rotate(-8deg) scale(1.08)}
.svc-fallback h4{margin:0 0 6px;font-size:16px;color:var(--ink)}
.svc-fallback p{margin:0;font-size:13px;line-height:1.7;color:var(--muted-2)}

/* ════════════════════════════════════════════════════════════════
   合作资质：跑马灯
   ════════════════════════════════════════════════════════════════ */
.brand-section{position:relative;overflow:hidden}
.brand-section::before,
.brand-section::after{
  content:'';position:absolute;top:0;bottom:0;width:140px;z-index:3;pointer-events:none;
}
.brand-section::before{left:0;background:linear-gradient(90deg,#FBFBFD 0%,rgba(251,251,253,0) 100%)}
.brand-section::after{right:0;background:linear-gradient(270deg,#F6F9FC 0%,rgba(246,249,252,0) 100%)}
.marquee-wrapper{overflow:hidden;width:100%;white-space:nowrap;padding:8px 0;position:relative;}
.marquee-track{display:flex;gap:24px;width:max-content;will-change:transform}
.marquee-l{animation:marqueeLeft 60s linear infinite}
.marquee-r{animation:marqueeRight 70s linear infinite}
.marquee-l-slow{animation:marqueeLeft 80s linear infinite}
.marquee-wrapper:hover .marquee-track{animation-play-state:paused}
@keyframes marqueeLeft{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
@keyframes marqueeRight{0%{transform:translateX(-50%)}100%{transform:translateX(0)}}
.brand-cell{
  flex:0 0 auto;width:170px;height:90px;padding:14px;border-radius:14px;
  background:rgba(255,255,255,.9);border:1px solid rgba(20,32,56,.06);
  display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;
  transition:background .3s ease, transform .35s ease, box-shadow .35s ease;
}
.brand-cell::before{
  content:'';position:absolute;inset:0;
  background:linear-gradient(120deg,transparent 30%,rgba(255,20,69,.10) 50%,transparent 70%);
  transform:translateX(-100%);transition:transform .8s ease;
}
.brand-cell:hover{background:#fff;transform:translateY(-4px);box-shadow:0 14px 28px rgba(255,20,69,.10)}
.brand-cell:hover::before{transform:translateX(100%)}
.brand-cell img{max-height:100%;max-width:100%;object-fit:contain;mix-blend-mode:multiply;filter:grayscale(.4);opacity:.82;transition:filter .35s, opacity .35s, transform .35s}
.brand-cell:hover img{filter:none;opacity:1;transform:scale(1.05)}
.cert-cell{
  flex:0 0 auto;width:200px;aspect-ratio:4/3;padding:14px;border-radius:14px;
  background:rgba(255,255,255,.92);border:1px solid rgba(20,32,56,.06);
  display:flex;align-items:center;justify-content:center;
  box-shadow:0 4px 14px rgba(20,32,56,.04);position:relative;overflow:hidden;
  transition:transform .35s ease, box-shadow .35s ease;
}
.cert-cell::before{
  content:'';position:absolute;inset:0;
  background:linear-gradient(120deg,transparent 30%,rgba(255,20,69,.08) 50%,transparent 70%);
  transform:translateX(-100%);transition:transform .9s ease;
}
.cert-cell:hover{transform:translateY(-6px) rotate(-1deg);box-shadow:0 18px 32px rgba(20,32,56,.14)}
.cert-cell:hover::before{transform:translateX(100%)}
.cert-cell img{width:100%;height:100%;object-fit:contain;transition:transform .4s ease}
.cert-cell:hover img{transform:scale(1.04)}

/* ════════════════════════════════════════════════════════════════
   Section head 装饰 — 圆点
   ════════════════════════════════════════════════════════════════ */
.section-head h2{position:relative;display:inline-flex;align-items:center;gap:14px}
.section-head h2::before,
.section-head h2::after{display:none}

/* ════════════════════════════════════════════════════════════════
   响应式
   ════════════════════════════════════════════════════════════════ */


</style>
