export const resourceGroupData = [
  {
    groupName: '默认资源组',
    groupCode: '_sysDefaultGroup',
    groupId: 'f8a24642-dca7-4ff6-a16f-dd7c7d7515f8',
  },
  {
    groupName: '测试资源组',
    groupCode: 'testResourceGroup',
    groupId: 'resourceGroup-6ax9chwxzokbaoyywm',
  },
  {
    groupName: '部门新增资源组测试',
    groupCode: '_deptResourceTest',
    groupId: 'resourceGroup-pev95n4bjrtap2ngfq',
  },
  {
    groupName: '默认资源组',
    groupCode: '_sysDefaultGroup',
    groupId: 'd97bf22a-f643-4829-b16c-2566d336955f',
  },
  {
    groupName: '默认资源组',
    groupCode: '_sysDefaultGroup',
    groupId: '745467f4-b006-472b-af82-4237c36e1385',
  },
  {
    groupName: '默认资源组',
    groupCode: '_sysDefaultGroup',
    groupId: 'c41a4d24-46c6-450b-a89b-481fb200bb3a',
  },
  {
    groupName: '默认资源组',
    groupCode: '_sysDefaultGroup',
    groupId: 'c41a4d24-46c6-450b-a89b-481fb200bb3a',
  },
  {
    groupName: '默认资源组',
    groupCode: '_sysDefaultGroup',
    groupId: 'd723fd3a-23d2-4376-a59e-2d9f2df5794b',
  },
  {
    groupName: '测一下加入部门',
    groupCode: 'resourceGrouptest',
    groupId: 'resourceGroup-hd7sjoub7hwoh029jg',
  },
  {
    groupName: '66666',
    groupCode: 'ttt',
    groupId: 'resourceGroup-7ir8x83233kbq6g8o4',
  },
];

export const departmentResourceData = [
  {
    resourceGroupName: '快照测试',
    resourceGroupMark: 'snapshot',
    resourceGroupId: 'resourceGroup-z5dec3rwpwejigbdi5',
    authorizeCount: 1,
    resourceCount: 1,
    createAt: 'Dec 8, 2023 10:41:59 AM',
  },
  {
    resourceGroupName: '测一下加入部门',
    resourceGroupMark: 'resourceGrouptest11',
    resourceGroupId: 'resourceGroup-8d0vhovy2esvc7yrcj',
    authorizeCount: 0,
    resourceCount: 0,
    createAt: 'Oct 19, 2023 4:11:03 PM',
  },
  {
    resourceGroupName: '部门新增资源组测试',
    resourceGroupMark: 'xxxxxx',
    resourceGroupId: 'resourceGroup-dpj7s334h8c7wtxjwo',
    authorizeCount: 0,
    resourceCount: 0,
    createAt: 'Oct 19, 2023 4:10:11 PM',
  },
  {
    resourceGroupName: 'test44',
    resourceGroupMark: 'test44',
    resourceGroupId: 'resourceGroup-zed702qot5dwy8x69t',
    authorizeCount: 0,
    resourceCount: 36,
    createAt: 'Jul 2, 2023 12:51:56 PM',
  },
];

export const departmentData = [
  {
    departmentId: 'D5151704681112060',
    departmentName: '马上',
    parentDepartmentId: 'root',
    level: 1,
    childrenPd: false,
    createdAt: 'Jan 8, 2024 10:31:52 AM',
    createType: 'enterpriseAutoSync',
    state: 'normal',
  },
  {
    departmentId: '3441684570438301',
    departmentName: 'teset121323',
    parentDepartmentId: 'root',
    level: 1,
    childrenPd: false,
    createdAt: 'May 20, 2023 4:13:58 PM',
    createType: 'manualCreation',
    state: 'normal',
  },
  {
    departmentId: '8061684570372291',
    departmentName: 'testnewChildz',
    parentDepartmentId: 'root',
    level: 1,
    childrenPd: false,
    createdAt: 'May 20, 2023 4:12:52 PM',
    createType: 'manualCreation',
    state: 'normal',
  },
  {
    departmentId: '6381684569910802',
    departmentName: 'newChild',
    parentDepartmentId: 'root',
    level: 1,
    childrenPd: false,
    createdAt: 'May 20, 2023 4:05:11 PM',
    createType: 'manualCreation',
    state: 'normal',
  },
  {
    departmentId: '8041684458493281',
    departmentName: '测试数据2',
    parentDepartmentId: 'root',
    level: 1,
    childrenPd: false,
    createdAt: 'May 19, 2023 9:08:13 AM',
    createType: 'manualCreation',
    state: 'normal',
  },
  {
    departmentId: '3961684458478808',
    departmentName: '测试数据',
    parentDepartmentId: 'root',
    level: 1,
    childrenPd: false,
    createdAt: 'May 19, 2023 9:07:59 AM',
    createType: 'manualCreation',
    state: 'normal',
  },
  {
    departmentId: '5411684398569101',
    departmentName: 'name22',
    parentDepartmentId: 'root',
    level: 1,
    childrenPd: false,
    createdAt: 'May 18, 2023 4:29:29 PM',
    createType: 'manualCreation',
    state: 'normal',
  },
];

export const getWikiPageList = () => {
  const data = [];
  for (let i = 0; i < 100; i++) {
    data.push({
      code: 'san.zhang@vibe-design.com' + i,
      fullName:
        '集团_vibe-design金融股份有限公司-CTO直管部门-技术部-金融科技研发部-公共平台研发部-平台产品化团队' +
        i,
      fullCode: '/D10541/D10185/D10017/D10558/D10463/D11195' + i,
      name: '张三' + i,
    });
  }
  return data;
};

export const wikiList = [
  { name: '群1', id: '1' },
  { name: '群2', id: '2' },
  { name: '群3', id: '3' },
];
