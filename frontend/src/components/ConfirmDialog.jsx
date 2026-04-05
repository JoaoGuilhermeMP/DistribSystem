import Modal from "./Modal";

export default function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <Modal title="Confirmar exclusão" onClose={onCancel}>
      <p className="text-stone-300 text-sm mb-6">{message}</p>
      <div className="flex justify-end gap-3">
        <button onClick={onCancel} className="btn-secondary">
          Cancelar
        </button>
        <button onClick={onConfirm} className="btn-danger">
          Excluir
        </button>
      </div>
    </Modal>
  );
}
