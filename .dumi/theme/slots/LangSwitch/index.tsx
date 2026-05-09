// 多语言切换
// 用不上，换成组件多语言切换
import { useCallback, type FC } from 'react';
import useAdditionalThemeConfig from '../../hooks/useAdditionalThemeConfig';
import SwitchBtn from '../Header/SwitchBtn';
import { useSessionStorageState } from 'ahooks';

const LangSwitch: FC = () => {
  const { localesEnhance } = useAdditionalThemeConfig();
  // const { locale } = useIntl();
  // const [searchParams] = useSearchParams();
  // const current = useLocale();
  // const { pathname } = useLocation();

  // const handleLangChange = useCallback(
  //   (lang: string) => {
  //     let path = getTargetLocalePath({
  //       pathname,
  //       current,
  //       // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  //       target: locales.find(({ id }) => id === lang)!
  //     });

  //     // 多多语言首页做特殊处理 eg. /index-en
  //     if (path.startsWith('/-')) {
  //       path = `/index${path.substring(1)}`;
  //     } else if (path.endsWith('/index')) {
  //       path = path.replace('/index', '/');
  //     }
  //     history.push({
  //       pathname: path,
  //       search: searchParams.toString()
  //     });
  //   },
  //   [pathname, current, locales, searchParams]
  // );
  // const switchValue = locales[0].id === locale ? 1 : 2;

  const [switchValue, setSwitchValue] = useSessionStorageState<1 | 2>('LOCAL_SESSION', {
    defaultValue: 1,
  });
  const onLangChange = useCallback(() => {
    setSwitchValue((val) => (val === 1 ? 2 : 1));
  }, []);

  let LangSwitchJSX;
  // do not render in single language
  if (Array.isArray(localesEnhance) && localesEnhance.length > 1) {
    // 按 locales 顺序展示
    LangSwitchJSX = (
      <SwitchBtn
        key="lang"
        onClick={onLangChange}
        value={switchValue}
        label1={localesEnhance[0].switchPrefix}
        label2={localesEnhance[1].switchPrefix}
        tooltip1={`中文 / EN`}
        tooltip2={`EN / 中文`}
      />
    );
  }
  return LangSwitchJSX;
};

export default LangSwitch;
