import React from "react";
import { Todo } from "../components/TodoList";

type Action =
  | { type: typeof actionTypes.error; payload: unknown }
  | { type: typeof actionTypes.save; payload: Todo[] }
  | { type: typeof actionTypes.success; payload: Todo[] }
  | { type: typeof actionTypes.sincronize };

type State = {
  sincronizedItem: boolean;
  error: boolean;
  loading: boolean;
  item: Todo[];
};

function useLocalStorage(itemName: string, initialValue: Todo[]) {
  const [state, dispatch] = React.useReducer(
    reducer,
    initialState({ initialValue }),
  );
  const { sincronizedItem, error, loading, item } = state;

  // ACTION CREATORS
  const onError = (error: unknown) =>
    dispatch({
      type: actionTypes.error,
      payload: error,
    });

  const onSuccess = (item: Todo[]) =>
    dispatch({
      type: actionTypes.success,
      payload: item,
    });

  const onSave = (item: Todo[]) =>
    dispatch({
      type: actionTypes.save,
      payload: item,
    });

  const onSincronize = () =>
    dispatch({
      type: actionTypes.sincronize,
    });

  React.useEffect(() => {
    setTimeout(() => {
      try {
        const localStorageItem = localStorage.getItem(itemName);
        let parsedItem;

        if (!localStorageItem) {
          localStorage.setItem(itemName, JSON.stringify(initialValue));
          parsedItem = initialValue;
        } else {
          parsedItem = JSON.parse(localStorageItem);
        }

        onSuccess(parsedItem);
      } catch (error) {
        onError(error);
      }
    }, 3000);
  }, [sincronizedItem, itemName, initialValue]);

  const saveItem = (newItem: Todo[]) => {
    try {
      const stringifiedItem = JSON.stringify(newItem);
      localStorage.setItem(itemName, stringifiedItem);
      onSave(newItem);
    } catch (error) {
      onError(error);
    }
  };

  const sincronizeItem = () => {
    onSincronize();
  };

  return {
    item,
    saveItem,
    loading,
    error,
    sincronizeItem,
  };
}

const initialState = ({ initialValue }: { initialValue: Todo[] }) => ({
  sincronizedItem: true,
  error: false,
  loading: true,
  item: initialValue,
});

const actionTypes = {
  error: "ERROR",
  success: "SUCCESS",
  save: "SAVE",
  sincronize: "SINCRONIZE",
} as const;

const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case actionTypes.error:
      return { ...state, error: true };
    case actionTypes.success:
      return {
        ...state,
        error: false,
        loading: false,
        sincronizedItem: true,
        item: action.payload,
      };
    case actionTypes.save:
      return {
        ...state,
        item: action.payload,
      };
    case actionTypes.sincronize:
      return {
        ...state,
        sincronizedItem: false,
        loading: true,
      };
    default:
      return state;
  }
};

export { useLocalStorage };
