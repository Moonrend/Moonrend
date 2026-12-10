import type { Dictionary } from "./zh";

export const en: Dictionary = {
  meta: {
    title: "Moonrend — Zakura",
    description:
      "Zakura gives agents isolated runtime environments and a unified MCP gateway. Open source under AGPL-3.0.",
    ogAlt: "Moonrend — Zakura",
  },

  nav: {
    home: "Home",
    blog: "Blog",
    pricing: "Pricing",
    about: "About",
    signIn: "Sign in",
    getStarted: "Get started",
    github: "GitHub repository",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchLanguage: "Switch language",
    menuTitle: "Navigation",
  },

  hero: {
    titleTop: "Zakura",
    titleBottom: "Agents that get smarter together.",
    ctaPrimary: "Get started",
    ctaSecondary: "GitHub",
  },


  features: {
    eyebrow: "Capabilities",
    title: "An agent needs more than a model",
    items: {
      gateway: { title: "Unified MCP gateway", body: "Every agent uses one endpoint.", meta: "mcps/*" },
      runner: { title: "Isolated runner workspaces", body: "Every task gets its own container and a real shell.", meta: "apps/runner" },
      collab: { title: "Multi-agent collaboration", body: "Agents share one context and toolset.", meta: "packages/core" },
      memory: { title: "Persistence and vector search", body: "PGlite and Postgres are supported.", meta: "pgvector" },
      network: { title: "Private networking", body: "Runners join your private network.", meta: "Headscale" },
      editions: { title: "Two shapes", body: "Single-tenant and multi-tenant deployments are supported.", meta: "oss / saas" },
    },
  },

  editions: {
    eyebrow: "Deployment",
    title: "Two ways to run",
    hosted: {
      name: "Hosted",
      tag: "Preview",
      price: "Free",
      priceNote: "during public preview",
      cta: "Get started",
      features: [
        "Start in your browser.",
        "Invite your team.",
        "Sign in with ZeroCat.",
        "We manage the servers and database.",
      ],
    },
    selfHosted: {
      name: "Self-hosted",
      tag: "AGPL-3.0",
      price: "Free",
      priceNote: "Open source",
      cta: "Deployment guide",
      features: [
        "Keep code and data local.",
        "Full local installation.",
        "Use your own database.",
        "Runners run on your private network.",
      ],
    },
  },

  quickstart: {
    eyebrow: "Quickstart",
    title: "Running in minutes",
    tabs: { docker: "Docker Compose", pnpm: "Local development" },
    docsCta: "Deployment guide",
    copy: "Copy",
    copied: "Copied",
  },

  cta: {
    title: "Give your agents somewhere to land",
    primary: "Get started",
    secondary: "Read the source",
  },

  footer: {
    links: {
      app: "Console",
      blog: "Blog",
      pricing: "Pricing",
      about: "About",
      github: "GitHub",
      issues: "Issues",
      license: "License",
    },
  },

  blog: {
    title: "Blog",
    subtitle: "Latest posts and updates",
    minRead: "min",
    backToBlog: "Back to blog",
    empty: "No posts yet. Check back soon.",
    emptyTag: "Nothing in this category yet.",
    all: "All",
    allPosts: "All posts",
    relatedPosts: "Keep reading",
    tagsAria: "Post categories",
    sidebarDetails: "Details",
    sidebarPublished: "Published",
    sidebarReading: "Reading",
    sidebarToc: "On this page",
  },

  pricing: {
    title: "Pricing",
    subtitle: "Open source is always free. Hosted is free during preview.",
  },

  about: {
    title: "Moonrend",
    subtitle: "About us",
  },

  notFound: {
    title: "We couldn't find that page",
    cta: "Back home",
  },

  common: {
    skipToContent: "Skip to content",
  },
};
