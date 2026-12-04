import * as React from 'react';

import { FCCounterWithFullNameLabel } from '../hoc';

export default () => {
  const [count, setCount] = React.useState(0);

  return (
    <FCCounterWithFullNameLabel
      firstName={'John'}
      lastName={'Doe'}
      count={count}
      onIncrement={() => setCount(count + 1)}
    />
  );
};
