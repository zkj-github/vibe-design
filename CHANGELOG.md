---
title: 原日志
toc: content
timeline: true
tag: VERSION
group:
  title: 更新日志
  order: 2
---

# 更新日志

遵循 [Semantic Versioning 2.0.0](/guide/standard#版本号规范) 语义化版本规范。结合下面的 [更新日志](/guide/changelog#更新日志)、<a href="https://weikezhijia.feishu.cn/wiki/HUWZwAcjIirLydkQsrSctNkUnYg" target="_blank">正式版问题</a> 和 <a href="https://weikezhijia.feishu.cn/wiki/HUWZwAcjIirLydkQsrSctNkUnYg" target="_blank">Breaking Changes</a>，可以更全面地掌握组件库的更新状态与潜在影响。​

**发布周期**

- 修订版本号：缺陷修复或小功能，每天都可能发布。
- 次版本号：新组件或大功能，发布周期大概每月一次。
- 主版本号：组件库基础架构调整，发布周期不确定。

<Divider></Divider>

## [2.24.0](https://codelab.vibe-design.com/gc-pbs/gc-ui-fe/compare/v2.23.6-2025112110...v2.24.0) (2025-12-02)

### Features

- 组件库增加国际化能力 ([f2ba45a](https://codelab.vibe-design.com/gc-pbs/gc-ui-fe/commit/f2ba45abbacf9ae11b66f947e8a6d7a9f508fc83))
- **ms-drawer:** 实现不重新打开抽屉，动态更新抽屉内容，使用 MsDrawer.DrawerHolder 组件 ([8679ade](https://codelab.vibe-design.com/gc-pbs/gc-ui-fe/commit/8679ade065384927b88ba1a23f7ef66f79842b2f))
- **ms-modal:** 实现不重新打开弹窗，动态更新弹窗内容，使用 MsModal.ModalHolder 组件 ([4e265b6](https://codelab.vibe-design.com/gc-pbs/gc-ui-fe/commit/4e265b651d055abf37c3082a6fc0dbe5ede697bb))
- **ms-table-view:** 过滤后端返回的表单数据 dataindex 不在 columns 的数据 ([203ee10](https://codelab.vibe-design.com/gc-pbs/gc-ui-fe/commit/203ee105448930bfd7e5e729937ff6ea1cb84599))
- **ms-table:** toolbar 下所有工具按钮新增 btnProps 属性 ([e0516c5](https://codelab.vibe-design.com/gc-pbs/gc-ui-fe/commit/e0516c523948c2414dcad6c6ffa70f0aab4a9bb7))
- **ms-upload:** 文件上传支持粘贴类型，支持 MP4 文件播放预览 ([f4622f6](https://codelab.vibe-design.com/gc-pbs/gc-ui-fe/commit/f4622f6d191b2147879e2ef0b7ecee81ef74b35e))

## 2.x

去 [GitHub](https://codelab.vibe-design.com/gc-common/gc-ui-fe/-/blob/dev-master/CHANGELOG.md) 查看 `2.x` 的 Change Log。
