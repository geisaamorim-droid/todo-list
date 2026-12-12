import { useState } from "react";
import { Plus } from "lucide-react";

export default function TodoForm({ onAddTodo }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedText = text.trim();
    if (!trimmedText) return;
    onAddTodo(trimmedText);
    setText("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Qual tarefa você deseja adicionar?"
        aria-label="Nova tarefa"
        maxLength={120}
      />
      <button type="submit" className="add-button">
        <Plus size={18} />
        <span>Adicionar</span>
      </button>
    </form>
  );
}
