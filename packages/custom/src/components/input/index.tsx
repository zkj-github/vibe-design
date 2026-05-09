import InputRef from './input';
import Password from './password';
import Search from './search';
import TextArea from './textArea';
import type { Input as AInput } from 'antd';
import Group from 'antd/es/input/Group';
import OTP from 'antd/es/input/OTP';

type CompoundedComponent = typeof AInput & {
  /** @deprecated Please use `Space.Compact` */
  Group: typeof Group;
  Search: typeof Search;
  TextArea: typeof TextArea;
  Password: typeof Password;
  OTP: typeof OTP;
};

const Input = InputRef as CompoundedComponent;

Input.Search = Search;
Input.TextArea = TextArea;
Input.Password = Password;
Input.Group = Group;
Input.OTP = OTP;

export default Input;
export type { SearchProps, PasswordProps, TextAreaProps } from 'antd/es/input';
export type { InputFocusOptions } from 'antd/es/input/Input';
export type { TextAreaRef } from 'antd/es/input/TextArea';

export type { OTPProps } from 'antd/es/input/OTP';
export type { InputProps, InputRef } from 'antd';
