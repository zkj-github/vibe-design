// import { useDevopsLayoutContext } from '../../MsDevopsLayout/context';
import type { MsTableProps } from '../types';

/**
 * 本 hook 是帮助 sticky=true 转化成合适的配置，降低配置的复杂度
 */
function useSticky<P, R, D>(props: MsTableProps<P, R, D>): MsTableProps<P, R, D>['sticky'] {
  const { sticky } = props;
  // const layout = useMsLayout();
  // const devopsLayout = useDevopsLayoutContext();

  if (sticky === true) {
    // if (devopsLayout.inContext) {
    //   const devopsLayoutPadding = 16;
    //   return {
    //     offsetHeader: -devopsLayoutPadding,
    //     offsetScroll: -devopsLayoutPadding,
    //     offsetSummary: -devopsLayoutPadding,
    //     getContainer() {
    //       return devopsLayout?.pageRef?.current ?? document.body;
    //     },
    //   };
    // }
  }

  return sticky;
}

export default useSticky;
