# API Tok Stok - Gestão de Estoque

API RESTful completa em Node.js com arquitetura MVC para gestão de estoque, utilizando MongoDB Atlas como banco de dados.

## 📋 Funcionalidades

- **Funcionários**: CRUD completo de funcionários com hash de senha
- **Produtos**: CRUD completo de produtos com controle de estoque
- **Movimentações**: CRUD completo de movimentações (Entrada, Saída, Ajuste) com atualização automática de estoque

## 🚀 Tecnologias

- Node.js
- Express.js
- MongoDB Atlas (Mongoose)
- bcryptjs (criptografia de senhas)
- CORS
- dotenv

## 📦 Instalação

1. Clone o repositório ou navegue até a pasta do projeto

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
   - Copie o arquivo `.env.example` para `.env`
   - Edite o arquivo `.env` e adicione sua connection string do MongoDB Atlas:
   ```
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
   PORT=3000
   ```

## 🗄️ Configuração do MongoDB Atlas

1. Acesse [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crie uma conta ou faça login
3. Crie um novo cluster
4. Crie um usuário de banco de dados
5. Configure o IP whitelist (adicione `0.0.0.0/0` para desenvolvimento)
6. Copie a connection string e substitua `<username>`, `<password>` e `<dbname>` no arquivo `.env`

## 🏃 Executando a API

### Modo desenvolvimento (com nodemon):
```bash
npm run dev
```

### Modo produção:
```bash
npm start
```

A API estará disponível em `http://localhost:3000`

## 📚 Endpoints

### Funcionários

- `POST /api/funcionarios` - Criar funcionário
- `GET /api/funcionarios` - Listar todos os funcionários
- `GET /api/funcionarios/:id` - Buscar funcionário por ID
- `PUT /api/funcionarios/:id` - Atualizar funcionário
- `DELETE /api/funcionarios/:id` - Deletar funcionário

### Produtos

- `POST /api/produtos` - Criar produto
- `GET /api/produtos` - Listar todos os produtos
- `GET /api/produtos/estoque-baixo` - Listar produtos com estoque baixo
- `GET /api/produtos/:id` - Buscar produto por ID
- `PUT /api/produtos/:id` - Atualizar produto
- `DELETE /api/produtos/:id` - Deletar produto

### Movimentações

- `POST /api/movimentacoes` - Criar movimentação
- `GET /api/movimentacoes` - Listar todas as movimentações
  - Query params: `tipo`, `id_produto`, `id_funcionario`, `data_inicio`, `data_fim`
- `GET /api/movimentacoes/:id` - Buscar movimentação por ID
- `PUT /api/movimentacoes/:id` - Atualizar movimentação
- `DELETE /api/movimentacoes/:id` - Deletar movimentação

## 📝 Exemplos de Uso

### Criar Funcionário
```bash
POST http://localhost:3000/api/funcionarios
Content-Type: application/json

{
  "id_funcionario": 1,
  "nome": "João Silva",
  "senha": "senha123"
}
```

### Criar Produto
```bash
POST http://localhost:3000/api/produtos
Content-Type: application/json

{
  "id_produto": 1,
  "nome": "Notebook",
  "unidade_medida": "UN",
  "estoque_atual": 10,
  "estoque_minimo": 5
}
```

### Criar Movimentação
```bash
POST http://localhost:3000/api/movimentacoes
Content-Type: application/json

{
  "id_movimentacao": 1,
  "tipo": "ENTRADA",
  "quantidade": 5,
  "id_funcionario_fk": "<ObjectId do funcionário>",
  "id_produto_fk": "<ObjectId do produto>"
}
```

**Tipos de movimentação**: `ENTRADA`, `SAIDA`, `AJUSTE`

**Unidades de medida**: `UN`, `KG`, `LT`, `MT`, `CX`, `PC`

## 🔒 Segurança

- Senhas são automaticamente criptografadas usando bcrypt antes de serem salvas
- Senhas não são retornadas nas respostas da API
- Validações de dados em todos os endpoints
- Tratamento de erros centralizado

## 📊 Estrutura do Projeto

```
tok-stok-api/
├── config/
│   └── database.js          # Configuração do MongoDB
├── controllers/
│   ├── funcionarioController.js
│   ├── produtoController.js
│   └── movimentacaoController.js
├── models/
│   ├── Funcionario.js
│   ├── Produto.js
│   └── Movimentacao.js
├── routes/
│   ├── funcionarioRoutes.js
│   ├── produtoRoutes.js
│   └── movimentacaoRoutes.js
├── .env.example             # Exemplo de variáveis de ambiente
├── .gitignore
├── package.json
├── README.md
└── server.js                # Arquivo principal
```

## 🎯 Funcionalidades Adicionais

- Atualização automática de estoque ao criar/atualizar movimentações
- Validação de estoque antes de permitir saídas
- Busca de produtos com estoque baixo
- Filtros avançados em movimentações (tipo, produto, funcionário, datas)
- Índices no banco de dados para melhor performance
- Timestamps automáticos em todos os documentos

## 📄 Licença

ISC

