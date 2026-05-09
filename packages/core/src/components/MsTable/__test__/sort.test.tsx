import type { MsTableColumns } from '@vibe-design/react-pro';
import { MsTable } from '@vibe-design/react-pro';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';

const setup = async (columns: MsTableColumns) => {
  const request = jest.fn().mockReturnValue({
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

  await act(async () => {
    render(<MsTable request={request} columns={columns} />, { wrapper: MemoryRouter });
  });

  return { request };
};

describe('MsTable 表头排序', () => {
  test('默认不排序', async () => {
    await setup([
      {
        title: 'ip地址',
        dataIndex: 'ip',
        search: true,
        sorter: true,
      },
    ]);
    const sorterUp = document.querySelector(
      'span[role="img"][aria-label="caret-up"].anticon-caret-up.ant-table-column-sorter-up',
    );
    const sorterDown = document.querySelector(
      'span[role="img"][aria-label="caret-down"].anticon-caret-down.ant-table-column-sorter-down',
    );
    expect(sorterUp).not.toHaveClass('active');
    expect(sorterDown).not.toHaveClass('active');
  });

  test('默认升序', async () => {
    const { request } = await setup([
      {
        title: 'ip地址',
        dataIndex: 'ip',
        search: true,
        sorter: true,
        defaultSortOrder: 'ascend',
      },
    ]);
    const sorterUp = document.querySelector(
      'span[role="img"][aria-label="caret-up"].anticon-caret-up.ant-table-column-sorter-up',
    );
    expect(sorterUp).toHaveClass('active');
    expect(request).toHaveBeenCalledWith(
      expect.objectContaining({ sorter: [{ field: 'ip', order: 'ascend' }] }),
    );
  });

  test('默认降序', async () => {
    await setup([
      {
        title: 'ip地址',
        dataIndex: 'ip',
        search: true,
        sorter: true,
        defaultSortOrder: 'descend',
      },
    ]);
    const sorterDown = document.querySelector(
      'span[role="img"][aria-label="caret-down"].anticon-caret-down.ant-table-column-sorter-down',
    );
    expect(sorterDown).toHaveClass('active');
  });

  test('默认无排序，点击切换一个周期', async () => {
    await setup([
      {
        title: 'ip地址',
        dataIndex: 'ip',
        search: true,
        sorter: true,
      },
    ]);
    const sorterUp = document.querySelector(
      'span[role="img"][aria-label="caret-up"].anticon-caret-up.ant-table-column-sorter-up',
    ) as Element;
    const sorterDown = document.querySelector(
      'span[role="img"][aria-label="caret-down"].anticon-caret-down.ant-table-column-sorter-down',
    ) as Element;

    act(() => fireEvent.click(sorterUp));
    expect(sorterUp).toHaveClass('active');
    act(() => fireEvent.click(sorterDown));
    expect(sorterDown).toHaveClass('active');
    act(() => fireEvent.click(sorterUp));
    expect(sorterUp).not.toHaveClass('active');
    expect(sorterDown).not.toHaveClass('active');
  });

  test('默认升序，点击切换一个周期，UI展示正常', async () => {
    await setup([
      {
        title: 'ip地址',
        dataIndex: 'ip',
        search: true,
        sorter: true,
        defaultSortOrder: 'ascend',
      },
    ]);

    const sorterUp = document.querySelector(
      'span[role="img"][aria-label="caret-up"].anticon-caret-up.ant-table-column-sorter-up',
    ) as Element;
    const sorterDown = document.querySelector(
      'span[role="img"][aria-label="caret-down"].anticon-caret-down.ant-table-column-sorter-down',
    ) as Element;

    // 向下排序
    act(() => fireEvent.click(sorterDown));
    expect(sorterDown).toHaveClass('active');
    act(() => fireEvent.click(sorterDown));
    expect(sorterDown).not.toHaveClass('active');
    act(() => fireEvent.click(sorterUp));
    expect(sorterUp).toHaveClass('active');
    expect(sorterDown).not.toHaveClass('active');
  });

  test('默认降序，点击切换一个周期，UI展示正常', async () => {
    await setup([
      {
        title: 'ip地址',
        dataIndex: 'ip',
        search: true,
        sorter: true,
        defaultSortOrder: 'descend',
      },
    ]);
    const sorterUp = document.querySelector(
      'span[role="img"][aria-label="caret-up"].anticon-caret-up.ant-table-column-sorter-up',
    ) as Element;
    const sorterDown = document.querySelector(
      'span[role="img"][aria-label="caret-down"].anticon-caret-down.ant-table-column-sorter-down',
    ) as Element;

    // 取消排序
    act(() => fireEvent.click(sorterDown));
    expect(sorterDown).not.toHaveClass('active');
    act(() => fireEvent.click(sorterUp));
    expect(sorterUp).toHaveClass('active');
  });

  test('默认无排序，点击搜索，排序应该不变', async () => {
    await setup([
      {
        title: '实例名称',
        dataIndex: 'name',
        search: true,
      },
      {
        title: 'ip地址',
        dataIndex: 'ip',
        search: true,
        sorter: true,
      },
    ]);

    const sorterUp = document.querySelector(
      'span[role="img"][aria-label="caret-up"].anticon-caret-up.ant-table-column-sorter-up',
    ) as Element;
    const sorterDown = document.querySelector(
      'span[role="img"][aria-label="caret-down"].anticon-caret-down.ant-table-column-sorter-down',
    ) as Element;

    expect(sorterUp).not.toHaveClass('active');
    expect(sorterDown).not.toHaveClass('active');
    await act(async () => fireEvent.click(screen.getByRole('img', { name: 'search' })));
    expect(sorterUp).not.toHaveClass('active');
    expect(sorterDown).not.toHaveClass('active');
  });

  test('默认升序，点击切换一个周期，组装的 request 请求参数正常', async () => {
    const { request } = await setup([
      {
        title: 'ip地址',
        dataIndex: 'ip',
        search: true,
        sorter: true,
        defaultSortOrder: 'ascend',
      },
    ]);

    const sorterDown = document.querySelector(
      'span[role="img"][aria-label="caret-down"].anticon-caret-down.ant-table-column-sorter-down',
    ) as Element;

    expect(request).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({ sorter: [{ field: 'ip', order: 'ascend' }] }),
    );
    // 切换降序
    await act(async () => fireEvent.click(sorterDown));
    await waitFor(() => expect(request).toHaveBeenCalledTimes(2));
    expect(request).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({ sorter: [{ field: 'ip', order: 'descend' }] }),
    );
  });

  test('默认无排序，点击升序之后，重新搜索，排序应该清除', async () => {
    await setup([
      {
        title: '实例名称',
        dataIndex: 'name',
        search: true,
      },
      {
        title: 'ip地址',
        dataIndex: 'ip',
        search: true,
        sorter: true,
      },
    ]);

    const sorterUp = document.querySelector(
      'span[role="img"][aria-label="caret-up"].anticon-caret-up.ant-table-column-sorter-up',
    ) as Element;
    const sorterDown = document.querySelector(
      'span[role="img"][aria-label="caret-down"].anticon-caret-down.ant-table-column-sorter-down',
    ) as Element;

    expect(sorterUp).not.toHaveClass('active');
    expect(sorterDown).not.toHaveClass('active');
    // 点击排序
    act(() => fireEvent.click(sorterUp));
    expect(sorterUp).toHaveClass('active');
    await act(async () => fireEvent.click(screen.getByRole('img', { name: 'search' })));
    expect(sorterUp).not.toHaveClass('active');
    expect(sorterDown).not.toHaveClass('active');
  });

  test('默认升序，点击排序之后，重新搜索，排序应该还原升序', async () => {
    await setup([
      {
        title: '实例名称',
        dataIndex: 'name',
        search: true,
      },
      {
        title: 'ip地址',
        dataIndex: 'ip',
        search: true,
        sorter: true,
        defaultSortOrder: 'ascend',
      },
    ]);
    const sorterUp = document.querySelector(
      'span[role="img"][aria-label="caret-up"].anticon-caret-up.ant-table-column-sorter-up',
    ) as Element;
    const sorterDown = document.querySelector(
      'span[role="img"][aria-label="caret-down"].anticon-caret-down.ant-table-column-sorter-down',
    ) as Element;
    // 点击排序
    act(() => fireEvent.click(sorterDown));
    expect(sorterDown).toHaveClass('active');
    // 搜索
    await act(async () => fireEvent.click(screen.getByRole('img', { name: 'search' })));
    expect(sorterUp).toHaveClass('active');
  });

  test('默认无序，点击排序之后，再点下一页，排序应该不变', async () => {
    await setup([
      {
        title: 'ip地址',
        dataIndex: 'ip',
        search: true,
        sorter: true,
      },
    ]);
    const sorterUp = document.querySelector(
      'span[role="img"][aria-label="caret-up"].anticon-caret-up.ant-table-column-sorter-up',
    ) as Element;

    // 点击排序
    act(() => fireEvent.click(sorterUp));
    expect(sorterUp).toHaveClass('active');
    // 下一页
    await act(async () => fireEvent.click(screen.getByRole('img', { name: 'right' })));
    expect(sorterUp).toHaveClass('active');
  });

  test('默认无序，点击排序之后，再点刷新，排序应该不变', async () => {
    await setup([
      {
        title: 'ip地址',
        dataIndex: 'ip',
        search: true,
        sorter: true,
      },
    ]);
    const sorterUp = document.querySelector(
      'span[role="img"][aria-label="caret-up"].anticon-caret-up.ant-table-column-sorter-up',
    ) as Element;
    // 点击排序
    act(() => fireEvent.click(sorterUp));
    expect(sorterUp).toHaveClass('active');
    await waitFor(() => screen.getByRole('img', { name: 'reload' }));
    // 刷新
    await act(async () => fireEvent.click(screen.getByRole('img', { name: 'reload' })));
    expect(sorterUp).toHaveClass('active');
  });

  test('默认无序，点击排序之后，再点分页器的下一页，排序应该不变', async () => {
    await setup([
      {
        title: 'ip地址',
        dataIndex: 'ip',
        search: true,
        sorter: true,
      },
    ]);
    const sorterUp = document.querySelector(
      'span[role="img"][aria-label="caret-up"].anticon-caret-up.ant-table-column-sorter-up',
    ) as Element;
    act(() => fireEvent.click(sorterUp));
    expect(sorterUp).toHaveClass('active');
    await act(async () => fireEvent.click(screen.getByRole('img', { name: 'right' })));
    expect(sorterUp).toHaveClass('active');
  });

  test('默认升序，点击分页器的下一页，排序应该不变', async () => {
    await setup([
      {
        title: 'ip地址',
        dataIndex: 'ip',
        search: true,
        sorter: true,
        defaultSortOrder: 'ascend',
      },
    ]);
    const sorterUp = document.querySelector(
      'span[role="img"][aria-label="caret-up"].anticon-caret-up.ant-table-column-sorter-up',
    ) as Element;

    await act(async () => fireEvent.click(screen.getByRole('img', { name: 'right' })));
    expect(sorterUp).toHaveClass('active');
  });
});
