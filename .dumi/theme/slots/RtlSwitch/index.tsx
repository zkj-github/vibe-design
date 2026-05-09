import { useContext, type FC } from 'react';
import { createStyles, css } from 'antd-style';
import type { SiteContextProps } from '../SiteContext';
import SiteContext from '../SiteContext';
import useAdditionalThemeConfig from '../../hooks/useAdditionalThemeConfig';
import SwitchBtn from '../Header/SwitchBtn';
import LTRIcon from '../../icons/LTRIcon';
import RTLIcon from '../../icons/RTLIcon';

const useStyle = createStyles({
  dataDirectionIcon: css`
    width: 20px;
  `,
});

const RtlSwitch: FC = () => {
  const { direction, updateSiteConfig } = useContext<SiteContextProps>(SiteContext);
  const { styles } = useStyle();
  const { rtl = true } = useAdditionalThemeConfig();

  if (!rtl) return null;

  const onDirectionChange = () => {
    updateSiteConfig({ direction: direction !== 'rtl' ? 'rtl' : 'ltr' });
  };
  return (
    <SwitchBtn
      onClick={onDirectionChange}
      value={direction === 'rtl' ? 2 : 1}
      label1={<LTRIcon className={styles.dataDirectionIcon} />}
      tooltip1="LTR"
      label2={<RTLIcon className={styles.dataDirectionIcon} />}
      tooltip2="RTL"
      pure
    />
  );
};

export default RtlSwitch;
