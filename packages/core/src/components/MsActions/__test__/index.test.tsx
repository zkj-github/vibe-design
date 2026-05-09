import { MsActions } from '@vibe-design/react-pro';
import { asyncRenderPreset } from '@vibe-design/react-pro/tests/utils';
import { screen } from '@testing-library/react';
import type { MsActionsProps } from '../types';
import { itemsToRenderItems } from '../utils';

const setup = async (props?: MsActionsProps) => {
  await asyncRenderPreset(
    <MsActions
      items={[
        { label: '按钮1' },
        { label: '按钮2' },
        { label: '按钮3' },
        { label: '按钮4' },
        { label: '按钮5' },
      ]}
      {...props}
    />,
  );
};

describe('MsActions 组件', () => {
  test('limit 为 0 展示全部', async () => {
    await setup({ limit: 0 });
    // 当limit为0时，所有按钮都应该被折叠到"更多"菜单中，所以按钮1和按钮5都应该不存在
    expect(screen.queryByText('按钮1')).not.toBeInTheDocument();
    expect(screen.queryByText('按钮5')).not.toBeInTheDocument();
    // 检查是否显示"更多"下拉菜单
    expect(screen.getByText('更多')).toBeInTheDocument();
  });

  test('limit 为 -1 展示全部', async () => {
    await setup({ limit: -1 });
    expect(screen.getByText('按钮1')).toBeInTheDocument();
    expect(screen.getByText('按钮5')).toBeInTheDocument();
  });

  test('任何都不输入', async () => {
    await asyncRenderPreset(<MsActions limit={10} />);
    expect(screen.queryByText('按钮')).not.toBeInTheDocument();
  });
});

describe('MsActions 工具函数', () => {
  test('itemsToRenderItems', () => {
    expect(itemsToRenderItems({})).toEqual([]);
  });
});
