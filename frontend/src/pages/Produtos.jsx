import { useEffect, useState, useCallback } from "react";
import { produtoService, tipoItemService } from "../services/api";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import Pagination from "../components/Pagination";
import Toast from "../components/Toast";

const EMPTY_FORM = { nome: "", preco: "", quantidade_estoque: "", id_tipo_item: "", fornecedor: "" };

export default function Produtos() {
  const [dados, setDados] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [tipos, setTipos] = useState([]);
  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [erroForm, setErroForm] = useState("");
  const [confirmId, setConfirmId] = useState(null);
  const [detalhe, setDetalhe] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    tipoItemService.listar(1, 100)
      .then((res) => setTipos(res.data.data))
      .catch(() => {});
  }, []);

  const buscarDados = useCallback(() => {
    setLoading(true);
    produtoService.listar(page)
      .then((res) => {
        setDados(res.data.data);
        setTotal(res.data.total);
        setTotalPages(res.data.totalPages);
      })
      .catch(() => setToast({ message: "Erro ao carregar dados.", type: "error" }))
      .finally(() => setLoading(false));
  }, [page]);

  useEffect(() => { buscarDados(); }, [buscarDados]);

  const abrirCriar = () => {
    setEditando(null);
    setForm(EMPTY_FORM);
    setErroForm("");
    setModalAberto(true);
  };

  const abrirEditar = (item) => {
    setEditando(item);
    setForm({
      nome: item.nome,
      preco: item.preco,
      quantidade_estoque: item.quantidade_estoque,
      id_tipo_item: item.id_tipo_item,
      fornecedor: item.fornecedor,
    });
    setErroForm("");
    setModalAberto(true);
  };

  const salvar = async () => {
    setErroForm("");
    try {
      if (editando) {
        await produtoService.atualizar(editando.id, form);
        setToast({ message: "Produto atualizado.", type: "success" });
      } else {
        await produtoService.criar(form);
        setToast({ message: "Produto criado.", type: "success" });
      }
      setModalAberto(false);
      buscarDados();
    } catch (err) {
      setErroForm(err.message);
    }
  };

  const confirmarExclusao = async () => {
    try {
      await produtoService.remover(confirmId);
      setToast({ message: "Produto removido.", type: "success" });
      setConfirmId(null);
      buscarDados();
    } catch (err) {
      setToast({ message: err.message, type: "error" });
      setConfirmId(null);
    }
  };

  const verDetalhe = (id) => {
    produtoService.buscarPorId(id)
      .then((res) => setDetalhe(res.data))
      .catch(() => setToast({ message: "Erro ao buscar detalhe.", type: "error" }));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl text-stone-100">Produtos</h1>
          <p className="text-stone-500 text-sm mt-1">{total} registro(s)</p>
        </div>
        <button onClick={abrirCriar} className="btn-primary">+ Novo Produto</button>
      </div>

      <div className="card overflow-hidden">
        {loading ? (
          <p className="p-6 text-stone-500 text-sm">Carregando...</p>
        ) : dados.length === 0 ? (
          <p className="p-6 text-stone-500 text-sm">Nenhum produto cadastrado.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-stone-800">
              <tr className="text-left text-stone-400 text-xs">
                <th className="px-4 py-3">Nome</th>
                <th className="px-4 py-3">Tipo</th>
                <th className="px-4 py-3">Fornecedor</th>
                <th className="px-4 py-3">Estoque</th>
                <th className="px-4 py-3">Preço</th>
                <th className="px-4 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {dados.map((item) => (
                <tr key={item.id} className="border-b border-stone-800/50 table-row-hover">
                  <td className="px-4 py-3 text-stone-200 font-medium">{item.nome}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 bg-stone-800 rounded-full text-xs text-stone-300">{item.tipo_nome || "—"}</span>
                  </td>
                  <td className="px-4 py-3 text-stone-400">{item.fornecedor}</td>
                  <td className="px-4 py-3">
                    <span className={`text-sm font-medium ${item.quantidade_estoque < 10 ? "text-red-400" : "text-stone-300"}`}>
                      {item.quantidade_estoque} {item.unidade_medida || ""}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-brand-400 font-medium">
                    {Number(item.preco).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => verDetalhe(item.id)} className="text-xs text-stone-400 hover:text-stone-200 transition-colors">Ver</button>
                      <button onClick={() => abrirEditar(item)} className="text-xs text-brand-400 hover:text-brand-300 transition-colors">Editar</button>
                      <button onClick={() => setConfirmId(item.id)} className="text-xs text-red-400 hover:text-red-300 transition-colors">Excluir</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <div className="px-4">
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </div>

      {modalAberto && (
        <Modal title={editando ? "Editar Produto" : "Novo Produto"} onClose={() => setModalAberto(false)}>
          <div className="space-y-4">
            <div>
              <label className="label">Nome do Produto *</label>
              <input className="input-field" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} placeholder="Ex: Queijo Mussarela, Presunto..." />
            </div>
            <div>
              <label className="label">Tipo de Item *</label>
              <select className="input-field" value={form.id_tipo_item} onChange={(e) => setForm({ ...form, id_tipo_item: e.target.value })}>
                <option value="">Selecione...</option>
                {tipos.map((t) => (
                  <option key={t.id} value={t.id}>{t.nome} ({t.unidade_medida})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Fornecedor *</label>
              <input className="input-field" value={form.fornecedor} onChange={(e) => setForm({ ...form, fornecedor: e.target.value })} placeholder="Nome do fornecedor" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Preço (R$) *</label>
                <input className="input-field" type="number" min="0" step="0.01" value={form.preco} onChange={(e) => setForm({ ...form, preco: e.target.value })} placeholder="0.00" />
              </div>
              <div>
                <label className="label">Quantidade em Estoque *</label>
                <input className="input-field" type="number" min="0" value={form.quantidade_estoque} onChange={(e) => setForm({ ...form, quantidade_estoque: e.target.value })} placeholder="0" />
              </div>
            </div>
            {erroForm && <p className="text-red-400 text-xs">{erroForm}</p>}
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setModalAberto(false)} className="btn-secondary">Cancelar</button>
              <button onClick={salvar} className="btn-primary">Salvar</button>
            </div>
          </div>
        </Modal>
      )}

      {confirmId && (
        <ConfirmDialog
          message="Tem certeza que deseja excluir este produto? Esta ação não poderá ser desfeita."
          onConfirm={confirmarExclusao}
          onCancel={() => setConfirmId(null)}
        />
      )}

      {detalhe && (
        <Modal title="Detalhes do Produto" onClose={() => setDetalhe(null)}>
          <dl className="space-y-3 text-sm">
            <div><dt className="label">Nome</dt><dd className="text-stone-200">{detalhe.nome}</dd></div>
            <div><dt className="label">Tipo de Item</dt><dd className="text-stone-200">{detalhe.tipo_nome || "—"}</dd></div>
            <div><dt className="label">Categoria</dt><dd className="text-stone-200">{detalhe.categoria || "—"}</dd></div>
            <div><dt className="label">Fornecedor</dt><dd className="text-stone-200">{detalhe.fornecedor}</dd></div>
            <div><dt className="label">Preço</dt><dd className="text-brand-400 font-medium">{Number(detalhe.preco).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</dd></div>
            <div><dt className="label">Estoque</dt><dd className="text-stone-200">{detalhe.quantidade_estoque} {detalhe.unidade_medida || ""}</dd></div>
            <div><dt className="label">Requer Refrigeração</dt><dd className="text-stone-200">{detalhe.requer_refrigeracao ? "❄ Sim" : "Não"}</dd></div>
          </dl>
          <div className="flex justify-end mt-5">
            <button onClick={() => setDetalhe(null)} className="btn-secondary">Fechar</button>
          </div>
        </Modal>
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
