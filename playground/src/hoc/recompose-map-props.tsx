import { mapProps } from 'recompose';

import { FCCounter } from '../components';

// Props provided by the parent component
interface OuterProps {
  firstName: string;
  lastName: string;
  count: number;
  onIncrement: () => void;
}

// `mapProps` transforms the incoming props before they reach the base
// component, here it joins first and last name into the `label` prop
// expected by `FCCounter`
export const CounterWithMapProps = mapProps<
  React.ComponentProps<typeof FCCounter>,
  OuterProps
>(({ firstName, lastName, ...restProps }) => ({
  ...restProps,
  label: `${firstName} ${lastName}`,
}))(FCCounter);
