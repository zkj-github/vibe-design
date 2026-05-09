---
title: MsConfigProvider 全局配置
description: 为组件提供统一的全局化配置。
toc: content
order: 1
group:
  order: 0
  title: 通用
---

## 何时使用

MsConfigProvider 使用 React 的 context 特性，只需在应用外围包裹一次即可全局生效。

建议 MsConfigProvider 在 App 内层，在 MsModal 场景可以使用 App.useApp() 获取到 antd v6 的 message\notification\modal 等实例

```tsx | pure
import { MsConfigProvider } from '@vibe-design/react-pro';
import React from 'react';

// ...
const Demo: React.FC = () => (
  <MsConfigProvider>
    <App />
  </MsConfigProvider>
);

export default Demo;
```

## 代码演示

<code src="./__demo__/iconfont.tsx"></code>

## API

| 参数 | 说明 | 类型 | 默认值 | 版本号 |
| --- | --- | --- | --- | --- |
| locale | 国际化文案 | `LocaleType` | 中文包资源 | 2.24.0 |
| storeNameSpace | 持久化命名空间，有些组件有持久化功能，期望基于用户隔离，这里将 userId 作为命名空间可解决该问题 | `string` | - |
| iconScriptUrl | 额外的 icon 资源 | `string \| string[]` | - |

## 项目使用

在 layout.tsx 中使用，不要在 app.tsx 中使用，理由如下：

MsModal/MsDrawer 是在 MsConfigProvider 组件中渲染的。umi app.tsx 的 rootContainer 是在 react-router 的上层，所以会导致弹窗中无法使用路由相关功能，将 MsConfigProvider 注册移动到布局层就可以。

```tsx | pure
// SecurityLayout.tsx
import { MsConfigProvider, MsLayout } from '@vibe-design/react-pro';
import { Outlet } from 'umi';

function SecurityLayout() {
  return (
    <MsConfigProvider>
      <MsLayout>
        <Outlet />
      </MsLayout>
    </MsConfigProvider>
  );
}

export default SecurityLayout;
```
