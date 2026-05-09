import { defineConfig } from 'dumi';
import { defineThemeConfig } from './.dumi/theme/defineThemeConfig';
import remarkMeta from './.dumi/remarkMeta';
import pkgJSON from './packages/core/package.json';
import path from 'path';

export default defineConfig({
  title: 'Vibe Design 让中台开发更简单',
  extraRemarkPlugins: [remarkMeta],
  hash: true,
  analytics: { baidu: 'c142383941f0739d8e20e13e26b03bb2' },
  alias: {
    '@vibe-design/react-pro': path.resolve('./packages/core/src'),
    '@vibe-design/react': path.resolve('./packages/custom/src'),
    '@msxf/antd-ms-devops': path.resolve('./packages/ms-devops/src'),
    '@msxf/antd-ms-cloud': path.resolve('./packages/ms-cloud/src'),
    '@vibe-design/schema-render': path.resolve('./atoms/schema-render/src'),
    '@msxf/request-ms': path.resolve('./atoms/ms-request/src'),
    '@msxf/ms-flow': path.resolve('./atoms/ms-flow/src'),
    '@msxf/ms-gantt': path.resolve('./atoms/ms-gantt/src'),
    '@vibe-design/icons': path.resolve('./atoms/ms-icons/src'),
    '@msxf/ms-editor': path.resolve('./atoms/ms-editor/src'),
  },
  themeConfig: defineThemeConfig({
    title: 'Vibe Design',
    description: '让中台开发更简单',
    rtl: false,
    showLineNum: true,
    logo: '/svgs/logo.svg',
    footer: 'Copyright © 2026 vibe-design',
    moreLinks: [{ text: 'Ms-Configs', link: 'http://gc-configs-fe.msxf.vibe-design.test/' }],
    github: 'http://codelab.vibe-design.com/gc-common/gc-ui-fe/-/tree/dev-master',
    sidebarGroupModePath: [
      '/spec',
      '/guide',
      '/components',
      '/customs',
      '/fields',
      '/atoms',
      '/clouds',
      '/devops',
    ],
    nav: [
      {
        title: '设计',
        link: '/spec/intro',
      },
      {
        title: '开发',
        link: '/guide/introduce',
      },
      {
        title: '样板间',
        link: '/components',
      },
      {
        title: '字段',
        link: '/fields',
      },
      {
        title: '组件',
        link: '/customs',
      },
    ],
    actions: [
      {
        text: '立即上手',
        link: '/guide/install',
      },
      {
        text: 'Gitlab',
        link: 'http://codelab.vibe-design.com/gc-common/gc-ui-fe/-/tree/dev-master',
      },
    ],
    localesEnhance: [
      { id: 'zh-CN', switchPrefix: '中' },
      { id: 'en-US', switchPrefix: 'en' },
    ],
    docVersions: {
      [pkgJSON.version]: '',
      '2.x': 'http://ui.msxf.vibe-design.test/',
    },
    features: [
      {
        title: '快速开发',
        details: '实际业务场景提炼，让开发更快速',
      },
      {
        title: 'Ant Design',
        details: '在 Ant Design 基础上进行的封装，无缝对接 antd 项目',
      },
      {
        title: '配置化',
        details: '用配置驱动业务开发，少写代码，少出Bug',
      },
      {
        title: '体验一致',
        details: '预设样式和行为，保证产品体验的一致性',
      },
      {
        title: '内置全文搜索',
        details: '没有集成 Algolia 外部服务，内网环境流畅使用文档搜索',
      },
      {
        title: 'TypeScript',
        details: '使用 TypeScript 开发，提供完整的类型定义文件',
      },
    ],
    footerLinks: [
      {
        title: '相关资源',
        items: [
          {
            title: 'Ms-Config',
            description: 'vibe-design统一开发工具',
            url: 'http://gc-configs-fe.msxf.vibe-design.test/',
            openExternal: true,
          },
          {
            title: 'Ant Design',
            description: '基础组件库',
            url: 'https://ant.design',
            openExternal: true,
          },
          {
            title: 'Umi',
            description: '基础开发框架',
            url: 'https://umijs.org',
            openExternal: true,
          },
        ],
      },
      {
        title: '帮助',
        items: [
          {
            icon: 'https://github-production-user-asset-6210df.s3.amazonaws.com/20694238/256181695-b05fa72a-4ab5-479d-bb74-3d723755de47.png',
            title: 'GitHub',
            url: 'https://codelab.vibe-design.com/gc-common/gc-ui-fe/-/tree/dev-master',
            openExternal: true,
          },
          {
            icon: 'https://github-production-user-asset-6210df.s3.amazonaws.com/20694238/256181710-8e63ee99-ed71-4ee6-8507-d5ffac02ca51.png',
            title: '更新日志',
            url: '/guide/changelog',
          },
          {
            icon: 'https://github-production-user-asset-6210df.s3.amazonaws.com/20694238/256181701-b51d6a6f-3190-4525-80d0-43ac194437c9.png',
            title: '需求提报',
            url: 'https://weikezhijia.feishu.cn/share/base/form/shrcna61rD9vgXpcLzZkVu49xsc',
            openExternal: true,
          },
          {
            icon: 'https://github-production-user-asset-6210df.s3.amazonaws.com/20694238/256181680-3b031d0f-1c51-48d2-a676-b2f82aa23e09.png',
            title: '缺陷提报',
            url: 'https://weikezhijia.feishu.cn/share/base/form/shrcn0RLRfwEj9CXXPNs5mKqRrg',
            openExternal: true,
          },
        ],
      },
    ],
  }),
});
