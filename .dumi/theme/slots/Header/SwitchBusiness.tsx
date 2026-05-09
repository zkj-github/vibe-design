import { createStyles } from 'antd-style';
import { HolderOutlined } from '@ant-design/icons';
import { Col, Popover, Row } from 'antd';

const cloudSvg = (
  <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M8 21c7.583 0 13-6.023 13-13.19h-5c0 4.593-3.363 8.188-8 8.188V21z"
      fill="#16D2AC"
    ></path>
    <path d="M3 3h5v13.005H3V3z" fill="#165DFF"></path>
    <path d="M16 3v5.002H3V3h13zM21 3v5.002h-5V3h5z" fill="#165DFF"></path>
  </svg>
);

const devopsSvg = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path
        d="M3 5.02429L20.0821 5.02429L20.0821 22.1064L3 22.1064L3 5.02429Z"
        fill="#165DFF"
      ></path>
      <path
        d="M13.5538 1L3.00065 4.95862L3.00065 20.593L13.5538 15.9027L13.5538 1Z"
        fill="#165DFF"
      ></path>
      <path d="M13.553 5.05249H3V22.1346L13.553 18.0822V5.05249Z" fill="#67DAC2"></path>
    </g>
    <defs>
      <clipPath id="clip0_2354_13930">
        <rect width="24" height="24" fill="white"></rect>
      </clipPath>
    </defs>
  </svg>
);

const atomsSvg = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21ZM12 16.2632C14.3545 16.2632 16.2632 14.3545 16.2632 12C16.2632 9.64552 14.3545 7.73684 12 7.73684C9.64552 7.73684 7.73684 9.64552 7.73684 12C7.73684 14.3545 9.64552 16.2632 12 16.2632Z"
      fill="#165DFF"
    ></path>{' '}
    <path
      d="M16.2633 7.73684H21.0001V12.0903C21.0001 12.0903 21.0001 12.0903 20.9871 12.4737C20.2498 12.4737 18.1887 12.4737 16.2377 12.4737C16.2611 12.237 16.2633 12.0642 16.2633 12.0642V7.73684Z"
      fill="#165DFF"
    ></path>{' '}
    <path
      d="M11.5263 3.01268C11.7332 3.00242 11.9276 3 11.9276 3H16.2632L16.2633 7.73684L11.9121 7.73684C11.9121 7.73684 11.7112 7.74131 11.5263 7.76245C11.5263 5.86414 11.5263 4.02419 11.5263 3.01268Z"
      fill="#165DFF"
    ></path>{' '}
    <rect x="15" y="3" width="6" height="6" fill="#16D2AC"></rect>{' '}
  </svg>
);

const useStyle = createStyles(({ css }) => {
  return {
    container: css`
      padding: 12px;
    `,

    icon: css`
      font-size: 24px;
      padding-left: 12px;
      height: 100%;
      width: 100%;
      display: inline-flex;
      align-items: center;

      &:hover {
        svg {
          background: rgb(247, 248, 250);
        }
      }
    `,

    panelItem: css`
      display: flex;
      align-items: center;
      padding: 10px 10px;
      border-radius: 4px;

      &:hover {
        background: rgb(242, 243, 245);

        > div {
          color: #1677ff;
        }
      }
    `,
    itemIcon: css`
      position: relative;
      width: 24px;
      height: 24px;
      margin-right: 16px;
    `,
    itemText: css`
      font-size: 16px;
      font-weight: 800;
      color: rgb(29, 33, 41);
      margin: 0;
      transition: all 0.2s ease-out;
    `,
  };
});
const SwitchBusiness = () => {
  const { styles } = useStyle();

  const content = (
    <div className={styles.container}>
      <Row>
        <Col span={12}>
          <div
            className={styles.panelItem}
            onClick={() => {
              window.open(`${window.location.origin}/clouds`);
            }}
          >
            <span className={styles.itemIcon}>{cloudSvg}</span>
            <div className={styles.itemText}>Ms Cloud</div>
          </div>
        </Col>
        <Col span={12}>
          <div
            className={styles.panelItem}
            onClick={() => {
              window.open(`${window.location.origin}/devops`);
            }}
          >
            <span className={styles.itemIcon}>{devopsSvg}</span>
            <div className={styles.itemText}>Ms Devops</div>
          </div>
        </Col>
        <Col span={12}>
          <div
            className={styles.panelItem}
            onClick={() => {
              window.open(`${window.location.origin}/atoms`);
            }}
          >
            <span className={styles.itemIcon}>{atomsSvg}</span>
            <div className={styles.itemText}>固定资产</div>
          </div>
        </Col>
      </Row>
    </div>
  );
  return (
    <Popover content={content} placement="bottomLeft" arrow={false}>
      <div className={styles.icon}>
        <HolderOutlined />
      </div>
    </Popover>
  );
};

export default SwitchBusiness;
