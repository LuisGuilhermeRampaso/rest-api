# REST API — Luis Guilherme Rampaso

API REST pública com autenticação JWT, documentação Swagger/OpenAPI, rate limiting e versionamento de rotas. Desenvolvida em TypeScript com Express.

**Docs ao vivo:** `http://localhost:3000/docs`

---

## Stack

| Camada | Tecnologia |
|---|---|
| Runtime | Node.js + TypeScript |
| Framework | Express 5 |
| Autenticação | JWT (jsonwebtoken) + bcryptjs |
| Validação | Zod |
| Documentação | Swagger UI + swagger-jsdoc |
| Rate limiting | express-rate-limit |
| Segurança | helmet + cors |
| Logs | morgan |

---

## Rodar localmente

```bash
git clone https://github.com/LuisGuilhermeRampaso/rest-api
cd rest-api
npm install
cp .env.example .env
# preencha o JWT_SECRET no .env
npm run dev
```

Servidor sobe em `http://localhost:3000`.

---

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
|---|---|---|
| `JWT_SECRET` | Sim | Segredo que assina os tokens, com 32 caracteres ou mais. Sem ele, a API não inicia |
| `PORT` | Não | Porta do servidor. Padrão: `3000` |

Para gerar um segredo:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Testes

```bash
npm test
```

---

## Endpoints

### Auth

#### `POST /api/v1/auth/register`

**Request:**
```json
{
  "name": "Luis Guilherme",
  "email": "luis@email.com",
  "password": "minhasenha123"
}
```

**Response `201`:**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "name": "Luis Guilherme",
      "email": "luis@email.com",
      "createdAt": "2025-04-02T12:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

#### `POST /api/v1/auth/login`

**Request:**
```json
{
  "email": "luis@email.com",
  "password": "minhasenha123"
}
```

**Response `200`:**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "name": "Luis Guilherme",
      "email": "luis@email.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Users

> Todas as rotas a partir daqui exigem o header: `Authorization: Bearer <token>`

#### `GET /api/v1/users/me`

**Response `200`:**
```json
{
  "status": "success",
  "data": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "name": "Luis Guilherme",
    "email": "luis@email.com",
    "createdAt": "2025-04-02T12:00:00.000Z"
  }
}
```

---

### Tasks

#### `GET /api/v1/tasks`

**Response `200`:**
```json
{
  "status": "success",
  "data": [
    {
      "id": "t1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "userId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "title": "Implementar autenticação JWT",
      "description": "Adicionar middleware de autenticação na API",
      "status": "in_progress",
      "createdAt": "2025-04-02T12:00:00.000Z",
      "updatedAt": "2025-04-02T14:00:00.000Z"
    }
  ],
  "total": 1
}
```

---

#### `POST /api/v1/tasks`

**Request:**
```json
{
  "title": "Implementar autenticação JWT",
  "description": "Adicionar middleware de autenticação na API",
  "status": "pending"
}
```

**Response `201`:**
```json
{
  "status": "success",
  "data": {
    "id": "t1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "userId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "title": "Implementar autenticação JWT",
    "description": "Adicionar middleware de autenticação na API",
    "status": "pending",
    "createdAt": "2025-04-02T12:00:00.000Z",
    "updatedAt": "2025-04-02T12:00:00.000Z"
  }
}
```

---

#### `PATCH /api/v1/tasks/:id`

**Request:**
```json
{
  "status": "done"
}
```

**Response `200`:**
```json
{
  "status": "success",
  "data": {
    "id": "t1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "status": "done",
    "updatedAt": "2025-04-02T15:30:00.000Z"
  }
}
```

---

#### `DELETE /api/v1/tasks/:id`

**Response `204`:** sem corpo.

---

## Rate Limiting

| Rota | Limite |
|---|---|
| Global | 100 req / 15 min |
| `/auth/*` | 10 req / 15 min |

Respostas `429 Too Many Requests` quando o limite é atingido.

---

## Estrutura do projeto

```
src/
├── config/
│   ├── env.ts              # Lê e valida as variáveis de ambiente
│   └── swagger.ts          # Spec OpenAPI 3.0
├── db/
│   └── inMemory.ts         # Armazenamento em memória (Map)
├── middlewares/
│   ├── auth.ts             # JWT verify + generateToken
│   └── rateLimit.ts        # globalLimiter + authLimiter
├── types/
│   └── index.ts            # User, Task, JwtPayload + Express augmentation
├── v1/
│   ├── controllers/        # Camada HTTP (parse, resposta)
│   ├── routes/             # Roteamento + JSDoc Swagger
│   ├── schemas/            # Validação Zod
│   └── services/           # Lógica de negócio
├── app.ts                  # Express setup (middlewares, rotas, Swagger UI)
└── server.ts               # Entry point
```

---

## Health Check

```bash
curl http://localhost:3000/health
# { "status": "ok", "version": "1.0.0", "timestamp": "..." }
```

---

## Autor

**Luis Guilherme Rampaso** — Desenvolvedor de Soluções

- GitHub: [@LuisGuilhermeRampaso](https://github.com/LuisGuilhermeRampaso)
- LinkedIn: [luis-rampaso](https://www.linkedin.com/in/luis-rampaso)
- Email: luishisse@gmail.com
