import { HashRouter, Route, Routes } from "react-router-dom";
import { HomeView } from "./HomeView";
import { EditView } from "./EditView";
import { NotFoundView } from "./NotFoundView";
import { NewView } from "./NewView";

function Router() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/new" element={<NewView />} />
        <Route path="/edit/:pk" element={<EditView />} />
        <Route path="*" element={<NotFoundView />} />
      </Routes>
    </HashRouter>
  );
}

export { Router };
