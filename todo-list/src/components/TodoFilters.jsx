const filters = [
  { id: "all", label: "Todas" },
  { id: "pending", label: "Pendentes" },
  { id: "completed", label: "Concluídas" },
];

export default function TodoFilters({ activeFilter, onChangeFilter }) {
  return (
    <nav className="filters" aria-label="Filtrar tarefas">
      {filters.map((filter) => (
        <button
          key={filter.id}
          type="button"
          className={`filter-button ${activeFilter === filter.id ? "active" : ""}`}
          onClick={() => onChangeFilter(filter.id)}
          aria-pressed={activeFilter === filter.id}
        >
          {filter.label}
        </button>
      ))}
    </nav>
  );
}
