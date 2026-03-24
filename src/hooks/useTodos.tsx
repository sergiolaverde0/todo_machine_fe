import { useLocalStorage } from "./useLocalStorage";
import { Todo } from "../components/TodoList";
import { useSearchParams } from "react-router-dom";

function useTodos() {
  const {
    item: todos,
    saveItem: saveTodos,
    sincronizeItem: sincronizeTodos,
    loading,
    error,
  } = useLocalStorage("TODOS_V1", []);
  const [searchValue, setSearchValue] = useSearchParams();

  const completedTodos = todos.filter((todo: Todo) => !!todo.completed).length;
  const totalTodos = todos.length;

  let searchedTodos = [];

  if (!searchValue.get("text")) {
    searchedTodos = todos;
  } else {
    searchedTodos = todos.filter((todo: Todo) => {
      const todoText = todo.text.toLowerCase();
      const searchText = searchValue.get("text")!.toLowerCase();
      return todoText.includes(searchText);
    });
  }

  const addTodo = (text: string) => {
    const newTodos = [...todos];
    newTodos.push({
      completed: false,
      text,
      id: Date.now().toString(16),
    });
    saveTodos(newTodos);
  };

  const getTodo = (id: string) => {
    return todos.find((todo) => todo.id === id);
  };

  const completeTodo = (id: string) => {
    const todoIndex = todos.findIndex((todo: Todo) => todo.id === id);
    const newTodos = [...todos];
    newTodos[todoIndex].completed = true;
    saveTodos(newTodos);
  };

  const deleteTodo = (id: string) => {
    const todoIndex = todos.findIndex((todo: Todo) => todo.id === id);
    const newTodos = [...todos];
    newTodos.splice(todoIndex, 1);
    saveTodos(newTodos);
  };

  const editTodo = (id: string, text: string) => {
    const todoIndex = todos.findIndex((todo: Todo) => todo.id === id);
    const newTodos = [...todos];
    newTodos[todoIndex].text = text;
    saveTodos(newTodos);
  };

  const state = {
    loading,
    error,
    totalTodos,
    completedTodos,
    searchValue: searchValue.get("text"),
    searchedTodos,
    getTodo,
  };

  const stateUpdaters = {
    setSearchValue,
    addTodo,
    completeTodo,
    deleteTodo,
    editTodo,
    sincronizeTodos,
  };

  return { state, stateUpdaters };
}

export { useTodos };
