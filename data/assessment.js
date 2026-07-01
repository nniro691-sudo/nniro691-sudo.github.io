export const assessmentTechCards = [
  {
    num: '01',
    icon: '/assets/assessment/tech-1.png',
    title: 'AI智能评测引擎',
    description: '基于 IRT 理论与动态选题，实现精准高效匹配。',
  },
  {
    num: '02',
    icon: '/assets/assessment/tech-2.png',
    title: '自适应学习路径',
    description: '测评即生成个性化专属学习计划。',
  },
  {
    num: '03',
    icon: '/assets/assessment/tech-3.png',
    title: '低负担测评',
    description: '人均仅需完成 20-25 题，极速完成能力评估。',
  },
  {
    num: '04',
    icon: '/assets/assessment/tech-4.png',
    title: '敏捷数据迭代',
    description: '小样本算法持续优化，动态适应企业需求。',
  },
]

export const assessmentRoleGroups = [
  {
    title: '技术岗',
    icon: '/assets/assessment/role-1.png',
    tags: ['JAVA工程师', '前端工程师', 'AI工程师', '算法工程师', '测试工程师', '其他'],
  },
  {
    title: '新兴岗',
    icon: '/assets/assessment/role-2.png',
    tags: ['Agent构建师', 'RAG工程师', 'AI辅助编程', 'AIGC工程化', 'Prompt工程师', '其他'],
  },
  {
    title: '通用岗',
    icon: '/assets/assessment/role-3.png',
    tags: ['产品经理', '运营专员', '数据分析师', '品牌营销', '用户增长', '其他'],
  },
]

export const assessmentScenes = [
  {
    number: '01',
    title: '人才盘点',
    description: '批量摸清团队能力现状，绘制组织人才地图，为关键岗位梯队建设提供精准数据支撑。',
    points: [
      ['团队能力地图', '技能缺口分析'],
      ['高潜人才识别', '培训规划建议'],
    ],
  },
  {
    number: '02',
    title: '招聘初筛',
    description: '客观量化候选人专业技能与综合素质，降低用人部门面试成本，提升招聘准确率。',
    points: [
      ['岗位胜任力评估', '专业技能测试'],
      ['候选人排名对比', '结构化面试建议'],
    ],
  },
  {
    number: '03',
    title: '培训评估',
    description: '训前诊断短板，训后验证学习成果，实现培训效果数字化闭环。',
    points: [
      ['训前能力基线', '学习效果追踪'],
      ['知识掌握度量化', '培训 ROI 分析'],
    ],
  },
  {
    number: '04',
    title: '人岗匹配',
    description: '将员工能力与岗位胜任力模型精准对标，发现差距，指引后续发展与调岗安排。',
    points: [
      ['岗位模型对标', '胜任力差距报告'],
      ['调岗 / 晋升依据', '个性化发展路径'],
    ],
  },
]

export const assessmentModelLibraries = [
  {
    title: '基础与研发岗位',
    models: [
      { name: 'AIGC应用基础测评', coreAbilities: 3, keySkills: 6 },
      { name: '软件开发工程师（全栈）岗位', coreAbilities: 5, keySkills: 13 },
      { name: '功能测试工程师岗位', coreAbilities: 3, keySkills: 9 },
    ],
  },
  {
    title: '产品与管理岗位',
    models: [
      { name: '产品经理岗位', coreAbilities: 3, keySkills: 9 },
      { name: '人工智能岗位（传统）', coreAbilities: 2, keySkills: 7 },
      { name: '项目经理岗位', coreAbilities: 2, keySkills: 8 },
    ],
  },
  {
    title: '开发与设计岗位',
    models: [
      { name: 'Java后端岗位', coreAbilities: 3, keySkills: 9 },
      { name: 'Web前端岗位', coreAbilities: 4, keySkills: 9 },
      { name: 'UI设计', coreAbilities: 4, keySkills: 10 },
    ],
  },
  {
    title: '工程与数据岗位',
    models: [
      { name: 'Java开发工程师', coreAbilities: 7, keySkills: 12 },
      { name: '产品经理', coreAbilities: 4, keySkills: 9 },
      { name: '数据分析工程师', coreAbilities: 4, keySkills: 9 },
    ],
  },
]

export const assessmentPlatform = {
  modelLibrary: {
    title: '不止标准化的岗位模型库',
    features: ['标准化岗位模型库', '定制化建模能力'],
  },
  antiCheat: {
    title: '全链路防作弊机制',
    features: ['摄像头全程监控', '切屏检测提醒', '手机行为监控'],
    envCheck: {
      title: '防作弊环境检测',
      action: '开始测评',
    },
    checks: [
      {
        icon: 'fas fa-video',
        title: '摄像头检测',
        description: '测评全程会开启摄像头实时监控，请检查摄像头是否可以正常打开',
        action: '检测',
      },
      {
        icon: 'fas fa-desktop',
        title: '屏幕监控检测',
        description: '测评全程会对页面实时监控，请检查屏幕共享功能是否正常，需选择“整个屏幕”',
        action: '检测',
      },
      {
        icon: 'fas fa-mobile-screen',
        title: '测评身份验证',
        description: '测评需要进行真实身份验证，请点击“验证”后微信扫码进行身份验证',
        action: '验证',
      },
    ],
    camera: {
      title: '摄像头检测',
      image: '/assets/common/advisor.png',
      alt: '客服头像检测画面',
      label: '摄像头',
      value: 'FaceTime高清相机（C4E…',
      action: '开始检测',
    },
    screenAlert: {
      title: '考试切屏提醒',
      text: '你已离开当前页面1次，离开超过',
      threshold: '3',
      suffix: '次后会标识考试异常，可能会影响你的成绩。答题过程中请不要离开当前页面。',
      action: '我已知晓',
    },
    screenRecord: {
      title: '切屏行为记录',
      note: 'AIGC应用基础：1次　完成时间：2026-02-10 14:39:13',
      event: '切出答题页',
      time: '2026-02-10 14:30:42',
    },
  },
  personalReport: {
    title: '个人全景能力报告',
    features: ['岗位发展建议', '技能掌握分析', '学习提升推荐'],
    advice: {
      title: '岗位发展建议',
      skill: '编程技能',
      from: '熟悉',
      to: '掌握',
      note: '在该岗位考察的 6 个能力方向中，受测人最擅长的是 数据处理；知识库优化、预训练模型与数据预处理等 3 个技能的掌握水平较为突出。',
      radarTitle: '能力分析',
      radarLabels: [
        { x: 83, y: 12, text: '模型应用' },
        { x: 164, y: 54, text: '基础能力' },
        { x: 164, y: 123, text: '数据处理' },
        { x: 83, y: 168, text: '模型优化' },
        { x: 5, y: 123, text: '模型训练' },
        { x: 5, y: 54, text: '模型部署' },
      ],
    },
    skillAnalysis: {
      title: '技能掌握情况分析',
      note: '下面展示了各个技能中，不同知识点掌握情况的明细，可有针对性地提高相关知识点的掌握水平。',
      summary: '智能体应用 - 精通　238/300',
      tags: [
        { label: '工具设计', tone: 'primary', style: { left: '90px', top: '42px' } },
        { label: '多智能体设计', tone: 'primary', style: { left: '220px', top: '42px' } },
        { label: '智能体开发框架', tone: 'muted', style: { left: '90px', bottom: '34px' } },
        { label: 'API接口集成', tone: 'muted', style: { left: '235px', bottom: '34px' } },
      ],
    },
    skillLevels: {
      title: '技能水平',
      note: '下面展示了 2026数据类大模型测评 所要求的所有技能以及您的掌握水平。',
      items: [
        { name: '智能体应用', level: '精通' },
        { name: '提示工程', level: '专家' },
      ],
    },
    recommendations: {
      title: '学习提升推荐',
      columns: ['关键技能', '知识点', '推荐课程'],
      rows: [
        { skill: 'Java', knowledge: '集合', course: 'Java基础入门语法(第二季)', thumb: 'default' },
        { skill: 'Java', knowledge: '网络编程（Java）', course: 'Java web全栈之Java语言08 网络编程', thumb: 'soft' },
        { skill: 'Spring与Spring...', knowledge: '安全（SpringBoot）', course: 'spring-security架构分析', thumb: 'default', link: true },
      ],
    },
  },
  teamReport: {
    title: '团队全景能力报告',
    features: ['技能达标等级', '技能水平分布', '技能分析与培养建议'],
    levelDistribution: {
      title: '技能达标等级分布',
      rows: [
        { label: 'L5 资深', percent: 0, text: '', count: '0人' },
        { label: 'L4 高级', percent: 0, text: '', count: '0人' },
        { label: 'L3 中级', percent: 33.3, text: '33.3%', count: '1人' },
        { label: 'L2 初级', percent: 66.7, text: '66.7%', count: '2人' },
        { label: 'L1 入门', percent: 0, text: '', count: '0人' },
        { label: '未达标', percent: 0, text: '', count: '0人' },
      ],
    },
    skillAdvice: {
      title: '技能分析与培养建议',
      labels: [
        { text: '低相似-高水平', style: { left: '8px', top: '10px' } },
        { text: '高相似-高水平', style: { right: '8px', top: '10px' } },
        { text: '低相似-低水平', style: { left: '8px', bottom: '10px' } },
        { text: '高相似-低水平', style: { right: '8px', bottom: '10px' } },
      ],
      dots: [
        { label: '1', style: { left: '73%', top: '28%' } },
        { label: '2', style: { left: '49%', top: '24%' } },
      ],
    },
    match: {
      title: '团队职级匹配度',
      note: '当前团队总共2人完成测评，总共有1人与原岗位等级匹配，1人不匹配，其中高于岗位等级1人，低于岗位等级0人，匹配度为50%。',
      labels: [
        { label: '高于', value: '1人 50%', color: 'var(--red)' },
        { label: '匹配', value: '1人 50%', color: '#F3A1AF' },
        { label: '低于', value: '0人 0%', color: '#8B95A1' },
      ],
    },
    skillDistribution: {
      title: '技能水平分布',
      note: '以下是各个技能在不同掌握水平上的人数分布。',
      legend: [
        { label: '无要求', color: '#F3F4F6' },
        { label: '了解', color: '#FFE4E9' },
        { label: '熟悉', color: '#FFC4D0' },
        { label: '掌握', color: '#FF8EA3' },
        { label: '精通', color: '#FF5170' },
        { label: '专家', color: '#E6212A' },
      ],
      rows: [
        {
          name: 'Java',
          segments: [5, 5, 5, 35, 35, 15],
          text: '0人 0人 0人　　　　　1人　　　　　1人　　　　　0人',
        },
        {
          name: 'Spring与Spring Boot',
          segments: [5, 5, 5, 35, 5, 45],
          text: '0人 0人 0人　　　　　1人　　0人　　　　　1人',
        },
      ],
    },
  },
}
