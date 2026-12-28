# REST API

A task API with user accounts, built with Express 5 and TypeScript. It has JWT login, input validation, rate limits and interactive documentation.

This is a study project. The data is kept in memory, so it is lost when the server restarts.

## Run it locally

Requires Node.js 22.12 or newer.

```bash
git clone https://github.com/LuisGuilhermeRampaso/rest-api.git
cd rest-api
npm install
cp .env.example .env
```

Generate a secret and paste it in `.env` as `JWT_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Then start the server:

```bash
npm run dev
```

Open `http://localhost:3000/docs` to see and try every endpoint in Swagger UI.

| Variable | Required | Description |
|---|---|---|
| `JWT_SECRET` | Yes | Signs the login tokens. At least 32 characters |
| `PORT` | No | Server port. The default is `3000` |

## Endpoints

| Method and path | What it does | Needs a token |
|---|---|---|
| `POST /api/v1/auth/register` | Creates an account and returns a token | No |
| `POST /api/v1/auth/login` | Returns a token | No |
| `GET /api/v1/users/me` | Returns the current user | Yes |
| `GET /api/v1/tasks` | Lists your tasks | Yes |
| `POST /api/v1/tasks` | Creates a task | Yes |
| `GET /api/v1/tasks/:id` | Returns one task | Yes |
| `PATCH /api/v1/tasks/:id` | Changes only the fields you send | Yes |
| `DELETE /api/v1/tasks/:id` | Deletes a task | Yes |
| `GET /health` | Shows that the server is running | No |

Send the token in the `Authorization: Bearer <token>` header. It is valid for 7 days.

```bash
curl -X PATCH http://localhost:3000/api/v1/tasks/<id> \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"status": "done"}'
```

## Technical decisions

- **No secret, no server.** The API stops at startup if `JWT_SECRET` is missing or too short. There is no default value, because anyone could read it in the code and create a valid token.
- **Creating and updating have different rules.** A new task gets default values for the missing fields. An update must not, or changing the title would also reset the status.
- **Other people's tasks look like they don't exist.** The API answers `404` instead of `403`, so it does not reveal which ids are real.
- **Layers.** Routes define the paths, controllers handle HTTP, schemas validate the input with Zod, and services hold the rules.
- **Basic protection.** Passwords are hashed with bcrypt. Each IP address can make 100 requests every 15 minutes, and only 10 to the login and register routes.

## Tests

```bash
npm test
```

The tests cover partial updates, tokens signed with the wrong secret, and the startup checks. GitHub Actions runs the build and the tests on every pull request.

## Known limits

- There is no database. The next step is to replace [`inMemory.ts`](src/db/inMemory.ts) with a real one.
- Malformed JSON gets an HTML error page instead of a JSON answer.
- Error messages are in Portuguese.

## Project structure

```
src/
├── config/         Environment variables and OpenAPI settings
├── db/             In-memory storage
├── middlewares/    Login check and rate limits
├── v1/             Controllers, routes, schemas and services
├── app.ts          Express setup
└── server.ts       Starts the server
tests/              API and configuration tests
```

## Author

Luis Guilherme Rampaso: [GitHub](https://github.com/LuisGuilhermeRampaso) · [LinkedIn](https://www.linkedin.com/in/luis-rampaso)
