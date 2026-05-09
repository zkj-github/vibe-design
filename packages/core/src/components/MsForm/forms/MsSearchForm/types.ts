import type { MsFormColumns, MsFormProps } from '@vibe-design/react-pro';

export type MsSearchFormProps<P, R, D> = MsFormProps<P, R, D> & {
  submitLoading?: boolean;
  mountInitialValues?: D;
  defaultCollapsed?: boolean;
  hiddenColumns?: MsFormColumns<D>;
  onSubmit?: () => void;
};
