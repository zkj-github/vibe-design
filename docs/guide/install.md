---
title: 安装
toc: content
group:
  title: 如何使用
  order: 1
---

# 安装

`Vibe Design` 是使用 `HOC` 方式二次封装 `Antd`，下面是它们之间版本的对应关系。

| Vibe Design 版本 | AntD 版本 |
| -------------------- | --------- |
| 3.x                  | 6.x       |
| 2.x                  | 4.x       |
| 1.x                  | 4.x       |

## 前置依赖

请先检查项目中是否已安装以下依赖，已安装 `@msxf/umiconfig` 则忽略。

```
"react": ">=18.0.0",
"react-dom": ">=18.0.0",
"antd": ">=6.0.0"
```

## 镜像仓库

`Vibe Design` 没有发布到公有 npm 上，需要先设置公司的私有镜像。

<InstallDependencies defaultActiveKey='pnpm' pnpm='$ pnpm config set registry http://npm.vibe-design.com' npm='$ npm config set registry http://npm.vibe-design.com' yarn='$ yarn config set registry http://npm.vibe-design.com'></InstallDependencies>

## 引入 Vibe Design

选择不同的包管理器执行下面的安装命令。

<InstallDependencies defaultActiveKey='pnpm' pnpm='$ pnpm add @vibe-design/react @vibe-design/react-pro' npm='$ npm install @vibe-design/react @vibe-design/react-pro' yarn='$ yarn add @vibe-design/react @vibe-design/react-pro'></InstallDependencies>

## 示例

```tsx
/**
 * defaultShowCode: true
 */
import { MsForm } from '@vibe-design/react-pro';

export default () => {
  return (
    <MsForm
      columns={[
        {
          title: '姓名',
          dataIndex: 'name',
        },
      ]}
      onFinish={async (values) => {
        console.log(values);
      }}
    />
  );
};
```
