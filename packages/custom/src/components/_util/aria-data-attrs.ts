import type * as React from 'react';

export type HTMLAriaDataAttributes = React.AriaAttributes &
  Record<`data-${string}`, unknown> &
  Pick<React.HTMLAttributes<HTMLDivElement>, 'role'>;
