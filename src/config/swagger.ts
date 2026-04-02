import swaggerJsdoc from 'swagger-jsdoc'

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'REST API — Luis Guilherme',
      version: '1.0.0',
      description: 'API REST pública com autenticação JWT, rate limiting e versionamento. Desenvolvida por Luis Guilherme Rampaso.',
      contact: {
        name: 'Luis Guilherme Rampaso',
        email: 'luishisse@gmail.com',
        url: 'https://github.com/LuisGuilhermeRampaso',
      },
      license: { name: 'MIT' },
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Desenvolvimento' },
      { url: 'https://sua-api.vercel.app', description: 'Produção' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Insira o token JWT obtido em POST /api/v1/auth/login',
        },
      },
      schemas: {
        Error: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'error' },
            message: { type: 'string', example: 'Mensagem de erro' },
          },
        },
        User: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            name: { type: 'string', example: 'Luis Guilherme' },
            email: { type: 'string', format: 'email', example: 'luis@email.com' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        Task: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            userId: { type: 'string', format: 'uuid' },
            title: { type: 'string', example: 'Implementar autenticação JWT' },
            description: { type: 'string', example: 'Usar jsonwebtoken com refresh token' },
            status: { type: 'string', enum: ['pending', 'in_progress', 'done'], example: 'pending' },
            priority: { type: 'string', enum: ['low', 'medium', 'high'], example: 'high' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
      },
    },
  },
  apis: ['./src/v1/routes/*.ts'],
}

export const swaggerSpec = swaggerJsdoc(options)
