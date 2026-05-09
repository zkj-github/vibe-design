/**
 * title: 数字拨轮
 * description:
 */
import { MsField } from '@vibe-design/react-pro';

export default () => {
  return (
    <MsField
      valueType="number"
      fieldProps={{
        mode: 'spinner',
      }}
    />
  );
};
