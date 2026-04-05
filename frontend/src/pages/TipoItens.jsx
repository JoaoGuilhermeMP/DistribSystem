import { useEffect, useState, useCallback } from "react";
import { tipoItemService } from "../services/api";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import Pagination from "../components/Pagination";
import Toast from "../components/Toast";

const UNIDADES = ["kg", "g", "l", "ml", "unidade", "caixa", "pacote"];
const EMPTY_FORM = { nome: "", unidade_medida: "kg", categoria: "", descricao: "", requer_refrigeracao: false };

export default function TipoItens() {
  const [dados, setDados] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [erroForm, setErroForm] = useState("");
  const [confirmId, setConfirmId] = useState(null);
  const [detalhe, setDetalhe] = useState(null);
  const [toast, setToast] = useState(null);

  const buscarDados = useCallback(() => {
    setLoading(true);
    tipoItemService.listar(page)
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
      unidade_medida: item.unidade_medida,
      categoria: item.categoria,
      descricao: item.descricao,
      requer_refrigeracao: Boolean(item.requer_refrigeracao),
    });
    setErroForm("");
    setModalAberto(true);
  };

  const salvar = async () => {
    setErroForm("");
    try {
      if (editando) {
        await tipoItemService.atualizar(editando.id, form);
        setToast({ message: "Tipo de item atualizado.", type: "success" });
      } else {
        await tipoItemService.criar(form);
        setToast({ message: "Tipo de item criado.", type: "success" });
      }
      setModalAberto(false);
      buscarDados();
    } catch (err) {
      setErroForm(err.message);
    }
  };

  const confirmarExclusao = async () => {
    try {
      await tipoItemService.remover(confirmId);
      setToast({ message: "Tipo de item removido.", type: "success" });
      setConfirmId(null);
      buscarDados();
    } catch (err) {
      setToast({ message: err.message, type: "error" });
      setConfirmId(null);
    }
  };

  const verDetalhe = (id) => {
    tipoItemService.buscarPorId(id)
      .then((res) => setDetalhe(res.data))
      .catch(() => setToast({ message: "Erro ao buscar detalhe.", type: "error" }));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl text-stone-100">Tipos de Item</h1>
          <p className="text-stone-500 text-sm mt-1">{total} registro(s)</p>
        </div>
        <button onClick={abrirCriar} className="btn-primary">+ Novo Tipo</button>
      </div>

      <div className="card overflow-hidden">
        {loading ? (
          <p className="p-6 text-stone-500 text-sm">Carregando...</p>
        ) : dados.length === 0 ? (
          <p className="p-6 text-stone-500 text-sm">Nenhum tipo de item cadastrado.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-stone-800">
              <tr className="text-left text-stone-400 text-xs">
                <th className="px-4 py-3">Nome</th>
                <th className="px-4 py-3">Categoria</th>
                <th className="px-4 py-3">Unidade</th>
                <th className="px-4 py-3">Refrigeração</th>
                <th className="px-4 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {dados.map((item) => (
                <tr key={item.id} className="border-b border-stone-800/50 table-row-hover">
                  <td className="px-4 py-3 text-stone-200 font-medium">{item.nome}</td>
                  <td className="px-4 py-3 text-stone-400">{item.categoria}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 bg-stone-800 rounded-full text-xs text-stone-300">{item.unidade_medida}</span>
                  </td>
                  <td className="px-4 py-3">
                    {item.requer_refrigeracao ? (
                      <span className="text-xs text-blue-400">❄ Sim</span>
                    ) : (
                      <span className="text-xs text-stone-500">Não</span>
                    )}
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
        <Modal title={editando ? "Editar Tipo de Item" : "Novo Tipo de Item"} onClose={() => setModalAberto(false)}>
          <div className="space-y-4">
            <div>
              <label className="label">Nome *</label>
              <input className="input-field" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} placeholder="Ex: Laticínio, Embutido..." />
            </div>
            <div>
              <label className="label">Categoria *</label>
              <input className="input-field" value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })} placeholder="Ex: Frios, Grãos, Bebidas..." />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Unidade de Medida *</label>
                <select className="input-field" value={form.unidade_medida} onChange={(e) => setForm({ ...form, unidade_medida: e.target.value })}>
                  {UNIDADES.map((u) => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <div className="flex flex-col justify-center">
                <label className="label">Requer Refrigeração</label>
                <label className="flex items-center gap-2 cursor-pointer mt-1">
                  <input
                    type="checkbox"
                    checked={form.requer_refrigeracao}
                    onChange={(e) => setForm({ ...form, requer_refrigeracao: e.target.checked })}
                    className="w-4 h-4 accent-brand-500"
                  />
                  <span className="text-sm text-stone-300">Sim, requer refrigeração</span>
                </label>
              </div>
            </div>
            <div>
              <label className="label">Descrição *</label>
              <textarea className="input-field resize-none" rows={3} value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} placeholder="Descreva este tipo de item..." />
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
          message="Tem certeza que deseja excluir este tipo de item? Produtos vinculados impedirão a exclusão."
          onConfirm={confirmarExclusao}
          onCancel={() => setConfirmId(null)}
        />
      )}

      {detalhe && (
        <Modal title="Detalhes do Tipo de Item" onClose={() => setDetalhe(null)}>
          <dl className="space-y-3 text-sm">
            <div><dt className="label">Nome</dt><dd className="text-stone-200">{detalhe.nome}</dd></div>
            <div><dt className="label">Categoria</dt><dd className="text-stone-200">{detalhe.categoria}</dd></div>
            <div><dt className="label">Unidade de Medida</dt><dd className="text-stone-200">{detalhe.unidade_medida}</dd></div>
            <div><dt className="label">Requer Refrigeração</dt><dd className="text-stone-200">{detalhe.requer_refrigeracao ? "❄ Sim" : "Não"}</dd></div>
            <div><dt className="label">Descrição</dt><dd className="text-stone-200">{detalhe.descricao}</dd></div>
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
