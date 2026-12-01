import * as React from 'react';
import { withState } from 'recompose';

// Props provided by the parent component
interface OuterProps {
  label: string;
  initialCount?: number;
}

// Props injected by the `withState` enhancer
// (the updater prop type matches the signature used by `@types/recompose`)
interface InjectedProps {
  count: number;
  setCount: (count: number) => number;
}

type CounterProps = OuterProps & InjectedProps;

const Counter: React.FC<CounterProps> = ({ label, count, setCount }) => (
  <div>
    <span>
      {label}: {count}
    </span>
    <button type="button" onClick={() => setCount(count + 1)}>
      {`Increment`}
    </button>
  </div>
);

// `withState` adds a `count` state value and a `setCount` updater prop,
// which are removed from the props expected by the parent component
export const CounterWithState = withState<
  OuterProps,
  number,
  'count',
  'setCount'
>(
  'count',
  'setCount',
  ({ initialCount = 0 }) => initialCount
)(Counter);
