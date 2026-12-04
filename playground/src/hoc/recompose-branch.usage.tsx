import * as React from 'react';

import { FCCounterWithErrorBranch } from '../hoc';

export default () => {
  const [count, setCount] = React.useState(0);

  return (
    <FCCounterWithErrorBranch
      label={'FCCounterWithErrorBranch'}
      count={count}
      onIncrement={() => setCount(count + 1)}
      onReset={() => setCount(0)}
      hasError={count >= 5}
    />
  );
};
