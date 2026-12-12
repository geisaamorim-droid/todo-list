import { ClipboardList } from "lucide-react";
import TodoItem from "./TodoItem";

export default function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><ClipboardList size={24} /></div>
        <strong>Nenhuma tarefa por aqui</strong>
        <p>Quando houver tarefas nesta categoria, elas aparecerão aqui.</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
