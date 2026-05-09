import { InputNumber } from '@vibe-design/react';
import { forwardRef } from 'react';
import useModeRender from '../../hooks/useModeRender';
import enhanceField from '../enhanceField';
import type { MsInputNumberProps, MsInputNumberRef } from './type';
import { omit } from 'lodash-es';
// 显式指定泛型参数
const MsInputNumber = forwardRef<MsInputNumberRef, MsInputNumberProps>((props, ref) => {
  const { fieldProps } = props;

  const editDom = (
    <InputNumber
      ref={ref}
      {...omit(fieldProps, 'onSearch')}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          // @ts-ignore
          fieldProps?.onSearch?.(event.target.value);
        }
      }}
    />
  );

  const readDom = fieldProps?.value;

  return useModeRender(props, editDom, readDom);
});

export default enhanceField(MsInputNumber);
