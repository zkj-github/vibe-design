import { useUnmount } from 'ahooks';
import { message, notification } from '@vibe-design/react';
import LocalForage from 'localforage';
import { forOwn } from 'lodash-es';
import { createContext, useContext } from 'react';
import { Provider as NiceModalProvider } from '../NiceModal';
import type { MsConfigContextType, MsConfigProviderProps } from './types';
import useStore, { DB_NAME } from './hooks/useStore';
import { defaultLocaleData, LocaleContext } from '../../locale';

// ##################### 以下内容单独提成一个dayjs.ts文件引入不生效 ##########################
import dayjs from 'dayjs';
// 默认加载中文，通过 dayjs.locale('en') 切换
import 'dayjs/locale/zh-cn';
// 1. 引入 isoWeek 插件
import isoWeek from 'dayjs/plugin/isoWeek';
// 2. 使用 isoWeek 插件
dayjs.extend(isoWeek);
// ################################################################################################

/**
 * MsConfigProvider 默认值
 */
export const defaultContextValue: MsConfigContextType = {
  store: LocalForage.createInstance({ name: DB_NAME }),
};

export const MsConfigContext = createContext<MsConfigContextType>(defaultContextValue);

/**
 * 修改默认值
 */
export const setConfig = (config: Omit<MsConfigProviderProps, 'children'>) => {
  forOwn(config, (value, key) => {
    // @ts-ignore
    defaultContextValue[key] = value;
  });
};

/**
 * 通过 hooks 获取配置
 */
export const useConfig = () => {
  return useContext(MsConfigContext);
};

const MsConfigProvider = (props: MsConfigProviderProps) => {
  const { storeNameSpace = 'ms-space', children, locale, ...restProps } = props;

  const store = useStore(storeNameSpace);

  // 切换微应用，销毁提示组件
  useUnmount(() => {
    notification.destroy();
    message.destroy();
  });

  return (
    <MsConfigContext.Provider value={{ ...restProps, store, storeNameSpace }}>
      <LocaleContext.Provider value={locale || defaultLocaleData}>
        <NiceModalProvider>{children}</NiceModalProvider>
      </LocaleContext.Provider>
    </MsConfigContext.Provider>
  );
};

export default MsConfigProvider;
