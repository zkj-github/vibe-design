import type { MsTableProps } from '@vibe-design/react-pro';
import { MsTable } from '@vibe-design/react-pro';
import {
  act,
  cleanup,
  fireEvent,
  getByRole,
  getByText,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { MemoryRouter } from 'react-router';

const globalRequest = jest.fn().mockReturnValue({
  data: {
    pageNo: 1,
    pageSize: 20,
    total: 100,
    list: [
      {
        id: 1,
        name: 'DAM-autoname-1667722950291',
        ip: '192.186.1.1',
      },
      {
        id: 2,
        name: 'DAM-autoname-1667722950292',
        ip: '192.186.1.2',
      },
      {
        id: 3,
        name: 'DAM-autoname-1667722950293',
        ip: '192.186.1.3',
      },
    ],
  },
});

const setup = async (props: MsTableProps) => {
  await act(async () => {
    render(<MsTable request={globalRequest} {...props} />, { wrapper: MemoryRouter });
  });
};

const NETWORK_ENUM = {
  1: '专有网络',
  2: '私有网络',
};

describe('MsTable 表头筛选', () => {
  afterEach(() => {
    cleanup(); // 清理所有已渲染的组件
  });
  test('默认不激活筛选状态', async () => {
    await setup({
      columns: [
        {
          title: '网络类型',
          valueType: 'select',
          dataIndex: 'network',
          valueEnum: NETWORK_ENUM,
          search: true,
          filters: true,
        },
      ],
    });
    // 修改为直接查找指定的 span 元素
    expect(
      document.querySelector(
        'span[role="button"][tabindex="-1"].ant-dropdown-trigger.ant-table-filter-trigger',
      ),
    ).not.toHaveClass('active');
  });

  test('单选', async () => {
    const request = jest.fn().mockReturnValue({
      data: { pageNo: 1, pageSize: 20, total: 100, list: [] },
    });

    await setup({
      request,
      columns: [
        {
          title: '网络类型',
          valueType: 'select',
          dataIndex: 'network',
          valueEnum: {
            1: '网络单选',
            2: '私有网络',
          },
          initialValue: 1,
          filters: true,
        },
      ],
    });

    expect(
      document.querySelector(
        'span[role="button"][tabindex="-1"].ant-dropdown-trigger.ant-table-filter-trigger',
      ),
    ).toHaveClass('active');
    await waitFor(() => expect(request).toHaveBeenCalledTimes(1));
    expect(request).toHaveBeenCalledWith(expect.objectContaining({ network: '1' }));
  });

  test('多选', async () => {
    const request = jest.fn().mockReturnValue({
      data: { pageNo: 1, pageSize: 20, total: 100, list: [] },
    });

    await setup({
      request,
      columns: [
        {
          title: '网络类型',
          valueType: 'checkbox',
          dataIndex: 'network',
          initialValue: ['1', '2'],
          valueEnum: NETWORK_ENUM,
          filters: true,
        },
      ],
    });

    expect(
      document.querySelector(
        'span[role="button"][tabindex="-1"].ant-dropdown-trigger.ant-table-filter-trigger',
      ),
    ).toHaveClass('active');
    await waitFor(() => expect(request).toHaveBeenCalledTimes(1));
    expect(request).toHaveBeenCalledWith(expect.objectContaining({ network: ['1', '2'] }));
  });

  test('只设置 column.filter，会渲染一个隐藏的表单项', async () => {
    const request = jest.fn().mockReturnValue({
      data: { pageNo: 1, pageSize: 20, total: 100, list: [] },
    });

    await setup({
      request,
      columns: [
        {
          title: '网络类型',
          valueType: 'select',
          dataIndex: 'network',
          valueEnum: NETWORK_ENUM,
          filters: true,
        },
      ],
    });
    const theadElement = document.querySelector(`th[title="网络类型"]`) as HTMLElement;

    expect(getByRole(theadElement, 'img', { name: 'filter' })).toBeInTheDocument();
  });
});
