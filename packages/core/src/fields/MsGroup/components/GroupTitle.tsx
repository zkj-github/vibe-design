import { QuestionCircleOutlined } from '@ant-design/icons';
import { MsTitle } from '@vibe-design/react-pro';
import type { MsTitleProps } from '@vibe-design/react-pro/components/MsTitle/types';
import { Popover } from '@vibe-design/react';
import { isNil } from 'lodash-es';
import type { ReactNode } from 'react';

type GroupTitleProps = MsTitleProps & {
  tooltip?: ReactNode;
};

function GroupTitle(props: GroupTitleProps) {
  const { title, tooltip, titleType = 'gradient', extra, ...restProps } = props;

  if (isNil(title)) return;

  return (
    <MsTitle
      {...restProps}
      title={title}
      titleType={titleType}
      titleSuffix={
        tooltip && (
          <Popover content={tooltip} placement="right">
            <QuestionCircleOutlined style={{ marginLeft: 8, cursor: 'pointer' }} />
          </Popover>
        )
      }
      extra={extra}
    />
  );
}

export default GroupTitle;
