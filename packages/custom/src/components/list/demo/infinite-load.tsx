import React, { useEffect, useState } from 'react';
import { Avatar, Divider, List, Skeleton } from '@vibe-design/react';
import InfiniteScroll from 'react-infinite-scroll-component';

interface DataType {
  gender?: string;
  name?: string;
  email?: string;
  avatar?: string;
  id?: string;
}

let index = 0;
const request = () => {
  return new Promise((resolve) => {
    index++;

    const res = [
      {
        createdAt: '2025-04-27T08:14:05.635Z',
        name: 'Fernando Parisian',
        gender: 'male',
        email: 'Reilly.Kassulke@hotmail.com',
        city: 'Schusterland',
        birthdate: '1956-12-10T13:40:30.846Z',
        id: '18',
      },
      {
        createdAt: '2025-04-27T04:18:27.213Z',
        name: 'Vera Nicolas',
        gender: 'male',
        email: 'Mavis_Wunsch87@gmail.com',
        city: 'Fort Alyssonstad',
        birthdate: '1993-04-27T11:51:36.310Z',
        id: '19',
      },
      {
        createdAt: '2025-04-27T13:27:02.095Z',
        name: 'Jenna Jacobs',
        gender: 'female',
        email: 'Lula68@yahoo.com',
        city: 'Carson',
        birthdate: '1961-11-04T14:54:00.716Z',
        id: '20',
      },
      {
        createdAt: '2025-04-27T11:57:52.485Z',
        name: 'Van Hettinger',
        avatar: 'https://avatars.githubusercontent.com/u/4545049',
        gender: 'male',
        email: 'Mattie36@hotmail.com',
        city: 'Doyleport',
        birthdate: '1972-06-04T04:42:43.382Z',
        id: '21',
      },
      {
        createdAt: '2025-04-27T06:01:03.838Z',
        name: 'Charlene Skiles',
        avatar: 'https://avatars.githubusercontent.com/u/33522535',
        gender: 'female',
        email: 'Eriberto.Dare-Kub@hotmail.com',
        city: 'Myrticeburgh',
        birthdate: '2002-11-30T15:14:20.569Z',
        id: '22',
      },
      {
        createdAt: '2025-04-26T17:47:53.549Z',
        name: 'Angela Graham',
        avatar: 'https://avatars.githubusercontent.com/u/89408264',
        gender: 'male',
        email: 'Edwina.Hickle@hotmail.com',
        city: 'Brockborough',
        birthdate: '1996-12-31T18:52:53.598Z',
        id: '23',
      },
      {
        createdAt: '2025-04-26T23:06:01.297Z',
        name: 'Kay Jenkins Sr.',
        avatar: 'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/90.jpg',
        gender: 'male',
        email: 'Casandra_Prohaska49@gmail.com',
        city: 'Kennethport',
        birthdate: '1961-08-27T02:28:36.302Z',
        id: '24',
      },
      {
        createdAt: '2025-04-26T15:51:14.462Z',
        name: 'Todd Schuster',
        avatar: 'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/95.jpg',
        gender: 'male',
        email: 'Eliane_Heathcote@gmail.com',
        city: 'Medford',
        birthdate: '1992-12-09T10:30:45.846Z',
        id: '25',
      },
      {
        createdAt: '2025-04-27T04:30:03.156Z',
        name: 'Tommie Koepp',
        avatar: 'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/21.jpg',
        gender: 'male',
        email: 'Everett.Dibbert40@yahoo.com',
        city: 'Port Benton',
        birthdate: '2002-03-30T22:25:17.928Z',
        id: '26',
      },
      {
        createdAt: '2025-04-26T17:17:44.237Z',
        name: 'Rolando Cummings',
        avatar: 'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/11.jpg',
        gender: 'female',
        email: 'Marvin.Green27@gmail.com',
        city: 'North Myrticeberg',
        birthdate: '1944-10-30T04:19:38.483Z',
        id: '27',
      },
    ].map((item) => ({ ...item, id: item.id + index }));
    setTimeout(() => resolve(res), 2000);
  });
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<DataType[]>([]);
  const [page, setPage] = useState(1);

  const loadMoreData = () => {
    if (loading) {
      return;
    }
    setLoading(true);
    request()
      .then((res) => {
        const results = Array.isArray(res) ? res : [];
        setData([...data, ...results]);
        setLoading(false);
        setPage(page + 1);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadMoreData();
  }, []);

  return (
    <div
      id="scrollableDiv"
      style={{
        height: 400,
        overflow: 'auto',
        padding: '0 16px',
        border: '1px solid rgba(140, 140, 140, 0.35)',
      }}
    >
      <InfiniteScroll
        dataLength={data.length}
        next={loadMoreData}
        hasMore={data.length < 50}
        loader={<Skeleton avatar paragraph={{ rows: 1 }} active />}
        endMessage={<Divider plain>It is all, nothing more 🤐</Divider>}
        scrollableTarget="scrollableDiv"
      >
        <List
          dataSource={data}
          renderItem={(item) => (
            <List.Item key={item.email}>
              <List.Item.Meta
                avatar={<Avatar src={item.avatar} />}
                title={<a href="https://ant.design">{item.name}</a>}
                description={item.email}
              />
              <div>Content</div>
            </List.Item>
          )}
        />
      </InfiniteScroll>
    </div>
  );
};

export default App;
