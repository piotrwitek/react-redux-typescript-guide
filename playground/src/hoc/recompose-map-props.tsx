import { mapProps } from 'recompose';

import { FCCounter } from '../components';

type HocProps = {
  firstName: string;
  lastName: string;
  count: number;
  onIncrement: () => void;
};

type CounterProps = {
  label: string;
  count: number;
  onIncrement: () => void;
};

// `mapProps` transforms the incoming props before they reach the base component,
// here it joins `firstName` and `lastName` into a single `label` prop
export const FCCounterWithFullNameLabel = mapProps<CounterProps, HocProps>(
  ({ firstName, lastName, ...restProps }) => ({
    ...restProps,
    label: `${firstName} ${lastName}`,
  })
)(FCCounter);
