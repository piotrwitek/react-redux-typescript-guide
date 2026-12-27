import React from 'react';
import { useToggle } from './recompose-hooks';

/**
 * Typed HOC equivalents for codebases that still inject props through
 * higher-order components (for example when wrapping class components or
 * third-party components). Each HOC removes the props it injects from the
 * public props with `Omit`, so callers are neither required nor allowed
 * to pass them -- the same guarantee `compose<InnerProps, OuterProps>`
 * provided in recompose, without the extra dependency.
 */

// ---------------------------------------------------------------------------
// withStateHandlers -> withToggle HOC (implemented with Hooks inside)
// ---------------------------------------------------------------------------

export interface InjectedToggleProps {
  isOpen: boolean;
  toggle: () => void;
  setIsOpen: (isOpen: boolean) => void;
}

export function withToggle<BaseProps extends InjectedToggleProps>(
  BaseComponent: React.ComponentType<BaseProps>
) {
  type HocProps = Omit<BaseProps, keyof InjectedToggleProps> & {
    initialIsOpen?: boolean;
  };

  function WithToggle(props: HocProps) {
    const { initialIsOpen = false, ...restProps } = props;
    const { isOpen, toggle, setIsOpen } = useToggle(initialIsOpen);

    return (
      <BaseComponent
        {...(restProps as BaseProps)}
        isOpen={isOpen}
        toggle={toggle}
        setIsOpen={setIsOpen}
      />
    );
  }

  WithToggle.displayName = `withToggle(${
    BaseComponent.displayName || BaseComponent.name || 'Component'
  })`;

  return WithToggle;
}

// ---------------------------------------------------------------------------
// branch(test, renderComponent(Fallback)) -> withBranch HOC.
// Props are unchanged, so this HOC composes with other same-props HOCs.
// ---------------------------------------------------------------------------

export type Hoc<Props> = (
  BaseComponent: React.ComponentType<Props>
) => React.ComponentType<Props>;

export function withBranch<Props extends object>(
  test: (props: Props) => boolean,
  FallbackComponent: React.ComponentType<Props>
): Hoc<Props> {
  return function branchHoc(BaseComponent) {
    function WithBranch(props: Props) {
      return test(props) ? (
        <FallbackComponent {...props} />
      ) : (
        <BaseComponent {...props} />
      );
    }

    WithBranch.displayName = `withBranch(${
      BaseComponent.displayName || BaseComponent.name || 'Component'
    })`;

    return WithBranch;
  };
}

// ---------------------------------------------------------------------------
// pure -> withPure HOC backed by React.PureComponent
// ---------------------------------------------------------------------------

export function withPure<Props extends object>(): Hoc<Props> {
  return function pureHoc(BaseComponent) {
    // PureComponent performs the same shallow props comparison as
    // recompose's `pure` (and as React.memo does for function components).
    class WithPure extends React.PureComponent<Props> {
      static displayName = `withPure(${
        BaseComponent.displayName || BaseComponent.name || 'Component'
      })`;

      render() {
        return <BaseComponent {...this.props} />;
      }
    }

    return WithPure;
  };
}

// ---------------------------------------------------------------------------
// compose -> composeHocs for same-props HOCs.
// HOCs apply right-to-left, exactly like recompose's `compose`:
// composeHocs(a, b)(Base) === a(b(Base)).
// HOCs that inject props (like withToggle) change the props type, so nest
// those explicitly instead of forcing them through a generic compose.
// ---------------------------------------------------------------------------

export function composeHocs<Props extends object>(
  ...hocs: Array<Hoc<Props>>
): Hoc<Props> {
  return function composedHoc(BaseComponent) {
    return hocs.reduceRight<React.ComponentType<Props>>(
      (Component, hoc) => hoc(Component),
      BaseComponent
    );
  };
}
