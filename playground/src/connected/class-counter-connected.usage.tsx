import * as React from 'react';

import { ClassCounter } from '../components';
import {
  ClassCounterConnected,
  ClassCounterConnectedBase,
} from './class-counter-connected';

// Refs are an escape hatch: prefer props and callbacks for
// parent-child communication, and reach for instance access
// only for imperative actions (focus, scroll, media playback,
// or triggering a child's own behaviour like below).
export class ClassCounterConnectedUsage extends React.Component {
  // Plain class component: the ref is typed with the class itself.
  private plainRef = React.createRef<ClassCounter>();

  // Connected class component: `connect` returns a wrapper, but with
  // the `forwardRef` option enabled it forwards the ref to the wrapped
  // instance, so the ref is typed with the wrapped class and its
  // instance members stay accessible without casts.
  private connectedRef = React.createRef<ClassCounterConnectedBase>();

  handleIncrementBoth = () => {
    // `current` is null until mount (and after unmount),
    // so always guard before calling instance members.
    if (this.plainRef.current) {
      this.plainRef.current.handleIncrement();
    }
    if (this.connectedRef.current) {
      this.connectedRef.current.increment();
    }
  };

  render() {
    return (
      <div>
        <ClassCounter ref={this.plainRef} label={'PlainClassCounter'} />
        <ClassCounterConnected
          ref={this.connectedRef}
          label={'ConnectedClassCounter'}
        />
        <button type="button" onClick={this.handleIncrementBoth}>
          {`Increment both via refs`}
        </button>
      </div>
    );
  }
}

export default () => <ClassCounterConnectedUsage />;
