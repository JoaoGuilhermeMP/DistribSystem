import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { tipoFuncionarioService } from "../services/api";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import Pagination from "../components/Pagination";
import Toast from "../components/Toast";

const NIVEL_LABELS = {
  basico: "Básico",
  intermediario: "Intermediário",
  avancado: "Avançado",
  administrador: "Administrador",
};

const EMPTY_FORM = { nome: "", descricao: "", nivel_acesso: "basico", carga_horaria: "", salario_base: "" };

export default function TipoFuncionarios() {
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
    tipoFuncionarioService.listar(page)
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
      descricao: item.descricao,
      nivel_acesso: item.nivel_acesso,
      carga_horaria: item.carga_horaria,
      salario_base: item.salario_base,
    });
    setErroForm("");
    setModalAberto(true);
  };

  const salvar = async () => {
    setErroForm("");
    try {
      if (editando) {
        await tipoFuncionarioService.atualizar(editando.id, form);
        setToast({ message: "Tipo de funcionário atualizado.", type: "success" });
      } else {
        await tipoFuncionarioService.criar(form);
        setToast({ message: "Tipo de funcionário criado.", type: "success" });
      }
      setModalAberto(false);
      buscarDados();
    } catch (err) {
      setErroForm(err.message);
    }
  };

  const confirmarExclusao = async () => {
    try {
      await tipoFuncionarioService.remover(confirmId);
      setToast({ message: "Tipo de funcionário removido.", type: "success" });
      setConfirmId(null);
      buscarDados();
    } catch (err) {
      setToast({ message: err.message, type: "error" });
      setConfirmId(null);
    }
  };

  const verDetalhe = (id) => {
    tipoFuncionarioService.buscarPorId(id)
      .then((res) => setDetalhe(res.data))
      .catch(() => setToast({ message: "Erro ao buscar detalhe.", type: "error" }));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl text-stone-100">Tipos de Funcionário</h1>
          <p className="text-stone-500 text-sm mt-1">{total} registro(s)</p>
        </div>
        <button onClick={abrirCriar} className="btn-primary">+ Novo Tipo</button>
      </div>

      <div className="card overflow-hidden">
        {loading ? (
          <p className="p-6 text-stone-500 text-sm">Carregando...</p>
        ) : dados.length === 0 ? (
          <p className="p-6 text-stone-500 text-sm">Nenhum registro encontrado.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-stone-800">
              <tr className="text-left text-stone-400 text-xs">
                <th className="px-4 py-3">Nome</th>
                <th className="px-4 py-3">Nível</th>
                <th className="px-4 py-3">Carga Horária</th>
                <th className="px-4 py-3">Salário Base</th>
                <th className="px-4 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {dados.map((item) => (
                <tr key={item.id} className="border-b border-stone-800/50 table-row-hover">
                  <td className="px-4 py-3 text-stone-200 font-medium">{item.nome}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 bg-stone-800 rounded-full text-xs text-stone-300">
                      {NIVEL_LABELS[item.nivel_acesso]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-stone-400">{item.carga_horaria}h/sem</td>
                  <td className="px-4 py-3 text-stone-400">
                    {Number(item.salario_base).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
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
        <Modal title={editando ? "Editar Tipo" : "Novo Tipo de Funcionário"} onClose={() => setModalAberto(false)}>
          <div className="space-y-4">
            <div>
              <label className="label">Nome *</label>
              <input className="input-field" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} placeholder="Ex: Vendedor, Operador..." />
            </div>
            <div>
              <label className="label">Descrição *</label>
              <textarea className="input-field resize-none" rows={3} value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} placeholder="Descreva as responsabilidades..." />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Nível de Acesso *</label>
                <select className="input-field" value={form.nivel_acesso} onChange={(e) => setForm({ ...form, nivel_acesso: e.target.value })}>
                  <option value="basico">Básico</option>
                  <option value="intermediario">Intermediário</option>
                  <option value="avancado">Avançado</option>
                  <option value="administrador">Administrador</option>
                </select>
              </div>
              <div>
                <label className="label">Carga Horária (h/sem) *</label>
                <input className="input-field" type="number" min="1" max="44" value={form.carga_horaria} onChange={(e) => setForm({ ...form, carga_horaria: e.target.value })} placeholder="44" />
              </div>
            </div>
            <div>
              <label className="label">Salário Base (R$) *</label>
              <input className="input-field" type="number" min="0" step="0.01" value={form.salario_base} onChange={(e) => setForm({ ...form, salario_base: e.target.value })} placeholder="1500.00" />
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
          message="Tem certeza que deseja excluir este tipo de funcionário? Esta ação não poderá ser desfeita."
          onConfirm={confirmarExclusao}
          onCancel={() => setConfirmId(null)}
        />
      )}

      {detalhe && (
        <Modal title="Detalhes do Tipo" onClose={() => setDetalhe(null)}>
          <dl className="space-y-3 text-sm">
            <div><dt className="label">Nome</dt><dd className="text-stone-200">{detalhe.nome}</dd></div>
            <div><dt className="label">Descrição</dt><dd className="text-stone-200">{detalhe.descricao}</dd></div>
            <div><dt className="label">Nível de Acesso</dt><dd className="text-stone-200">{NIVEL_LABELS[detalhe.nivel_acesso]}</dd></div>
            <div><dt className="label">Carga Horária</dt><dd className="text-stone-200">{detalhe.carga_horaria}h/semana</dd></div>
            <div><dt className="label">Salário Base</dt><dd className="text-stone-200">{Number(detalhe.salario_base).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</dd></div>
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
