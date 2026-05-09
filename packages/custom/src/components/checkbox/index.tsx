import type { Checkbox as ACheckbox } from 'antd';
import CheckboxGroup from './group';
import InternalCheckbox from './checkbox';
export type { CheckboxChangeEvent, CheckboxOptionType, CheckboxProps, CheckboxRef } from 'antd';
export type { CheckboxGroupProps } from 'antd/es/checkbox';

type CompoundedComponent = typeof InternalCheckbox & {
  Group: typeof ACheckbox.Group;
};

const Checkbox = InternalCheckbox as CompoundedComponent;
Checkbox.Group = CheckboxGroup;

export default Checkbox;
