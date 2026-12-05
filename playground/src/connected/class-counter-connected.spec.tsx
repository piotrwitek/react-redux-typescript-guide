import * as React from 'react';
import { createStore, combineReducers } from 'redux';
import { Provider } from 'react-redux';
import { render, fireEvent, cleanup, screen, act } from '@testing-library/react';

import { countersReducer } from '../features/counters';
import {
  ClassCounterConnected,
  ClassCounterConnectedBase,
} from './class-counter-connected';
import { ClassCounterConnectedUsage } from './class-counter-connected.usage';

const reducer = combineReducers({
  counters: countersReducer,
});

afterEach(cleanup);

test('parent can call instance methods on plain and connected class components via refs', () => {
  renderWithRedux(<ClassCounterConnectedUsage />);

  fireEvent.click(screen.getByText('Increment both via refs'));

  expect(screen.getByText(/PlainClassCounter/).textContent).toBe(
    'PlainClassCounter: 1'
  );
  expect(screen.getByText(/ConnectedClassCounter/).textContent).toBe(
    'ConnectedClassCounter: 1'
  );
});

test('ref to a connected class component exposes its typed instance members', () => {
  const ref = React.createRef<ClassCounterConnectedBase>();
  renderWithRedux(<ClassCounterConnected ref={ref} label={'Counter 1'} />);

  expect(ref.current).not.toBeNull();
  expect(ref.current && ref.current.getCount()).toBe(0);

  if (ref.current) {
    const instance = ref.current;
    act(() => {
      instance.increment();
    });
  }
  expect(screen.getByText(/Counter 1/).textContent).toBe('Counter 1: 1');
  expect(ref.current && ref.current.getCount()).toBe(1);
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
