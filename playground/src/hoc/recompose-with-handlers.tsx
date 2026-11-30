import React from 'react';
import { withHandlers } from 'recompose';

// Props injected by recompose's withHandlers and consumed by the wrapped component
interface InjectedProps {
  onIncrement: () => void;
  onReset: () => void;
}

const Counter = ({ onIncrement, onReset }: InjectedProps) => (
  <>
    <button onClick={onIncrement}>+</button>
    <button onClick={onReset}>reset</button>
  </>
);

// `withHandlers` adds event-handler props and removes them from the
// wrapped component's prop requirements.
export const CounterWithHandlers = withHandlers<{}, InjectedProps>({
  onIncrement: () => () => {},
  onReset: () => () => {},
})(Counter);
