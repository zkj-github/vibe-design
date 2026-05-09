import { DownOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Button, Dropdown } from 'antd';
import React from 'react';
import useLocaleValue from '../../hooks/useLocaleValue';
import type { IMoreLink } from '../../types';

// import { FormattedMessage } from 'dumi';
export const getMoreLinksGroup = (moreLinks: IMoreLink[]): MenuProps['items'] => {
  return (moreLinks ?? []).map((item, index) => ({
    label: (
      <a href={item.link} target="_blank" rel="noopener noreferrer">
        {item.text}
      </a>
    ),
    key: index,
  }));
};

const More: React.FC = () => {
  const moreLinks = useLocaleValue('moreLinks') || [];
  return Array.isArray(moreLinks) && moreLinks.length > 0 ? (
    <Dropdown
      menu={{ items: getMoreLinksGroup(moreLinks) }}
      placement="bottomRight"
      trigger={['hover']}
    >
      <Button size="small">
        <span>更多</span>
        <DownOutlined />
      </Button>
    </Dropdown>
  ) : null;
};

export default More;
