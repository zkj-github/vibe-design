/**
 * title: 行选择
 * description: 通过 `onRow` 属性指定选择内容。
 */

import React, { useState } from 'react';
import { Table } from '@vibe-design/react';
import type { TableColumnsType } from '@vibe-design/react';

interface DataType {
  key: React.Key;
  name: string;
  age: number;
  address: string;
}

const columns: TableColumnsType<DataType> = [
  {
    title: 'Name',
    dataIndex: 'name',
    render: (text: string) => <a>{text}</a>,
  },
  {
    title: 'Age',
    dataIndex: 'age',
  },
  {
    title: 'Address',
    dataIndex: 'address',
  },
];

const data: DataType[] = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
  },
  {
    key: '4',
    name: 'Disabled User',
    age: 99,
    address: 'Sydney No. 1 Lake Park',
  },
];

const App: React.FC = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const selectRow = (record: DataType) => {
    setSelectedRowKeys((currentKeys) => {
      const nextSelectedRowKeys = [...currentKeys];
      if (nextSelectedRowKeys.indexOf(record.key) >= 0) {
        nextSelectedRowKeys.splice(nextSelectedRowKeys.indexOf(record.key), 1);
      } else {
        nextSelectedRowKeys.push(record.key);
      }
      return nextSelectedRowKeys;
    });
  };
  return (
    <Table
      rowSelection={{
        selectedRowKeys,
        onChange: (selectedRowKeys) => {
          setSelectedRowKeys(selectedRowKeys);
        },
      }}
      columns={columns}
      dataSource={data}
      onRow={(record) => ({
        onClick: () => {
          selectRow(record);
        },
      })}
    />
  );
};

export default App;
