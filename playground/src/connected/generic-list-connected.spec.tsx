import React from 'react';
import { createStore, combineReducers } from 'redux';
import { Provider } from 'react-redux';
import { render, cleanup, screen } from '@testing-library/react';

import { ConnectedTodoList } from './generic-list-connected';

const reducer = combineReducers({
  todos: combineReducers({
    todos: (
      state: Array<{ id: string; title: string; completed: boolean }> = [],
      action: any
    ) => state,
    todosFilter: (state: string = '', action: any) => state,
  }),
});

afterEach(cleanup);

test('renders todos selected from the store with a typed itemRenderer', () => {
  renderWithRedux(
    <ConnectedTodoList
      itemRenderer={item => <div key={item.id}>{item.title}</div>}
    />,
    {
      initialState: {
        todos: {
          todos: [
            { id: '1', title: 'Learn generics', completed: true },
            { id: '2', title: 'Connect the list', completed: false },
          ],
          todosFilter: '',
        },
      },
    }
  );

  expect(screen.getByText('Learn generics')).toBeTruthy();
  expect(screen.getByText('Connect the list')).toBeTruthy();
});

// Redux Provider utility (same pattern as fc-counter-connected-own-props.spec)
function renderWithRedux(
  jsx: JSX.Element,
  options: { initialState?: object } = {}
) {
  const store = createStore(reducer, options.initialState);
  const view = render(<Provider store={store}>{jsx}</Provider>);

  return {
    view,
    store,
  };
}
