import { Card, Form, Row, Space } from '@vibe-design/react';
import classNames from 'classnames';
import { isFunction, isNull } from 'lodash-es';

import type { MsFormProps } from '../../types';
import React from 'react';

/**
 * 表单提交按钮容器
 * @param props
 * @returns
 */
function MsSubmitterContainer<P, R, D>(props: MsFormProps<P, R, D>) {
  const { submitter, children, form: formInstance, formType = 'Form' } = props;

  const form = Form.useFormInstance() ?? formInstance;
  // devops布局上下文
  // TODO: 不能依赖外部容器宽度，组件本身fix定位并不是一个好的方式

  // function calcMenuWidth() {
  //   if (devopsLayoutContext.inContext) {
  //     return devopsLayoutContext.menuWidth;
  //   }
  //   return 0;
  // }

  // 是抽屉表单
  const isDrawer = ['DrawerForm', 'DrawerStepsForm'].includes(formType);

  function submitterRender() {
    if (React.isValidElement(submitter?.render)) {
      return submitter.render;
    }

    if (isFunction(submitter?.render)) {
      return submitter.render?.(form);
    }

    if (isNull(submitter?.render)) {
      return null;
    }

    // 抽屉确认按钮靠左，其他情况靠右
    return isDrawer ? (
      <Row justify="space-between">
        <Space>
          {submitter?.beforeButtonRender}
          {children}
          {submitter?.afterButtonRender}
        </Space>
        <div>{submitter?.extraRender}</div>
      </Row>
    ) : (
      <Row justify="space-between">
        <div>{submitter?.extraRender}</div>
        <Space>
          {submitter?.beforeButtonRender}
          {children}
          {submitter?.afterButtonRender}
        </Space>
      </Row>
    );
  }

  if (submitter?.type === 'fixed') {
    return (
      <Card
        styles={{
          body: {
            padding: 16,
          },
        }}
        className={classNames('ms-form-submitter', 'fixed')}
        // style={{ left: calcMenuWidth() }}
      >
        {submitterRender()}
      </Card>
    );
  }

  return submitterRender();
}

export default MsSubmitterContainer;
