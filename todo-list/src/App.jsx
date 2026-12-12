import { useEffect, useMemo, useState } from "react";
import { CheckCheck, ListTodo } from "lucide-react";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilters from "./components/TodoFilters";

const STORAGE_KEY = "minha-lista-de-tarefas";

const initialTodos = [
  { id: 1, text: "Organizar minhas tarefas da semana", completed: true },
  { id: 2, text: "Estudar React e componentes", completed: false },
  { id: 3, text: "Fazer uma pausa para descansar", completed: false },
];

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialTodos;
    } catch {
      return initialTodos;
    }
  });
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function addTodo(text) {
    const newTodo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setTodos((current) => [newTodo, ...current]);
  }

  function toggleTodo(id) {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function deleteTodo(id) {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  }

  const filteredTodos = useMemo(() => {
    if (filter === "pending") return todos.filter((todo) => !todo.completed);
    if (filter === "completed") return todos.filter((todo) => todo.completed);
    return todos;
  }, [todos, filter]);

  const completedCount = todos.filter((todo) => todo.completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <main className="page">
      <section className="todo-card">
        <Header />

        <div className="welcome">
          <div className="welcome-icon"><ListTodo size={23} /></div>
          <div>
            <p className="eyebrow">SEU ESPAÇO DE ORGANIZAÇÃO</p>
            <h2>Vamos tirar as ideias do papel?</h2>
            <p className="muted">Adicione suas tarefas e acompanhe seu progresso.</p>
          </div>
        </div>

        <TodoForm onAddTodo={addTodo} />

        <div className="stats" aria-label="Resumo das tarefas">
          <div className="stat">
            <span className="stat-number">{todos.length}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat">
            <span className="stat-number">{pendingCount}</span>
            <span className="stat-label">Pendentes</span>
          </div>
          <div className="stat">
            <span className="stat-number">{completedCount}</span>
            <span className="stat-label">Concluídas</span>
          </div>
        </div>

        <div className="list-heading">
          <div>
            <h3>Minhas tarefas</h3>
            <p className="muted small">Um passo de cada vez.</p>
          </div>
          <div className="completion-pill">
            <CheckCheck size={15} />
            {todos.length ? Math.round((completedCount / todos.length) * 100) : 0}% feito
          </div>
        </div>

        <TodoFilters
          activeFilter={filter}
          onChangeFilter={setFilter}
        />

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />

        <footer className="footer">Feito com foco e um passo de cada vez ✨</footer>
      </section>
    </main>
  );
}
