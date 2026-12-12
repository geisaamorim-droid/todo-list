import { Check, Trash2 } from "lucide-react";

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? "is-completed" : ""}`}>
      <button
        type="button"
        className="check-button"
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? "Marcar como pendente" : "Marcar como concluída"}
        aria-pressed={todo.completed}
      >
        {todo.completed && <Check size={15} />}
      </button>

      <span className="todo-text">{todo.text}</span>

      <button
        type="button"
        className="delete-button"
        onClick={() => onDelete(todo.id)}
        aria-label={`Excluir tarefa: ${todo.text}`}
        title="Excluir tarefa"
      >
        <Trash2 size={17} />
      </button>
    </li>
  );
}
