import type { LocaleType } from '@vibe-design/react-pro/locale';
import type { ReactNode } from 'react';

export type MsConfigContextType = {
  /**
   * 额外的icon资源
   */
  iconScriptUrl?: string | string[];

  /**
   * @private localforage 实例，localforage 组件内部 api
   */
  store: LocalForage;

  /**
   * 持久化命名空间
   */
  storeNameSpace?: string;

  children?: React.ReactNode;

  /** 国际化配置 */
  locale?: LocaleType;
};

export type MsConfigProviderProps = Omit<MsConfigContextType, 'store'> & { children?: ReactNode };
