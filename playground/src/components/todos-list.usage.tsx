import * as React from 'react';

import { TodosList } from '.';

export default () => (
  <TodosList
    todos={[
      { id: '1', title: 'Learn selectors', completed: true },
      { id: '2', title: 'Compose selectors', completed: false },
    ]}
    activeCount={1}
    completedCount={1}
    onToggle={() => undefined}
  />
);
