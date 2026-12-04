import * as React from 'react';
import { withState } from 'recompose';

import { FCCounter } from '../components';

// These props will be injected into the base component
interface InjectedProps {
  count: number;
  setCount: (count: number) => number;
}

type HocProps = {
  label: string;
  // here you can extend hoc with new props
  initialCount?: number;
};

// Adapter mapping the injected `count` and `setCount` props to the props expected by FCCounter
const FCCounterAdapter: React.FC<HocProps & InjectedProps> = ({
  label,
  count,
  setCount,
}) => (
  <FCCounter
    label={label}
    count={count}
    onIncrement={() => setCount(count + 1)}
  />
);

// `withState` is a recompose counterpart of the hand-written `withState` HOC from the previous section
export const FCCounterWithState = withState<
  HocProps,
  number,
  'count',
  'setCount'
>(
  'count',
  'setCount',
  ({ initialCount }) => initialCount || 0
)(FCCounterAdapter);
