---
title: MsTitle - 标题
description: 标准化的标题样式。
toc: content
order: 2
group:
  title: 布局
demo:
  cols: 2
version: 2.20.0
---

## 何时使用

## 代码演示

<code src="./__demo__/basic.tsx"></code> <code src="./__demo__/ellipsis.tsx"></code>

<code src="./__demo__/meta.tsx"></code> <code src="./__demo__/extra.tsx"></code>

<code src="./__demo__/type.tsx"></code> <code src="./__demo__/size.tsx"></code>

<code src="./__demo__/loading.tsx"></code>

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题内容 | `ReactNode` | - |
| titleType | 标题类型 | `'common' \| 'gradient' \| 'flag' \| 'block'` | common |
| titleSize | 标题大小 | ` 'small' \| 'middle' \| 'large' \| 'XLarge'` | middle |
| titlePrefix | 标题前缀 | `ReactNode` | - |
| titleSuffix | 标题后缀 | `ReactNode` | - |
| extra | 标题右侧的操作区 | `ReactNode`\| `MsActionsProps` | - |
| loading | 加载状态 | `boolean` | - |
| <a href="https://ant.design/components/typography-cn#typographytitle" target="_blank" >...TitleProps</a> | 透传 antd Typography.Title |  |
