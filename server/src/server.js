import { app } from './app.js'
import { env } from './config/env.js'

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`API disponible en http://0.0.0.0:${PORT}/api`)
})
