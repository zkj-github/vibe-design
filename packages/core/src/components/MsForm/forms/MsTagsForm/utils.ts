import type { MsFormColumns, MsTableColumnType } from '@vibe-design/react-pro';
import { flatColumnsDeep } from '@vibe-design/react-pro/utils';
import type { FormInstance } from '@vibe-design/react';
import type { NamePath } from '@vibe-design/react/lib/esm/components/form';

export function findDependenciesList(namePath: NamePath, columns: MsFormColumns) {
  const temp: NamePath[] = [namePath];
  const result: NamePath[] = [namePath];

  const flatColumns = flatColumnsDeep(columns) as MsTableColumnType[];

  while (temp.length) {
    const np = temp.shift();
    const dependColumn = flatColumns.find((column) => column.dependencies?.includes(np));
    if (dependColumn) {
      temp.push(dependColumn.dataIndex);
      result.push(dependColumn.dataIndex);
    }
  }

  return result;
}

export function clearValues(
  namePath: NamePath,
  columns: MsFormColumns,
  form: FormInstance,
  changeConditionsNotSubmitted: boolean = true, // 变更条件不触发请求
) {
  const namePathList = findDependenciesList(namePath, columns);
  namePathList.forEach((np) => {
    form.setFieldValue(np, undefined);
  });

  if (changeConditionsNotSubmitted) form.submit();
}
