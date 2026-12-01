import * as React from 'react';

import { CounterWithHandlers } from '../hoc';

export default () => {
  const [count, setCount] = React.useState(0);

  return (
    <CounterWithHandlers
      label={'CounterWithHandlers'}
      count={count}
      step={5}
      onCountChange={setCount}
    />
  );
};
