import type { MsFormColumns, MsFormColumnType } from '@vibe-design/react-pro';
import MsQueryForm from '@vibe-design/react-pro/components/MsForm/forms/MsQueryForm';
import useFilterNumber from '@vibe-design/react-pro/components/MsTable/hooks/useFilterNumber';
import { needSubmitForm } from '@vibe-design/react-pro/components/MsTable/utils';
import { useMount } from 'ahooks';
import { Form } from '@vibe-design/react';
import { isFunction } from 'lodash-es';
import { useMemo, useRef } from 'react';
import { EditingActionController } from '../../../MsTableEditable';
import { resolveFilterColumns } from '../../utils';
import PopoverForm from '../MsTableFilterForm/PopoverForm';
import type { PopoverFormActionType } from '../MsTableFilterForm/PopoverForm/types';
import type { MsTableInquiryFormProps } from './types';

function MsTableInquiryForm<P, R, D>(props: MsTableInquiryFormProps<P, R, D>) {
  const { columns = [], form: formInstance, extraProps = {}, initialValues, ...formProps } = props;
  const { searchConfig, mountInitialValues, query } = extraProps;

  const [form] = Form.useForm(formInstance);

  const actionRef = useRef<PopoverFormActionType>(null);
  // 容器
  const containerRef = useRef<HTMLDivElement>(null);

  /** 动态化过滤，如果是静态过滤则 column.hideInForm 功能失效，如果不考虑 column.hideInForm 则query区域展示的个数是错误的 */
  const hiddenColumns = columns.filter(
    (column) => !(isFunction(column.hideInForm) ? column.hideInForm?.(form) : column.hideInForm),
  );
  const { searchColumns, hiddenFormColumns } = resolveFilterColumns(hiddenColumns);

  const { queryColumns, submitColumns, filterColumns } = useMemo(() => {
    // 外放筛选项，包含需要合并的以及单独展示的
    const _queryColumns = searchColumns.filter((column) => column.showInQuery);
    // 更多筛选项
    const _filterColumns = searchColumns.filter((column) => !column.showInQuery);
    // 外放的 query 且不在 mergeInputColumns 的筛选项需要值change触发submit
    const _submitColumns = _queryColumns.filter(
      (column) => column.showInQuery && !column.mergeInputIncludeQuery,
    );
    return {
      queryColumns: _queryColumns as MsFormColumnType[],
      submitColumns: _submitColumns as MsFormColumns<D>,
      filterColumns: _filterColumns as MsFormColumns<D>,
    };
  }, [searchColumns]);

  const filterNum = useFilterNumber(filterColumns, query);

  /**
   * 针对 MsQueryForm 中的 选择 类组件值改变就触发表单提交
   * 注意大坑：antd中一个form绑定多个Form，只有最有一个Form才能触发onValuesChange
   */
  const handleValuesChange = (changedValues: any, values: any) => {
    if (needSubmitForm(submitColumns, changedValues, values)) {
      // 解决 formItemProps.rules 异常
      setTimeout(() => form.submit(), 0);
    }
  };

  useMount(() => {
    if (mountInitialValues) {
      form.setFieldsValue(mountInitialValues);
    }
  });

  // 是否隐藏高级（popover）筛选器
  const isHiddenPopoverFilter = filterColumns.length === 0;

  const PopoverFormNode = (
    <PopoverForm
      key="filter"
      {...formProps}
      layout="vertical"
      labelCol={{
        style: {
          color: '#000',
          fontSize: 12,
          fontWeight: 600,
        },
      }}
      initialValues={initialValues}
      form={form}
      columns={filterColumns}
      filterNum={filterNum}
      searchConfig={searchConfig}
      actionRef={actionRef}
      getPopupContainer={(triggerNode) => containerRef.current ?? triggerNode}
      // 关闭表单缓存，使用table的缓存
      disabledFieldCache
      onValuesChange={handleValuesChange}
    />
  );

  return (
    <EditingActionController>
      <div ref={containerRef} className="ms-table-query-filter">
        <MsQueryForm
          {...formProps}
          form={form}
          columns={queryColumns}
          hiddenColumns={hiddenFormColumns}
          successNotify={false}
          // filter关闭query校验，由 filter 内表单校验
          isValidateForm={false}
          defaultMergeInput={false}
          onValuesChange={handleValuesChange}
          // 关闭表单缓存，使用table的缓存
          disabledFieldCache
          searchConfig={searchConfig}
          mountInitialValues={mountInitialValues}
          onSearch={() => form.submit()}
          extraNodeList={[PopoverFormNode, searchConfig?.extraRender]}
          extraNodeHiddenList={[isHiddenPopoverFilter]}
        />
      </div>
    </EditingActionController>
  );
}

export default MsTableInquiryForm;
