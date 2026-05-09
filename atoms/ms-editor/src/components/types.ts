export type MsBaseProps<Props> = Props & {
  /** 组件的渲染模式类型 */
  mode?: 'edit' | 'read';
};
