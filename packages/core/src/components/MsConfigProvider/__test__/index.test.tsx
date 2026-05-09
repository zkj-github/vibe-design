import { MsConfigProvider } from '@vibe-design/react-pro';
import { asyncRenderPreset } from '@vibe-design/react-pro/tests/utils';
import { screen } from '@testing-library/react';
import { defaultContextValue } from '../provider';

function Child() {
  const { storeNameSpace } = MsConfigProvider.useConfig();
  return <>{storeNameSpace}</>;
}

describe('MsConfigProvider', () => {
  test('props 传参正常', async () => {
    await asyncRenderPreset(
      <MsConfigProvider storeNameSpace="testName">
        <Child />
      </MsConfigProvider>,
    );

    expect(screen.getByText('testName')).toBeInTheDocument();
  });

  test('setConfig 函数正常', async () => {
    MsConfigProvider.setConfig({ storeNameSpace: 'testName' });

    expect(defaultContextValue.storeNameSpace).toBe('testName');
  });
});
