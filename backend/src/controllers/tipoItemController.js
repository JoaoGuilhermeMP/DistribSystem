const db = require("../db/connection");

const listar = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  db.query("SELECT COUNT(*) as total FROM tipo_item", (err, countResult) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar registros." });
    const total = countResult[0].total;

    db.query("SELECT * FROM tipo_item ORDER BY id DESC LIMIT ? OFFSET ?", [limit, offset], (err, rows) => {
      if (err) return res.status(500).json({ error: "Erro ao buscar registros." });
      res.json({ data: rows, total, page, totalPages: Math.ceil(total / limit) });
    });
  });
};

const buscarPorId = (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM tipo_item WHERE id = ?", [id], (err, rows) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar registro." });
    if (rows.length === 0) return res.status(404).json({ error: "Tipo de item não encontrado." });
    res.json(rows[0]);
  });
};

const criar = (req, res) => {
  const { nome, unidade_medida, categoria, descricao, requer_refrigeracao } = req.body;
  db.query(
    "INSERT INTO tipo_item (nome, unidade_medida, categoria, descricao, requer_refrigeracao) VALUES (?, ?, ?, ?, ?)",
    [nome.trim(), unidade_medida, categoria.trim(), descricao.trim(), requer_refrigeracao ? 1 : 0],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Erro ao criar registro." });
      res.status(201).json({ id: result.insertId, message: "Tipo de item criado com sucesso." });
    }
  );
};

const atualizar = (req, res) => {
  const { id } = req.params;
  const { nome, unidade_medida, categoria, descricao, requer_refrigeracao } = req.body;
  db.query(
    "UPDATE tipo_item SET nome = ?, unidade_medida = ?, categoria = ?, descricao = ?, requer_refrigeracao = ? WHERE id = ?",
    [nome.trim(), unidade_medida, categoria.trim(), descricao.trim(), requer_refrigeracao ? 1 : 0, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Erro ao atualizar registro." });
      if (result.affectedRows === 0) return res.status(404).json({ error: "Tipo de item não encontrado." });
      res.json({ message: "Tipo de item atualizado com sucesso." });
    }
  );
};

const remover = (req, res) => {
  const { id } = req.params;
  db.query("SELECT COUNT(*) as total FROM produto WHERE id_tipo_item = ?", [id], (err, rows) => {
    if (err) return res.status(500).json({ error: "Erro ao verificar dependências." });
    if (rows[0].total > 0) return res.status(400).json({ error: "Não é possível remover: existem produtos vinculados a este tipo." });

    db.query("DELETE FROM tipo_item WHERE id = ?", [id], (err, result) => {
      if (err) return res.status(500).json({ error: "Erro ao remover registro." });
      if (result.affectedRows === 0) return res.status(404).json({ error: "Tipo de item não encontrado." });
      res.json({ message: "Tipo de item removido com sucesso." });
    });
  });
};

module.exports = { listar, buscarPorId, criar, atualizar, remover };
