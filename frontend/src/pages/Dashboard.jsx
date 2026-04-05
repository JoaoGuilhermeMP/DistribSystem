import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { produtoService } from "../services/api";

export default function Dashboard() {
  const [resumo, setResumo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    produtoService.resumo()
      .then((res) => setResumo(res.data))
      .catch((err) => setErro(err.message))
      .finally(() => setLoading(false));
  }, []);

  const cards = resumo
    ? [
        { label: "Produtos", valor: resumo.totalProdutos, to: "/produtos", cor: "border-brand-500" },
        { label: "Funcionários", valor: resumo.totalFuncionarios, to: "/funcionarios", cor: "border-blue-500" },
        { label: "Tipos de Item", valor: resumo.totalTiposItem, to: "/tipo-itens", cor: "border-emerald-500" },
        { label: "Tipos de Funcionário", valor: resumo.totalTiposFuncionario, to: "/tipo-funcionarios", cor: "border-purple-500" },
      ]
    : [];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl text-stone-100">Dashboard</h1>
        <p className="text-stone-500 text-sm mt-1">Visão geral do sistema</p>
      </div>

      {loading && (
        <div className="text-stone-500 text-sm">Carregando...</div>
      )}

      {erro && (
        <div className="bg-red-900/30 border border-red-800 text-red-300 px-4 py-3 rounded-lg text-sm">
          {erro}
        </div>
      )}

      {resumo && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {cards.map((card) => (
              <Link key={card.label} to={card.to}>
                <div className={`card p-5 border-t-2 ${card.cor} hover:bg-stone-800 transition-colors`}>
                  <p className="text-stone-400 text-xs mb-2">{card.label}</p>
                  <p className="text-3xl font-display text-stone-100">{card.valor}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card p-5">
              <h2 className="font-display text-lg text-stone-200 mb-4">Valor em Estoque</h2>
              <p className="text-2xl text-brand-400 font-display">
                {Number(resumo.valorEstoque).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
              </p>
              <p className="text-xs text-stone-500 mt-1">Soma de (preço × quantidade) de todos os produtos</p>
            </div>

            <div className="card p-5">
              <h2 className="font-display text-lg text-stone-200 mb-4">Menor Estoque</h2>
              {resumo.baixoEstoque.length === 0 ? (
                <p className="text-stone-500 text-sm">Nenhum produto cadastrado.</p>
              ) : (
                <ul className="space-y-2">
                  {resumo.baixoEstoque.map((p) => (
                    <li key={p.nome} className="flex justify-between text-sm">
                      <span className="text-stone-300">{p.nome}</span>
                      <span className={`font-medium ${p.quantidade_estoque < 10 ? "text-red-400" : "text-stone-400"}`}>
                        {p.quantidade_estoque} un.
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
