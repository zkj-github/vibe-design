import type { PopoverProps } from 'antd';
import type { ReactNode, Ref } from 'react';
import type { EditConfig } from '../MsInstance/types';
import type { MsFormProps } from '@vibe-design/react-pro';
import type { ModeType } from '@msxf/antd-ms-cloud/hooks/useModeRender';

export type MsPresetResourceTagsProps = ResourceTagsEditorProps | ResourceTagsReadProps;

export type MsPresetResourceTagsRef = Ref<any>;

export interface ResourceTagsEditorProps {
  mode?: ModeType;
  value?: string;
  onChange?: (value?: string) => void;
  // 渲染类型
  renderType?: 'button' | 'clear' | 'all' | 'field';
}

export interface ResourceTagsReadProps {
  mode?: ModeType;
  value?: string;
  onChange?: (value?: string) => void;
  resource?: ResourceType;
  onRefresh?: () => void;
  readonly?: boolean;
  editable?: EditConfig<any>;
}

export interface ResourceTagsTableCellProps {
  resource?: ResourceType;
  onRefresh?: () => void;
  hideEditInTable?: boolean;
  popoverProps?: PopoverProps;
}

export interface ResourceTagsSearchFormProps {
  initialValues?: MsFormProps['initialValues'];
  onFinish?: MsFormProps['onFinish'];
  onReset?: () => void;
  onClose?: () => void;
}

export interface ResourceTagsFieldsProps {
  value?: TagItem[];
  onChange?: (value: TagItem[]) => void;
  name?: string;
}

type TagType = {
  key: string;
  value: string;
};

export interface ResourceTagsModalProps {
  gri?: string;
  tags: TagType[];
  presetTags: TagType[];
  title?: ReactNode;
}

export type TagItem = {
  type: string;
  key?: string;
  value?: string;
  presetKey?: string;
  presetValue?: string;
};

export interface ResourceType {
  tenantId: string;
  globalResourceIdentity: string;
  resourceTypeId: number;
  resourceCode: string;
  resourceName: string;
  resourceCreateTime: string;
  resourceMetadata: string | Record<string, any>;
  resourceStatus: number;
  azone: string;
  resourceTypeModel: ResourceTypeModel;
  resourceGroupModel: ResourceGroupModel;
  resourceTags: ResourceTag[];
  presetTagModels: ResourceTag[];
  id: number;
  deleted: number;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
  switchId?: string;
  resourceUrl?: string;
}

interface ResourceTag {
  resourceId: number;
  tagKey: string;
  tagValue: string;
  systemFlag: number;
  id: number;
  deleted: number;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
}

interface ResourceGroupModel {
  groupName: string;
  groupCode: string;
  groupId: string;
  groupStatus: number;
  tenantId: string;
  countResource: number;
  countUserPolicy: number;
  countGroupPolicy: number;
  id: number;
  deleted: number;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
}

interface ResourceTypeModel {
  resourceTypeCode: string;
  resourceTypeName: string;
  resourceProviderId: number;
  resourceProviderModel: ResourceProviderModel;
  resourceAbilityModels: ResourceAbilityModel[];
  resourceClassName: string;
  resourceExpressionDefine: string;
  id: number;
  deleted: number;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
  redirectUrl?: string;
}

interface ResourceAbilityModel {
  resourceTypeId: number;
  abilityCode: string;
  abilityType: number;
  id: number;
  deleted: number;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
}

interface ResourceProviderModel {
  serviceCode: string;
  resourceProductionCode: string;
  resourceProviderToken: string;
  id: number;
  deleted: number;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
}
