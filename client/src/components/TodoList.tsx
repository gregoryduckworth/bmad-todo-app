import { useTodoStore } from '../store/todo-store.js';
import { TodoItem } from './TodoItem.js';

export function TodoList() {
  const todos = useTodoStore((s) => s.todos);

  return (
    <section aria-label="Todo list">
      <ul className="space-y-2">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {todos.length} {todos.length === 1 ? 'todo' : 'todos'}
      </p>
    </section>
  );
}
