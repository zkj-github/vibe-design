/**
 * title: 季度
 * description:
 */
import { MsField } from '@vibe-design/react-pro';

export default () => {
  return <MsField valueType="dateRange" fieldProps={{ picker: 'quarter' }} />;
};
