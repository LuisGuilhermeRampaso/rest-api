import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import swaggerUi from 'swagger-ui-express'
import { swaggerSpec } from './config/swagger'
import { globalLimiter } from './middlewares/rateLimit'
import v1Routes from './v1/routes'

const app = express()

app.use(helmet())
app.use(cors())
app.use(morgan('dev'))
app.use(express.json())
app.use(globalLimiter)

app.use('/api/v1', v1Routes)

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customSiteTitle: 'REST API — Luis Guilherme',
  swaggerOptions: { persistAuthorization: true },
}))

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', version: '1.0.0', timestamp: new Date().toISOString() })
})

app.use((_req, res) => {
  res.status(404).json({ status: 'error', message: 'Rota não encontrada' })
})

export default app
