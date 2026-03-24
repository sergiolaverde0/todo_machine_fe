import "../styles/TodoSearch.css";
import { SetURLSearchParams } from "react-router-dom";

type TodoSearchProps = {
  searchValue: string | null;
  setSearchValue: SetURLSearchParams;
  loading: boolean;
};

function TodoSearch({ searchValue, setSearchValue, loading }: TodoSearchProps) {
  const onSearchValueChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.value);
    const value = event.target.value;
    if (value) {
      setSearchValue({ text: value });
    } else {
      setSearchValue({});
    }
  };

  return (
    <input
      className="TodoSearch"
      placeholder="Cebolla"
      value={searchValue ?? ""}
      onChange={onSearchValueChange}
      disabled={loading}
    />
  );
}

export { TodoSearch };
