import { Col, Flex } from '@vibe-design/react';
import { TABLE_SPACE } from '../../../constants';
import type { ReactNode } from 'react';
import { isUndefined } from 'lodash-es';

type InquiryLayoutProps = {
  barRender?: ReactNode;
  filterRender?: ReactNode;
  creatorRender?: ReactNode;
  menuRender?: ReactNode;
  menuPosition?: 'top' | 'filter';
  toolRender?: ReactNode;
  formRender?: ReactNode;
  tagsRender?: ReactNode;
  /** 整行方向反转 */
  rowReverse?: boolean;
};

/**
 * 表格筛选区域的布局
 */
function InquiryLayout(props: InquiryLayoutProps) {
  const {
    barRender,
    filterRender,
    menuRender,
    creatorRender,
    formRender,
    tagsRender,
    toolRender,
    menuPosition = 'top',
    rowReverse,
  } = props;

  const filterFormRender = isUndefined(filterRender) ? formRender : filterRender;

  if (barRender) return barRender;

  // ================ 菜单在顶部 =======================
  if (menuPosition === 'top') {
    return (
      <>
        {menuRender && <div style={{ paddingBottom: TABLE_SPACE }}>{menuRender}</div>}
        <div className="ms-table-filter">
          <Flex
            wrap="nowrap"
            gap="large"
            justify="space-between"
            style={{
              paddingBottom: TABLE_SPACE,
              flexDirection: rowReverse ? 'row-reverse' : undefined,
            }}
          >
            <Flex wrap="wrap">
              <Flex gap="small" align="start" wrap="nowrap">
                {/* 创建按钮 */}
                {creatorRender && <Col>{creatorRender}</Col>}
                {/* 筛选器 */}
                {filterFormRender && <Col>{filterFormRender}</Col>}
              </Flex>
              {/* 筛选标签 */}
              {tagsRender}
            </Flex>
            {/* 工具 */}
            {toolRender && toolRender}
          </Flex>
        </div>
      </>
    );
  }

  // ================ 菜单在筛选器中 =======================
  return (
    <div className="ms-table-filter">
      <Flex
        wrap="nowrap"
        gap="large"
        justify="space-between"
        align="flex-start"
        style={{
          paddingBottom: TABLE_SPACE - 8,
          flexDirection: rowReverse ? 'row-reverse' : undefined,
        }}
      >
        <Flex wrap="wrap">
          <Flex gap="small" align="start" wrap="nowrap" style={{ marginRight: 8, marginBottom: 8 }}>
            {/* 菜单 */}
            {menuRender && menuRender}
            {/* 创建按钮 */}
            {creatorRender && creatorRender}
            {/* 筛选器 */}
            {filterFormRender && filterFormRender}
          </Flex>
          {/* 筛选标签 */}
          {tagsRender}
        </Flex>
        {/* 工具 */}
        {toolRender && toolRender}
      </Flex>
    </div>
  );
}

export default InquiryLayout;
