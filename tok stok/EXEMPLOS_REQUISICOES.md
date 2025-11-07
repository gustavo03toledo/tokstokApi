# Exemplos de Requisições HTTP

Este arquivo contém exemplos de requisições para testar a API Tok Stok.

## Base URL
```
http://localhost:3000
```

## 1. Funcionários

### Criar Funcionário
```http
POST http://localhost:3000/api/funcionarios
Content-Type: application/json

{
  "id_funcionario": 1,
  "nome": "João Silva",
  "senha": "senha123"
}
```

### Listar Todos os Funcionários
```http
GET http://localhost:3000/api/funcionarios
```

### Buscar Funcionário por ID
```http
GET http://localhost:3000/api/funcionarios/1
```

### Atualizar Funcionário
```http
PUT http://localhost:3000/api/funcionarios/1
Content-Type: application/json

{
  "nome": "João Silva Santos",
  "senha": "novaSenha123"
}
```

### Deletar Funcionário
```http
DELETE http://localhost:3000/api/funcionarios/1
```

## 2. Produtos

### Criar Produto
```http
POST http://localhost:3000/api/produtos
Content-Type: application/json

{
  "id_produto": 1,
  "nome": "Notebook Dell",
  "unidade_medida": "UN",
  "estoque_atual": 10,
  "estoque_minimo": 5
}
```

### Listar Todos os Produtos
```http
GET http://localhost:3000/api/produtos
```

### Buscar Produto por ID
```http
GET http://localhost:3000/api/produtos/1
```

### Listar Produtos com Estoque Baixo
```http
GET http://localhost:3000/api/produtos/estoque-baixo
```

### Atualizar Produto
```http
PUT http://localhost:3000/api/produtos/1
Content-Type: application/json

{
  "nome": "Notebook Dell Inspiron",
  "estoque_minimo": 10
}
```

### Deletar Produto
```http
DELETE http://localhost:3000/api/produtos/1
```

## 3. Movimentações

### Criar Movimentação (usando ID numérico)
```http
POST http://localhost:3000/api/movimentacoes
Content-Type: application/json

{
  "id_movimentacao": 1,
  "tipo": "ENTRADA",
  "quantidade": 5,
  "id_funcionario": 1,
  "id_produto": 1
}
```

### Criar Movimentação (usando ObjectId)
```http
POST http://localhost:3000/api/movimentacoes
Content-Type: application/json

{
  "id_movimentacao": 2,
  "tipo": "SAIDA",
  "quantidade": 3,
  "id_funcionario_fk": "507f1f77bcf86cd799439011",
  "id_produto_fk": "507f1f77bcf86cd799439012"
}
```

### Criar Movimentação de Ajuste
```http
POST http://localhost:3000/api/movimentacoes
Content-Type: application/json

{
  "id_movimentacao": 3,
  "tipo": "AJUSTE",
  "quantidade": 15,
  "id_funcionario": 1,
  "id_produto": 1
}
```

### Listar Todas as Movimentações
```http
GET http://localhost:3000/api/movimentacoes
```

### Filtrar Movimentações por Tipo
```http
GET http://localhost:3000/api/movimentacoes?tipo=ENTRADA
```

### Filtrar Movimentações por Produto
```http
GET http://localhost:3000/api/movimentacoes?id_produto=1
```

### Filtrar Movimentações por Funcionário
```http
GET http://localhost:3000/api/movimentacoes?id_funcionario=1
```

### Filtrar Movimentações por Data
```http
GET http://localhost:3000/api/movimentacoes?data_inicio=2024-01-01&data_fim=2024-12-31
```

### Buscar Movimentação por ID
```http
GET http://localhost:3000/api/movimentacoes/1
```

### Atualizar Movimentação
```http
PUT http://localhost:3000/api/movimentacoes/1
Content-Type: application/json

{
  "quantidade": 10,
  "tipo": "ENTRADA"
}
```

### Deletar Movimentação
```http
DELETE http://localhost:3000/api/movimentacoes/1
```

## Tipos de Movimentação
- `ENTRADA`: Adiciona quantidade ao estoque
- `SAIDA`: Remove quantidade do estoque
- `AJUSTE`: Define o estoque para um valor absoluto

## Unidades de Medida
- `UN`: Unidade
- `KG`: Quilograma
- `LT`: Litro
- `MT`: Metro
- `CX`: Caixa
- `PC`: Peça

## Respostas de Erro

### 400 - Bad Request
```json
{
  "sucesso": false,
  "mensagem": "Por favor, forneça id_funcionario, nome e senha"
}
```

### 404 - Not Found
```json
{
  "sucesso": false,
  "mensagem": "Funcionário não encontrado"
}
```

### 500 - Internal Server Error
```json
{
  "sucesso": false,
  "mensagem": "Erro ao criar funcionário",
  "erro": "Detalhes do erro"
}
```

## Respostas de Sucesso

### 200 - Success
```json
{
  "sucesso": true,
  "dados": { ... }
}
```

### 201 - Created
```json
{
  "sucesso": true,
  "dados": { ... }
}
```

