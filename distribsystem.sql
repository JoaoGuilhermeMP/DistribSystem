CREATE DATABASE IF NOT EXISTS distribsystem CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE distribsystem;

CREATE TABLE tipo_funcionario (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  descricao TEXT NOT NULL,
  nivel_acesso ENUM('basico', 'intermediario', 'avancado', 'administrador') NOT NULL DEFAULT 'basico',
  carga_horaria TINYINT UNSIGNED NOT NULL,
  salario_base DECIMAL(10,2) NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE funcionario (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  cpf CHAR(11) NOT NULL UNIQUE,
  email VARCHAR(150) NOT NULL,
  telefone VARCHAR(20) NOT NULL,
  data_admissao DATE,
  id_tipo_funcionario INT NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_tipo_funcionario) REFERENCES tipo_funcionario(id)
);

CREATE TABLE tipo_item (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  unidade_medida ENUM('kg','g','l','ml','unidade','caixa','pacote') NOT NULL,
  categoria VARCHAR(100) NOT NULL,
  descricao TEXT NOT NULL,
  requer_refrigeracao TINYINT(1) NOT NULL DEFAULT 0,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE produto (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  preco DECIMAL(10,2) NOT NULL,
  quantidade_estoque INT UNSIGNED NOT NULL DEFAULT 0,
  id_tipo_item INT NOT NULL,
  fornecedor VARCHAR(150) NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_tipo_item) REFERENCES tipo_item(id)
);

INSERT INTO tipo_funcionario (nome, descricao, nivel_acesso, carga_horaria, salario_base) VALUES
('Operador de Estoque', 'Responsável por receber, organizar e controlar os produtos no depósito.', 'basico', 44, 1518.00),
('Vendedor Interno', 'Atendimento a clientes, emissão de pedidos e negociação de preços.', 'intermediario', 44, 2100.00),
('Supervisor de Logística', 'Coordena rotas de entrega e equipe de transporte.', 'avancado', 40, 3800.00),
('Gerente Geral', 'Administra todas as operações da distribuidora.', 'administrador', 40, 7500.00),
('Auxiliar Administrativo', 'Suporte em tarefas administrativas, emissão de notas e relatórios.', 'basico', 44, 1700.00);

INSERT INTO funcionario (nome, cpf, email, telefone, data_admissao, id_tipo_funcionario) VALUES
('Carlos Eduardo Ferreira', '12345678901', 'carlos.ferreira@distribsystem.com', '(41) 99871-1234', '2022-03-15', 1),
('Mariana Costa Souza', '23456789012', 'mariana.souza@distribsystem.com', '(41) 98765-4321', '2021-07-01', 2),
('Roberto Alves Lima', '34567890123', 'roberto.lima@distribsystem.com', '(41) 99123-5678', '2020-01-10', 3),
('Fernanda Oliveira Melo', '45678901234', 'fernanda.melo@distribsystem.com', '(41) 98234-9876', '2019-05-20', 4),
('Lucas Pereira Andrade', '56789012345', 'lucas.andrade@distribsystem.com', '(41) 99345-6543', '2023-02-28', 5),
('Juliana Ramos Teixeira', '67890123456', 'juliana.teixeira@distribsystem.com', '(41) 98456-7890', '2022-09-12', 2),
('Pedro Henrique Nunes', '78901234567', 'pedro.nunes@distribsystem.com', '(41) 99567-3210', '2021-11-30', 1);

INSERT INTO tipo_item (nome, unidade_medida, categoria, descricao, requer_refrigeracao) VALUES
('Laticínio', 'kg', 'Frios e Laticínios', 'Produtos derivados do leite como queijos, iogurtes e manteigas.', 1),
('Embutido', 'kg', 'Frios e Laticínios', 'Produtos processados como salame, presunto e mortadela.', 1),
('Grão e Cereal', 'kg', 'Mercearia Seca', 'Arroz, feijão, milho e outros grãos secos para revenda.', 0),
('Bebida não alcoólica', 'l', 'Bebidas', 'Sucos, refrigerantes, águas e chás prontos para consumo.', 0),
('Conserva', 'unidade', 'Mercearia Seca', 'Produtos em conserva como azeitonas, palmito e picles.', 0),
('Fatiado a vácuo', 'pacote', 'Frios e Laticínios', 'Produtos fatiados e embalados a vácuo para maior durabilidade.', 1);

INSERT INTO produto (nome, preco, quantidade_estoque, id_tipo_item, fornecedor) VALUES
('Queijo Mussarela Bloco', 28.90, 85, 1, 'Laticínios São João'),
('Queijo Prato Fatiado', 32.50, 60, 1, 'Laticínios São João'),
('Presunto Cozido', 19.90, 45, 2, 'Frigorífico Norte'),
('Salame Italiano', 42.00, 30, 2, 'Frigorífico Norte'),
('Mortadela Bologna', 14.50, 120, 6, 'Frigorífico Norte'),
('Arroz Branco 5kg', 22.00, 200, 3, 'Distribuidora Grãos Sul'),
('Feijão Carioca 1kg', 8.90, 150, 3, 'Distribuidora Grãos Sul'),
('Suco de Laranja 1l', 6.50, 300, 4, 'Sucos do Vale'),
('Palmito em Conserva', 11.90, 75, 5, 'Conservas Bela Vista'),
('Azeitona Verde 200g', 7.40, 8, 5, 'Conservas Bela Vista');
