import type { MentionProps, GetRef } from 'antd';
import { Mentions as AntdMentions } from 'antd';
import { useStyles } from './style';
import { forwardRef } from 'react';

const Mentions = forwardRef<GetRef<typeof AntdMentions>, MentionProps>((props, ref) => {
  const { classNames, ...restProps } = props;
  const { styles } = useStyles();

  return (
    <AntdMentions
      ref={ref}
      variant="filled"
      classNames={{
        ...(styles as MentionProps['classNames']),
        ...classNames,
      }}
      {...restProps}
    />
  );
});

export default Mentions;
