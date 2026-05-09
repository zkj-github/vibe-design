/**
 * title: 基本使用
 * description:
 */
import { MsField } from '@vibe-design/react-pro';
import { useState } from 'react';

const USER_ENUM = [
  {
    cname: '张三',
    email: 'san.zhang@vibe-design.com',
  },
  {
    cname: '李四',
    email: 'si.li@vibe-design.com',
  },
  {
    cname: '刘涛',
    email: 'tao.liu@vibe-design.com',
  },
];

const EMAIL_ENUM = [
  {
    cname: 'vibe-design金融',
    email: 'msxfhab@vibe-design.com',
    groupList: [
      {
        cname: '董事会办公室',
        email: 'BoardOffice@vibe-design.com',
      },
      {
        cname: '技术部',
        email: 'TechnicalD@vibe-design.com',
        groupList: [
          {
            cname: '市场营销研发部',
            email: 'I-MkMrad@vibe-design.com',
            userList: [
              {
                cname: '用户增长研发部',
                email: 'IM-UserGrowth@vibe-design.com',
                position: '总经理',
              },
            ],
          },
        ],
      },
    ],
  },
];

const GROUP_ENUM = [
  {
    cname: 'vibe-design金融股份有限公司',
    email: 'itsm-a@vibe-design.com',
    groupList: [
      {
        cname: '副总经理直管部门',
        email: 'itsm-p@vibe-design.com',
      },
      {
        cname: 'CRO直管部门',
        email: 'cro-p@vibe-design.com',
        userList: [
          {
            cname: '孙磊',
            email: 'lei.sun02@vibe-design.com',
            position: '架构师',
          },
        ],
      },
    ],
  },
];

export default () => {
  const [userValue, setUserValue] = useState();
  const handleOnchange = (res: any) => {
    setUserValue(res);
    console.log(res);
  };
  return (
    <>
      <MsField
        valueType="user"
        valueEnum={USER_ENUM}
        onChange={handleOnchange}
        value={userValue}
        fieldProps={{
          userModalTitle: '部门人员选择',
          placeholder: '请选择人员',
          userButton: true,
          selectType: 'group',
          emailEnum: EMAIL_ENUM,
          groupEnum: GROUP_ENUM,
        }}
      />
    </>
  );
};
