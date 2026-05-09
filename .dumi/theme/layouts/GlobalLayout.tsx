import { useEffect } from 'react';
import { useOutlet } from 'dumi';
import { App, ConfigProvider } from '../../../packages/custom/src/components';
import zh from '../../../packages/custom/src/components/locale/zh_CN';
import en from '../../../packages/custom/src/components/locale/en_US';
import { MsConfigProvider } from '../../../packages/core/src/components';
import en_US from '../../../packages/core/src/locale/en_US';
import zh_CN from '../../../packages/core/src/locale/zh_CN';
import dayjs from 'dayjs';
import { useSessionStorageState } from 'ahooks';
import BasicLayout from './BasicLayout';

function GlobalLayout() {
  const outlet = useOutlet();

  // 同步接受 ms-theme 中的主题变化
  const [switchValue] = useSessionStorageState<1 | 2>('LOCAL_SESSION', {
    defaultValue: 1,
    listenStorageChange: true,
  });
  const locale = switchValue === 1 ? 'zh' : 'en';

  useEffect(() => {
    if (locale === 'zh') {
      dayjs.locale('zh-cn');
    } else {
      dayjs.locale('en');
    }
  }, [locale]);

  return (
    <BasicLayout>
      <ConfigProvider locale={locale === 'zh' ? zh : en}>
        <App>
          <MsConfigProvider locale={locale === 'zh' ? zh_CN : en_US}>{outlet}</MsConfigProvider>
        </App>
      </ConfigProvider>
    </BasicLayout>
  );
}

export default GlobalLayout;
