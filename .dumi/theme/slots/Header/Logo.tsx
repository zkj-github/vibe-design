/* eslint-disable react/jsx-closing-tag-location */
import { createStyles } from 'antd-style';
import { Link, useLocale, useLocation, useSiteData } from 'dumi';
import { Fragment, useMemo } from 'react';
import { headerHeight } from '../../hooks/useSiteToken';

const useStyle = createStyles(({ css, token, prefixCls: antCls }) => {
  const { colorTextHeading, fontFamily } = token;

  return {
    logo: css`
      height: ${headerHeight}px;
      line-height: ${headerHeight}px;
      overflow: hidden;
      color: ${colorTextHeading};
      font-weight: bold;
      font-size: 18px;
      font-family: ${fontFamily}, sans-serif;
      letter-spacing: -0.18px;
      white-space: nowrap;
      text-decoration: none;
      display: inline-flex;
      align-items: center;

      &:hover {
        color: ${colorTextHeading};
      }

      .${antCls}-row-rtl & {
        float: right;
        padding-right: 40px;
        padding-left: 0;
      }

      img {
        height: 32px;
        margin-inline-end: 12px;
        vertical-align: middle;

        .${antCls}-row-rtl & {
          margin-right: 0;
          margin-left: 16px;
        }
      }

      @media only screen and (max-width: 768px) {
        padding-right: 0;
        padding-left: 0;
      }
    `,
  };
});

const Logo = () => {
  const { styles } = useStyle();
  const { themeConfig } = useSiteData();
  const { search } = useLocation();
  const locale = useLocale();
  const logImgUrl =
    themeConfig.logo || 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg';
  const content = useMemo(
    () => (
      <Fragment>
        {/* {themeConfig.logo !== false && <img alt="logo" src={logImgUrl} />} */}
        <span style={{ lineHeight: '32px' }}>{themeConfig.title}</span>
      </Fragment>
    ),
    [logImgUrl, themeConfig.name, themeConfig.logo],
  );

  const suffix = 'suffix' in locale ? locale.suffix : '';
  const homePath = `/${suffix ? `index${suffix}` : ''}`;

  return (
    <h1>
      {themeConfig.homeLink && themeConfig.homeLink.startsWith('http') ? (
        <a href={themeConfig.homeLink} className={styles.logo}>
          {content}
        </a>
      ) : (
        <Link to={themeConfig.homeLink || `${homePath}${search}`} className={styles.logo}>
          {content}
        </Link>
      )}
    </h1>
  );
};

export default Logo;
