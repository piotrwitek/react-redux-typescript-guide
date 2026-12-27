import {
  AsyncPanel,
  PureUserBadge,
  useCounter,
  useToggle,
} from './recompose-hooks';
import {
  InjectedToggleProps,
  composeHocs,
  withBranch,
  withPure,
  withToggle,
} from './recompose-hocs';

// --- Hooks usage (preferred for new code) -----------------------------------

export function TogglePanel(props: { label: string }) {
  const { isOpen, toggle } = useToggle();

  return (
    <section>
      <button type="button" onClick={toggle} aria-expanded={isOpen}>
        {props.label}
      </button>
      {isOpen ? <p>Details are visible.</p> : null}
    </section>
  );
}

export function CounterPanel(props: { initialCount?: number }) {
  const { count, increment, decrement, reset } = useCounter(
    props.initialCount
  );

  return (
    <section>
      <p>Count: {count}</p>
      <button type="button" onClick={decrement}>
        -
      </button>
      <button type="button" onClick={increment}>
        +
      </button>
      <button type="button" onClick={reset}>
        Reset
      </button>
    </section>
  );
}

// --- HOC usage (when props must be injected into an existing component) -----

interface DisclosureProps extends InjectedToggleProps {
  label: string;
}

function Disclosure(props: DisclosureProps) {
  const { label, isOpen, toggle } = props;

  return (
    <section>
      <button type="button" onClick={toggle} aria-expanded={isOpen}>
        {label}
      </button>
      {isOpen ? <p>Injected toggle state is open.</p> : null}
    </section>
  );
}

// `isOpen`, `toggle` and `setIsOpen` are injected: callers only pass
// `label` (and optionally `initialIsOpen`).
export const DisclosureWithToggle = withToggle(Disclosure);

interface MessageProps {
  isLoading: boolean;
  text: string;
}

function Message(props: MessageProps) {
  return <p>{props.text}</p>;
}

function LoadingMessage() {
  return <p>Loading...</p>;
}

// composeHocs(withPure(), withBranch(...))(Message)
//   === withPure()(withBranch(...)(Message))
export const MessageWithBranch = composeHocs<MessageProps>(
  withPure<MessageProps>(),
  withBranch<MessageProps>((props) => props.isLoading, LoadingMessage)
)(Message);

// --- Putting it together -----------------------------------------------------

export function RecomposeExamples() {
  return (
    <main>
      <PureUserBadge firstName="Ada" lastName="Lovelace" isAdmin />
      <TogglePanel label="Toggle with Hooks" />
      <CounterPanel initialCount={1} />
      <DisclosureWithToggle label="Toggle with HOC" initialIsOpen />
      <MessageWithBranch isLoading={false} text="Ready" />
      <AsyncPanel
        state={{ status: 'ready', data: ['first', 'second'] }}
        renderReady={(items) => (
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      />
    </main>
  );
}

// Type-level checks: these lines must NOT compile. If a refactor ever makes
// one of them valid, `tsc` fails on the unused @ts-expect-error directive.
export const invalidInitialIsOpen =
  // @ts-expect-error initialIsOpen must be a boolean, not a string
  <DisclosureWithToggle label="Invalid" initialIsOpen="yes" />;

export const invalidInjectedProp =
  // @ts-expect-error injected props cannot be passed by the caller
  <DisclosureWithToggle label="Invalid" isOpen />;
