import { SearchOutlined } from '@ant-design/icons';
import { Card, Col, Divider, Input, Row, Tag, Typography } from 'antd';
import { Link, useIntl, useSidebarData } from 'dumi';
import React, { memo, useMemo, useState } from 'react';
import './index.less';

const { Title } = Typography;

const Overview: React.FC = () => {
  const data = useSidebarData();

  const { locale } = useIntl();

  const [search, setSearch] = useState<string>('');

  const sectionRef = React.useRef<HTMLElement>(null);

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
    if (event.keyCode === 13 && search.trim().length) {
      sectionRef.current?.querySelector<HTMLElement>('.components-overview-card')?.click();
    }
  };

  const groups = useMemo<{ title: string; children: any[] }[]>(
    () =>
      data
        .filter((item) => item?.title && !item.title?.endsWith('总览'))
        .map<{ title: string; children: any[] }>((item) => ({
          title: item?.title as string,
          children: item.children.map((child: any) => ({
            title: child.frontmatter?.title,
            subtitle: child.frontmatter.subtitle,
            cover:
              child.frontmatter.cover ||
              'https://mdn.alipayobjects.com/huamei_7uahnr/afts/img/A*uae3QbkNCm8AAAAAAAAAAAAADrJ8AQ/original',
            link: child.link,
          })),
        })),
    [data, locale],
  );

  return (
    <section ref={sectionRef} className="markdown component-overview">
      <Divider />
      <Input
        size="large"
        value={search}
        placeholder="搜索组件"
        onChange={(e) => {
          setSearch(e.target.value);
        }}
        onKeyDown={onKeyDown}
        autoFocus // eslint-disable-line jsx-a11y/no-autofocus
        suffix={<SearchOutlined />}
      />
      <Divider />
      {groups
        .filter((i) => i?.title)
        .map((group) => {
          const components = group?.children?.filter(
            (component) =>
              !search.trim() ||
              component?.title?.toLowerCase()?.includes(search.trim().toLowerCase()) ||
              (component?.subtitle || '').toLowerCase().includes(search.trim().toLowerCase()),
          );
          return components?.length ? (
            <div key={group?.title}>
              <Title level={2} className="group-title">
                <span className="group-title-text">{group?.title}</span>
                <Tag>{components.length}</Tag>
              </Title>
              <Row gutter={[24, 24]}>
                {components.map((component) => {
                  const url = `${component.link}/`;

                  /** Link 不能跳转到外链 */
                  const ComponentLink = !url.startsWith('http') ? Link : 'a';

                  return (
                    <Col xs={24} sm={12} lg={8} xl={6} key={component?.title}>
                      <ComponentLink to={url} href={url}>
                        <Card
                          styles={{
                            body: {
                              backgroundRepeat: 'no-repeat',
                              backgroundPosition: 'bottom right',
                              backgroundImage: `url(${component?.tag || ''})`,
                            },
                          }}
                          size="small"
                          title={
                            <div>
                              {component?.title} {component.subtitle}
                            </div>
                          }
                          className="overview-card"
                        >
                          <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <img
                              className="overview-card-img"
                              src={component.cover}
                              alt={component?.title}
                            />
                          </div>
                        </Card>
                      </ComponentLink>
                    </Col>
                  );
                })}
              </Row>
            </div>
          ) : null;
        })}
    </section>
  );
};

export default memo(Overview);
