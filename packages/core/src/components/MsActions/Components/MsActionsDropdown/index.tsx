import MsActionButton from '../MsActionButton';
import { MsArrowDownSmOutlined, MsMoreHorizontalOutlined } from '@vibe-design/icons';
import type { MsActionsDropdownProps } from './types';
import { renderItemsToMenuItems } from '../../utils';
import { useMemo } from 'react';
import { isNil } from 'lodash-es';
import { MsActionsContext } from '../../contexts/action';
import { Dropdown } from '@vibe-design/react';

function MsActionsDropdown(props: MsActionsDropdownProps) {
  const {
    actionsType,
    moreType,
    moreText,
    moreRender,
    items = [],
    size = 0,
    moreDropDownProps,
  } = props;

  /** 下拉菜单的 items */
  const menuItems = useMemo(() => (isNil(items) ? [] : renderItemsToMenuItems(items)), [items]);

  // actionsType=button，moreType=ellipsis，按钮样式省略类型，更多和最后一个按钮需要靠近
  if (moreType == 'ellipsis' && actionsType === 'button') {
    return (
      <Dropdown
        menu={{ rootClassName: 'ms-actions-dropdown-menu', items: menuItems }}
        placement="bottomRight"
      >
        <MsActionButton
          actionsType={actionsType}
          className="ms-action-button-ellipsis"
          style={{ marginLeft: -(Math.abs(size) + 1) }}
        >
          <MsMoreHorizontalOutlined style={{ marginLeft: 0 }} />
        </MsActionButton>
      </Dropdown>
    );
  }

  function triggerRender() {
    if (moreRender) return moreRender;

    if (moreType == 'ellipsis') {
      return <MsMoreHorizontalOutlined style={{ marginLeft: 0 }} />;
    }

    return (
      <>
        <span>{moreText}</span>
        <MsArrowDownSmOutlined />
      </>
    );
  }

  return (
    <MsActionsContext.Provider value={{ inMenu: true }}>
      <Dropdown
        placement="bottom"
        {...moreDropDownProps}
        classNames={{
          root: 'ms-actions-dropdown-overlay',
        }}
        menu={{ rootClassName: 'ms-actions-menu-root', items: menuItems }}
      >
        <MsActionButton actionsType={actionsType}>{triggerRender()}</MsActionButton>
      </Dropdown>
    </MsActionsContext.Provider>
  );
}

export default MsActionsDropdown;
