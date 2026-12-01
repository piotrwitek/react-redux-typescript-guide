import * as React from 'react';

import { CounterWithMapProps } from '../hoc';

export default () => {
  const [count, setCount] = React.useState(0);

  return (
    <CounterWithMapProps
      firstName={'John'}
      lastName={'Doe'}
      count={count}
      onIncrement={() => setCount(count + 1)}
    />
  );
};
