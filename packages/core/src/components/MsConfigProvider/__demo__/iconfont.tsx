/**
 * title: iconfont
 * description: 自定义引入iconfont资源文件
 */
import { MsConfigProvider } from '@vibe-design/react-pro';
// @ts-ignore
import * as iconfont from '../../../assets/iconfontDevops.js';

const App = () => {
  return (
    <MsConfigProvider iconScriptUrl={[iconfont]}>
      <></>
    </MsConfigProvider>
  );
};

export default App;
