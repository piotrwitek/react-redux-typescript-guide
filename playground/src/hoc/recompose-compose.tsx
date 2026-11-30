import { compose, withState } from 'recompose';

// Props injected by the `withState` step of the chain
interface InjectedProps {
  count: number;
  onIncrement: () => void;
}

// `compose` chains enhancers into a single one.
// recompose types `compose` loosely (`...functions: Function[]`), so the
// chain's contract is expressed through the explicit type arguments below.
const enhanceCounter = compose<{}, InjectedProps>(
  withState<{}, number, 'count', 'onIncrement'>(
    'count',
    'onIncrement',
    () => 0,
  ),
);

export const StatelessCounter = () => null;

export const CounterWithCompose = enhanceCounter(StatelessCounter);
