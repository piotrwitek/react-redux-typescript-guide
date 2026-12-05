import * as React from 'react';

import { ConnectedTodoList } from './generic-list-connected';

// `item` is inferred as `Todo` — no annotation and no `any` needed,
// because `ConnectedTodoList` was created with `T = Todo`
export default () => (
  <ConnectedTodoList
    itemRenderer={item => (
      <div key={item.id}>
        {item.completed ? '✓' : '○'} {item.title}
      </div>
    )}
  />
);
