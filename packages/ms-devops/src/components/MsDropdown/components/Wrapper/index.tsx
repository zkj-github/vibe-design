import { InfoCircleOutlined } from '@ant-design/icons';
import type { PopconfirmProps } from 'antd';
import { Dropdown, Popconfirm } from 'antd';
import cls from 'classnames';
import type { MenuClickEventHandler } from 'rc-menu/lib/interface';
import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import type { MsDropDownButtonProps, MsDropDownCommonProps } from '../../types';
import type { MenuItemType } from 'antd/es/menu/interface';
import { replaceMessage, useLocale } from '@vibe-design/react-pro';
import { usePopconfirmStyles, useWrapperStyles } from './css';

const MsDropdownWrapper: React.FC<
  (MsDropDownCommonProps | MsDropDownButtonProps) & {
    _isButton?: boolean;
    renderChildren?: (v: { open: boolean }) => React.ReactNode;
  }
> = ({
  _isButton = false,
  children,
  className,
  menu,
  disabled,
  classNames,
  renderChildren,
  popconfirm,
  open,
  onOpenChange,
  ...props
}) => {
  const [innerOpen, setInnerOpen] = useState(open);
  const [popConfirmOpen, setPopConfirmOpen] = useState(false);
  const [menuClickInfo, setMenuClickInfo] = useState<
    Parameters<MenuClickEventHandler>[0] | undefined
  >();

  const { currentLocale, globalLocale } = useLocale('MsDropdown');

  const selectInfo = useMemo(() => {
    if (menuClickInfo?.key) {
      return menu?.items?.find((i) => i?.key === menuClickInfo?.key);
    }
  }, [menu?.items, menuClickInfo?.key]);

  const innerPopConfirmProps: PopconfirmProps = useMemo(() => {
    if (!popconfirm) {
      return { title: '' };
    }

    let title: ReactNode = selectInfo
      ? replaceMessage(currentLocale.confirmItem, {
          label: (selectInfo as MenuItemType)?.label as string,
        })
      : currentLocale.confirmThis;
    const defaultProps = {
      title,
      icon: <InfoCircleOutlined />,
      okText: globalLocale.ok,
      placement: 'bottom' as const,
      cancelText: globalLocale.cancel,
    };
    if (popconfirm === true) {
      return defaultProps;
    }
    if (typeof popconfirm?.title === 'function' && selectInfo) {
      title = popconfirm?.title(selectInfo as MenuItemType);
    }
    if (typeof popconfirm?.title === 'string') {
      title = popconfirm?.title;
    }
    return {
      ...defaultProps,
      ...popconfirm,
      title,
    };
  }, [popconfirm, selectInfo, currentLocale, globalLocale]);

  const renderDom = renderChildren
    ? renderChildren?.({ open: innerOpen || popConfirmOpen })
    : children;

  const handlePopConfirm = () => {
    setPopConfirmOpen(false);
    if (menuClickInfo) {
      menu?.onClick?.(menuClickInfo);
    }
  };

  const handlePopCancel = () => {
    setPopConfirmOpen(false);
  };

  const handleMenuClick: MenuClickEventHandler = (info) => {
    setInnerOpen(false);
    if (popconfirm) {
      setMenuClickInfo(info);
      setPopConfirmOpen(true);
    } else {
      menu?.onClick?.(info);
    }
  };

  // TODO: Dropdown的 Dropdown.Button使用方式有变化，需要改造下 @郑义
  // https://ant.design/components/dropdown-cn#dropdown
  const Wrapper = _isButton ? Dropdown.Button : Dropdown;
  const { styles: popconfirmStyles } = usePopconfirmStyles();
  const { styles: wrapperStyles } = useWrapperStyles();
  return (
    <Wrapper
      className={cls(className, 'ms-dropdown')}
      open={open ?? innerOpen}
      disabled={disabled}
      menu={{ ...menu, onClick: handleMenuClick }}
      onOpenChange={(open, info) => {
        if (popConfirmOpen) return;
        setInnerOpen(open);
        onOpenChange?.(open, info);
      }}
      {...props}
      classNames={{ ...wrapperStyles, ...classNames }}
    >
      {popconfirm ? (
        <Popconfirm
          onConfirm={handlePopConfirm}
          onCancel={handlePopCancel}
          open={popConfirmOpen}
          {...innerPopConfirmProps}
          classNames={{ ...popconfirmStyles, ...innerPopConfirmProps.classNames }}
        >
          {renderDom}
        </Popconfirm>
      ) : (
        renderDom
      )}
    </Wrapper>
  );
};

export default MsDropdownWrapper;
