import { createStyles, css } from 'antd-style';
import type { FC, PropsWithChildren } from 'react';
import CommonHelmet from '../../common/CommonHelmet';
import Content from '../../slots/Content';
import Sidebar from '../../slots/Sidebar';

const useStyle = createStyles({
  mainWrap: css`
    display: flex;
    flex: 1;
    margin-top: 40px;
  `,
});

const SidebarLayout: FC<PropsWithChildren<unknown>> = ({ children }) => {
  const { styles } = useStyle();
  return (
    <main className={styles.mainWrap}>
      <CommonHelmet />
      <Sidebar />
      <Content>{children}</Content>
    </main>
  );
};

export default SidebarLayout;
