import SelectRef from './select';
import { Select as AntdSelect } from 'antd';

const Select = SelectRef as typeof SelectRef & {
  Option: typeof AntdSelect.Option;
  OptGroup: typeof AntdSelect.OptGroup;
  SECRET_COMBOBOX_MODE_DO_NOT_USE: typeof AntdSelect.SECRET_COMBOBOX_MODE_DO_NOT_USE;
};

Select.Option = AntdSelect.Option;
Select.OptGroup = AntdSelect.OptGroup;
Select.SECRET_COMBOBOX_MODE_DO_NOT_USE = AntdSelect.SECRET_COMBOBOX_MODE_DO_NOT_USE;

export type { RefSelectProps } from 'antd';
export type { SelectProps } from './types';
export type { DefaultOptionType } from 'antd/es/select';

export default Select;
