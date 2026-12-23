// Content for the 成长 tab: a daily practice based on Dan Koe's
// "How to fix your entire life in 1 day" — a life blueprint written once,
// then each day a few key actions, four check-ins, a self-score and an
// evening reflection.

export type Blueprint = {
  anti: string;
  vision: string;
  year: string;
  month: string;
  levers: string;
  rules: string;
  /** Answers to the one-day reset questions, by question key. */
  deep: Record<string, string>;
  updatedAt: string; // ISO timestamp; the newer side wins when merging devices
};

export type BlueprintField = Exclude<keyof Blueprint, 'deep' | 'updatedAt'>;

export type GrowthDay = {
  date: string; // YYYY-MM-DD
  levers: string[];
  done: boolean[];
  /** Answers to the check-in and evening questions, by question key. */
  notes: Record<string, string>;
  /** Self-scores from 1 to 5, by score key. */
  score: Record<string, number>;
  /** Sedona release sessions finished this day, oldest first. Missing on older data. */
  release?: ReleaseSession[];
  /** Naval life-system checklist: item key -> checked. Missing on older data. */
  naval?: Record<string, boolean>;
  /** Manifest in Action seven-step practice: step key -> done. Answers live in notes. Missing on older data. */
  manifest?: Record<string, boolean>;
  updatedAt: string;
};

/** One run through the Sedona release practice. */
export type ReleaseSession = {
  at: string; // ISO timestamp of when it was recorded
  stage: string; // one of RELEASE_STAGES
  feeling: string;
  before: number; // intensity 0-10 at the start
  after: number; // intensity 0-10 at the end
  rounds: number;
};

export type GrowthData = { blueprint: Blueprint | null; days: Record<string, GrowthDay> };

/** Daytime check-ins; `short` is the brief line used in the reminder notification. */
export const CHECKS = [
  { key: 'c1', time: '11:00', hour: 11, minute: 0, q: '我现在做的事，是在逃避什么？', short: '我在逃避什么？' },
  {
    key: 'c2',
    time: '13:30',
    hour: 13,
    minute: 30,
    q: '如果过去两小时被录下来，别人会觉得我想要什么样的人生？',
    short: '这两小时，像我想要的人生吗？',
  },
  {
    key: 'c3',
    time: '17:00',
    hour: 17,
    minute: 0,
    q: '有什么我假装不重要，其实最重要的事？',
    short: '最重要的事做了吗？',
  },
  {
    key: 'c4',
    time: '19:30',
    hour: 19,
    minute: 30,
    q: '今天哪件事是为了「保护旧身份」而做，不是因为真心想做？',
    short: '真心想做，还是在保护旧身份？',
  },
];

/** Brief reminders bracketing the day: look at the vision, then score and reflect. */
export const DAY_REMINDERS = [
  { hour: 8, minute: 0, title: '☀️ 早安', body: '看一眼愿景，定下今天 3 件事' },
  { hour: 21, minute: 30, title: '🌙 睡前 3 分钟', body: '打个分，写下今天的发现' },
];

/** Emotional stages for the release practice, from heaviest to lightest. */
export const RELEASE_STAGES = ['万念俱灰', '悲苦', '恐惧', '贪求', '愤怒', '骄傲', '无畏', '接纳', '平静'];

export const RELEASE_QUESTIONS = [
  { q: '你能不能放手让这种情绪离开？', answers: ['可以', '不可以'] },
  { q: '你愿不愿意放手让这种情绪离开？', answers: ['愿意', '不愿意'] },
  { q: '你什么时候放手让这种情绪离开？', answers: ['现在', '还没准备好'] },
];

/** Daily release reminders; tapping one opens the release card. */
export const RELEASE_REMINDERS = [
  { hour: 12, minute: 30 },
  { hour: 21, minute: 0 },
];

export function releaseDrop(s: ReleaseSession): number {
  return s.before - s.after;
}

/** Average drop in intensity across a day's sessions, or null if there were none. */
export function averageDrop(sessions: ReleaseSession[] | undefined): number | null {
  if (!sessions?.length) return null;
  return sessions.reduce((sum, s) => sum + releaseDrop(s), 0) / sessions.length;
}

/** The Naval life-system daily checklist, built from the bottom up: health first, then income. */
export const NAVAL_GROUPS: { title: string; items: { key: string; label: string; sub?: string }[] }[] = [
  {
    title: '一、健康 · 先守住',
    items: [
      { key: 'n1', label: '锻炼：力量训练或体育运动', sub: '高强度力量训练 + 运动 练完记得休息恢复' },
      { key: 'n2', label: '饮食：天然食物为主 多吃植物', sub: '少加工食品' },
      { key: 'n3', label: '饮食：守住进食窗口（可选）', sub: '间歇性禁食 身体状况不适合就跳过' },
      { key: 'n4', label: '睡眠：睡够 8～9 小时' },
      { key: 'n5', label: '睡眠：自然醒 作息跟着昼夜走', sub: '不靠闹钟 早睡早起 白天多见光' },
    ],
  },
  {
    title: '二、收入系统 · 责任 + 杠杆 + 专长',
    items: [
      { key: 'n6', label: '专长：练了一项培训学不来的能力', sub: '例如理赔判断 风险分析 遗嘱规划经验的沉淀' },
      { key: 'n7', label: '杠杆：做了一件能被复制放大的事', sub: '资本 人力 带团队 知识产权 内容 模板 工具' },
      { key: 'n8', label: '责任：用自己的名字公开承担一件事', sub: '个人品牌 个人平台 承担风险' },
    ],
  },
  {
    title: '三、财富与关系',
    items: [
      { key: 'n9', label: '投资：没有冲动操作 守住长期持有', sub: '出手前看估值 留安全边际' },
      { key: 'n10', label: '关系：用心联系了一个重要的人' },
    ],
  },
];

export const NAVAL_ITEMS = NAVAL_GROUPS.flatMap((g) => g.items);

/** Key in GrowthDay.notes for "今天收入系统推进了什么". */
export const NAVAL_NOTE = 'naval';

export function navalCount(day: GrowthDay | undefined): number {
  return NAVAL_ITEMS.filter((i) => day?.naval?.[i.key]).length;
}

/** Naval's formulas, shown as a table on the 成长 tab. */
export const NAVAL_FORMULAS: [string, string][] = [
  ['幸福', '健康 + 财富 + 良好的人际关系'],
  ['财富', '收入 + 财富 × 投资回报率'],
  ['投资', '买入并持有 + 估值 + 安全边际'],
  ['收入', '责任 + 杠杆 + 专长'],
  ['健康', '锻炼 + 饮食 + 睡眠'],
];

/**
 * Roxie Nafousi's seven manifesting steps (Manifest in Action). Each step has
 * a small daily practice to tick, and a prompt whose answer is stored in
 * GrowthDay.notes under the step key.
 */
export const MANIFEST_STEPS: {
  key: string;
  step: string;
  idea: string;
  practice: string;
  prompt: string;
}[] = [
  {
    key: 'm1',
    step: '看清愿景',
    idea: '按人生各方面（事业、家庭、居所、爱好等）做愿景板，每类至少写 3 项。做完后把愿景板收起来，表示「放手、交给过程」。',
    practice: '看一眼愿景，做一件靠近它的小事',
    prompt: '今天哪一步在靠近我的愿景？',
  },
  {
    key: 'm2',
    step: '去除恐惧与怀疑',
    idea: '重点是「治伤口，而不是治症状」。找出被什么触发、童年留下的伤，做内在小孩疗愈，让情绪被感受、被释放。还要练习自爱和自我同情，不再依赖别人的认可。',
    practice: '觉察一次被触发的情绪，温柔对待自己',
    prompt: '今天什么触发了我？背后可能是哪个旧伤？我想对自己说什么？',
  },
  {
    key: 'm3',
    step: '让行为一致',
    idea: '行动要配得上你想要的人生。每天走出舒适区，不找借口，也学会享受独处。',
    practice: '走出舒适区做一件事，不找借口',
    prompt: '今天走出舒适区做了什么？',
  },
  {
    key: 'm4',
    step: '通过宇宙的考验',
    idea: '学会说不，不再将就，为自己设界线、保护能量，并重新看待挑战，把困难当成成长机会。',
    practice: '守住一条界线，或说一次「不」',
    prompt: '今天对什么说了不？哪个困难其实是成长机会？',
  },
  {
    key: 'm5',
    step: '感恩（不加「但是」）',
    idea: '少抱怨，欣赏平凡日子，也为自己庆祝。作者提出「慢滴多巴胺」：从小事里得到稳定的快乐，而不是追求刺激的高峰。',
    practice: '写下 3 件感恩的事，不加「但是」',
    prompt: '今天我感恩……（也写一件为自己庆祝的小事）',
  },
  {
    key: 'm6',
    step: '把嫉妒变成启发',
    idea: '别人拥有的，证明你也可能做到，所以要真心为别人高兴。',
    practice: '真心为一个人的好消息高兴',
    prompt: '今天我羡慕谁？这说明我也可以……',
  },
  {
    key: 'm7',
    step: '信任宇宙',
    idea: '「不追逐，而吸引。」心里知道会实现，但不执着于怎么实现、什么时候实现。「臣服」比「控制」更有力量。',
    practice: '放下一件想控制的事，交给过程',
    prompt: '今天我放下了对什么的执着？',
  },
];

export function manifestCount(day: GrowthDay | undefined): number {
  return MANIFEST_STEPS.filter((s) => day?.manifest?.[s.key]).length;
}

export const MANIFEST_INTRO =
  '显化（manifesting）不只是「想要什么就许愿」，而是先做内在疗愈，再配合行动和信任。这本书是 Roxie Nafousi 第一本书《MANIFEST》的练习版，把同样的「显化七步法」拆成很多可以动手做的自我反思练习。';

export const MANIFEST_SUMMARY = '想要的人生，要靠清晰的目标、内在疗愈、一致的行动和耐心信任共同吸引来。';

export const MANIFEST_CAVEAT =
  '「吸引力法则 / 宇宙回应频率」是作者的信念，没有科学依据。不过书里真正落地的部分有不少心理学支持，比如自我觉察、设界线、走出舒适区、感恩练习、减少比较，这些单独拿来用也有价值。';

export const EVENING = [
  { key: 'e1', q: '今天最真实的一个发现是什么？' },
  { key: 'e2', q: '今天哪一套旧信念跑出来拦住我？' },
  { key: 'e3', q: '明天最重要的一件事（写成「我是……的人，所以我会……」）' },
];

export const SCORES = [
  { key: 's1', label: '今天的行动符合我想成为的人' },
  { key: 's2', label: '今天保持清醒，没被自动驾驶带走' },
  { key: 's3', label: '今天离反愿景更远了一步' },
];

export const BOARD: { key: BlueprintField; name: string; role: string }[] = [
  { key: 'anti', name: '反愿景', role: '失败条件：一句话写下你绝不再变成的样子' },
  { key: 'vision', name: '愿景', role: '胜利条件：一句话写下你正在打造的人生' },
  { key: 'year', name: '1 年目标', role: '主线任务：一年后什么必须成真' },
  { key: 'month', name: '1 个月项目', role: 'Boss 战：这个月要拿下的成果或技能' },
  { key: 'levers', name: '每日杠杆', role: '每日任务：每行一件，会自动带到「今天」页面' },
  { key: 'rules', name: '约束条件', role: '游戏规则：为了愿景，你不愿牺牲的东西' },
];

export const DEEP: { group: string; qs: [string, string][] }[] = [
  {
    group: '一、正视不满',
    qs: [
      ['d1', '我已经习惯忍受的、不剧烈但一直存在的不满是什么？'],
      ['d2', '有哪些事我一直抱怨，却从来没改？'],
      ['d3', '如果别人只看我的行动，他们会觉得我真正想要什么？'],
      ['d4', '关于目前的生活，有什么真相是我不敢对尊敬的人承认的？'],
    ],
  },
  {
    group: '二、反愿景：绝对不想过的人生',
    qs: [
      ['d5', '如果 5 年后什么都没变，那时一个普通的星期二是什么样？'],
      ['d6', '再过 10 年呢？错过了什么？谁对我失望了？'],
      ['d7', '临终回看，这种「安全」的人生让我付出了什么代价？'],
      ['d8', '我一直用来不改变的那个说不出口的借口是什么？'],
    ],
  },
  {
    group: '三、愿景',
    qs: [
      ['d9', '先不管现不现实：3 年后理想中的普通星期二是什么样？'],
      ['d10', '要让那种生活变得自然，我必须相信自己是什么样的人？'],
    ],
  },
  {
    group: '四、晚上整合',
    qs: [
      ['d11', '我一直停滞不前，最接近真相的原因是什么？'],
      ['d12', '真正的敌人是我心里的哪一套信念？'],
    ],
  },
];

/** Reading notes: each block is a heading and paragraphs; **text** is shown bold. */
export const READING: { title: string; body: string[] }[] = [
  {
    title: '一、先换「身份」，再谈「行为」',
    body: [
      '大多数新年目标会失败，原因通常不是意志力不够，而是顺序搞错了。改变每天的行为是次要的；成为一个「自然会这样做的人」才是最根本的。',
      '健身者和成功的 CEO 在外人眼里很自律，其实对他们来说，吃垃圾食品、睡懒觉才是痛苦的事。那种生活对他们是常态，不靠意志力撑。所以想得到某个结果，必须在拿到结果**之前**就先过上能产生那个结果的生活。',
    ],
  },
  {
    title: '二、每个行为背后都有「隐藏目的」',
    body: [
      '借用阿德勒心理学的目的论：所有行为都有目的，包括伤害自己的行为。',
      '**拖延**：表面看是没自律，真正的目的可能是保护自己，免于作品完成后被人评判。',
      '**不辞掉没前途的工作**：不是没勇气，而是在换取稳定、可预测，以及不被看成「失败者」。',
      '所以真正的改变要在潜意识层面改写目标。目标就像一副眼镜，换了眼镜，看到的信息就不同，行为也跟着变。',
    ],
  },
  {
    title: '三、身份是怎么形成的，又为什么难改',
    body: [
      '设定目标 → 透过目标看世界 → 只学达成目标所需的东西 → 行动并获得反馈 → 重复到自动化 → 把这个行为当成「我就是这种人」→ 为了保持一致而捍卫这个身份 → 由它产生新目标。',
      '身份一旦固定，大脑就把它当成「生存」来保护。当你说「我就是不擅长运动」「我就是不爱冒险」而有人挑战时，你会本能地反抗。很多这类程序是从父母和社会继承来的，第一步就是去怀疑它们。',
    ],
  },
  {
    title: '四、聪明 = 能不能得到你想要的',
    body: [
      '引用 Naval 的观点：衡量智慧的真正标准，是能否从人生中得到你想要的。背后是控制论：有目标 → 行动 → 感知现状 → 与目标比较 → 根据反馈调整再行动。',
      '撞墙就放弃是不聪明；不断修正方向才是聪明。走弯路、走 Z 字形，其实也是在前进。',
    ],
  },
  {
    title: '五、一日重启流程',
    body: [
      '**上午 · 心理挖掘**：先正视不满，再写「反愿景」（绝对不想过的人生），等厌恶感够强再写愿景。',
      '**白天 · 打断自动驾驶**：11:00、13:30、17:00、19:30 用闹钟自问。',
      '**晚上 · 整合**：找出停滞的真正原因和内心的敌人，各用一句话写下反愿景和愿景，再拆成 1 年、1 个月、每天的镜头。',
      '完整题目在「蓝图」页的深度挖掘题，白天和晚上的题目在「今天」页。',
    ],
  },
];

export const GAME_TABLE: [string, string][] = [
  ['反愿景', '失败条件，你输掉的赌注'],
  ['愿景', '胜利条件'],
  ['1 年目标', '主线任务'],
  ['1 个月项目', 'Boss 战，练技能、拿成果'],
  ['每日杠杆', '每日任务，推进项目的关键动作'],
  ['约束条件', '游戏规则，你不愿牺牲的东西'],
];

export const GAME_NOTE =
  '这几层像同心圆的防护罩，帮你挡掉干扰。一直玩下去，原本要刻意努力的事，最终会变成你的身份本身。';

export const SUMMARY =
  '一天修不好整个人生，但能让你停止继续往错的方向走。真正的改变发生在你重新定义「我是谁」的那一刻。';

export function emptyBlueprint(): Blueprint {
  return { anti: '', vision: '', year: '', month: '', levers: '', rules: '', deep: {}, updatedAt: '' };
}

/** A day's starting state: today's key actions come from the blueprint's daily levers. */
export function newDay(date: string, blueprint: Blueprint | null): GrowthDay {
  const levers = (blueprint?.levers ?? '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3);
  while (levers.length < 3) levers.push('');
  return { date, levers, done: [false, false, false], notes: {}, score: {}, updatedAt: '' };
}

/** How many of the 7 reflection questions have an answer. */
export function answeredCount(day: GrowthDay | undefined): number {
  if (!day) return 0;
  return [...CHECKS, ...EVENING].filter((c) => (day.notes[c.key] ?? '').trim()).length;
}

export function averageScore(day: GrowthDay | undefined): number | null {
  const values = Object.values(day?.score ?? {});
  return values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;
}

/** Index of the check-in to highlight now (from half an hour before its time), or -1. */
export function currentCheckIndex(now = new Date()): number {
  const minutes = now.getHours() * 60 + now.getMinutes();
  let idx = -1;
  CHECKS.forEach((c, i) => {
    if (minutes >= c.hour * 60 + c.minute - 30) idx = i;
  });
  return idx;
}
