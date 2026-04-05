const db = require("../db/connection");

const listar = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  db.query("SELECT COUNT(*) as total FROM produto", (err, countResult) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar registros." });
    const total = countResult[0].total;

    const sql = `
      SELECT p.*, ti.nome as tipo_nome, ti.unidade_medida
      FROM produto p
      LEFT JOIN tipo_item ti ON p.id_tipo_item = ti.id
      ORDER BY p.id DESC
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
    SELECT p.*, ti.nome as tipo_nome, ti.unidade_medida, ti.categoria, ti.requer_refrigeracao
    FROM produto p
    LEFT JOIN tipo_item ti ON p.id_tipo_item = ti.id
    WHERE p.id = ?
  `;
  db.query(sql, [id], (err, rows) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar registro." });
    if (rows.length === 0) return res.status(404).json({ error: "Produto não encontrado." });
    res.json(rows[0]);
  });
};

const criar = (req, res) => {
  const { nome, preco, quantidade_estoque, id_tipo_item, fornecedor } = req.body;
  db.query(
    "INSERT INTO produto (nome, preco, quantidade_estoque, id_tipo_item, fornecedor) VALUES (?, ?, ?, ?, ?)",
    [nome.trim(), preco, quantidade_estoque, id_tipo_item, fornecedor.trim()],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Erro ao criar registro." });
      res.status(201).json({ id: result.insertId, message: "Produto criado com sucesso." });
    }
  );
};

const atualizar = (req, res) => {
  const { id } = req.params;
  const { nome, preco, quantidade_estoque, id_tipo_item, fornecedor } = req.body;
  db.query(
    "UPDATE produto SET nome = ?, preco = ?, quantidade_estoque = ?, id_tipo_item = ?, fornecedor = ? WHERE id = ?",
    [nome.trim(), preco, quantidade_estoque, id_tipo_item, fornecedor.trim(), id],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Erro ao atualizar registro." });
      if (result.affectedRows === 0) return res.status(404).json({ error: "Produto não encontrado." });
      res.json({ message: "Produto atualizado com sucesso." });
    }
  );
};

const remover = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM produto WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: "Erro ao remover registro." });
    if (result.affectedRows === 0) return res.status(404).json({ error: "Produto não encontrado." });
    res.json({ message: "Produto removido com sucesso." });
  });
};

const resumo = (req, res) => {
  const queries = [
    new Promise((resolve, reject) => db.query("SELECT COUNT(*) as total FROM produto", (err, r) => err ? reject(err) : resolve(r[0].total))),
    new Promise((resolve, reject) => db.query("SELECT COUNT(*) as total FROM funcionario", (err, r) => err ? reject(err) : resolve(r[0].total))),
    new Promise((resolve, reject) => db.query("SELECT COUNT(*) as total FROM tipo_item", (err, r) => err ? reject(err) : resolve(r[0].total))),
    new Promise((resolve, reject) => db.query("SELECT COUNT(*) as total FROM tipo_funcionario", (err, r) => err ? reject(err) : resolve(r[0].total))),
    new Promise((resolve, reject) => db.query("SELECT SUM(quantidade_estoque * preco) as total FROM produto", (err, r) => err ? reject(err) : resolve(r[0].total || 0))),
    new Promise((resolve, reject) => db.query("SELECT p.nome, p.quantidade_estoque FROM produto p ORDER BY p.quantidade_estoque ASC LIMIT 5", (err, r) => err ? reject(err) : resolve(r))),
  ];

  Promise.all(queries)
    .then(([totalProdutos, totalFuncionarios, totalTiposItem, totalTiposFuncionario, valorEstoque, baixoEstoque]) => {
      res.json({ totalProdutos, totalFuncionarios, totalTiposItem, totalTiposFuncionario, valorEstoque, baixoEstoque });
    })
    .catch(() => res.status(500).json({ error: "Erro ao buscar resumo." }));
};

module.exports = { listar, buscarPorId, criar, atualizar, remover, resumo };
