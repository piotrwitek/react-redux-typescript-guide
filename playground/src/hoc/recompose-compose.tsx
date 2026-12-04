import { compose, pure, withHandlers, withState } from 'recompose';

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

// `compose` combines multiple enhancers into a single one (applied from right to left),
// `pure` prevents re-renders when neither props nor state changed
// - together they are a declarative replacement of the hand-written `withState` HOC from the previous sections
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
  }),
  pure
);

export const FCCounterComposed = enhance(FCCounter);
