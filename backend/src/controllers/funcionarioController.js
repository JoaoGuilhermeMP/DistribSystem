const db = require("../db/connection");

const listar = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  db.query("SELECT COUNT(*) as total FROM funcionario", (err, countResult) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar registros." });
    const total = countResult[0].total;

    const sql = `
      SELECT f.*, tf.nome as tipo_nome
      FROM funcionario f
      LEFT JOIN tipo_funcionario tf ON f.id_tipo_funcionario = tf.id
      ORDER BY f.id DESC
      LIMIT ? OFFSET ?
    `;
    db.query(sql, [limit, offset], (err, rows) => {
      if (err) return res.status(500).json({ error: "Erro ao buscar registros." });
      res.json({ data: rows, total, page, totalPages: Math.ceil(total / limit) });
    });
  });
};

const buscarPorId = (req, res) => {
  const { id } = req.params;
  const sql = `
    SELECT f.*, tf.nome as tipo_nome
    FROM funcionario f
    LEFT JOIN tipo_funcionario tf ON f.id_tipo_funcionario = tf.id
    WHERE f.id = ?
  `;
  db.query(sql, [id], (err, rows) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar registro." });
    if (rows.length === 0) return res.status(404).json({ error: "Funcionário não encontrado." });
    res.json(rows[0]);
  });
};

const criar = (req, res) => {
  const { nome, cpf, email, telefone, data_admissao, id_tipo_funcionario } = req.body;
  const cpfLimpo = cpf.replace(/\D/g, "");

  db.query("SELECT id FROM funcionario WHERE cpf = ?", [cpfLimpo], (err, rows) => {
    if (err) return res.status(500).json({ error: "Erro ao verificar CPF." });
    if (rows.length > 0) return res.status(400).json({ error: "CPF já cadastrado." });

    db.query(
      "INSERT INTO funcionario (nome, cpf, email, telefone, data_admissao, id_tipo_funcionario) VALUES (?, ?, ?, ?, ?, ?)",
      [nome.trim(), cpfLimpo, email.trim(), telefone.trim(), data_admissao || null, id_tipo_funcionario],
      (err, result) => {
        if (err) return res.status(500).json({ error: "Erro ao criar registro." });
        res.status(201).json({ id: result.insertId, message: "Funcionário criado com sucesso." });
      }
    );
  });
};

const atualizar = (req, res) => {
  const { id } = req.params;
  const { nome, cpf, email, telefone, data_admissao, id_tipo_funcionario } = req.body;
  const cpfLimpo = cpf.replace(/\D/g, "");

  db.query("SELECT id FROM funcionario WHERE cpf = ? AND id != ?", [cpfLimpo, id], (err, rows) => {
    if (err) return res.status(500).json({ error: "Erro ao verificar CPF." });
    if (rows.length > 0) return res.status(400).json({ error: "CPF já pertence a outro funcionário." });

    db.query(
      "UPDATE funcionario SET nome = ?, cpf = ?, email = ?, telefone = ?, data_admissao = ?, id_tipo_funcionario = ? WHERE id = ?",
      [nome.trim(), cpfLimpo, email.trim(), telefone.trim(), data_admissao || null, id_tipo_funcionario, id],
      (err, result) => {
        if (err) return res.status(500).json({ error: "Erro ao atualizar registro." });
        if (result.affectedRows === 0) return res.status(404).json({ error: "Funcionário não encontrado." });
        res.json({ message: "Funcionário atualizado com sucesso." });
      }
    );
  });
};

const remover = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM funcionario WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: "Erro ao remover registro." });
    if (result.affectedRows === 0) return res.status(404).json({ error: "Funcionário não encontrado." });
    res.json({ message: "Funcionário removido com sucesso." });
  });
};

module.exports = { listar, buscarPorId, criar, atualizar, remover };
