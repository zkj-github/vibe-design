import type { MsFormColumns, MsTableProps } from '@vibe-design/react-pro';
import MsInquiryTagsForm from '@vibe-design/react-pro/components/MsForm/forms/MsTagsForm/MsInquiryTagsForm';
import type { MsQueryFormProps } from '@vibe-design/react-pro/components/MsForm/forms/MsQueryForm/types';
import { useMount } from 'ahooks';
import { Form } from '@vibe-design/react';
import { useMemo } from 'react';
import type { MsTableFormExtraProps } from '../../types';
import { resolveFilterColumns } from '../../utils';

type MsTableQueryFilterTagsFormProps<P, R, D> = Omit<MsQueryFormProps<P, R, D>, 'columns'> & {
  columns?: MsTableProps<P, R, D>['columns'];
  extraProps?: MsTableFormExtraProps<P, R, D>;
};

function MsTableInquiryTagsForm<P, R, D>(props: MsTableQueryFilterTagsFormProps<P, R, D>) {
  const { form: formInstance, columns = [], extraProps = {}, ...formProps } = props;
  const { searchConfig, mountInitialValues, query } = extraProps;

  const [form] = Form.useForm(formInstance);

  const { searchColumns, onlyFilterFormColumns } = resolveFilterColumns(columns);

  const { filterColumns } = useMemo(() => {
    // 更多筛选项
    const _filterColumns = searchColumns.filter(
      (column) => !column.showInQuery,
    ) as MsFormColumns<D>;
    return { filterColumns: _filterColumns };
  }, [searchColumns]);

  useMount(() => {
    if (mountInitialValues) {
      form.setFieldsValue(mountInitialValues);
    }
  });

  return (
    <MsInquiryTagsForm
      {...formProps}
      form={form}
      initialValues={undefined}
      component={false}
      columns={[...filterColumns, ...onlyFilterFormColumns]}
      successNotify={false}
      // 关闭表单缓存，使用table的缓存
      disabledFieldCache
      searchConfig={searchConfig}
      query={query}
    />
  );
}

export default MsTableInquiryTagsForm;
