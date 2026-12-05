import * as React from 'react';

import { Todo } from '../features/todos/models';

type Props = {
  todos: Todo[];
  activeCount: number;
  completedCount: number;
  onToggle: (id: string) => void;
};

export const TodosList: React.FC<Props> = ({
  todos,
  activeCount,
  completedCount,
  onToggle,
}) => (
  <div>
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <button type="button" onClick={() => onToggle(todo.id)}>
            {todo.completed ? `[x] ${todo.title}` : `[ ] ${todo.title}`}
          </button>
        </li>
      ))}
    </ul>
    <span>
      {`Active: ${activeCount}, Completed: ${completedCount}`}
    </span>
  </div>
);
