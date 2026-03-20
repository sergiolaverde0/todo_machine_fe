import "../styles/TodoCounter.css";

type TodoCounterProps = {
  totalTodos: number;
  completedTodos: number;
  loading: boolean;
};

function TodoCounter({
  totalTodos,
  completedTodos,
  loading,
}: TodoCounterProps) {
  return (
    <h2 className={`TodoCounter ${!!loading && "TodoCounter--loading"}`}>
      Has completado {completedTodos} de {totalTodos} TODOs
    </h2>
  );
}

export { TodoCounter };
