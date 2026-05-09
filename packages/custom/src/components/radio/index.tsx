import InternalRadio from './radio';
import InternalGroup from './group';
import InternalButton from './radioButton';
export type { RadioChangeEvent, RadioGroupProps, RadioProps } from 'antd';

type CompoundedComponent = typeof InternalRadio & {
  Group: typeof InternalGroup;
  Button: typeof InternalButton;
  /** @internal */
  __ANT_RADIO: boolean;
};

const Radio = InternalRadio as CompoundedComponent;

Radio.Group = InternalGroup;
Radio.Button = InternalButton;
Radio.__ANT_RADIO = true;

export default Radio;
