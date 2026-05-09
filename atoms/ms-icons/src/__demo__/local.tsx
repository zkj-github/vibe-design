/**
 * title: 本地图标
 * description: 本地svg使用
 */
import { MsSvg } from '@vibe-design/icons';
import { ReactComponent as AskQuestionSvg } from './AskQuestion.svg';

const App = () => {
  return <MsSvg component={AskQuestionSvg} />;
};

export default App;
