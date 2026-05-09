export const emailToUser: { [key: string]: { userId: string; userName: string } } = {
  'test1@vibe-design.com': {
    userId: 'virtual_user_001',
    userName: '测试用户1',
  },
  'test2@vibe-design.com': {
    userId: 'virtual_user_002',
    userName: '测试用户2',
  },
  'test3@vibe-design.com': {
    userId: 'virtual_user_003',
    userName: '测试用户3',
  },
  'test4@vibe-design.com': {
    userId: 'virtual_user_004',
    userName: '测试用户4',
  },
  'test5@vibe-design.com': {
    userId: 'virtual_user_005',
    userName: '测试用户5',
  },
  'test6@vibe-design.com': {
    userId: 'virtual_user_006',
    userName: '测试用户6',
  },
  'test7@vibe-design.com': {
    userId: 'virtual_user_007',
    userName: '测试用户7',
  },
  'test8@vibe-design.com': {
    userId: 'virtual_user_008',
    userName: '测试用户8',
  },
  'test9@vibe-design.com': {
    userId: 'virtual_user_009',
    userName: '测试用户9',
  },
  'test10@vibe-design.com': {
    userId: 'virtual_user_010',
    userName: '测试用户10',
  },
  'test11@vibe-design.com': {
    userId: 'virtual_user_011',
    userName: '测试用户11',
  },
  'test12@vibe-design.com': {
    userId: 'virtual_user_012',
    userName: '测试用户12',
  },
  'test13@vibe-design.com': {
    userId: 'virtual_user_013',
    userName: '测试用户13',
  },
  'test14@vibe-design.com': {
    userId: 'virtual_user_014',
    userName: '测试用户14',
  },
  'test15@vibe-design.com': {
    userId: 'virtual_user_015',
    userName: '测试用户15',
  },
  'test16@vibe-design.com': {
    userId: 'virtual_user_016',
    userName: '测试用户16',
  },
  'test17@vibe-design.com': {
    userId: 'virtual_user_017',
    userName: '测试用户17',
  },
};

export const userList: { email: string; userId: string; userName: string }[] = Object.entries(
  emailToUser,
).map(([email, user]) => ({ email, ...user }));
