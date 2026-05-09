import React from 'react';
import { TimePicker } from '@vibe-design/react';

import { PickerSemanticTemplate } from '../../date-picker/demo/_semantic';

const App: React.FC = () => {
  return (
    <PickerSemanticTemplate
      singleComponent={['TimePicker', TimePicker]}
      multipleComponent={['TimePicker.RangePicker', TimePicker.RangePicker]}
      ignoreSemantics={['popup.header', 'popup.body']}
    />
  );
};

export default App;
