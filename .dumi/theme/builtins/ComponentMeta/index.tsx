import { GithubOutlined, WechatWorkOutlined } from '@ant-design/icons';
import { Tooltip, Typography } from 'antd';
import { useRouteMeta, useMatchedRoute } from 'dumi';
import { useState } from 'react';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { userList } from '../../data/user';
import './index.less';
import ComponentTitle from '../ComponentTitle';

const getGitlabAtomUrl = (classify: string, basePath: string) => {
  const gitlabAtomUrls: Record<string, string> = {
    components: `packages/core/src/components/${basePath}`,
    fields: `packages/core/src/fields/${basePath}`,
    customs: `packages/custom/src/components/${basePath}`,
    clouds: `packages/ms-cloud/src/components/${basePath}`,
    devops: `packages/ms-devops/src/components/${basePath}`,
    atoms: 'atoms',
  };
  return gitlabAtomUrls[classify] ?? '/';
};

const getIntroductionPath = (atomClassify: string, atom: string) => {
  const introductionPaths: Record<string, string> = {
    components: '@vibe-design/react-pro',
    fields: '@vibe-design/react-pro',
    customs: '@vibe-design/react',
    clouds: '@msxf/antd-ms-cloud',
    devops: '@msxf/antd-ms-devops',
    atoms: 'atoms',
  };

  if (atomClassify === 'fields') {
    return `import { MsField } } from "${introductionPaths[atomClassify] ?? '-'}"`;
  }
  return `import { ${atom
    .replace(/-/g, '')
    .replace(/\b\w/g, (char) => char.toUpperCase())} } from "${
    introductionPaths[atomClassify] ?? '-'
  }"`;
};

function ComponentMeta() {
  const meta = useRouteMeta();
  const route = useMatchedRoute();

  const [isCopied, setIsCopied] = useState(false);

  if (!meta._atom_route) return null;

  // 组件项目路径，非pathname
  const [atomClassify, atomBasePath] = route.id.split('/');

  const atom = meta.frontmatter.atomId ?? atomBasePath;

  const atomUrlName = getGitlabAtomUrl(atomClassify, atomBasePath);

  const introductionPath = getIntroductionPath(atomClassify, atom);

  /** gitlab atom 链接 */
  const gitlabAtomUrl = `https://codelab.vibe-design.com/gc-common/gc-ui-fe/-/tree/dev-master/${atomUrlName}`;

  /** 组件维护人 */
  const maintainerUser = userList.find(
    (item: any) => item.userName === (meta.frontmatter.maintainer ?? '冉川江'),
  );

  /** 飞书聊天链接 */
  const chatUrl = `https://applink.feishu.cn/client/chat/open?openId=${maintainerUser?.userId}`;

  return (
    <div className="component-meta">
      <ComponentTitle />

      {!meta.frontmatter.__autoDescription && (
        <Typography.Paragraph>{meta.frontmatter.description}</Typography.Paragraph>
      )}

      {!meta.frontmatter.hideImport && (
        <div className="component-meta-item">
          <span className="component-meta-item-label">引用</span>

          <CopyToClipboard text={introductionPath} onCopy={() => setIsCopied(true)}>
            <Tooltip
              title={isCopied ? '已复制' : '复制代码'}
              placement="right"
              onOpenChange={() => setIsCopied(false)}
            >
              <span className="component-meta-item-value">{introductionPath}</span>
            </Tooltip>
          </CopyToClipboard>
        </div>
      )}

      <div className="component-meta-item">
        <span className="component-meta-item-label">源码</span>
        <span className="component-meta-item-value">
          <GithubOutlined style={{ fontSize: 14, marginRight: 12 }} />
          <a target="_blank" href={gitlabAtomUrl} rel="noreferrer">
            {atomUrlName}
          </a>
        </span>
      </div>

      <div className="component-meta-item">
        <span className="component-meta-item-label">维护</span>
        <span className="component-meta-item-value">
          {maintainerUser ? (
            <Tooltip title="点击打开维科之家聊天会话。" placement="right">
              <a target="_blank" href={chatUrl} rel="noreferrer">
                <WechatWorkOutlined style={{ fontSize: 14, marginRight: 12 }} />
                {maintainerUser.userName} - {maintainerUser.email}
              </a>
            </Tooltip>
          ) : (
            '暂无维护人'
          )}
        </span>
      </div>

      {meta.frontmatter.version && (
        <div className="component-meta-item">
          <span className="component-meta-item-label">版本</span>
          <span className="component-meta-item-value danger">
            自 {meta.frontmatter.version} 起支持
          </span>
        </div>
      )}
    </div>
  );
}

export default ComponentMeta;
