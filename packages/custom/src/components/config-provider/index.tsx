import ConfigProvider from './configProvider';
import { designToken } from '../design';

import type { ConfigProviderProps } from 'antd';

import type { ConfigProvider as AConfigProvider } from 'antd';

export type ConfigProviderFn = React.FC<ConfigProviderProps> & {
  ConfigContext: typeof AConfigProvider.ConfigContext;
  config: typeof AConfigProvider.config;
  useConfig: typeof AConfigProvider.useConfig;
};

ConfigProvider.config({
  theme: designToken,
});

export type { ThemeConfig, ConfigProviderProps } from 'antd';

export { ConfigContext } from 'antd/es/config-provider';
export default ConfigProvider;
