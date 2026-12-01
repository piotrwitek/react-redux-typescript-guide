import { compose, pure, withHandlers, withState } from 'recompose';

import { FCCounter } from '../components';

// Props provided by the parent component
interface OuterProps {
  label: string;
  initialCount?: number;
}

// Props injected by the `withState` enhancer
// (the updater prop type matches the signature used by `@types/recompose`)
interface StateProps {
  count: number;
  setCount: (count: number) => number;
}

// Props injected by the `withHandlers` enhancer
interface HandlerProps {
  onIncrement: () => void;
}

// All props received by the base component
type CounterProps = OuterProps & StateProps & HandlerProps;

// `compose` combines multiple enhancers into a single one - together with
// `withState` and `withHandlers` it is a complete replacement of the
// hand-written `withState` HOC from the previous section
const enhance = compose<CounterProps, OuterProps>(
  withState<OuterProps, number, 'count', 'setCount'>(
    'count',
    'setCount',
    ({ initialCount = 0 }) => initialCount
  ),
  withHandlers<StateProps, HandlerProps>({
    onIncrement: ({ count, setCount }) => () => {
      setCount(count + 1);
    },
  }),
  pure
);

export const CounterWithCompose = enhance(FCCounter);
