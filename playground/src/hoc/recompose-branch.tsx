import { branch, renderComponent } from 'recompose';

import { ErrorMessage, FCCounter } from '../components';

type HocProps = {
  label: string;
  count: number;
  onIncrement: () => void;
  onReset: () => void;
  hasError?: boolean;
};

// `branch` applies a different enhancer depending on a props test,
// here it renders the `ErrorMessage` component instead of the counter when `hasError` is set
export const FCCounterWithErrorBranch = branch<HocProps>(
  ({ hasError }) => Boolean(hasError),
  renderComponent(ErrorMessage)
)(FCCounter);
