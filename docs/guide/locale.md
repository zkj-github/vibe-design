---
title: 国际化
toc: content
order: 1
group:
  title: 进阶使用
  order: 1
---

# 国际化

`@vibe-design/react-pro` 目前的默认文案是中文，如果需要使用其他语言，可以参考下面的方案。

## ConfigProvider

`@vibe-design/react-pro` 提供了一个 React 组件 `MsConfigProvider` 用于全局配置国际化文案。

注意： 这里面需要自行调整`antd`的国际化配置，`@vibe-design/react-pro`和`antd`的国际化配置是完全独立的。

一个简单的示例：

```ts
import React from 'react';
import { MsConfigProvider } from '@vibe-design/react-pro';
import { ConfigProvider, App } from '@vibe-design/react';
import en_US from '@vibe-design/react-pro/lib/esm/locale/en_US';
import enAntd from '@vibe-design/react/lib/esm/components/locale/en_US';
// antd reset.css
import '@vibe-design/react/lib/esm/components/style/reset.css';

// 建议 MsConfigProvider 在 App 内层，在 MsModal 场景可以使用 App.useApp() 获取到 message\notification\modal等实例
const IntlApp: React.FC = ({children}) => (
  <ConfigProvider locale={enAntd}>
    <App>
      <MsConfigProvider locale={enMs}>
        {children}
      </MsConfigProvider>
    <App/>
  </ConfigProvider>
);

export default IntlApp;
```

## 国际化文件

导入路径为： `@vibe-design/react-pro/esm/locale/`，比如 ：`@vibe-design/react-pro/esm/locale/en_US`、`@vibe-design/react-pro/esm/locale/zh_CN`

注意：`en_US` 是文件名，以下表格也遵循同样的规则。

目前支持以下语言：

| 语言 | 文件名 |
| ---- | ------ |
| 英语 | en_US  |
| 中文 | zh_CN  |
