export const zh = {
  meta: {
    title: "Moonrend — Zakura",
    description:
      "Zakura 为 Agent 提供独立的运行空间和统一的 MCP 网关。AGPL-3.0 开源。",
    ogAlt: "Moonrend — Zakura",
  },

  nav: {
    home: "主页",
    blog: "博客",
    pricing: "定价",
    about: "关于",
    signIn: "登录",
    getStarted: "开始使用",
    github: "GitHub 仓库",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    switchLanguage: "切换语言",
    menuTitle: "导航",
  },

  hero: {
    titleTop: "Zakura",
    titleBottom: "协同提升 Agent 的智能。",
    ctaPrimary: "开始使用",
    ctaSecondary: "GitHub",

  },


  features: {
    eyebrow: "能力",
    title: "Agent 需要的不只是模型",
    items: {
      gateway: { title: "统一 MCP 网关", body: "所有 Agent 共用一个入口。", meta: "mcps/*" },
      runner: { title: "隔离的 Runner 工作区", body: "每个任务都有独立容器和真实 shell。", meta: "apps/runner" },
      collab: { title: "多 Agent 协同", body: "多个 Agent 共用一份上下文和工具。", meta: "packages/core" },
      memory: { title: "持久化与向量检索", body: "支持 PGlite 和 Postgres。", meta: "pgvector" },
      network: { title: "私有网络", body: "Runner 接入你的私有网络。", meta: "Headscale" },
      editions: { title: "两种形态", body: "支持单租户和多租户。", meta: "oss / saas" },
    },
  },

  editions: {
    eyebrow: "部署",
    title: "两种部署方式",
    hosted: {
      name: "托管版",
      tag: "预览中",
      price: "免费",
      priceNote: "公开预览期",
      cta: "开始使用",
      features: [
        "打开浏览器就能用",
        "邀请成员加入团队",
        "用 ZeroCat 账号登录",
        "服务器和数据库由我们托管",
      ],
    },
    selfHosted: {
      name: "自托管",
      tag: "AGPL-3.0",
      price: "免费",
      priceNote: "开源",
      cta: "部署文档",
      features: [
        "代码和数据都留在本地",
        "全程本地安装",
        "使用自托管的数据库",
        "Runner 运行在私有网络中",
      ],
    },
  },

  quickstart: {
    eyebrow: "上手",
    title: "几分钟就能跑起来",
    tabs: { docker: "Docker Compose", pnpm: "本地开发" },
    docsCta: "部署文档",
    copy: "复制",
    copied: "已复制",
  },

  cta: {
    title: "让你的 Agent 有地方落地",
    primary: "开始使用",
    secondary: "查看源码",
  },

  footer: {
    links: {
      app: "控制台",
      blog: "博客",
      pricing: "定价",
      about: "关于",
      github: "GitHub",
      issues: "问题反馈",
      license: "开源协议",
    },
  },

  blog: {
    title: "博客",
    subtitle: "最新文章与更新",
    minRead: "分钟",
    backToBlog: "返回博客",
    empty: "暂时还没有文章。",
    emptyTag: "这个分类还没有文章。",
    all: "全部",
    allPosts: "全部文章",
    relatedPosts: "继续阅读",
    tagsAria: "文章分类",
    sidebarDetails: "详细信息",
    sidebarPublished: "发布",
    sidebarReading: "阅读",
    sidebarToc: "本页目录",
  },

  pricing: {
    title: "定价",
    subtitle: "开源版永久免费。托管版在预览期免费。",
  },

  about: {
    title: "Moonrend",
    subtitle: "关于我们",
  },

  notFound: {
    title: "这个页面找不到了",
    cta: "回到首页",
  },

  common: {
    skipToContent: "跳到主要内容",
  },
} as const;

/**
 * Widen the literal types produced by `as const` so other locales can be
 * type-checked for the same *shape* without matching the Chinese strings.
 */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : { -readonly [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof zh>;
