import { useEffect, useRef } from 'react';
import { VerticalAlignTopOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { createStyles } from 'antd-style';

const useStyle = createStyles(({ css }) => {
  return {
    backTop: css`
      width: 40px;
      height: 40px;
      z-index: 10000;
      position: fixed;
      cursor: pointer;
      border-radius: 50%;
      right: 24px;
      bottom: 48px;
      background: #fff;
      transition: background-color 0.2;
      border: none;
      color: #000;
      box-shadow: 0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12),
        0 9px 28px 8px rgba(0, 0, 0, 0.05);
      &:hover,
      &:active,
      &:focus {
        color: #000;
      }

      &:active,
      &:focus {
        background-color: #fff;
      }

      &:hover {
        background-color: rgba(0, 0, 0, 0.06);
      }
    `,
  };
});

const BackTop = () => {
  const ref = useRef<HTMLButtonElement>(null);

  const { styles } = useStyle();

  useEffect(() => {
    function handleScroll() {
      // 当滚动距离 > 视口高度时显示按钮
      const shouldShow = window.scrollY > window.innerHeight;
      if (ref.current) {
        ref.current.style.display = shouldShow ? 'block' : 'none';
      }
    }

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <Button
      ref={ref}
      className={styles.backTop}
      size="large"
      icon={<VerticalAlignTopOutlined />}
      shape="circle"
      style={{ display: 'none' }}
      onClick={() => {
        document.getElementById('root')?.scrollIntoView({
          behavior: 'smooth', // 平滑滚动
          block: 'start', // 对齐到视口顶部
        });
      }}
    />
  );
};

export default BackTop;
