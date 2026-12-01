import { withHandlers } from 'recompose';

import { FCCounter } from '../components';

// Props provided by the parent component
interface OuterProps {
  label: string;
  count: number;
  step?: number;
  onCountChange: (count: number) => void;
}

// Props injected by the `withHandlers` enhancer
interface InjectedProps {
  onIncrement: () => void;
}

// `withHandlers` creates stable handler props from the current props,
// here it derives the `onIncrement` handler expected by `FCCounter`
export const CounterWithHandlers = withHandlers<OuterProps, InjectedProps>({
  onIncrement: ({ count, step = 1, onCountChange }) => () => {
    onCountChange(count + step);
  },
})(FCCounter);
