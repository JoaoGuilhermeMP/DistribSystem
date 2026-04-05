import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Funcionarios from "./pages/Funcionarios";
import TipoFuncionarios from "./pages/TipoFuncionarios";
import Produtos from "./pages/Produtos";
import TipoItens from "./pages/TipoItens";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="funcionarios" element={<Funcionarios />} />
          <Route path="tipo-funcionarios" element={<TipoFuncionarios />} />
          <Route path="produtos" element={<Produtos />} />
          <Route path="tipo-itens" element={<TipoItens />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
