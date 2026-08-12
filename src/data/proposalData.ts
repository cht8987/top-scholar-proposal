export interface DepartmentGraph {
  id: string;
  name: string;
  iconName: string;
  lead: string;
  asIsDescription: string;
  asIsBottlenecks: string[];
  asIsHoursSpentWeekly: number;
  asIsFlowSteps: { text: string; isPainPoint: boolean; detail?: string }[];
  toBeDescription: string;
  toBeFlowSteps: { text: string; isAutomated: boolean; detail?: string }[];
  timeSavedPercent: number;
  keyOutcome: string;
}

export interface SystemItem {
  code: string;
  name: string;
  chineseName: string;
  plainEnglishSummary: string;
  painPointSolved: string;
  coreFeatures: string[];
  stakeholderBenefits: {
    alex: string;
    aaron: string;
    yingLin: string;
  };
  roiMetric: string;
}

export interface StakeholderPerspective {
  id: 'alex' | 'aaron' | 'yingLin';
  name: string;
  role: string;
  focusArea: string;
  keyMessage: string;
  topPrioritySystems: string[];
  reassurance: string;
}

export const STAKEHOLDERS: Record<string, StakeholderPerspective> = {
  alex: {
    id: 'alex',
    name: 'Teacher Alex',
    role: 'CEO（教学与品牌视角）',
    focusArea: '教学质量、学生真的有没有进步、品牌口碑与权威资产',
    keyMessage: '「AI 不取代老师的关心，而是把老师从抄写与搬运里解放出来，让老师能把 100% 精力放在给予每个孩子真正的个人化关怀与鼓励。」',
    topPrioritySystems: ['P1 企业大脑', 'P2 智慧学校系统', 'P3 Zoom 考勤自动化桥'],
    reassurance: '所有的输出与关怀话术都基于公司已经经过验证的优质教育价值观 SOP，绝不上线无依据的自由幻觉模型。'
  },
  aaron: {
    id: 'aaron',
    name: 'Teacher Aaron',
    role: 'CFO & COO（钱与运营效率视角）',
    focusArea: '成本控制、人力释放小时数、数据主权、投资回报率 ROI',
    keyMessage: '「我们不需要招更多的人去处理表格与搬数据。把现有 SOP 编译成系统后，同样的人力可以轻松支撑 2 倍到 3 倍的学生规模。」',
    topPrioritySystems: ['P3 Zoom 考勤桥', 'P5 CRM 追单自动化', 'P6 自动化骨干网'],
    reassurance: '每个阶段设置明确的止损线与验收标准，所有软件选择以兼具成本与数据主权的私有化/自建优先。'
  },
  yingLin: {
    id: 'yingLin',
    name: 'Ying Lin 老师',
    role: 'Sales & Marketing Manager（营销与销售视角）',
    focusArea: '团队工作量、广告 Batch 产出效率、养鱼池转化率、精准知道哪条广告带来付费学费',
    keyMessage: '「告别每周手工截图做周报的痛苦。系统将自动帮你生成广告文案与 Batch 标签，并且全闭环追踪从留资到最终交学费的全链条数据。」',
    topPrioritySystems: ['P4 营销与内容引擎', 'P5 CRM 追单自动化', 'P1 企业大脑'],
    reassurance: '营销追单不会强行机械化发信，所有的自动发信都会在 WATI 后台保留人工确认阀门，确保品牌温度。'
  }
};

export const DEPARTMENT_GRAPHS: DepartmentGraph[] = [
  {
    id: 'marketing',
    name: '数字营销部 (Digital Marketing)',
    iconName: 'Megaphone',
    lead: 'Ying Lin 老师团队',
    asIsDescription: '每周手工创作 5-10 个广告 Batch，手动投放到 Meta/TikTok/IG。每周手工去各个后台截图、抄写数据到 Excel 制作复盘周报。无法追踪到底哪条广告 Batch 带来了长期的 RM 2,980 付费学员。',
    asIsBottlenecks: [
      '每周花费 8+ 小时人工整理广告周报与数据截图',
      '广告 Batch ID 无法与后台 CRM / LMS 中的学生报名做全闭环匹配',
      '文案与脚本创作高度依赖个人状态，SOP 话术没有变成可复用的知识库'
    ],
    asIsHoursSpentWeekly: 25,
    asIsFlowSteps: [
      { text: '人工脑暴文案与脚本', isPainPoint: true, detail: '耗费大量时间查找过往成功案例' },
      { text: '剪辑与设计制作', isPainPoint: false },
      { text: '手动上传 Meta Ads 设 Batch', isPainPoint: false },
      { text: '获得 Leads 进 GHL/WhatsApp', isPainPoint: false },
      { text: '人工去 Meta 后台截图抄表格做周报', isPainPoint: true, detail: '每周占用整整半天数据搬运' },
      { text: '断层：无法知道哪个 Batch 最终成交了 RM2980 正课', isPainPoint: true, detail: '数据归因完全断裂' }
    ],
    toBeDescription: 'AI 营销引擎根据公司现有 SOP 与成功案例自动辅助产出 Batch 文案；n8n 全自动打通 Meta Ad ID -> GHL Lead -> Zoom 挑战课 -> LMS 正课成交，自动生成 Batch 归因看板。',
    toBeFlowSteps: [
      { text: 'AI 检索公司成功话术 SOP 辅助产出文案', isAutomated: true, detail: '10 分钟产出高转化文案框架' },
      { text: '自动附带 Ad Batch 追踪标签', isAutomated: true },
      { text: 'Leads 入库自动携带 UTM & AdID 标识', isAutomated: true },
      { text: '自动化全链条成交归因看板', isAutomated: true, detail: '一眼看懂哪条 Batch 最赚钱' }
    ],
    timeSavedPercent: 75,
    keyOutcome: '营销团队每周释放 15+ 小时，广告 ROI 归因精准度达 100%'
  },
  {
    id: 'telesales',
    name: '销售与客服部 (Sales & Telesales / CSM)',
    iconName: 'PhoneCall',
    lead: 'Becky 老师 & 销售客服团队',
    asIsDescription: '对输入的 Leads 进行 7 日 Follow-up 追单。由于缺少自动化系统，客服人员需每天对照 Sheet 手动复制粘贴文字/语音信息发给家长。一旦 Leads 数量增加，必然发生漏跟、延迟跟进。',
    asIsBottlenecks: [
      'Day 1 至 Day 7 追单信息全靠人工按时手工发送',
      '异议处理话术分散在各类 PDF 培训文档中，新手客服查询慢',
      '报名成功后需人工将数据记录在 3 张不同的 Google Sheet 中'
    ],
    asIsHoursSpentWeekly: 40,
    asIsFlowSteps: [
      { text: 'Leads 进 GHL/WhatsApp 养鱼池', isPainPoint: false },
      { text: '人工对照 7 日 Follow-up 序列复制粘贴发送', isPainPoint: true, detail: '极为机械且容易遗漏' },
      { text: '家长提问：人工翻阅 PDF 找 SOP 答复', isPainPoint: true },
      { text: '引导 Booking Call 电话约谈', isPainPoint: false },
      { text: '成交后人工登记 3 张 Google Sheet', isPainPoint: true, detail: '容易录错名字与电话' }
    ],
    toBeDescription: 'WATI + n8n 自动化流根据 SOP 自动按时触发 7 日 Follow-up 温柔提醒；客服界面集成「企业大脑对话助手」，实时一键推荐最佳应答；付款后瞬间自动完成登记。',
    toBeFlowSteps: [
      { text: 'Leads 进入后自动触发 Day 1-7 温柔关怀序列', isAutomated: true, detail: '无需人工记忆，零漏跟' },
      { text: 'AI 助手在 WATI 侧边栏实时推荐话术', isAutomated: true, detail: '响应速度提升 300%' },
      { text: '家长意向升高时提醒销售接管 Boxing Call', isAutomated: true },
      { text: '付款后 0 秒自动同步 CRM 与 LMS', isAutomated: true }
    ],
    timeSavedPercent: 80,
    keyOutcome: '彻底杜绝漏跟事件，客服响应效率提升 3 倍，追单转化率显著提高'
  },
  {
    id: 'education',
    name: '教务与直播部 (Education & Zoom)',
    iconName: 'Video',
    lead: 'Teacher Alex & Teacher Aaron',
    asIsDescription: '每月举办 2 场国英免费挑战课（450+人在线），以及每周常规国英特训。上课链接通过 WhatsApp 手动分发。考勤完全靠在 WhatsApp 群里发投票「你上线了吗？」，导致只有 100 多人投票，考勤数据严重偏差失效。',
    asIsBottlenecks: [
      '没有自动化系统记录谁真正进入了 Zoom 研讨会及停留时长',
      '群投票仅极少数人参与，导致无法统计真实上线率 (Day 1/2/3)',
      '无法自动找出缺席学员并即时触发关怀提醒'
    ],
    asIsHoursSpentWeekly: 30,
    asIsFlowSteps: [
      { text: '手动生成 Zoom 研讨会 ID 与 Passcode', isPainPoint: true },
      { text: '人工逐个群发上课提醒与链接', isPainPoint: true },
      { text: '课中：450+ 人在线，老师只能肉眼看', isPainPoint: true },
      { text: '课后：在 WA 群发投票「上线了吗？」', isPainPoint: true, detail: '样本严重偏差（仅~20%回复）' },
      { text: '教务导出 CSV 研讨会报表放置，未深度分析', isPainPoint: true }
    ],
    toBeDescription: 'Zoom Webhook API 实时对接考勤系统。学生点击专属链接进入后，系统自动记录精准到秒的出席时长；课后 5 分钟内自动归类「全勤/部分缺席/未上线」，并自动触发缺席关怀与重播发送。',
    toBeFlowSteps: [
      { text: '自动生成带学生标识的 Zoom 专属上课链接', isAutomated: true },
      { text: '课前 30 分钟与 5 分钟自动 SMS/WA 提醒', isAutomated: true },
      { text: 'Zoom Webhook 实时记录秒级出席与离开时间', isAutomated: true },
      { text: '课后 5 分钟自动给缺席学员发送关怀与录播', isAutomated: true }
    ],
    timeSavedPercent: 90,
    keyOutcome: '精准掌控 100% 学生的挑战课上线率与常规课出席率，缺席关怀完全自动化'
  },
  {
    id: 'operations',
    name: '运营与 LMS 管理部 (Ops & LMS Admin)',
    iconName: 'Database',
    lead: '运营与 IT 团队',
    asIsDescription: '目前管理 8,231 名学员账号、550-600 门课程。学员付款报名后，运营人员需人工在 Moodle LMS 中创建账号，手动开通课程权限，并将凭证手工发给家长。',
    asIsBottlenecks: [
      '新学员开号到拿到课程平均延迟 2 小时至 24 小时',
      '3 张 Google Sheet（报名表/ Zoom 表/ 学员总表）人工同步极易出错',
      '现有 Moodle 界面老旧复杂，手机端体验较差，家长查询困难'
    ],
    asIsHoursSpentWeekly: 35,
    asIsFlowSteps: [
      { text: '收到付款截图或 Stripe 通知', isPainPoint: false },
      { text: '人工核对 Google Sheet 登记数据', isPainPoint: true },
      { text: '登录 Moodle 后台手动创建 Student Account', isPainPoint: true, detail: '8000+人庞大基数，手工效率极低' },
      { text: '手动将学生 Enrol 进对应学段与科目课程', isPainPoint: true },
      { text: '人工复制账号密码通过 WhatsApp 发给家长', isPainPoint: true }
    ],
    toBeDescription: '智慧学校系统（Modern LMS）与支付/CRM 零延迟联动。一旦支付成功，n8n 毫秒级完成开号、分配课程、生成专属通行码，并通过 WhatsApp 自动递交给家长。',
    toBeFlowSteps: [
      { text: '支付成功触发 Webhook 信号', isAutomated: true },
      { text: '系统 0 秒自动创建账号并开通科目权限', isAutomated: true },
      { text: '自动生成极简一键登录链接发至 WhatsApp', isAutomated: true },
      { text: '数据实时写入 Student Core 统一中央数据库', isAutomated: true }
    ],
    timeSavedPercent: 95,
    keyOutcome: '开号延迟缩短至 0 秒，彻底告别 3 张 Sheet 的同步混乱，运营开号工时下降 95%'
  },
  {
    id: 'grading',
    name: '批改与学生关怀部 (Grading & Student Tracking)',
    iconName: 'GraduationCap',
    lead: 'Coach 助教团队 & 批改团队',
    asIsDescription: '积累了 63,654 份作业批改记录。红黄绿灯关怀 SOP 写得极其细致（出席率 × 功课完成率），但因为数据散落在 Moodle 各门课程中，判定依据全靠老师凭印象，每周需 1.7 个全职人力手工统计。',
    asIsBottlenecks: [
      '老师每周需点进 8 门 Moodle 课程手动查看谁没交作业',
      '红黄绿灯判定逻辑清晰，但没有任何系统自动计算预警',
      '承诺给家长的「每月学习报告（含百分比分数）」人工制作成本极高'
    ],
    asIsHoursSpentWeekly: 50,
    asIsFlowSteps: [
      { text: '老师点进 Moodle 各课程查看作业提交列表', isPainPoint: true },
      { text: '人工对未交作业学生名单进行手动抄录', isPainPoint: true },
      { text: '结合凭印象的出席情况，人工评估红黄绿灯', isPainPoint: true, detail: '判定主观且耗费全职人力' },
      { text: '手动发送红黄绿灯关怀信息给家长', isPainPoint: true },
      { text: '月底人工挨个整理制作家长月度报告', isPainPoint: true }
    ],
    toBeDescription: '学生数据追踪系统自动交叉汇总「Zoom 出席数据 + LMS 作业提交率 + 单元得分」，每周一自动生成红黄绿灯预警看板，并自动为助教生成关怀信息草稿。',
    toBeFlowSteps: [
      { text: '系统每周日自动汇总全网出席与作业数据', isAutomated: true },
      { text: '算法根据规则自动标注红灯（高风险）/黄灯/绿灯', isAutomated: true },
      { text: '自动为助教推送需要关怀的学生列表与定制草稿', isAutomated: true },
      { text: '月底一键生成带可视化图表的家长专属月报', isAutomated: true }
    ],
    timeSavedPercent: 85,
    keyOutcome: '节省 1.7 个全职人力统计耗时，100% 自动锁定退费隐患红灯学生并及时关怀'
  }
];

export const SYSTEM_ITEMS: SystemItem[] = [
  {
    code: 'P1',
    name: 'Enterprise Brain',
    chineseName: '企业大脑与知识检索系统',
    plainEnglishSummary: '把公司过去 11 年积累的所有 SOP、培训文档、客服话术、异议处理和课程亮点，统一存入一个「全知数字大脑」。员工随时在手机或电脑输入问题，1 秒获得标准答案。',
    painPointSolved: '解决 SOP 只存在于 PDF/PPT 和创办人脑中，新员工上手慢、问答标准不统一的问题。',
    coreFeatures: [
      '全量结构化导入 Top Scholar 所有 SOP 与培训文件',
      '客服与销售 WATI 对话框侧边栏实时话术推荐',
      '基于公司实际案例的 RAG 检索，零幻觉答复',
      '新员工入职 24 小时 AI 知识导师'
    ],
    stakeholderBenefits: {
      alex: '确保公司的顶级教学理念（S.E.E.）与话术标准 100% 准确传递给每位员工与家长。',
      aaron: '大幅缩短新培训成本，防止团队人员变动带来的经验流失。',
      yingLin: '销售与客服碰到家长刁钻问题时，1 秒获取最佳解答，转化率大幅提升。'
    },
    roiMetric: '新员工培训周期缩短 60%，客服问答精准度达 99%'
  },
  {
    code: 'P2',
    name: 'Smart School System',
    chineseName: '智慧学校系统（Modern LMS）',
    plainEnglishSummary: '重新打造一个极其顺畅、手机端友好的一站式线上学校。学生轻松看重播、做作业，家长随时看报告，完全替代老旧难用的旧系统。',
    painPointSolved: '解决现有 Moodle 界面老旧、手机卡顿、8000+ 学员查找困难、无法直观向家长展示进步的痛点。',
    coreFeatures: [
      '极简一键登录，完美适配手机、平板与电脑',
      '课程重播 + 300+ 教学 Bonus 影片智能推荐',
      '作业提交与在线 Quiz 即时反馈',
      '家长端专属 Progress Dashboard（进步可视化看板）'
    ],
    stakeholderBenefits: {
      alex: '学生体验大升级，彻底支撑「8 大特点」的教学优势，提高续费与推荐。',
      aaron: '技术架构现代化，后续扩展全科或规模化无需增加昂贵服务器成本。',
      yingLin: '现代化界面作为招生时的强力展示资产，让体验课试听转正课更容易。'
    },
    roiMetric: '学费续费率预期提升 15-25%，体验课转正课率显著增加'
  },
  {
    code: 'P3',
    name: 'Zoom Bridge',
    chineseName: 'Zoom 直播考勤自动化桥梁',
    plainEnglishSummary: '在 Zoom 和我们的数据库之间搭建一座自动管道。研讨会一结束，秒级知道全网 450+ 学生谁来了、听了多久、谁没来，全自动发送关怀。',
    painPointSolved: '彻底告别在 WhatsApp 群里发无用投票统计考勤的低效做法，拿到 100% 真实上线率数据。',
    coreFeatures: [
      'Zoom Webhook 实时捕获学生进出研讨会毫秒级时间戳',
      '根据报名 Email/Phone 自动匹配学生身份',
      '自动生成挑战课 Day 1 / Day 2 / Day 3 真实上线率报表',
      '自动触发缺席关怀 SMS/WhatsApp 消息'
    ],
    stakeholderBenefits: {
      alex: '第一次真正拿到 450+ 人直播课的真实上线率与完播率数据，教学调优有据可依。',
      aaron: '完全零人工参与考勤统计，每年省下数百小时运营工时。',
      yingLin: '精准抓出没来上课的 leads，及时发送录播追单，提高免费挑战课到付费的转化率。'
    },
    roiMetric: '考勤统计工时降为 0，挑战课转化流失率降低 30%'
  },
  {
    code: 'P4',
    name: 'Marketing Engine',
    chineseName: '数字营销与内容自动化引擎',
    plainEnglishSummary: '一套专门辅助营销团队写文案、做脚本、给广告做 Batch 标记的智能助手。把成功爆款的 DNA 复制到每一条新广告里。',
    painPointSolved: '解决营销团队每周手动截图做周报的痛苦，以及广告 Batch 与后续学费成交数据断层的问题。',
    coreFeatures: [
      '基于 Top Scholar 爆款视频与文案 DNA 的 AI 脚本生成器',
      '自动生成带 UTM 与 Batch ID 的投放跟踪链接',
      '闭环广告 ROI 看板（直接展示哪个 Batch 带来了多少 RM 学费）',
      '爆款选题与互动问答自动推演'
    ],
    stakeholderBenefits: {
      alex: '确保广告文案符合公司价值观（严禁夸大宣传红线），维护 Top Scholar 品牌声誉。',
      aaron: '看清每一笔 Meta 广告费的实际产出 RM，把钱花在回报率最高的渠道上。',
      yingLin: '告别繁琐的手工周报与脑暴卡顿，每周快速产出 5-10 个高质量广告 Batch。'
    },
    roiMetric: '营销周报制作耗时从 4 小时降至 0 秒，广告 Batch 产出效率提升 2 倍'
  },
  {
    code: 'P5',
    name: 'CRM Followup Automation',
    chineseName: '智能 CRM 自动追单与关怀系统',
    plainEnglishSummary: '让 GHL 获客系统与 WATI 微信对话系统完美协同。按公司写好的 7 日 SOP 规则，自动温柔关怀家长，并在关键时刻提醒销售人员跟进。',
    painPointSolved: '解决靠人工记忆复制粘贴导致的漏跟、迟跟问题，让每一个留资的 Lead 都得到最完美的接待。',
    coreFeatures: [
      'GHL ↔ WATI ↔ 中央数据库三向实时数据同步',
      '7 日 Follow-up SOP 自动化温馨提醒流水线',
      '异议处理（例如「再考虑」、「孩子不配合」）自动辅助话术',
      '保留 WATI 人工确认与一键干预按钮（Human-in-the-loop）'
    ],
    stakeholderBenefits: {
      alex: '给家长极致的高品质服务体验（符合客户体验价值观），保持品牌温度。',
      aaron: '在不增加销售团队人手的前提下，提高相同 Leads 数量下的成交笔数。',
      yingLin: '养鱼池彻底活性化，死鱼率大幅降低，销售人员只需专注于意向极高家长的电话成交。'
    },
    roiMetric: 'Leads 转化率提升 20-30%，客服机械回复工时减少 80%'
  },
  {
    code: 'P6',
    name: 'Automation Backbone',
    chineseName: '全员自动化骨干网（n8n 神经中枢）',
    plainEnglishSummary: '建立全公司软件之间的「高架高速公路」，把 Meta 广告、GHL、WATI、Zoom、LMS 和 Stripe 像乐高积木一样紧密无缝地拼接在一起。',
    painPointSolved: '彻底消除各个软件独立运行、数据不通、需要人工靠 Execel/Google Sheet 搬运数据的孤岛现状。',
    coreFeatures: [
      '私有化部署 n8n 自动化管道（保证公司数据 100% 安全私密）',
      '高并发事件分发与 Webhook 故障自动重试机制',
      '统一日志审计与告警中枢',
      '零信任架构与 PDPA 隐私保护防护墙'
    ],
    stakeholderBenefits: {
      alex: '公司所有数据资产完全私有独占，不依赖任何第三方平台上锁。',
      aaron: '极低运营成本（自建 VPS，月费固定），避免昂贵按次计费 SaaS 软件陷阱。',
      yingLin: '未来任何新营销工具（如 TikTok Shops、Telegram）都可以一键接入高速网络。'
    },
    roiMetric: '消除全公司 90% 以上的手工表格数据搬运工作'
  }
];

export const ROADMAP_PHASES = [
  {
    phase: 'Phase 0',
    timeframe: 'W1 - W4（第 1 个月）',
    title: '基线盘点与自动化骨干搭建',
    subtitle: '打好地基，摸清数据真实底牌',
    objectives: [
      '完成全公司真实数据基线盘点（获客 CPL、上线率、流失率、实际工时）',
      '部署私有化 n8n 自动化骨干网与 Student Core 中央数据库 staging',
      '完成 Zoom Webhook 考勤 API 对接测试，建立秒级考勤抓取流程'
    ],
    deliverables: ['真实基线 ROI 评估表', 'n8n 神经中枢节点', 'Zoom API 自动化测试报表'],
    riskManagement: '不修改任何对外运行系统，零业务干扰'
  },
  {
    phase: 'Phase 1',
    timeframe: 'W5 - W12（第 2 - 3 个月）',
    title: '企业大脑上线与红黄绿灯自动化',
    subtitle: '解放教务与客服，实现预警自动化',
    objectives: [
      '结构化导入公司全量 SOP，上线「P1 企业大脑」内部测试版',
      '上线「P3 Zoom 考勤桥」与学生考勤/作业自动交叉对比',
      '每周日全自动计算「红黄绿灯」预警列表，推送到 Coach 助教案头'
    ],
    deliverables: ['P1 企业大脑助理', '全自动红黄绿灯看板', '挑战课上线率自动跟踪'],
    riskManagement: '所有关怀消息保持人工确认按钮，确保 100% 品牌温度'
  },
  {
    phase: 'Phase 2',
    timeframe: 'W13 - W24（第 4 - 6 个月）',
    title: '智慧学校系统替换与 CRM 全自动化',
    subtitle: '极致学员体验，追单全流水线化',
    objectives: [
      '正式上线「P2 智慧学校系统（Modern LMS）」，平滑迁移旧 Moodle 学员',
      '全面部署「P5 CRM 自动追单系统」，打通 GHL ↔ WATI ↔ 开号全流程',
      '上线「P4 营销引擎」，实现广告 Batch ID 到最终成交学费的全闭环归因看板'
    ],
    deliverables: ['新版智慧学校 LMS 门户', '7 日 Follow-up 自动追单管道', '闭环广告 ROI 看板'],
    riskManagement: '保留旧 Moodle 作为只读备份 90 天，数据迁移零丢失'
  },
  {
    phase: 'Phase 3',
    timeframe: 'W25 - W52（第 7 - 12 个月）',
    title: 'AI 助教协同与全科规模化扩展',
    subtitle: '打造教育科技标杆，支撑 3 倍增长',
    objectives: [
      '将「AA 老师 AI 助理」深度整合进智慧学校，实现 24 小时答疑',
      '自动生成每月带柱状图/折线图的家长专属学习进步月报',
      '系统能力全面赋能全科扩科与假期营招生，支撑公司业绩翻倍'
    ],
    deliverables: ['24h AI 学术助教', '家长一键专属月报', '全科自动化招生体系'],
    riskManagement: '模型输出全部限制在已批改作业与标准题库内，确保绝对准确'
  }
];
