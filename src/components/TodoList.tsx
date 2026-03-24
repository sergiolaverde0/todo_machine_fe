import React from "react";
import "../styles/TodoList.css";

type Todo = {
  pk: number;
  text: string;
  completed: boolean;
};

type TodoListProps = {
  error: boolean;
  loading: boolean;
  searchText: string | null;
  totalTodos: number;
  searchedTodos: Todo[];
  render?: (todo: Todo) => React.ReactNode;
  children?: (todo: Todo) => React.ReactNode;
  onError: () => React.ReactNode;
  onLoading: () => React.ReactNode;
  onEmptyTodos: () => React.ReactNode;
  onEmptySearchResults: (searchText: string | null) => React.ReactNode;
};

function TodoList(props: TodoListProps) {
  const renderFunc = props.children || props.render;
  if (!renderFunc) {
    return null;
  }

  return (
    <section className="TodoList-container">
      {props.error && props.onError()}
      {props.loading && props.onLoading()}

      {!props.loading && !props.totalTodos && props.onEmptyTodos()}

      {!!props.totalTodos &&
        !props.searchedTodos.length &&
        props.onEmptySearchResults(props.searchText)}

      {!props.loading && !props.error && props.searchedTodos.map(renderFunc)}
    </section>
  );
}

export { TodoList, type Todo };
