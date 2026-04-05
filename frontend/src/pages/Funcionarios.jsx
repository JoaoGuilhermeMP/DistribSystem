import { useEffect, useState, useCallback } from "react";
import { funcionarioService, tipoFuncionarioService } from "../services/api";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import Pagination from "../components/Pagination";
import Toast from "../components/Toast";

const EMPTY_FORM = { nome: "", cpf: "", email: "", telefone: "", data_admissao: "", id_tipo_funcionario: "" };

export default function Funcionarios() {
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
    tipoFuncionarioService.listar(1, 100)
      .then((res) => setTipos(res.data.data))
      .catch(() => {});
  }, []);

  const buscarDados = useCallback(() => {
    setLoading(true);
    funcionarioService.listar(page)
      .then((res) => {
        setDados(res.data.data);
        setTotal(res.data.total);
        setTotalPages(res.data.totalPages);
      })
      .catch(() => setToast({ message: "Erro ao carregar dados.", type: "error" }))
      .finally(() => setLoading(false));
  }, [page]);

  useEffect(() => { buscarDados(); }, [buscarDados]);

  const formatarCPF = (cpf) => {
    const limpo = cpf.replace(/\D/g, "").slice(0, 11);
    return limpo.replace(/(\d{3})(\d{3})(\d{3})(\d{0,2})/, (_, a, b, c, d) =>
      d ? `${a}.${b}.${c}-${d}` : c ? `${a}.${b}.${c}` : b ? `${a}.${b}` : a
    );
  };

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
      cpf: formatarCPF(item.cpf),
      email: item.email,
      telefone: item.telefone,
      data_admissao: item.data_admissao ? item.data_admissao.split("T")[0] : "",
      id_tipo_funcionario: item.id_tipo_funcionario,
    });
    setErroForm("");
    setModalAberto(true);
  };

  const salvar = async () => {
    setErroForm("");
    try {
      if (editando) {
        await funcionarioService.atualizar(editando.id, form);
        setToast({ message: "Funcionário atualizado.", type: "success" });
      } else {
        await funcionarioService.criar(form);
        setToast({ message: "Funcionário criado.", type: "success" });
      }
      setModalAberto(false);
      buscarDados();
    } catch (err) {
      setErroForm(err.message);
    }
  };

  const confirmarExclusao = async () => {
    try {
      await funcionarioService.remover(confirmId);
      setToast({ message: "Funcionário removido.", type: "success" });
      setConfirmId(null);
      buscarDados();
    } catch (err) {
      setToast({ message: err.message, type: "error" });
      setConfirmId(null);
    }
  };

  const verDetalhe = (id) => {
    funcionarioService.buscarPorId(id)
      .then((res) => setDetalhe(res.data))
      .catch(() => setToast({ message: "Erro ao buscar detalhe.", type: "error" }));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl text-stone-100">Funcionários</h1>
          <p className="text-stone-500 text-sm mt-1">{total} registro(s)</p>
        </div>
        <button onClick={abrirCriar} className="btn-primary">+ Novo Funcionário</button>
      </div>

      <div className="card overflow-hidden">
        {loading ? (
          <p className="p-6 text-stone-500 text-sm">Carregando...</p>
        ) : dados.length === 0 ? (
          <p className="p-6 text-stone-500 text-sm">Nenhum funcionário cadastrado.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-stone-800">
              <tr className="text-left text-stone-400 text-xs">
                <th className="px-4 py-3">Nome</th>
                <th className="px-4 py-3">CPF</th>
                <th className="px-4 py-3">E-mail</th>
                <th className="px-4 py-3">Tipo</th>
                <th className="px-4 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {dados.map((item) => (
                <tr key={item.id} className="border-b border-stone-800/50 table-row-hover">
                  <td className="px-4 py-3 text-stone-200 font-medium">{item.nome}</td>
                  <td className="px-4 py-3 text-stone-400 font-mono text-xs">{formatarCPF(item.cpf)}</td>
                  <td className="px-4 py-3 text-stone-400">{item.email}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 bg-stone-800 rounded-full text-xs text-stone-300">{item.tipo_nome || "—"}</span>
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
        <Modal title={editando ? "Editar Funcionário" : "Novo Funcionário"} onClose={() => setModalAberto(false)}>
          <div className="space-y-4">
            <div>
              <label className="label">Nome completo *</label>
              <input className="input-field" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} placeholder="Nome do funcionário" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">CPF *</label>
                <input className="input-field" value={form.cpf} onChange={(e) => setForm({ ...form, cpf: formatarCPF(e.target.value) })} placeholder="000.000.000-00" maxLength={14} />
              </div>
              <div>
                <label className="label">Telefone *</label>
                <input className="input-field" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} placeholder="(41) 99999-0000" />
              </div>
            </div>
            <div>
              <label className="label">E-mail *</label>
              <input className="input-field" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="funcionario@email.com" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Data de Admissão</label>
                <input className="input-field" type="date" value={form.data_admissao} onChange={(e) => setForm({ ...form, data_admissao: e.target.value })} />
              </div>
              <div>
                <label className="label">Tipo de Funcionário *</label>
                <select className="input-field" value={form.id_tipo_funcionario} onChange={(e) => setForm({ ...form, id_tipo_funcionario: e.target.value })}>
                  <option value="">Selecione...</option>
                  {tipos.map((t) => (
                    <option key={t.id} value={t.id}>{t.nome}</option>
                  ))}
                </select>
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
          message="Tem certeza que deseja excluir este funcionário? Esta ação não poderá ser desfeita."
          onConfirm={confirmarExclusao}
          onCancel={() => setConfirmId(null)}
        />
      )}

      {detalhe && (
        <Modal title="Detalhes do Funcionário" onClose={() => setDetalhe(null)}>
          <dl className="space-y-3 text-sm">
            <div><dt className="label">Nome</dt><dd className="text-stone-200">{detalhe.nome}</dd></div>
            <div><dt className="label">CPF</dt><dd className="text-stone-200 font-mono">{formatarCPF(detalhe.cpf)}</dd></div>
            <div><dt className="label">E-mail</dt><dd className="text-stone-200">{detalhe.email}</dd></div>
            <div><dt className="label">Telefone</dt><dd className="text-stone-200">{detalhe.telefone}</dd></div>
            <div><dt className="label">Data de Admissão</dt><dd className="text-stone-200">{detalhe.data_admissao ? new Date(detalhe.data_admissao).toLocaleDateString("pt-BR") : "—"}</dd></div>
            <div><dt className="label">Tipo de Funcionário</dt><dd className="text-stone-200">{detalhe.tipo_nome || "—"}</dd></div>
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
