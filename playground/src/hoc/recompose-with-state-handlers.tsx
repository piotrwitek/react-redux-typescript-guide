import * as React from 'react';
import { withStateHandlers } from 'recompose';

import { FCCounter } from '../components';

type HocProps = {
  label: string;
  initialCount?: number;
};

type HocState = {
  count: number;
};

// State updater functions will be injected as handler props into the base component
type StateHandlers = {
  onIncrement: () => HocState;
};

// Adapter picking the props expected by FCCounter from the injected state and handlers
const FCCounterAdapter: React.FC<HocProps & HocState & StateHandlers> = ({
  label,
  count,
  onIncrement,
}) => <FCCounter label={label} count={count} onIncrement={onIncrement} />;

// `withStateHandlers` combines state and updaters in a single enhancer,
// the updaters are created once and never change (unlike `withHandlers`)
export const FCCounterWithStateHandlers = withStateHandlers<
  HocState,
  StateHandlers,
  HocProps
>(({ initialCount }) => ({ count: initialCount || 0 }), {
  onIncrement:
    ({ count }) =>
    () => ({ count: count + 1 }),
})(FCCounterAdapter);
