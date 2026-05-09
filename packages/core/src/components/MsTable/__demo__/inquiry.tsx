/**
 * title: Inquiry 推荐
 * description: 规则：<br/>1. 默认筛选条件聚合到更多筛选里面，通过 `showInQuery` 进行单独展示；<br/>2. 在 `showInQuery` 基础通过配置 `mergeInputIncludeQuery` 可以合并（互斥的）输入型筛选条件；<br/> 3. 更多筛选中的生效条件将会在筛选栏后方进行展示。
 * background: "#f0f3f4"
 */
import type { MsTableColumns } from '@vibe-design/react-pro';
import { MsActions, MsTable } from '@vibe-design/react-pro';
import { Button, Radio, Switch } from '@vibe-design/react';
import { useState } from 'react';
import { networkRequest, statusRequest } from './utils/enumRequest';
import request from './utils/request';
import { STATUS_ENUM } from './utils/constants';

function App() {
  const [showMenu, setShowMenu] = useState(false);

  const columns: MsTableColumns = [
    {
      title: '实例名称',
      dataIndex: 'name',
      search: true,
      showInQuery: true,
      mergeInputIncludeQuery: true,
    },
    {
      title: '名称1',
      dataIndex: 'name1',
      search: true,
      hideInTable: true,
      showInQuery: true,
      mergeInputIncludeQuery: true,
    },
    {
      title: '名称2',
      dataIndex: 'name2',
      search: true,
      hideInTable: true,
      showInQuery: true,
      mergeInputIncludeQuery: true,
    },
    {
      title: 'IP地址',
      dataIndex: 'ip',
      search: true,
      showInQuery: true,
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
      valueEnum: STATUS_ENUM,
      search: true,
      showInQuery: true,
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
            inquiry
          </div>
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
      search={{ filterType: 'inquiry' }}
      creatorRender={<Button type="primary">创建实例</Button>}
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
