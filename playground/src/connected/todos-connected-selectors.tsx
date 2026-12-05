import Types from 'MyTypes';
import { connect } from 'react-redux';

import { todosActions, todosSelectors } from '../features/todos';
import { TodosList } from '../components';

// Feature selectors accept the feature state (`TodosState`), so
// `mapStateToProps` adapts the root state by passing the feature
// slice in. The composed selectors (`getFilteredTodos`,
// `getTodosSummary`) memoize their derivations, so this mapping
// stays cheap even though it runs on every store change.
const mapStateToProps = (state: Types.RootState) => ({
  todos: todosSelectors.getFilteredTodos(state.todos),
  activeCount: todosSelectors.getTodosSummary(state.todos).activeCount,
  completedCount: todosSelectors.getTodosSummary(state.todos)
    .completedCount,
});

const dispatchProps = {
  onToggle: todosActions.toggle,
};

export const TodosConnectedSelectors = connect(
  mapStateToProps,
  dispatchProps
)(TodosList);
