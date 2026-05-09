import { EditOutlined } from '@ant-design/icons';
import { Tooltip, Typography } from 'antd';
import { useRouteMeta, useMatchedRoute } from 'dumi';
import './index.less';

function ComponentTitle() {
  const meta = useRouteMeta();
  const route = useMatchedRoute();

  const atom = meta.frontmatter.atomId ?? route.id.split('/')[1];

  const type: 'component' | 'field' | undefined = route.path?.startsWith('components')
    ? 'component'
    : route.path?.startsWith('fields')
    ? 'field'
    : undefined;

  const atomUrlName =
    type === 'component' ? `components/${atom}` : type === 'field' ? `fields/${atom}` : undefined;

  /** 文档链接 */
  const docUrl = `https://codelab.vibe-design.com/-/ide/project/gc-common/gc-ui-fe/tree/dev-master/-/src/${atomUrlName}/index.md`;

  return (
    <Typography.Title style={{ fontSize: 30 }}>
      {meta.frontmatter?.title}
      {meta.frontmatter.subtitle && (
        <span style={{ marginLeft: 12 }}>{meta.frontmatter.subtitle}</span>
      )}
      <Tooltip title="在 Gitlab 上编辑此页！">
        <a href={docUrl} target="_blank" className="component-doc-edit-icon" rel="noreferrer">
          <EditOutlined />
        </a>
      </Tooltip>
    </Typography.Title>
  );
}

export default ComponentTitle;
