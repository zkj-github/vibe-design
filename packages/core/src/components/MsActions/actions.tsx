import { Divider, Space } from '@vibe-design/react';
import { useMemo } from 'react';
import type { MsActionsProps, MsActionsRenderItem, MsActionsRenderItems } from './types';
import MsActionsDropdown from './Components/MsActionsDropdown';
import { itemsToRenderItems } from './utils';

import './index.less';
import { useLocale } from '@vibe-design/react-pro/locale';

const MsActions = (props: MsActionsProps) => {
  const { globalLocale } = useLocale('MsActions');
  const {
    limit,
    size,
    items,
    actionsType = 'link',
    moreType = 'text',
    moreText = globalLocale.more,
    moreRender,
    moreDropDownProps,
    expendMoreWhenSingle,
  } = props;

  /** 展开在外面item的数量，兼容以前 api lint */
  const limitNumber = limit ?? 2;

  /** 按钮之间的间隔大小 */
  const spaceSize = size ?? actionsType === 'link' ? 0 : 10;

  /** 间隔样式 */
  const separator = actionsType == 'link' && <Divider orientation="vertical" />;

  const renderItems: MsActionsRenderItems = useMemo(
    () => (Array.isArray(items) ? itemsToRenderItems(props) : []),
    [items, props],
  );

  const { expendRenderItems, collapsedRenderItems } = useMemo(() => {
    let expendRenderItems: MsActionsRenderItems = [];
    let collapsedRenderItems: MsActionsRenderItems = [];

    if (limitNumber < 0) {
      expendRenderItems = renderItems;
    } else {
      expendRenderItems = renderItems.slice(0, limitNumber);
      collapsedRenderItems = renderItems.slice(limitNumber);
      // 当更多只有1个时，直接展示出来，不用收纳到更多中，因为更多本身还要占用一个位置
      if (expendMoreWhenSingle && collapsedRenderItems.length === 1) {
        expendRenderItems = [...expendRenderItems, ...collapsedRenderItems];
        collapsedRenderItems = [];
      }
    }

    return {
      /** 折叠项 */
      expendRenderItems,
      /** 展开项 */
      collapsedRenderItems,
    };
  }, [limitNumber, renderItems, expendMoreWhenSingle]);

  // 渲染在外面的
  const expendItemRender = (item: MsActionsRenderItem, index: number) => {
    const content = 'label' in item ? item.label : item;
    // 如果是button类型，并且moreType是ellipsis，并且还有更多项，并且当前是最后一个，则去掉按钮右边圆角样式
    if (
      actionsType === 'button' &&
      moreType === 'ellipsis' &&
      collapsedRenderItems.length > 0 &&
      index === expendRenderItems.length - 1
    ) {
      return <span className="ms-action-expend-last">{content}</span>;
    }
    return content;
  };

  return (
    <Space className="ms-actions" size={spaceSize} separator={separator}>
      {/* 展开在外面的 */}
      {expendRenderItems.map(expendItemRender)}
      {/* 更多下拉菜单 */}
      {collapsedRenderItems.length > 0 ? (
        <MsActionsDropdown
          items={collapsedRenderItems}
          actionsType={actionsType}
          size={spaceSize}
          moreType={moreType}
          moreText={moreText}
          moreRender={moreRender}
          moreDropDownProps={moreDropDownProps}
        />
      ) : null}
    </Space>
  );
};

export default MsActions;
