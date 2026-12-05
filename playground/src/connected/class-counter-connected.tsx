import * as React from 'react';
import Types from 'MyTypes';
import { connect } from 'react-redux';

import { countersActions, countersSelectors } from '../features/counters';

type OwnProps = {
  label: string;
};

type StateProps = {
  count: number;
};

type DispatchProps = {
  onIncrement: () => void;
};

type Props = StateProps & DispatchProps & OwnProps;

export class ClassCounterConnectedBase extends React.Component<Props> {
  // Instance members a parent can reach through a ref.
  // They stay fully typed because the ref is declared with
  // the wrapped class type (see the usage file).
  increment = () => {
    this.props.onIncrement();
  };

  getCount = () => this.props.count;

  render() {
    const { label, count } = this.props;

    return (
      <div>
        <span>
          {label}: {count}
        </span>
        <button type="button" onClick={this.increment}>
          {`Increment`}
        </button>
      </div>
    );
  }
}

const mapStateToProps = (state: Types.RootState): StateProps => ({
  count: countersSelectors.getReduxCounter(state.counters),
});

const dispatchProps: DispatchProps = {
  onIncrement: countersActions.increment,
};

// `connect` only forwards refs to the wrapped component instance
// when the `forwardRef` option is enabled, so a ref typed as the
// wrapped class gives typed access to its instance methods and
// properties (without the option the ref would point at the
// connect wrapper and stay unusable for instance access).
export const ClassCounterConnected = connect(
  mapStateToProps,
  dispatchProps,
  null,
  { forwardRef: true }
)(ClassCounterConnectedBase);
