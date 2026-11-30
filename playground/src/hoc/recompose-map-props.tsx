import React from 'react';
import { mapProps, withProps } from 'recompose';

// mapProps reshapes the props received from the consumer before passing
// them inward; the wrapped component only requires the inner props.
const mapLabelToCount = mapProps<{ count: number }, { label: string }>(
  ({ label }) => ({ count: label.length }),
);

const Counter = ({ count }: { count: number }) => (
  <button>{count}</button>
);

export const CounterWithMapProps = mapLabelToCount(Counter);

// withProps merges additional props into the wrapped component,
// optionally derived from the outer props.
const withDefaultCount = withProps<
  { count: number },
  { label: string; count?: number }
>(({ count }) => ({ count: count ?? 0 }));

const DefaultCounter = ({ count, label }: { count: number; label: string }) => (
  <button>{label}: {count}</button>
);

export const CounterWithDefaultCount = withDefaultCount(DefaultCounter);
