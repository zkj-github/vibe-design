import React, { useCallback, useRef, useState } from 'react';
import { Mentions } from '@vibe-design/react';
import { debounce } from 'lodash-es';

const mockData = [
  {
    username: 'afc163',
    url: 'https://avatars.githubusercontent.com/u/507615?s=40&v=4',
  },
  {
    username: 'MadCcc',
    url: 'https://avatars.githubusercontent.com/u/27722486?s=40&v=4',
  },
  {
    username: 'zombieJ',
    url: 'https://avatars.githubusercontent.com/u/5378891?s=40&v=4',
  },
  {
    username: 'zqran',
    url: 'https://avatars.githubusercontent.com/u/15389209?s=40&v=4',
  },
  {
    username: 'chenshuai2144',
    url: 'https://avatars.githubusercontent.com/u/8186664?s=40&v=4',
  },
  {
    username: 'OysterD3',
    url: 'https://avatars.githubusercontent.com/u/7383278?s=40&v=4',
  },
  {
    username: 'NetoBraghetto',
    url: 'https://avatars.githubusercontent.com/u/6883793?s=40&v=4',
  },
  {
    username: 'muzea',
    url: 'https://avatars.githubusercontent.com/u/7843281?s=40&v=4',
  },
  {
    username: '07akioni',
    url: 'https://avatars.githubusercontent.com/u/18677354?s=40&v=4',
  },
];
const fetchData = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockData), 1000);
  });
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState<{ username: string; url: string }[]>([]);
  const ref = useRef<string>(null);

  const loadGithubUsers = async (key: string) => {
    if (!key) {
      setUsers([]);
      return;
    }
    const items = (await fetchData()) as any[];
    if (ref.current !== key) {
      return;
    }

    setLoading(false);
    setUsers(items);
  };

  const debounceLoadGithubUsers = useCallback(debounce(loadGithubUsers, 800), [loadGithubUsers]);

  const onSearch = (search: string) => {
    console.log('Search:', search);
    ref.current = search;
    setLoading(!!search);
    setUsers([]);

    debounceLoadGithubUsers(search);
  };

  return (
    <Mentions
      style={{ width: '100%' }}
      loading={loading}
      onSearch={onSearch}
      placeholder="You can use @a to ref user here"
      options={users.map(({ username: login }) => ({
        key: login,
        value: login,
        className: 'antd-demo-dynamic-option',
        label: login,
      }))}
    />
  );
};

export default App;
