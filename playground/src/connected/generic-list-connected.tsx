import * as React from 'react';
import Types from 'MyTypes';
import { connect, ConnectedProps } from 'react-redux';

import { GenericList } from '../components';
import { todosSelectors } from '../features/todos';
import { Todo } from '../features/todos/models';

// `connect` cannot infer the type parameter of a generic component, so
// connecting `GenericList` directly would erase `T` and `items` /
// `itemRenderer` would no longer be checked against each other.
// The fix is a small factory: `T` is fixed by the selector you pass in,
// and the connected component keeps `itemRenderer` fully typed.
export function createConnectedGenericList<T>(
  selectItems: (state: Types.RootState) => T[]
) {
  const mapStateToProps = (state: Types.RootState) => ({
    items: selectItems(state),
  });

  const connector = connect(mapStateToProps);

  type PropsFromRedux = ConnectedProps<typeof connector>;

  type OwnProps = {
    itemRenderer: (item: T) => JSX.Element;
  };

  const List = (props: PropsFromRedux & OwnProps) => (
    <GenericList<T> items={props.items} itemRenderer={props.itemRenderer} />
  );

  return connector(List);
}

// `T` is inferred as `Todo` from the selector, so `item` inside
// `itemRenderer` is typed as `Todo` at the call site (see the usage file)
export const ConnectedTodoList = createConnectedGenericList<Todo>(state =>
  todosSelectors.getFilteredTodos(state.todos)
);
