import { compose, withHandlers, withState } from 'recompose';

import { FCCounter } from '../components';

type HocProps = {
  label: string;
  initialCount?: number;
};

// Props injected by `withState` enhancer placed below in the enhancers chain
type StateProps = {
  count: number;
  setCount: (count: number) => number;
};

// Props injected by `withHandlers` enhancer
type HandlerProps = {
  onIncrement: () => void;
};

// `withHandlers` creates handler props using the current props (e.g. state updaters injected by other enhancers)
const enhance = compose<HocProps & StateProps & HandlerProps, HocProps>(
  withState<HocProps, number, 'count', 'setCount'>(
    'count',
    'setCount',
    ({ initialCount }) => initialCount || 0
  ),
  withHandlers<StateProps, HandlerProps>({
    onIncrement:
      ({ count, setCount }) =>
      () =>
        setCount(count + 1),
  })
);

export const FCCounterWithHandlers = enhance(FCCounter);
