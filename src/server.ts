import app from './app'
import { env } from './config/env'

const { PORT } = env

app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`)
  console.log(`📚 Swagger docs → http://localhost:${PORT}/docs`)
  console.log(`❤️  Health check → http://localhost:${PORT}/health\n`)
})
