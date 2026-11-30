import React from 'react';
import { withState } from 'recompose';

// Props injected by recompose's withState and consumed by the wrapped component
interface InjectedProps {
  count: number;
  onIncrement: (count: number) => number;
}

const Counter = ({ count, onIncrement }: InjectedProps) => (
  <button onClick={() => onIncrement(count + 1)} disabled={count === 0}>
    {count}
  </button>
);

// `withState` adds `count` and `onIncrement` and removes them from the
// wrapped component's prop requirements.
export const CounterWithState = withState<
  {},
  number,
  'count',
  'onIncrement'
>('count', 'onIncrement', () => 0)(Counter);
