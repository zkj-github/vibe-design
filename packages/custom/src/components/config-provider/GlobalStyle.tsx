import { createGlobalStyle, css } from 'antd-style';
import { blue } from '../design';
const Styles = () => {
  const Global = createGlobalStyle((props) => {
    const { theme } = props;
    const { prefixCls } = theme;
    return css`
      // 半选 checkbox 蓝色背景
      [class*='checkbox-indeterminate'] [class*='checkbox-inner'] {
        background-color: var(--${prefixCls}-color-primary);
      }

      // 半选 checkbox 选条样式
      [class*='checkbox-indeterminate'] [class*='checkbox-inner']:after {
        top: 50%;
        inset-inline-start: 50%;
        width: 8px;
        height: 2px;
        background: #fff;
        transform: translate(-50%, -50%) scale(1);
        border: 0;
        opacity: 1;
        content: '';
      }
      // 半选 checkbox 禁用样式
      [class*='checkbox-indeterminate'][class*='checkbox-disabled'] [class*='checkbox-inner'] {
        border: none;
        background: ${blue.palette[3]};
      }
    `;
  });

  return <Global />;
};
export default Styles;
