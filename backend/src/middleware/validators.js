const validateTipoFuncionario = (req, res, next) => {
  const { nome, descricao, nivel_acesso, carga_horaria, salario_base } = req.body;

  if (!nome || typeof nome !== "string" || nome.trim().length < 2) {
    return res.status(400).json({ error: "Nome é obrigatório e deve ter ao menos 2 caracteres." });
  }
  if (!descricao || typeof descricao !== "string" || descricao.trim().length < 3) {
    return res.status(400).json({ error: "Descrição é obrigatória." });
  }
  if (!nivel_acesso || !["basico", "intermediario", "avancado", "administrador"].includes(nivel_acesso)) {
    return res.status(400).json({ error: "Nível de acesso inválido." });
  }
  if (!carga_horaria || isNaN(carga_horaria) || carga_horaria < 1 || carga_horaria > 44) {
    return res.status(400).json({ error: "Carga horária deve ser entre 1 e 44 horas." });
  }
  if (!salario_base || isNaN(salario_base) || salario_base < 0) {
    return res.status(400).json({ error: "Salário base inválido." });
  }
  next();
};

const validateFuncionario = (req, res, next) => {
  const { nome, cpf, email, telefone, id_tipo_funcionario } = req.body;

  if (!nome || typeof nome !== "string" || nome.trim().length < 2) {
    return res.status(400).json({ error: "Nome é obrigatório e deve ter ao menos 2 caracteres." });
  }
  if (!cpf || !/^\d{11}$/.test(cpf.replace(/\D/g, ""))) {
    return res.status(400).json({ error: "CPF inválido. Informe 11 dígitos numéricos." });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "E-mail inválido." });
  }
  if (!telefone || telefone.trim().length < 8) {
    return res.status(400).json({ error: "Telefone inválido." });
  }
  if (!id_tipo_funcionario || isNaN(id_tipo_funcionario)) {
    return res.status(400).json({ error: "Tipo de funcionário é obrigatório." });
  }
  next();
};

const validateTipoItem = (req, res, next) => {
  const { nome, unidade_medida, categoria, descricao, requer_refrigeracao } = req.body;

  if (!nome || typeof nome !== "string" || nome.trim().length < 2) {
    return res.status(400).json({ error: "Nome é obrigatório." });
  }
  if (!unidade_medida || !["kg", "g", "l", "ml", "unidade", "caixa", "pacote"].includes(unidade_medida)) {
    return res.status(400).json({ error: "Unidade de medida inválida." });
  }
  if (!categoria || typeof categoria !== "string" || categoria.trim().length < 2) {
    return res.status(400).json({ error: "Categoria é obrigatória." });
  }
  if (!descricao || typeof descricao !== "string" || descricao.trim().length < 3) {
    return res.status(400).json({ error: "Descrição é obrigatória." });
  }
  if (requer_refrigeracao === undefined || requer_refrigeracao === null) {
    return res.status(400).json({ error: "Informe se o item requer refrigeração." });
  }
  next();
};

const validateProduto = (req, res, next) => {
  const { nome, preco, quantidade_estoque, id_tipo_item, fornecedor } = req.body;

  if (!nome || typeof nome !== "string" || nome.trim().length < 2) {
    return res.status(400).json({ error: "Nome do produto é obrigatório." });
  }
  if (!preco || isNaN(preco) || preco < 0) {
    return res.status(400).json({ error: "Preço inválido." });
  }
  if (quantidade_estoque === undefined || isNaN(quantidade_estoque) || quantidade_estoque < 0) {
    return res.status(400).json({ error: "Quantidade em estoque inválida." });
  }
  if (!id_tipo_item || isNaN(id_tipo_item)) {
    return res.status(400).json({ error: "Tipo de item é obrigatório." });
  }
  if (!fornecedor || typeof fornecedor !== "string" || fornecedor.trim().length < 2) {
    return res.status(400).json({ error: "Fornecedor é obrigatório." });
  }
  next();
};

module.exports = { validateTipoFuncionario, validateFuncionario, validateTipoItem, validateProduto };
