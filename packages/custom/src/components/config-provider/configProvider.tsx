import { ConfigProvider as AConfigProvider } from 'antd';
import { designToken } from '../design';
import GlobalStyle from './GlobalStyle';
import type { ConfigProviderFn } from '.';

const ConfigProvider: ConfigProviderFn = (props) => {
  const { children, ...resetProps } = props;
  return (
    <AConfigProvider theme={designToken} variant="filled" {...resetProps}>
      {children}
      <GlobalStyle />
    </AConfigProvider>
  );
};

ConfigProvider.config = AConfigProvider.config;
ConfigProvider.useConfig = AConfigProvider.useConfig;
ConfigProvider.ConfigContext = AConfigProvider.ConfigContext;

export default ConfigProvider;
