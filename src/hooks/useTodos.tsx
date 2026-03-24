import { useEffect, useState } from "react";
import { Todo } from "../components/TodoList";
import { useSearchParams } from "react-router-dom";

const api_url = "http://127.0.0.1:8000/api/v1/todos/";

function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [syncFlag, setSyncFlag] = useState(false);
  const [searchValue, setSearchValue] = useSearchParams();
  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;
    fetch(api_url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch");
        }
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          setTodos(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (err.name !== "AbortError" && isMounted) {
          setError(true);
          setLoading(false);
        }
      });
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [syncFlag]);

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

  const getTodo = (pk: number) => {
    return todos.find((todo) => todo.pk === pk);
  };

  const addTodo = async (text: string) => {
    const res = await fetch(api_url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text, completed: false }),
    });
    const newTodo = await res.json();
    setTodos((prev) => [...prev, newTodo]);
  };

  const completeTodo = async (pk: number) => {
    const todo = getTodo(pk);
    if (!todo) {
      return;
    }
    const res = await fetch(`${api_url}${pk}/`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: true }),
    });
    const updated = await res.json();
    setTodos((prev) => prev.map((t) => (t.pk === pk ? updated : t)));
  };

  const editTodo = async (pk: number, text: string) => {
    const todo = getTodo(pk);
    if (!todo) {
      return;
    }
    const res = await fetch(`${api_url}${pk}/`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: text }),
    });
    const updated = await res.json();
    setTodos((prev) => prev.map((t) => (t.pk === pk ? updated : t)));
  };

  const deleteTodo = async (pk: number) => {
    const todo = getTodo(pk);
    if (!todo) {
      return;
    }
    await fetch(`${api_url}${pk}/`, {
      method: "DELETE",
    });
    setTodos((prev) => prev.filter((todo) => todo.pk !== pk));
  };

  const sincronizeTodos = () => {
    setLoading(true);
    setSyncFlag((prev) => !prev);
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
    setLoading,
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
