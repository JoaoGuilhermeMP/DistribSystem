const express = require("express");
const cors = require("cors");

const tipoFuncionarioRoutes = require("./routes/tipoFuncionarioRoutes");
const funcionarioRoutes = require("./routes/funcionarioRoutes");
const tipoItemRoutes = require("./routes/tipoItemRoutes");
const produtoRoutes = require("./routes/produtoRoutes");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use("/api/tipo-funcionarios", tipoFuncionarioRoutes);
app.use("/api/funcionarios", funcionarioRoutes);
app.use("/api/tipo-itens", tipoItemRoutes);
app.use("/api/produtos", produtoRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Rota não encontrada." });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Erro interno do servidor." });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
