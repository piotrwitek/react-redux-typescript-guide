import { createSelector } from 'reselect';

import { TodosState } from './reducer';

// Selectors are written against the feature state (`TodosState`),
// not the root state. Connected components adapt the root state
// by passing their feature slice in, e.g.
// `getFilteredTodos(state.todos)` — see
// `connected/todos-connected-selectors.tsx`.

// Input selectors: read raw slices of the feature state.
export const getTodos = (state: TodosState) => state.todos;

export const getTodosFilter = (state: TodosState) => state.todosFilter;

// Composed selectors: memoized derivations built from the input
// selectors above. They only recompute when their inputs change.
export const getFilteredTodos = createSelector(getTodos, getTodosFilter, (todos, todosFilter) => {
  switch (todosFilter) {
    case 'completed':
      return todos.filter(t => t.completed);
    case 'active':
      return todos.filter(t => !t.completed);

    default:
      return todos;
  }
});

export const getActiveTodos = createSelector(getTodos, todos =>
  todos.filter(t => !t.completed)
);

export const getCompletedTodos = createSelector(getTodos, todos =>
  todos.filter(t => t.completed)
);

// Selectors can also compose other composed selectors: the counts
// below derive from `getActiveTodos` / `getCompletedTodos`, so the
// filtering work is shared instead of repeated.
export const getActiveTodosCount = createSelector(
  getActiveTodos,
  activeTodos => activeTodos.length
);

export const getCompletedTodosCount = createSelector(
  getCompletedTodos,
  completedTodos => completedTodos.length
);

export const getTodosSummary = createSelector(
  getActiveTodosCount,
  getCompletedTodosCount,
  (activeCount, completedCount) => ({
    activeCount,
    completedCount,
    totalCount: activeCount + completedCount,
  })
);
