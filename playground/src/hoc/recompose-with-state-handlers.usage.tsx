import * as React from 'react';

import { FCCounterWithStateHandlers } from '../hoc';

export default () => (
  <FCCounterWithStateHandlers
    label={'FCCounterWithStateHandlers'}
    initialCount={0}
  />
);
