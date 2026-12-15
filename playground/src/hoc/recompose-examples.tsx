import * as React from 'react';
import {
  compose,
  withHandlers,
  withProps,
  withState,
  withStateHandlers,
} from 'recompose';

// ---------------------------------------------------------------
// 1. Counter example — compose + withState + withHandlers + withProps
// ---------------------------------------------------------------

// Props supplied by the consumer (NOT injected by recompose).
interface CounterOwnProps {
  title: string;
  initialCount?: number;
  step?: number;
}

// Props injected into the view by the recompose enhancers.
interface CounterInjectedProps {
  count: number;
  setCount: (count: number) => void;
  onIncrement: () => void;
  onReset: () => void;
  label: string;
}

interface CounterProps extends CounterOwnProps, CounterInjectedProps {}

const CounterView: React.FC<CounterProps> = ({
  count,
  label,
  onIncrement,
  onReset,
}) => (
  <section>
    <h3>{label}</h3>
    <p>Current count: {count}</p>
    <button type="button" onClick={onIncrement}>
      Increment
    </button>
    <button type="button" onClick={onReset}>
      Reset
    </button>
  </section>
);

// `withState` injects `count` and `setCount` and removes them from
// the props the consumer must provide.
const withCounterState = withState<
  CounterOwnProps,
  number,
  'count',
  'setCount'
>('count', 'setCount', ({ initialCount = 0 }) => initialCount);

// `withHandlers` injects `onIncrement` and `onReset`.
const withCounterHandlers = withHandlers<
  CounterOwnProps & CounterInjectedProps,
  { onIncrement: () => void; onReset: () => void }
>({
  onIncrement:
    ({ count, setCount, step = 1 }) =>
    () => {
      setCount(count + step);
    },
  onReset:
    ({ initialCount = 0, setCount }) =>
    () => {
      setCount(initialCount);
    },
});

// `withProps` injects `label`.
const withCounterLabel = withProps<
  { label: string },
  CounterOwnProps & CounterInjectedProps
>(({ count, title }) => ({
  label: `${title}: ${count}`,
}));

// `compose` applies all enhancers together.
// The resulting enhanced component only requires the consumer props.
const enhanceCounter = compose<CounterProps, CounterOwnProps>(
  withCounterState,
  withCounterHandlers,
  withCounterLabel
);

export const RecomposeCounter = enhanceCounter(CounterView);

// ---------------------------------------------------------------
// 2. Toggle example — withStateHandlers
// ---------------------------------------------------------------

// Props supplied by the consumer.
interface ToggleOwnProps {
  label: string;
  initiallyOpen?: boolean;
}

// State managed by `withStateHandlers`.
interface ToggleState {
  isOpen: boolean;
}

// Props injected into the view by recompose.
interface ToggleInjectedProps {
  isOpen: boolean;
  toggle: () => Partial<ToggleState>;
  close: () => Partial<ToggleState>;
}

interface ToggleProps extends ToggleOwnProps, ToggleInjectedProps {}

const ToggleView: React.FC<ToggleProps> = ({
  close,
  isOpen,
  label,
  toggle,
}) => (
  <section>
    <button type="button" onClick={toggle}>
      {label}
    </button>
    {isOpen && (
      <button type="button" onClick={close}>
        Close
      </button>
    )}
  </section>
);

// `withStateHandlers` manages `isOpen` state and injects `toggle`/`close`.
// Each state updater `(state, props)` returns a handler function that returns `Partial<ToggleState>`.
const withToggleState = withStateHandlers<
  ToggleState,
  {
    toggle: () => Partial<ToggleState>;
    close: () => Partial<ToggleState>;
  },
  ToggleOwnProps
>(
  ({ initiallyOpen = false }) => ({
    isOpen: initiallyOpen,
  }),
  {
    toggle:
      ({ isOpen }) =>
      () => ({
        isOpen: !isOpen,
      }),
    close: () => () => ({
      isOpen: false,
    }),
  }
);

export const RecomposeToggle = withToggleState(ToggleView);
