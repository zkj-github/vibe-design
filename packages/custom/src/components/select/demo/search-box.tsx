/**
 * title: 远程搜索
 * description: 搜索和远程数据结合。
 */

import React, { useState } from 'react';
import { Select } from '@vibe-design/react';
import type { SelectProps } from '@vibe-design/react';

const fetchData = (searchText: string) => {
  return new Promise((resolve) => {
    const res = [
      {
        label: 'afc163',
        value: '1',
      },
      {
        label: 'nikogu',
        value: '2',
      },
      {
        label: 'li-jia-nan',
        value: '3',
      },
    ].map((item) => ({ label: item.label + searchText, value: item.value + searchText }));
    setTimeout(() => resolve(res), 1000);
  });
};

const SearchInput: React.FC = () => {
  const [data, setData] = useState<SelectProps['options']>([]);
  const [value, setValue] = useState<string>();
  const [loading, setLoading] = useState(false);

  const handleSearch = (searchText: string) => {
    setLoading(true);
    fetchData(searchText)
      .then((body) => {
        const results = Array.isArray(body) ? body : [];
        setData(results);
      })
      .finally(() => setLoading(false));
  };

  const handleChange = (newValue: string) => {
    setValue(newValue);
  };

  return (
    <Select
      showSearch={{
        onSearch: handleSearch,
      }}
      loading={loading}
      value={value}
      options={data}
      onChange={handleChange}
      defaultActiveFirstOption={false}
      placeholder="input search text"
      style={{ width: 200 }}
    />
  );
};

export default SearchInput;
