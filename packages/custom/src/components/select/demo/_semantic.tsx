import React from 'react';
import { Select } from '@vibe-design/react';

import SelectSemanticTemplate from '../../../common/SelectSemanticTemplate';

const App: React.FC = () => {
  return (
    <SelectSemanticTemplate
      component={Select}
      componentName="Select"
      prefix="prefix"
      style={{ width: 300 }}
      multipleProps={{ mode: 'multiple' }}
      options={[
        { value: 'aojunhao123', label: 'aojunhao123' },
        { value: 'thinkasany', label: 'thinkasany' },
        { value: 'meet-student', label: 'meet-student' },
      ]}
    />
  );
};

export default App;
