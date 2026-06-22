// ===================================================
//  OpenClaw Hub — Bilingual App (EN / ZH)
//  i18n + Dynamic Branding + Curation Datasets
// ===================================================

// ---------- i18n TRANSLATIONS ----------
const I18N = {
  en: {
    // Nav
    nav_plugins: 'Plugins & Skills', nav_templates: 'Templates',
    nav_mcp: 'MCP Servers', nav_academy: 'Claw Academy', nav_submit: '+ Submit Item',
    meta_desc: 'Discover the ultimate directory of extensions, templates, and Model Context Protocol (MCP) integrations for OpenClaw. Build self-hosted, persistent AI workers locally or on VPS.',
    pillar_plugins: 'Plugins & Skills', pillar_templates: 'Templates', pillar_mcp: 'MCP Servers',
    // Hero
    hero_badge_pre: 'Ecosystem Portal · ', hero_badge_suf: ' items listed',
    hero_title_1: 'Empower Your', hero_title_2: 'OpenClaw Agents', hero_title_3: 'With Plugins & Guides',
    hero_desc: 'Discover the ultimate directory of extensions, templates, and Model Context Protocol (MCP) integrations for OpenClaw. Build self-hosted, persistent AI workers locally or on VPS.',
    // Search
    search_placeholder: 'Search templates, plugins, e.g. SQLite, Telegram, Webhook...',
    search_btn: 'Search', search_hot: 'Trending:',
    // Sidebar
    sidebar_title: 'Categories',
    // Categories
    cat_all: '🌐 All', cat_database: '🗄️ Database & Vector', cat_chatbots: '💬 Chat Adapters',
    cat_execution: '⚙️ Code & Command Exec', cat_apis: '🌐 Web APIs & Scrapers',
    cat_researcher: '🔍 Research Agents', cat_helper: '👥 Support Bot Templates',
    cat_devops: '🚀 DevOps Workers', cat_utility: '🛠️ General Utilities',
    // Pricing
    filter_all: 'All', filter_free: 'Free', filter_freemium: 'Freemium',
    filter_paid: 'Paid',
    sort_featured: 'Featured', sort_rating: 'By Rating',
    sort_name: 'By Name', sort_newest: 'Newest',
    load_more: 'Load More',
    // Empty
    empty_title: 'No items found', empty_desc: 'Try checking spelling or use different keywords',
    // Academy
    tut_title: 'Claw Academy', tut_desc: 'Bilingual video guides and step-by-step masterclasses to build OpenClaw agents locally or on a VPS.',
    playlist_title: 'Topic Playlist', part_label: 'Part',
    // Footer
    footer_desc: 'The complete developer workspace and directory for hosting, configuring, and building OpenClaw AI Agents.',
    footer_col1: 'Ecosystem', footer_col2: 'Support', footer_col3: 'Top Frameworks',
    footer_submit: 'Submit Extension', footer_tagline: 'The OpenClaw Ecosystem Hub', footer_focus: 'Focused on autonomous software workers',
    // Detail Modal
    detail_features: 'Key Features', detail_visit: '🚀 Visit Repository', detail_share: 'Share 🔗',
    tab_overview: 'Overview 📄', tab_guide: 'Configuration ⚙️', tab_ecosystem: 'Ecosystem Match 🔌',
    label_matched_mcp: 'Recommended MCP Servers', label_matched_skills: 'Matched Skills',
    label_walkthrough: 'Case Walkthrough',
    detail_pricing: { free: 'Free', paid: 'Paid', freemium: 'Free + Paid' },
    // Submit modal
    submit_title: 'Submit an OpenClaw Extension', submit_desc: 'Created a useful plugin, template, or MCP integration for OpenClaw? Submit it to share with the developer community!',
    submit_name: 'Extension Name *', submit_url: 'Repository or Website URL *',
    submit_cat: 'Category *', submit_desc_label: 'Brief Description *',
    submit_email: 'Your Email (optional)', submit_btn: 'Submit for Review',
    // Badges
    badge_labels: { free: 'Free', paid: 'Paid', freemium: 'Free+Paid', new: '🆕 New', hot: '🔥 Hot', cn: '🇨🇳 CN Available' },
    // Toasts
    toast_copied: '🔗 Link copied!',
    toast_subscribed: '✅ Subscribed! Check your inbox.',
    toast_submitted: '✅ Submitted! We\'ll review within 3 days.',
    toast_offer_submitted: '✅ Offer submitted successfully! Owner will contact you via email shortly.',
    // Sale Portal
    sale_banner_tag: 'DOMAIN PORTFOLIO FOR SALE',
    sale_banner_text: '🔥 Premium OpenClaw Domains (imclaw.xyz, clawbox.fun, imclawd.com, immolty.com) & Bilingual Portal For Sale! Click for details →',
    nav_buy_site: '💎 Buy Site',
    sale_modal_title: 'OpenClaw Asset Package For Sale',
    sale_modal_subtitle: 'Acquire four premium developer domains (imclaw.xyz, clawbox.fun, imclawd.com, immolty.com) and the turnkey bilingual directory system.',
    sale_benefits_title: 'Why This AI Asset Package?',
    benefit_1_title: 'Premium Developer Domain Bundle',
    benefit_1_desc: 'Includes four highly memorable, developer-focused AI brand domains: clawbox.fun (active ecosystem portal), imclaw.xyz (personal developer workspace), imclawd.com (daemon / hosting runner), and immolty.com.',
    benefit_2_title: 'Turnkey Bilingual Code',
    benefit_2_desc: 'Responsive layout, high loading speed, complete HTML/CSS/JS with full i18n capabilities, built for maximum SEO.',
    benefit_3_title: 'Rich Interactive Ecosystem',
    benefit_3_desc: 'Pre-built search indexing, category selector, YouTube sync/player panels, and automated lead generation form.',
    sale_assets_title: 'Included Assets Checklist',
    asset_1: 'Domain "clawbox.fun" ownership transfer',
    asset_2: 'Domain "imclaw.xyz" ownership transfer',
    asset_3: 'Domain "imclawd.com" ownership transfer',
    asset_4: 'Domain "immolty.com" ownership transfer',
    asset_5: 'Bilingual directory system frontend source code',
    contact_title: 'Direct Contact Owner',
    contact_email: 'Send Email',
    contact_telegram: 'Telegram Direct',
    contact_wechat: 'WeChat Contact',
    contact_x: 'X / Twitter Direct',
    telegram_qr_tip: 'Scan to connect on Telegram',
    wechat_qr_tip: 'Scan to connect on WeChat',
    offer_form_title: 'Make an Online Offer',
    offer_name: 'Your Name *',
    offer_email: 'Your Contact Email *',
    offer_price: 'Offer Price (USD) *',
    offer_message: 'Message / Questions (optional)',
    offer_submit_btn: 'Submit Offer'
  },
  zh: {
    // Nav
    nav_plugins: '插件与技能', nav_templates: '配置模版',
    nav_mcp: 'MCP 服务', nav_academy: 'Claw 学院', nav_submit: '+ 提交扩展',
    meta_desc: '一站式探索 OpenClaw 守护程序和自主 AI 代理插件、模版及模型上下文协议 (MCP) 集成。在本地或 VPS 快速搭建 24 小时在线的 AI 助手。',
    pillar_plugins: '插件与技能', pillar_templates: '配置模版', pillar_mcp: 'MCP 服务',
    // Hero
    hero_badge_pre: '生态服务中心 · 已收录 ', hero_badge_suf: ' 项扩展',
    hero_title_1: '为您的', hero_title_2: 'OpenClaw 智能体', hero_title_3: '注入强大插件与模版',
    hero_desc: '一站式探索 OpenClaw 守护程序和自主 AI 代理插件、模版及模型上下文协议 (MCP) 集成。在本地或 VPS 快速搭建 24 小时在线的 AI 助手。',
    // Search
    search_placeholder: '搜索模版、插件，例如：SQLite, Telegram, Webhook...',
    search_btn: '搜索', search_hot: '热门搜索：',
    // Sidebar
    sidebar_title: '分类目录',
    // Categories
    cat_all: '🌐 全部', cat_database: '🗄️ 数据库与向量存储', cat_chatbots: '💬 即时通讯适配器',
    cat_execution: '⚙️ 脚本命令行执行', cat_apis: '🌐 网页接口与爬虫',
    cat_researcher: '🔍 后台调研代理', cat_helper: '👥 社群客服模版',
    cat_devops: '🚀 部署与监控助理', cat_utility: '🛠️ 通用小工具',
    // Pricing
    filter_all: '全部', filter_free: '免费', filter_freemium: '免费+付费',
    filter_paid: '付费',
    sort_featured: '精选排序', sort_rating: '按评分',
    sort_name: '按名称', sort_newest: '最新收录',
    load_more: '加载更多扩展',
    // Empty
    empty_title: '没有找到相关项目', empty_desc: '您可以更换关键词或精简搜索内容试试',
    // Academy
    tut_title: 'Claw 学院', tut_desc: '精选视频教程，带您从零开始在本地或云端部署配置 OpenClaw 智能体系统。',
    playlist_title: '专题选集', part_label: '第',
    // Footer
    footer_desc: '专为 OpenClaw 智能体开发者打造的完全工具库与配置分发中心。',
    footer_col1: '生态结构', footer_col2: '支持与联系', footer_col3: '底层框架',
    footer_submit: '提交拓展插件', footer_tagline: 'OpenClaw 开发者生态中心', footer_focus: '专注自主软件代理开发',
    // Detail Modal
    detail_features: '核心功能特性', detail_visit: '🚀 访问开源仓库', detail_share: '分享 🔗',
    tab_overview: '说明文档 📄', tab_guide: '配置说明 ⚙️', tab_ecosystem: '搭配生态 🔌',
    label_matched_mcp: '推荐配套 MCP 服务', label_matched_skills: '适配技能',
    label_walkthrough: '实际案例解析',
    detail_pricing: { free: '免费', paid: '付费', freemium: '免费+付费' },
    // Submit modal
    submit_title: '提交 OpenClaw 拓展', submit_desc: '编写了实用的插件、模版或 MCP 服务？提交给社区，让更多开发者一起使用！',
    submit_name: '插件/模版名称 *', submit_url: '开源仓库/官网链接 *',
    submit_cat: '类别 *', submit_desc_label: '功能简述 *',
    submit_email: '您的联系邮箱（可选）', submit_btn: '提交审核',
    // Badges
    badge_labels: { free: '免费', paid: '付费', freemium: '免费+付费', new: '🆕 新上线', hot: '🔥 热门', cn: '🇨🇳 国内可用' },
    // Toasts
    toast_copied: '🔗 链接已复制！',
    toast_subscribed: '✅ 订阅成功！感谢您的关注。',
    toast_submitted: '✅ 提交成功！我们会在3个工作日内完成审核。',
    toast_offer_submitted: '✅ 报价提交成功！站长会尽快通过邮箱与您取得联系。',
    // Sale Portal
    sale_banner_tag: '域名资产包出售',
    sale_banner_text: '🔥 OpenClaw 顶级开发者域名资产包 (imclaw.xyz, clawbox.fun, imclawd.com, immolty.com) 打包出售！点此查看详情 →',
    nav_buy_site: '💎 购买本站',
    sale_modal_title: 'OpenClaw 顶级域名包与本站全套源码出售',
    sale_modal_subtitle: '一键获得 imclaw.xyz、clawbox.fun、imclawd.com、immolty.com 四个 AI 时代极品开发者域名，以及本站自适应中英双语完整源码。',
    sale_benefits_title: 'AI 资产价值深度剖析',
    benefit_1_title: '风口上的 AI 开发者域名包',
    benefit_1_desc: '包含 imclaw.xyz (开发者主品牌)、clawbox.fun (工具模版沙盒)、imclawd.com (守护进程/托管) 等四个围绕 OpenClaw 及智能体底座的极品后缀，辨识度高，易于被搜索引擎收录。',
    benefit_2_title: '即开即用的双语框架',
    benefit_2_desc: '完整自适应中英静态页代码，加载极速，完美适配域名推广与访客引流。',
    benefit_3_title: '丰富的学院与交互生态',
    benefit_3_desc: '已整合精选的插件、模版、MCP 服务数据及多集视频播放器交互，访客留存度极高。',
    sale_assets_title: '交易资产包清单',
    asset_1: '“clawbox.fun” 极品域名所有权安全转移',
    asset_2: '“imclaw.xyz” 极品域名所有权安全转移',
    asset_3: '“imclawd.com” 极品域名所有权安全转移',
    asset_4: '“immolty.com” 极品域名所有权安全转移',
    asset_5: '本站自适应中英双语完整前端网页源码',
    contact_title: '即时取得联系',
    contact_email: '发送电子邮件',
    contact_telegram: 'Telegram 直达',
    contact_wechat: '微信联系',
    contact_x: 'X / Twitter 直达',
    telegram_qr_tip: '扫码添加 Telegram 好友洽谈',
    wechat_qr_tip: '扫码添加微信好友洽谈',
    offer_form_title: '提交您的意向价格',
    offer_name: '您的姓名 *',
    offer_email: '您的联系邮箱 *',
    offer_price: '意向报价 (美金 USD) *',
    offer_message: '备注留言 / 问题 (可选)',
    offer_submit_btn: '提交报价'
  }
};

// ---------- CATEGORIES MAPPING ----------
const PILLAR_CATEGORIES = {
  plugin: [
    { id: 'all', key: 'cat_all' },
    { id: 'database', key: 'cat_database' },
    { id: 'chatbots', key: 'cat_chatbots' },
    { id: 'execution', key: 'cat_execution' },
    { id: 'apis', key: 'cat_apis' }
  ],
  template: [
    { id: 'all', key: 'cat_all' },
    { id: 'researcher', key: 'cat_researcher' },
    { id: 'helper', key: 'cat_helper' },
    { id: 'devops', key: 'cat_devops' }
  ],
  mcp: [
    { id: 'all', key: 'cat_all' },
    { id: 'database', key: 'cat_database' },
    { id: 'apis', key: 'cat_apis' },
    { id: 'utility', key: 'cat_utility' }
  ]
};

// ---------- ECOSYSTEM DATA ----------
const TOOLS = [
  // === PLUGINS & SKILLS ===
  {
    id: 1, name: 'Telegram Bot Adapter', cat: 'chatbots', type: 'plugin', emoji: '✈️', domain: 'github.com/openclaw',
    en: 'Official Telegram integration skill for OpenClaw. Bridges group messages with LLMs and enables command parsing.',
    zh: '官方 OpenClaw Telegram 机器人集成插件。支持群组消息监听、大语言模型回复转发以及专属 Slash 命令触发。',
    pricing: 'free', url: 'https://github.com/openclaw/telegram-adapter', rating: 4.9, reviews: 345,
    badges: ['hot', 'free'], cn: true, featured: true,
    features_en: ['Instant message routing', 'Automatic session context lock', 'Command handler support', 'Webhooks & Poll modes'],
    features_zh: ['即时消息路由传递', '自动会话上下文加锁', 'Slash 指令钩子处理器', '支持 Webhooks 与轮询模式'],
    use_cases_en: ['Telegram community customer assistant', 'Personal notify handler'],
    use_cases_zh: ['Telegram 社群智能助理机器人', '个人消息队列事件提醒接听器'],
    skills_en: ['Polling loops', 'Session management', 'Telegram API hook'],
    skills_zh: ['高并发消息轮询', '用户会话隔离', 'Telegram API 规范封装'],
    guide_en: '1. Install via `npm install @openclaw/telegram-adapter`\n2. Set environment variable `TELEGRAM_BOT_TOKEN` in your `.env`\n3. Configure `skills/telegram.json` and start the main daemon.',
    guide_zh: '1. 使用 `npm install @openclaw/telegram-adapter` 进行安装\n2. 在环境变量或 `.env` 中设置您的 `TELEGRAM_BOT_TOKEN`\n3. 调整 `skills/telegram.json` 规则并启动守护进程。',
    matched_mcp: [9]
  },
  {
    id: 2, name: 'SQLite Skill Wrapper', cat: 'database', type: 'plugin', emoji: '🗄️', domain: 'github.com/openclaw',
    en: 'SQLite client skill allowing agents to read, write, and execute queries autonomously inside a sandboxed workspace.',
    zh: 'SQLite 数据库客户端插件。允许智能体在隔离的工作区中自主创建表、查询并写入结构化业务数据。',
    pricing: 'free', url: 'https://github.com/openclaw/sqlite-skill', rating: 4.8, reviews: 298,
    badges: ['free'], cn: true, featured: true,
    features_en: ['Auto table schema analysis', 'Safe transaction rollback', 'Bilingual parameter parsing', 'Query results sanitization'],
    features_zh: ['数据库表结构自动识别', '事务异常自动回滚机制', '中英双语言参数安全转义', '数据检索结果自动裁剪过滤'],
    use_cases_en: ['Local business logging', 'Product price list lookups'],
    use_cases_zh: ['本地业务日志归档', '产品价格列表实时核查'],
    skills_en: ['SQL optimization', 'Schema inspection', 'Data scrubbing'],
    skills_zh: ['SQL 编写与分析', '表关系自省', '异常字段过滤'],
    guide_en: '1. Drop skill script to `skills/sqlite/`\n2. Provide file path in `config.js`\n3. Instruct agent to run setup statements.',
    guide_zh: '1. 将插件包下载至 `skills/sqlite/` 文件夹下\n2. 在 `config.js` 中指定数据库物理存储路径\n3. 赋予 Agent 对该数据库读写执行权限即可运行。',
    matched_mcp: [10]
  },
  {
    id: 3, name: 'Local Shell Execution Skill', cat: 'execution', type: 'plugin', emoji: '💻', domain: 'github.com/openclaw',
    en: 'Empower agents to safely execute command line tasks. Built-in permission check protects system files.',
    zh: '使智能体能够在沙盒内执行本地命令行指令。内置极其严格的命令过滤机制防止破坏系统级文件。',
    pricing: 'freemium', url: 'https://github.com/openclaw/shell-skill', rating: 4.7, reviews: 189,
    badges: ['freemium'], cn: false, featured: false,
    features_en: ['Terminal output capture', 'Strict command list filter', 'Timeout process termination', 'Bilingual error details'],
    features_zh: ['终端命令行标准输出捕获', '白名单命令过滤器', '运行超时强制结束进程', '中英双语运行错误详情返回'],
    use_cases_en: ['Local code build testing', 'Server status monitor reports'],
    use_cases_zh: ['本地代码自动化构建测试', '服务器状态周期性检测与警报'],
    skills_en: ['Process spawning', 'Timeout limits', 'Permission sanitization'],
    skills_zh: ['子进程生命周期管理', '超时自动熔断', '系统权限隔离检测'],
    guide_en: 'Configure whitelist in `shell-skill-config.json`. Set execution timeout limits to prevent infinite loops.',
    guide_zh: '请在 `shell-skill-config.json` 中配置白名单命令列表。务必设置执行超时阈值以防脚本卡死。',
    matched_mcp: [11]
  },
  {
    id: 4, name: 'Brave Web Search API Integration', cat: 'apis', type: 'plugin', emoji: '🔍', domain: 'brave.com',
    en: 'Connect OpenClaw to Brave Search. Retrieves highly relevant citations and snippet rankings.',
    zh: '将 OpenClaw 接入 Brave Search 搜索引擎接口。自动整理高关联度引用来源并完成文本切片排序。',
    pricing: 'freemium', url: 'https://api.search.brave.com', rating: 4.8, reviews: 154,
    badges: ['freemium'], cn: true, featured: false,
    features_en: ['Cited search snippets', 'Search history tracking', 'Low latency responses', 'Filter query parameters'],
    features_zh: ['提供来源引用的搜索卡片', '会话搜索轨迹归档', '毫秒级请求响应时间', '支持条件性网页搜索过滤'],
    use_cases_en: ['Real-time news monitoring', 'Competitor market research'],
    use_cases_zh: ['实时新闻与舆情热点监听', '竞品市场动态与价格抓取'],
    skills_en: ['Search API orchestration', 'Citation scraping', 'Snippet vector scoring'],
    skills_zh: ['搜索接口数据整合', '源网页文本提取', '检索结果片段相关性排序'],
    guide_en: '1. Acquire API key from Brave console\n2. Add `BRAVE_API_KEY` to configuration file\n3. Let agent invoke web search queries.',
    guide_zh: '1. 登录 Brave 开发者后台获取 API 密钥\n2. 将 `BRAVE_API_KEY` 添加至项目配置文件中\n3. 智能体将在遇到未掌握知识时自动调用联网搜索。',
    matched_mcp: [12]
  },

  // === TEMPLATES ===
  {
    id: 5, name: '24/7 Competitor Research Agent', cat: 'researcher', type: 'template', emoji: '🕵️', domain: 'github.com/openclaw',
    en: 'Complete configuration framework to run constant background marketing research. Compiles reports daily.',
    zh: '开箱即用的 24 小时后台市场调研配置。自动监听全网指定关键词变动，并在每日清晨输出总结报告。',
    pricing: 'free', url: 'https://github.com/openclaw/templates/research-agent', rating: 4.9, reviews: 412,
    badges: ['free', 'new'], cn: true, featured: true,
    features_en: ['Cron job schedule runner', 'Automatic duplicate deduplication', 'Email summary compiler', 'Export to PDF/JSON'],
    features_zh: ['Cron 表达式自动化运行', '网络内容自适应去重', '双语邮件日报格式整理', '支持一键导出为 PDF 或 JSON'],
    use_cases_en: ['Daily SEO keyword check', 'Competitor pricing drops alert'],
    use_cases_zh: ['每日特定 SEO 关键词排名监测', '竞品最新优惠政策与降价追踪'],
    skills_en: ['Cron schedule management', 'Web crawling', 'Report generation'],
    skills_zh: ['定时任务逻辑编写', '网页深度解析捕获', 'PDF双语报告排版'],
    guide_en: '1. Git clone this template\n2. Define targets in `research_targets.json`\n3. Launch with `npm run start:researcher`. Daily reports will compile inside `reports/`.',
    guide_zh: '1. 下载并克隆此模版\n2. 在 `research_targets.json` 中配置需要监听的域名/关键词\n3. 使用 `npm run start:researcher` 启动。每日总结将输出在 `reports/` 目录下。',
    matched_mcp: [12]
  },
  {
    id: 6, name: 'Bilingual Customer Support Bot', cat: 'helper', type: 'template', emoji: '💬', domain: 'github.com/openclaw',
    en: 'Connects Telegram and Discord with a shared vector knowledge database to auto-reply to customer questions.',
    zh: '将 Telegram 与 Discord 机器人同时绑定至本地向量数据库，构建完全自动化的多语言智能客服。',
    pricing: 'free', url: 'https://github.com/openclaw/templates/support-bot', rating: 4.8, reviews: 367,
    badges: ['free', 'hot'], cn: true, featured: true,
    features_en: ['Shared database instance', 'Human-in-the-loop takeover trigger', 'Bilingual question translation', 'Context memory reset'],
    features_zh: ['跨平台统一向量库对接', '支持设置人工客服强介入指令', '中英文问答互译辅助', '单键会话缓存一键清除重置'],
    use_cases_en: ['SaaS product initial setup helper', 'Discord community welcome guidance'],
    use_cases_zh: ['SaaS 软件安装流程初级解答', 'Discord 社群新人引导与自动解答'],
    skills_en: ['Knowledge base querying', 'Multi-platform API routing', 'Session memory locking'],
    skills_zh: ['本地知识库高效匹配', '跨平台数据中转协议', '会话隔离长短期记忆机制'],
    guide_en: 'Fill `knowledge/` folder with markdown files. Configure API credentials for platforms and launch the bot.',
    guide_zh: '请将您的客服说明文档 (Markdown 格式) 放入 `knowledge/` 文件夹下。在配置文件中配置相关机器人 Key 并启动服务。',
    matched_mcp: [9, 10]
  },
  {
    id: 7, name: 'GitHub Auto-PR Monitor & Deployer', cat: 'devops', type: 'template', emoji: '🚀', domain: 'github.com/openclaw',
    en: 'Autonomous agent checking PR updates, running test suites, and executing deployment hooks on success.',
    zh: '自动化 DevOps 智能体。监听 GitHub PR 状态，拉取代码，在本地安全沙箱中运行测试用例，并在测试通过后自动触发线上发布。',
    pricing: 'paid', url: 'https://github.com/openclaw/templates/devops-agent', rating: 4.6, reviews: 92,
    badges: ['paid'], cn: false, featured: false,
    features_en: ['PR status webhook responder', 'Sandbox test script execution', 'Slack notification report compile', 'Rollback fallback trigger'],
    features_zh: ['GitHub PR Webhook 快速接收响应', '隔离沙箱单元测试执行', '支持向 Slack 发送完整的部署报告', '构建失败自动触发一键回滚'],
    use_cases_en: ['Continuous deployment pipelines', 'Autonomous bug testing on VPS'],
    use_cases_zh: ['持续交付发布自动化流水线', 'VPS 云端代码自主修复与压力测试'],
    skills_en: ['GitHub API integration', 'Docker sandbox management', 'Rollback logic scripting'],
    skills_zh: ['GitHub API 调用', 'Docker 沙箱安全配置', '回滚控制脚本编写'],
    guide_en: 'Provide GitHub token with repo access. Set webhook URL in repository settings. Configure deploy commands in config.',
    guide_zh: '配置具有仓库写权限的 GitHub Token。在 GitHub 后台配置 Webhook 地址。调整 `deploy.sh` 脚本路径。',
    matched_mcp: [11]
  },

  // === MCP SERVERS ===
  {
    id: 9, name: 'Memory Protocol Server', cat: 'utility', type: 'mcp', emoji: '🧠', domain: 'github.com/modelcontextprotocol',
    en: 'Official Model Context Protocol (MCP) server providing long-term semantic memory storage using graph graphs.',
    zh: '官方开源 MCP 协议服务器。基于图数据库理念，为智能体提供持久的语义化记忆追踪与跨会话记忆恢复。',
    pricing: 'free', url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/memory', rating: 4.8, reviews: 820,
    badges: ['free', 'hot'], cn: true, featured: true,
    features_en: ['Entity relationship mapping', 'Semantic graph queries', 'JSON import & export', 'Optimized search index'],
    features_zh: ['实体与关系图谱自动维护', '语义相关度高效关联过滤', '支持记忆数据一键导入导出', '低延迟检索结构设计'],
    use_cases_en: ['Persistent user preferences', 'Context persistence across boots'],
    use_cases_zh: ['持久化储存用户喜好与习惯', '守护进程重启后上下文无缝拼接'],
    skills_en: ['Graph database structure', 'Semantic entity recognition', 'Context preservation'],
    skills_zh: ['关联知识图谱分析', '命名实体特征解析', '跨会话记忆同步'],
    guide_en: 'Install with `npm run build` inside src/memory directory. Add config path to your MCP client loader config.',
    guide_zh: '在 `servers/src/memory` 文件夹下运行构建命令。在主程序的 MCP 配置文件中加入该服务的绝对路径。',
    matched_mcp: []
  },
  {
    id: 10, name: 'Brave Search MCP Server', cat: 'apis', type: 'mcp', emoji: '🔍', domain: 'github.com/modelcontextprotocol',
    en: 'Allows any MCP-compliant client to fetch web pages, search snippets, and local business citations.',
    zh: '为所有支持 MCP 协议的智能体底层框架提供直接的 Brave 网页搜索、关联来源拉取以及商圈定位接口。',
    pricing: 'free', url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/brave-search', rating: 4.7, reviews: 540,
    badges: ['free'], cn: true, featured: false,
    features_en: ['Web results list compilation', 'Web page text clean markup', 'Rate limiting safety buffers', 'Bilingual parameter mappings'],
    features_zh: ['高精度联网网页搜索列表', '抓取目标网页文本自清洁排版', '内置接口访问限流防屏蔽缓冲区', '支持中英文搜索分词适配'],
    use_cases_en: ['Automatic search supplement', 'Dynamic citation check'],
    use_cases_zh: ['知识库未命中时自动联网检索', '生成文本的关联事实查证'],
    skills_en: ['REST API consumption', 'Response mapping', 'Rate limiting safety'],
    skills_zh: ['REST API 请求管理', '网页脏字符清洗', '请求节流防封拦截'],
    guide_en: 'Provide `BRAVE_API_KEY` to the runner environment. Let the client loader configure node bin runner path.',
    guide_zh: '配置您的 `BRAVE_API_KEY` 环境变量。在 MCP client.json 中添加本服务器的可执行 Node 程序路径。',
    matched_mcp: []
  },
  {
    id: 11, name: 'SQLite MCP Database Server', cat: 'database', type: 'mcp', emoji: '🗄️', domain: 'github.com/modelcontextprotocol',
    en: 'Provides read-write database query actions, table inspection tools, and schema analysis for AI clients.',
    zh: '提供标准的 SQLite 数据库读写动作调用、表结构自查以及 SQL 语法有效性检测等 MCP 系统工具。',
    pricing: 'free', url: 'https://github.com/modelcontextprotocol/servers/tree/main/src/sqlite', rating: 4.9, reviews: 924,
    badges: ['free', 'hot'], cn: true, featured: true,
    features_en: ['Table schemas auto review', 'SQL error safe fallback', 'Raw query execution limits', 'Transaction locking'],
    features_zh: ['数据库物理结构智能自检', 'SQL 语法错误安全反馈', '防止越界的长查询强制拦截', '防止读写冲突的事务管理'],
    use_cases_en: ['Local structural memory database', 'Auto testing report logging'],
    use_cases_zh: ['本地结构化记忆储存系统', '自动化测试用例运行记录与存储'],
    skills_en: ['SQLite database control', 'Structural query optimization', 'Safe script runs'],
    skills_zh: ['数据库底层文件操作', 'SQL 执行计划自检', '高危险性语句防护'],
    guide_en: 'Build database file. Point the SQLite mcp server loader arguments to the database file path.',
    guide_zh: '在本地新建或指定数据库。通过 MCP 服务器的启动参数传入该数据库路径，以供给智能体进行绑定。',
    matched_mcp: []
  }
];

// ---------- STATE ----------
const hostname = window.location.hostname.toLowerCase();
let brandName = 'ClawBox.fun';
let brandLogoHtml = 'ClawBox<span class="logo-dot">.fun</span>';

if (hostname.includes('imclaw.xyz')) {
  brandName = 'Imclaw.xyz';
  brandLogoHtml = 'ImClaw<span class="logo-dot">.xyz</span>';
} else if (hostname.includes('imclawd.com')) {
  brandName = 'Imclawd.com';
  brandLogoHtml = 'ImClawd<span class="logo-dot">.com</span>';
} else if (hostname.includes('immolty.com')) {
  brandName = 'Immolty.com';
  brandLogoHtml = 'Immolty<span class="logo-dot">.com</span>';
}

I18N.en.meta_title = `${brandName} — The OpenClaw AI Agent Hub`;
I18N.zh.meta_title = `${brandName} — OpenClaw AI 智能体生态拓展中心`;

let currentLang = 'en';
let currentPillar = 'plugin'; // 'plugin', 'template', or 'mcp'
let currentCategory = 'all';
let currentFilter = 'all';
let currentSort = 'featured';
let searchQuery = '';
let displayCount = 12;
const PAGE_SIZE = 12;

let currentTutorialTab = 'all';
let activeModalPlaylist = [];
let activeModalVideoId = '';

// ---------- LANGUAGE ----------
function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('openclaw_lang', lang);

  // Update html lang attr
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

  // Update page title
  document.getElementById('pageTitle').textContent = t('meta_title');
  document.getElementById('pageDesc').setAttribute('content', t('meta_desc'));

  // Update dynamic canonical URL
  const currentUrl = window.location.origin + window.location.pathname;
  const canonicalEl = document.getElementById('canonicalLink');
  if (canonicalEl) {
    canonicalEl.setAttribute('href', currentUrl);
  }

  // Update OpenGraph & Twitter tags
  const setMeta = (property, value) => {
    let el = document.querySelector(`meta[property="${property}"]`) || document.querySelector(`meta[name="${property}"]`);
    if (el) {
      el.setAttribute('content', value);
    }
  };
  setMeta('og:title', t('meta_title'));
  setMeta('og:description', t('meta_desc'));
  setMeta('og:url', currentUrl);
  setMeta('twitter:title', t('meta_title'));
  setMeta('twitter:description', t('meta_desc'));

  // Update JSON-LD Structured Data
  let ldJsonEl = document.getElementById('ldJsonSchema');
  if (!ldJsonEl) {
    ldJsonEl = document.createElement('script');
    ldJsonEl.id = 'ldJsonSchema';
    ldJsonEl.type = 'application/ld+json';
    document.head.appendChild(ldJsonEl);
  }
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": brandName,
    "url": currentUrl,
    "description": t('meta_desc'),
    "inLanguage": lang === 'zh' ? 'zh-CN' : 'en-US',
    "potentialAction": {
      "@type": "SearchAction",
      "target": currentUrl + "?search={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };
  ldJsonEl.textContent = JSON.stringify(schemaData, null, 2);

  // Update buttons state
  document.getElementById('btnEn').classList.toggle('active', lang === 'en');
  document.getElementById('btnZh').classList.toggle('active', lang === 'zh');

  // Apply general translations
  applyTranslations();

  // Apply dynamic domain logo & copyright values
  applyDynamicBranding();

  // Re-render UI segments
  renderCategories();
  renderTools();
  renderTutorialTabs();
  renderTutorials();
  updateTotalCount();
}

function t(key) {
  return I18N[currentLang][key] || I18N['en'][key] || key;
}

function applyTranslations() {
  // Text contents
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val) el.textContent = val;
  });
  // Placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = t(key);
    if (val) el.setAttribute('placeholder', val);
  });
  // Sort dropdown options
  document.querySelectorAll('#sortSelect option[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
}

function applyDynamicBranding() {
  document.querySelectorAll('.logo-text').forEach(el => {
    el.innerHTML = brandLogoHtml;
  });
  const copyrightBrand = document.querySelector('.footer-copyright-brand');
  if (copyrightBrand) {
    copyrightBrand.textContent = brandName;
  }
}

// ---------- INIT ----------
document.addEventListener('DOMContentLoaded', () => {
  // Detect language preferences
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  const savedLang = localStorage.getItem('openclaw_lang');
  const browserLang = navigator.language || navigator.userLanguage;
  const defaultLang = urlLang || savedLang || (browserLang.startsWith('zh') ? 'zh' : 'en');

  setLang(defaultLang);
  initScrollEffects();
  initMobileMenu();
});

// ---------- SCROLL & MENU ----------
function initScrollEffects() {
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
}

function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => menu.classList.toggle('open'));
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => menu.classList.remove('open'));
  });
}

// ---------- PILLARS & FILTERS ----------
function switchPillar(pillarId) {
  currentPillar = pillarId;
  currentCategory = 'all';
  displayCount = PAGE_SIZE;
  searchQuery = '';
  document.getElementById('searchInput').value = '';

  // Update switcher links classes
  document.querySelectorAll('.pillar-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-pillar') === pillarId);
  });

  // Section title area updates
  const titleEl = document.getElementById('toolsSectionTitle');
  if (pillarId === 'plugin') titleEl.textContent = t('pillar_plugins');
  else if (pillarId === 'template') titleEl.textContent = t('pillar_templates');
  else if (pillarId === 'mcp') titleEl.textContent = t('pillar_mcp');

  renderCategories();
  renderTools();
}

function setFilter(pricingFilter) {
  currentFilter = pricingFilter;
  document.querySelectorAll('.price-tab').forEach(tab => {
    tab.classList.toggle('active', tab.getAttribute('data-filter') === pricingFilter);
  });
  renderTools();
}

function handleSortChange(sortVal) {
  currentSort = sortVal;
  renderTools();
}

function handleSearchSubmit(e) {
  e.preventDefault();
  searchQuery = document.getElementById('searchInput').value.trim().toLowerCase();
  renderTools();
}

function setHotSearch(tag) {
  document.getElementById('searchInput').value = tag;
  searchQuery = tag.toLowerCase();
  renderTools();
}

// ---------- CATEGORY RENDERING ----------
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  if (!grid) return;

  const currentPillarTools = TOOLS.filter(t => t.type === currentPillar);
  const counts = {};
  currentPillarTools.forEach(t => {
    counts[t.cat] = (counts[t.cat] || 0) + 1;
  });

  const categories = PILLAR_CATEGORIES[currentPillar] || [];

  grid.innerHTML = categories.map(cat => {
    const isActive = cat.id === currentCategory;
    const label = t(cat.key);
    const count = cat.id === 'all' ? currentPillarTools.length : (counts[cat.id] || 0);

    return `
      <button class="category-item ${isActive ? 'active' : ''}" onclick="selectCategory('${cat.id}')">
        <span>${label}</span>
        <span class="cat-count">${count}</span>
      </button>
    `;
  }).join('');
}

function selectCategory(catId) {
  currentCategory = catId;
  displayCount = PAGE_SIZE;
  renderCategories();
  renderTools();
}

// ---------- DIRECTORY ITEMS RENDERING ----------
function renderTools() {
  const grid = document.getElementById('toolsGrid');
  const emptyState = document.getElementById('emptyState');
  const loadMoreBtn = document.getElementById('loadMoreContainer');
  if (!grid) return;

  let filtered = TOOLS.filter(t => t.type === currentPillar);

  // Category filter
  if (currentCategory !== 'all') {
    filtered = filtered.filter(t => t.cat === currentCategory);
  }

  // Pricing filter
  if (currentFilter !== 'all') {
    filtered = filtered.filter(t => t.pricing === currentFilter);
  }

  // Search filter
  if (searchQuery) {
    filtered = filtered.filter(t => {
      const matchName = t.name.toLowerCase().includes(searchQuery);
      const matchDesc = (currentLang === 'zh' ? t.zh : t.en).toLowerCase().includes(searchQuery);
      return matchName || matchDesc;
    });
  }

  // Sorting
  if (currentSort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (currentSort === 'name') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (currentSort === 'newest') {
    filtered.sort((a, b) => b.id - a.id);
  } else {
    // Featured
    filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }

  // Total count subtitle
  const countText = currentLang === 'zh' 
    ? `共找到 ${filtered.length} 个结果` 
    : `Found ${filtered.length} results`;
  document.getElementById('shelfCountText').textContent = countText;

  // Empty state check
  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.style.display = 'block';
    loadMoreBtn.style.display = 'none';
    return;
  }
  emptyState.style.display = 'none';

  // Slicing pagination
  const visible = filtered.slice(0, displayCount);
  loadMoreBtn.style.display = filtered.length > displayCount ? 'flex' : 'none';

  grid.innerHTML = visible.map(tool => {
    const desc = currentLang === 'zh' ? tool.zh : tool.en;
    const badgeHtml = (tool.badges || []).map(b => {
      const label = I18N[currentLang].badge_labels[b] || b;
      return `<span class="badge ${b}">${label}</span>`;
    }).join('');

    return `
      <div class="tool-card" onclick="openToolModal(${tool.id})">
        <div class="card-top">
          <div class="tool-logo-container">${tool.emoji}</div>
          <div class="badges-row">${badgeHtml}</div>
        </div>
        <div class="tool-name-row">
          <h4 class="tool-title">${tool.name}</h4>
        </div>
        <div class="tool-domain">${tool.domain}</div>
        <p class="tool-desc">${desc}</p>
        <div class="card-footer">
          <div class="rating-area">
            <span class="star-icon">★</span>
            <span>${tool.rating}</span>
            <span class="card-reviews">(${tool.reviews})</span>
          </div>
          <span class="visit-link">${t('load_more')} →</span>
        </div>
      </div>
    `;
  }).join('');
}

function loadMore() {
  displayCount += PAGE_SIZE;
  renderTools();
}

// ---------- DETAIL MODALS ----------
function openToolModal(id) {
  const tool = TOOLS.find(t => t.id === id);
  if (!tool) return;

  const overlay = document.getElementById('toolModal');
  const cardContent = document.getElementById('toolModalContent');

  const desc = currentLang === 'zh' ? tool.zh : tool.en;
  const features = currentLang === 'zh' ? tool.features_zh : tool.features_en;
  const useCases = currentLang === 'zh' ? tool.use_cases_zh : tool.use_cases_en;
  const skills = currentLang === 'zh' ? tool.skills_zh : tool.skills_en;
  const guide = currentLang === 'zh' ? tool.guide_zh : tool.guide_en;
  const pricingLabel = I18N[currentLang].detail_pricing[tool.pricing] || tool.pricing;

  let detailTabsHtml = '';
  // Guide Setup Markdown-like formatting
  const formattedGuide = guide.split('\n').map(line => {
    if (line.match(/^\d+\./)) {
      const parts = line.split('.');
      const num = parts[0];
      const text = parts.slice(1).join('.');
      return `
        <div class="workflow-step">
          <span class="step-num">${num}</span>
          <span class="step-text">${text}</span>
        </div>
      `;
    }
    return `<p style="margin-bottom:8px;">${line}</p>`;
  }).join('');

  let matchesHtml = '';
  if (tool.matched_mcp && tool.matched_mcp.length > 0) {
    const mcps = tool.matched_mcp.map(mcpId => TOOLS.find(t => t.id === mcpId)).filter(Boolean);
    if (mcps.length > 0) {
      matchesHtml = `
        <div style="margin-top:20px;">
          <h5 style="margin-bottom:8px; font-weight:700; color:var(--accent);">${t('label_matched_mcp')}</h5>
          <div class="sale-assets-grid">
            ${mcps.map(mcp => `
              <div class="asset-item" style="cursor:pointer;" onclick="closeModal('toolModal'); setTimeout(() => {switchPillar('mcp'); openToolModal(${mcp.id});}, 150)">
                <span>${mcp.emoji}</span>
                <span><strong>${mcp.name}</strong> (${mcp.domain})</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
  }

  cardContent.innerHTML = `
    <div class="modal-detail-layout">
      <div class="modal-header-block">
        <div class="modal-logo">${tool.emoji}</div>
        <div class="modal-title-desc">
          <h2>${tool.name}</h2>
          <p>${tool.domain}</p>
          <div class="detail-pills-row">
            <span class="badge ${tool.pricing}">${pricingLabel}</span>
            <span class="badge new" style="text-transform:none;">★ ${tool.rating} (${tool.reviews} reviews)</span>
          </div>
        </div>
      </div>
      
      <p class="modal-body-desc">${desc}</p>
      
      <div class="modal-features-list">
        <h4>${t('detail_features')}</h4>
        <ul>
          ${features.map(f => `<li><span class="feature-bullet">✓</span> ${f}</li>`).join('')}
        </ul>
      </div>

      <!-- Tabs panel -->
      <div class="detail-tabs-nav">
        <button class="detail-tab-trigger active" onclick="switchDetailTab(event, 'tabOverview')">${t('tab_overview')}</button>
        <button class="detail-tab-trigger" onclick="switchDetailTab(event, 'tabConfig')">${t('tab_guide')}</button>
        <button class="detail-tab-trigger" onclick="switchDetailTab(event, 'tabEcosystem')">${t('tab_ecosystem')}</button>
      </div>

      <div class="detail-tab-content active" id="tabOverview">
        <h5 style="margin-bottom:8px; font-weight:700; color:var(--text-primary);">${t('detail_use_cases')}</h5>
        <ul style="padding-left:20px; margin-bottom:16px;">
          ${useCases.map(u => `<li style="margin-bottom:4px;">${u}</li>`).join('')}
        </ul>
        <h5 style="margin-bottom:8px; font-weight:700; color:var(--text-primary);">${t('detail_skills')}</h5>
        <div style="display:flex; flex-wrap:wrap; gap:6px;">
          ${skills.map(s => `<span class="tutorial-agent-tag">${s}</span>`).join('')}
        </div>
      </div>

      <div class="detail-tab-content" id="tabConfig">
        <h5 style="margin-bottom:12px; font-weight:700; color:var(--text-primary);">${t('label_walkthrough')}</h5>
        ${formattedGuide}
      </div>

      <div class="detail-tab-content" id="tabEcosystem">
        <p style="margin-bottom:12px;">This extension connects seamlessly with the wider OpenClaw core SDK ecosystem.</p>
        ${matchesHtml}
      </div>

      <div class="modal-actions-row">
        <a href="${tool.url}" target="_blank" rel="noopener noreferrer" class="glow-button btn-modal-visit">${t('detail_visit')}</a>
        <button class="btn-modal-share" onclick="shareItem('${tool.name}', '${tool.url}')">${t('detail_share')}</button>
      </div>
    </div>
  `;

  overlay.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function switchDetailTab(e, tabId) {
  const modal = e.target.closest('.modal-card');
  modal.querySelectorAll('.detail-tab-trigger').forEach(btn => btn.classList.remove('active'));
  modal.querySelectorAll('.detail-tab-content').forEach(panel => panel.classList.remove('active'));

  e.target.classList.add('active');
  modal.querySelector(`#${tabId}`).classList.add('active');
}

function closeToolModal(e) {
  if (e.target === e.currentTarget) {
    closeModal('toolModal');
    closeModal('submitModal');
  }
}

function closeModal(id) {
  document.getElementById(id).style.display = 'none';
  document.body.style.overflow = '';
}

function shareItem(name, url) {
  if (navigator.share) {
    navigator.share({ title: name, url });
  } else {
    navigator.clipboard.writeText(url).then(() => {
      showToast(t('toast_copied'));
    });
  }
}

// ---------- ACADEMY / VIDEOS ----------
const TUTORIALS = [
  {
    id: 1, youtube_id: 'UrPuSAFd_Ss', cat: 'utility', agent_name: 'OpenClaw SDK', part: 1, creator: 'AI Agent Lab',
    title_en: 'OpenClaw Masterclass: Build and Run Self-Hosted AI Agents Locally',
    title_zh: 'OpenClaw 核心指南：在本地或 VPS 部署并运行专属 AI 守护代理',
    solves_en: 'Setting up the base runner environment, API keys, and testing basic LLM responses.',
    solves_zh: '讲解基础运行环境搭建、接口秘钥配对，并测试智能体对各种大模型的心跳检测。',
    pair_en: 'Brave Search MCP, Memory MCP',
    pair_zh: 'Brave Search MCP, Memory MCP 协议服务'
  },
  {
    id: 2, youtube_id: 'Q3DyeIV96tY', cat: 'chatbots', agent_name: 'OpenClaw SDK', part: 2, creator: 'Prompt Engineer Pro',
    title_en: 'Connect Telegram & Discord to LLMs with OpenClaw in 10 Mins',
    title_zh: '10分钟极速上手：使用 OpenClaw 桥接 Telegram/Discord 客服机器人',
    solves_en: 'Routing webhook payloads to local scripts and building stateful user sessions.',
    solves_zh: '配置跨平台消息通道路由、接驳本地业务脚本，建立持久会话记录。',
    pair_en: 'Telegram Bot Adapter, SQLite MCP',
    pair_zh: 'Telegram Bot Adapter 插件, SQLite MCP'
  },
  {
    id: 3, youtube_id: '0pgCBV8CTZY', cat: 'execution', agent_name: 'OpenClaw SDK', part: 3, creator: 'DevOps Academy',
    title_en: 'Advanced OpenClaw: Shell Hook Skills and Autonomous Execution',
    title_zh: 'OpenClaw 进阶：如何安全使用 Shell 命令行钩子和自动执行命令',
    solves_en: 'Configuring whitelist sandboxes to let agents execute build pipelines securely.',
    solves_zh: '针对 VPS 定制白名单沙箱配置，赋予 Agent 运行 CI/CD 指令与自我测试权限。',
    pair_en: 'Local Shell Execution Skill',
    pair_zh: 'Local Shell Execution Skill 权限插件'
  }
];

function renderTutorialTabs() {
  const tabContainer = document.getElementById('tutorialTabs');
  if (!tabContainer) return;

  const topics = ['all', ...new Set(TUTORIALS.map(t => t.cat))];
  tabContainer.innerHTML = topics.map(topic => {
    const isActive = topic === currentTutorialTab;
    const label = topic === 'all'
      ? (currentLang === 'zh' ? '🔥 全部专题' : '🔥 All Topics')
      : (currentLang === 'zh' ? `${t('cat_' + topic)}` : `${topic.toUpperCase()} Series`);
    const count = topic === 'all' ? TUTORIALS.length : TUTORIALS.filter(t => t.cat === topic).length;

    return `
      <button class="tutorial-tab-btn ${isActive ? 'active' : ''}" onclick="selectTutorialTab('${topic}')">
        ${label} (${count})
      </button>
    `;
  }).join('');
}

function selectTutorialTab(topic) {
  currentTutorialTab = topic;
  renderTutorialTabs();
  renderTutorials();
}

function renderTutorials() {
  const grid = document.getElementById('tutorialsGrid');
  if (!grid) return;

  const filtered = currentTutorialTab === 'all'
    ? TUTORIALS
    : TUTORIALS.filter(t => t.cat === currentTutorialTab);

  grid.innerHTML = filtered.map(tut => {
    const title = currentLang === 'zh' ? tut.title_zh : tut.title_en;
    const solves = currentLang === 'zh' ? tut.solves_zh : tut.solves_en;
    const pairs = currentLang === 'zh' ? tut.pair_zh : tut.pair_en;
    const partText = currentLang === 'zh'
      ? `第 ${tut.part} 集`
      : `Part ${tut.part}`;

    return `
      <div class="tutorial-card" onclick="openVideoModal('${tut.youtube_id}')">
        <div class="tutorial-thumb-wrap">
          <img src="https://img.youtube.com/vi/${tut.youtube_id}/mqdefault.jpg" class="tutorial-thumb" alt="${title} thumbnail" />
          <div class="tutorial-play-btn">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          <span class="tutorial-cat-badge">${partText}</span>
        </div>
        <div class="tutorial-info">
          <div>
            <span class="tutorial-agent-tag">${tut.agent_name}</span>
            <h3 class="tutorial-title">${title}</h3>
          </div>
          <div>
            <div class="tutorial-meta-row">
              <span>👤 ${tut.creator}</span>
            </div>
            <div class="tutorial-details">
              <div>🎯 <strong>${currentLang === 'zh' ? '解决问题' : 'Solves'}:</strong> ${solves}</div>
              <div>🔌 <strong>${currentLang === 'zh' ? '配套生态' : 'Pairs'}:</strong> ${pairs}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function openVideoModal(youtubeId) {
  activeModalPlaylist = TUTORIALS.sort((a, b) => a.part - b.part);
  switchModalVideo(youtubeId);
  document.getElementById('videoModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function switchModalVideo(youtubeId) {
  activeModalVideoId = youtubeId;
  const tut = activeModalPlaylist.find(t => t.youtube_id === youtubeId);
  if (!tut) return;

  const playerContainer = document.getElementById('videoModalContent');
  if (playerContainer) {
    playerContainer.innerHTML = `<iframe width="100%" height="100%" src="https://www.youtube.com/embed/${youtubeId}?autoplay=1" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="border:none; width:100%; height:100%;"></iframe>`;
  }

  const infoContainer = document.getElementById('videoModalInfo');
  if (infoContainer) {
    const title = currentLang === 'zh' ? tut.title_zh : tut.title_en;
    const solves = currentLang === 'zh' ? tut.solves_zh : tut.solves_en;
    const pairs = currentLang === 'zh' ? tut.pair_zh : tut.pair_en;
    const totalParts = activeModalPlaylist.length;
    const partText = currentLang === 'zh'
      ? `第 ${tut.part} 集 / 共 ${totalParts} 集`
      : `Part ${tut.part} of ${totalParts}`;

    infoContainer.innerHTML = `
      <h4 class="modal-video-info-title">${title}</h4>
      <div class="modal-video-info-meta">
        <span>👤 ${tut.creator}</span>
        <span class="tutorial-agent-tag">${tut.agent_name}</span>
        <span style="font-weight:700; color:var(--accent);">${partText}</span>
      </div>
      <div class="modal-video-info-details">
        <div>🎯 <strong>${currentLang === 'zh' ? '解决问题' : 'Solves'}:</strong> ${solves}</div>
        <div>🔌 <strong>${currentLang === 'zh' ? '配套生态' : 'Pairs'}:</strong> ${pairs}</div>
      </div>
    `;
  }

  const sidebarContainer = document.getElementById('videoModalSidebar');
  if (sidebarContainer) {
    sidebarContainer.innerHTML = activeModalPlaylist.map(tItem => {
      const isActive = tItem.youtube_id === youtubeId;
      const title = currentLang === 'zh' ? tItem.title_zh : tItem.title_en;
      const partLabel = currentLang === 'zh' ? `第 ${tItem.part} 集` : `Part ${tItem.part}`;
      return `
        <div class="playlist-item ${isActive ? 'active' : ''}" onclick="switchModalVideo('${tItem.youtube_id}')">
          <img src="https://img.youtube.com/vi/${tItem.youtube_id}/mqdefault.jpg" class="playlist-item-thumb" alt="${title} thumbnail" />
          <div class="playlist-item-content">
            <span class="playlist-item-part">${partLabel}</span>
            <span class="playlist-item-title">${title}</span>
          </div>
        </div>
      `;
    }).join('');
  }
}

function closeVideoModal(e) {
  if (e === undefined || e.target === e.currentTarget || e.target.classList.contains('modal-close')) {
    const player = document.getElementById('videoModalContent');
    if (player) player.innerHTML = '';
    closeModal('videoModal');
  }
}

// ---------- FORM HANDLERS ----------
function handleNewsletter(e) {
  e.preventDefault();
  showToast(t('toast_subscribed'));
  document.getElementById('emailInput').value = '';
}

function handleSubmit(e) {
  e.preventDefault();
  showToast(t('toast_submitted'));
  closeModal('submitModal');
}

function openSaleModal() {
  document.getElementById('saleModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeSaleModal(e) {
  if (e === undefined || e.target === e.currentTarget || e.target.classList.contains('modal-close')) {
    closeModal('saleModal');
  }
}

function handleOfferSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('offerName').value.trim();
  const email = document.getElementById('offerEmail').value.trim();
  const price = document.getElementById('offerPrice').value.trim();
  const message = document.getElementById('offerMessage').value.trim();

  const parsedPrice = parseInt(price);
  if (isNaN(parsedPrice) || parsedPrice <= 0) {
    showToast(currentLang === 'zh' ? '请输入有效的意向价格' : 'Please enter a valid offer price.');
    return;
  }

  // Local persistence in localStorage
  let offers = [];
  try {
    offers = JSON.parse(localStorage.getItem('openclaw_offers')) || [];
  } catch (err) {
    offers = [];
  }
  offers.push({ name, email, price: parsedPrice, message, date: new Date().toISOString() });
  localStorage.setItem('openclaw_offers', JSON.stringify(offers));

  // Dispatch API request to Web3Forms for direct delivery to ahlihongwei@gmail.com
  const accessKey = '738da6ec-1d86-4500-a973-6d3ca3fd2e2e';
  if (accessKey && accessKey !== 'YOUR_ACCESS_KEY') {
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New Offer for OpenClaw Domain Portfolio from ${name}`,
        from_name: "OpenClaw Asset Portal",
        name: name,
        email: email,
        offer_price_usd: parsedPrice,
        message: message
      })
    }).catch(err => console.error('Web3Forms dispatch failed:', err));
  }

  document.getElementById('offerForm').reset();
  closeModal('saleModal');
  showToast(t('toast_offer_submitted'));
}

// ---------- TOASTS ----------
function showToast(msg, ms = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), ms);
}

// ---------- TOTAL COUNT ----------
function updateTotalCount() {
  const count = TOOLS.filter(t => t.type === currentPillar).length;
  document.getElementById('totalCount').textContent = count;
}
