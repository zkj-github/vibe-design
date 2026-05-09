import type { InputRef, PopoverProps } from '@vibe-design/react';
import { Input, Popover } from '@vibe-design/react';
import React, { useRef, useState } from 'react';
import './index.less';
import type { InputProps, TextAreaProps, TextAreaRef } from '@vibe-design/react/lib/esm/components/input';

type TableEditTextAreaProps = TextAreaProps;

const TableEditTextArea = React.forwardRef<TextAreaRef, TableEditTextAreaProps>((props, ref) => {
  const { value, onChange, placeholder, disabled } = props;

  const inputRef = useRef<InputRef>(null);
  const textAreaRef = useRef<TextAreaRef>(null);

  const [openClick, setOpenClick] = useState(false);

  const handleOnClickChange: PopoverProps['onOpenChange'] = (open) => {
    setOpenClick(open);
    setTimeout(() => textAreaRef.current?.focus({ cursor: 'end' }), 200);
  };

  const PopoverClickContent = (
    <Input.TextArea
      className="row-edit-text-area"
      showCount={true}
      style={{ resize: 'none' }}
      allowClear
      {...props}
      ref={textAreaRef}
    />
  );

  return (
    <Popover
      open={openClick}
      onOpenChange={handleOnClickChange}
      content={PopoverClickContent}
      align={{ points: ['ll', 'll'] }}
      trigger="click"
      mouseLeaveDelay={0}
      showArrow={false}
      styles={{ root: { padding: 0 } }}
      classNames={{ root: 'row-edit-text-area-input' }}
      zIndex={1031}
    >
      <Input
        className="row-edit-text-area-input"
        ref={inputRef}
        value={value}
        onChange={onChange as InputProps['onChange']}
        placeholder={placeholder}
        disabled={disabled}
        readOnly
        style={{ visibility: openClick ? 'hidden' : 'visible' }}
      />
    </Popover>
  );
});

export default TableEditTextArea;
