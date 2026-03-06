# API Base Node.js

API REST base em Node.js com Express e Mongoose seguindo a estrutura de pastas definida.

## Estrutura

```
src/
  config/       # Banco de dados e variáveis de ambiente
  controllers/  # Requisição HTTP, validação e chamada aos serviços
  models/       # Entidades e esquemas (Mongoose)
  routes/       # Endpoints e associação com controladores
  services/     # Lógica de negócio
  middlewares/  # Auth, logs, tratamento de erros
  utils/        # Funções auxiliares
  app.js        # Express e middlewares globais
server.js       # Inicialização do servidor
.env            # Variáveis de ambiente (não versionar)
```

## Pré-requisitos

- Node.js 18+
- MongoDB (local ou URI no `.env`)

## Instalação

```bash
npm install
cp .env.example .env
# Ajuste .env (PORT, DB_URI, JWT_SECRET, etc.)
```

## Uso

```bash
npm start   # Produção
npm run dev # Desenvolvimento (com --watch)
```

## Endpoints de exemplo

- `GET /api/health` — Health check
- `GET /api/users` — Listar usuários
- `GET /api/users/:id` — Buscar usuário
- `POST /api/users` — Criar usuário (body: `{ "name", "email" }`)
- `PUT /api/users/:id` — Atualizar usuário
- `DELETE /api/users/:id` — Remover (soft delete)

## Configuração

| Variável     | Descrição              | Padrão                    |
|-------------|------------------------|---------------------------|
| PORT        | Porta do servidor     | 3000                      |
| NODE_ENV    | development/production | development               |
| DB_URI      | URI do MongoDB        | mongodb://localhost:27017/app |
| JWT_SECRET  | Chave para JWT        | (obrigatório em produção) |
| JWT_EXPIRES_IN | Expiração do token | 7d                    |
