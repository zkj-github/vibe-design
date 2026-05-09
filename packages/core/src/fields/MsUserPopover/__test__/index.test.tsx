import { MsField } from '@vibe-design/react-pro';
import { render, waitFor } from '@testing-library/react';

describe('MsUserPopover', () => {
  test('defaultValue 是否生效', async () => {
    const { getByText } = render(
      <MsField
        valueType="userPopover"
        fieldProps={{
          defaultValue: [
            {
              value: 'zhangsan05@vibe-design.com',
              email: 'zhangsan05@vibe-design.com',
              fullName: '吴鹏总直管部门/技术部/协同运维研发部/DevOps研发部/前端研发团队',
              fullCode: 'D45697/D10017/D48140/D10463/D37249',
              label: '张三',
              position: '高级WEB开发工程师',
            },
          ],
        }}
      />,
    );

    // waitFor 会重复尝试直到断言通过或超时，内部已处理了 act
    await waitFor(() => {
      expect(getByText('张三')).toBeInTheDocument();
    });
  });
});
