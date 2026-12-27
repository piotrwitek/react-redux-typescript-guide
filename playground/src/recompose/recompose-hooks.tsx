import React, {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react';

/**
 * Modern equivalents of the most common `recompose` helpers.
 *
 * Recompose is no longer actively maintained: its author recommends Hooks
 * instead (https://github.com/acdlite/recompose). New code therefore does
 * not need a `recompose` dependency to get the same composition patterns:
 *
 *   withState / withStateHandlers -> useState / useReducer (custom hook)
 *   withHandlers                  -> useCallback
 *   withProps / mapProps          -> derived values (useMemo when costly)
 *   branch / renderComponent      -> conditional rendering
 *   renderNothing                 -> returning `null`
 *   lifecycle                     -> useEffect (with cleanup)
 *   pure                          -> React.memo
 *   compose                       -> composing custom hooks / HOCs
 */

// ---------------------------------------------------------------------------
// withStateHandlers -> custom hook built on useState + useCallback
// ---------------------------------------------------------------------------

export interface ToggleState {
  isOpen: boolean;
  toggle: () => void;
  setIsOpen: (isOpen: boolean) => void;
}

export function useToggle(initialIsOpen = false): ToggleState {
  const [isOpen, setIsOpen] = useState(initialIsOpen);

  // Functional update: the handler never closes over a stale `isOpen`,
  // which is what `withStateHandlers` guaranteed for `toggle`.
  const toggle = useCallback(() => {
    setIsOpen((previous) => !previous);
  }, []);

  return { isOpen, toggle, setIsOpen };
}

// ---------------------------------------------------------------------------
// withState + withHandlers -> useReducer with a discriminated action union
// ---------------------------------------------------------------------------

type CounterAction =
  | { type: 'increment' }
  | { type: 'decrement' }
  | { type: 'reset'; initialCount: number };

function counterReducer(state: number, action: CounterAction): number {
  switch (action.type) {
    case 'increment':
      return state + 1;
    case 'decrement':
      return state - 1;
    case 'reset':
      return action.initialCount;
    default:
      return state;
  }
}

export interface CounterState {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export function useCounter(initialCount = 0): CounterState {
  const [count, dispatch] = useReducer(counterReducer, initialCount);

  const increment = useCallback(() => dispatch({ type: 'increment' }), []);
  const decrement = useCallback(() => dispatch({ type: 'decrement' }), []);
  const reset = useCallback(
    () => dispatch({ type: 'reset', initialCount }),
    [initialCount]
  );

  return { count, increment, decrement, reset };
}

// ---------------------------------------------------------------------------
// lifecycle (componentDidMount / componentDidUpdate / componentWillUnmount)
// -> useEffect with a cleanup function
// ---------------------------------------------------------------------------

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}

// ---------------------------------------------------------------------------
// withProps / mapProps -> derive props where they are used.
// Only reach for useMemo when the derivation is actually expensive;
// a plain expression is the direct equivalent of `mapProps`.
// ---------------------------------------------------------------------------

export interface UserBadgeProps {
  firstName: string;
  lastName: string;
  isAdmin?: boolean;
}

export function UserBadge(props: UserBadgeProps) {
  const { firstName, lastName, isAdmin = false } = props;

  const displayName = useMemo(
    () => `${firstName} ${lastName}`.trim(),
    [firstName, lastName]
  );
  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();

  return (
    <span>
      <span aria-hidden="true">{initials}</span> {displayName}
      {isAdmin ? ' (admin)' : null}
    </span>
  );
}

// pure -> React.memo (shallow props comparison, same contract as `pure`)
export const PureUserBadge = React.memo(UserBadge);

// ---------------------------------------------------------------------------
// branch + renderComponent + renderNothing -> conditional rendering over a
// discriminated union. The union makes illegal states unrepresentable:
// e.g. there is no way to pass `data` while `status` is `'loading'`.
// ---------------------------------------------------------------------------

export type AsyncState<TData> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'empty' }
  | { status: 'ready'; data: TData };

export interface AsyncPanelProps<TData> {
  state: AsyncState<TData>;
  renderReady: (data: TData) => React.ReactNode;
}

export function AsyncPanel<TData>(props: AsyncPanelProps<TData>) {
  const { state, renderReady } = props;

  switch (state.status) {
    case 'loading':
      return <p>Loading...</p>;
    case 'error':
      return <p role="alert">{state.message}</p>;
    case 'empty':
      return null; // renderNothing
    case 'ready':
      return <>{renderReady(state.data)}</>;
    default:
      return null;
  }
}
