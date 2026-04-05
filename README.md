# DistribSystem

Sistema de gestão para distribuidoras de produtos alimentícios.

**Desenvolvido por:** João Guilherme Machado Palma

---

## Tecnologias

- **Frontend:** React 18 + Tailwind CSS + Axios
- **Backend:** Node.js + Express
- **Banco de Dados:** MySQL

---

## Como rodar o projeto

### Pré-requisitos

- Node.js (versão 16 ou superior)
- MySQL rodando localmente

### 1. Banco de Dados

Abra o MySQL Workbench (ou terminal MySQL) e execute o arquivo `distribsystem.sql`:

```sql
source /caminho/para/distribsystem.sql
```

Ou importe via MySQL Workbench: **Server > Data Import > Import from Self-Contained File**.

### 2. Backend

```bash
cd backend
npm install
npm start
```

O servidor vai rodar em: `http://localhost:3001`

> **Atenção:** Se o seu MySQL tiver senha, edite o arquivo `backend/src/db/connection.js` e informe a senha no campo `password`.

### 3. Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm start
```

O sistema vai abrir em: `http://localhost:3000`

---

## Estrutura do Projeto

```
projeto/
├── backend/
│   └── src/
│       ├── controllers/   # Lógica de cada entidade
│       ├── db/            # Conexão com MySQL
│       ├── middleware/     # Validações
│       ├── routes/        # Rotas da API
│       └── server.js
├── frontend/
│   └── src/
│       ├── components/    # Componentes reutilizáveis
│       ├── pages/         # Telas do sistema
│       ├── services/      # Comunicação com a API
│       └── App.js
└── distribsystem.sql
```

---

## Funcionalidades

- Dashboard com métricas gerais
- CRUD completo de Funcionários (vinculado a Tipo de Funcionário)
- CRUD completo de Tipos de Funcionário
- CRUD completo de Produtos (vinculado a Tipo de Item)
- CRUD completo de Tipos de Item
- Paginação em todas as listagens
- Validações no backend e exibição de erros no frontend
- Proteção contra exclusão de registros com dependências
