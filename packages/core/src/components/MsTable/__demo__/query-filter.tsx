/**
 * title: query-filter
 * description: 规则：<br/> 1. 筛选栏和气泡弹窗的筛选项互斥；<br/>2. 按 `column.order` 前3项（showNumberInQueryFilter可以配置）在筛选栏展示，其余筛选项在气泡弹窗展示；<br/> 3. 超过3项时，会在筛选栏下方出现当前生效的筛选条件；<br/> 4. 配置 column.mergeInputIncludeQuery 合并。
 * background: "#f0f3f4"
 */
import type { MsTableColumns } from '@vibe-design/react-pro';
import { MsActions, MsTable } from '@vibe-design/react-pro';
import { Button, Radio, Switch } from '@vibe-design/react';
import { useState } from 'react';
import { networkRequest, statusRequest } from './utils/enumRequest';
import request from './utils/request';

function App() {
  const [mergeInputIncludeQuery, setMergeInputIncludeQuery] = useState(true);
  const [showMenu, setShowMenu] = useState(false);

  const columns: MsTableColumns = [
    {
      title: '实例名称',
      dataIndex: 'name',
      search: true,
      mergeInputIncludeQuery,
    },
    {
      title: '名称1',
      dataIndex: 'name1',
      search: true,
      hideInTable: true,
      mergeInputIncludeQuery,
    },
    {
      title: '名称2',
      dataIndex: 'name2',
      search: true,
      hideInTable: true,
      mergeInputIncludeQuery,
    },
    {
      title: 'IP地址',
      dataIndex: 'ip',
      search: true,
      mergeInputIncludeQuery,
    },
    {
      title: '网络类型',
      dataIndex: 'networkType',
      valueType: 'select',
      request: networkRequest,
      search: true,
    },
    {
      title: '运行状态',
      dataIndex: 'status',
      valueType: 'select',
      request: statusRequest,
      search: true,
    },
    {
      title: '状态1',
      dataIndex: 'status1',
      valueType: 'select',
      request: statusRequest,
      search: true,
      hideInTable: true,
    },
    {
      title: '状态2',
      dataIndex: 'status2',
      valueType: 'select',
      request: statusRequest,
      search: true,
      hideInTable: true,
    },
    {
      title: '操作',
      fixed: false,
      render: () => <MsActions items={[{ label: '编辑' }, { label: '删除' }]} />,
    },
  ];

  return (
    <MsTable
      title={
        <>
          <div style={{ fontSize: 16, fontWeight: 600, display: 'inline-block', marginRight: 8 }}>
            query-filter
          </div>
          <Switch
            checked={mergeInputIncludeQuery}
            onChange={setMergeInputIncludeQuery}
            checkedChildren="关闭合并输入框"
            unCheckedChildren="开启合并输入框"
          />
          <Switch
            style={{ marginLeft: 20 }}
            checked={showMenu}
            onChange={setShowMenu}
            checkedChildren="隐藏菜单"
            unCheckedChildren="显示菜单"
          />
        </>
      }
      request={request}
      columns={columns}
      creatorRender={<Button type="primary">创建实例</Button>}
      search={{ filterType: 'query-filter' }}
      menuRender={
        showMenu ? (
          <Radio.Group
            options={[
              { label: '菜单一', value: '1' },
              { label: '菜单二', value: '2' },
              { label: '菜单三', value: '3' },
            ]}
            optionType="button"
          />
        ) : undefined
      }
    />
  );
}

export default App;
