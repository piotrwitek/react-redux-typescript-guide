import React from 'react';
import { createStore, combineReducers } from 'redux';
import { Provider } from 'react-redux';
import { render, fireEvent, cleanup, screen, act } from '@testing-library/react';

import {
  todosActions,
  todosReducer,
  todosSelectors,
} from '../features/todos';
import { TodosFilter } from '../features/todos/models';
import { TodosConnectedSelectors } from './todos-connected-selectors';

const reducer = combineReducers({
  todos: todosReducer,
});

const initialTodos = [
  { id: '1', title: 'Learn selectors', completed: true },
  { id: '2', title: 'Compose selectors', completed: false },
  { id: '3', title: 'Adapt RootState', completed: false },
];

afterEach(cleanup);

test('renders todos and counts derived by composed selectors', () => {
  renderWithRedux(<TodosConnectedSelectors />, {
    initialState: {
      todos: { todos: initialTodos, todosFilter: TodosFilter.All },
    },
  });

  expect(screen.getByText('[x] Learn selectors')).toBeTruthy();
  expect(screen.getByText('[ ] Compose selectors')).toBeTruthy();
  expect(screen.getByText('Active: 2, Completed: 1')).toBeTruthy();
});

test('toggling a todo updates the composed counts', () => {
  renderWithRedux(<TodosConnectedSelectors />, {
    initialState: {
      todos: { todos: initialTodos, todosFilter: TodosFilter.All },
    },
  });

  fireEvent.click(screen.getByText('[ ] Compose selectors'));

  expect(screen.getByText('[x] Compose selectors')).toBeTruthy();
  expect(screen.getByText('Active: 1, Completed: 2')).toBeTruthy();
});

test('filter changes flow through getFilteredTodos', () => {
  const { store } = renderWithRedux(<TodosConnectedSelectors />, {
    initialState: {
      todos: { todos: initialTodos, todosFilter: TodosFilter.All },
    },
  });

  act(() => {
    store.dispatch(todosActions.changeFilter(TodosFilter.Active));
  });

  expect(screen.queryByText('[x] Learn selectors')).toBeNull();
  expect(screen.getByText('[ ] Adapt RootState')).toBeTruthy();
});

test('composed selectors memoize and share derivations', () => {
  const state = { todos: initialTodos, todosFilter: TodosFilter.All };

  const summary = todosSelectors.getTodosSummary(state);
  expect(summary).toEqual({ activeCount: 2, completedCount: 1, totalCount: 3 });

  // Same inputs -> same memoized result object, no recomputation.
  const recomputations = todosSelectors.getTodosSummary.recomputations();
  expect(todosSelectors.getTodosSummary(state)).toBe(summary);
  expect(todosSelectors.getTodosSummary.recomputations()).toBe(
    recomputations
  );

  // A new todos array invalidates the chain exactly once.
  const nextState = {
    ...state,
    todos: [...initialTodos, { id: '4', title: 'Ship it', completed: false }],
  };
  expect(todosSelectors.getTodosSummary(nextState).totalCount).toBe(4);
  expect(todosSelectors.getTodosSummary.recomputations()).toBe(
    recomputations + 1
  );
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
