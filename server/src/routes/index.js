import { Router } from 'express'
import { env } from '../config/env.js'
import { chatRouter } from './chatRoutes.js'
import { contactRouter } from './contactRoutes.js'
import { portfolioRouter } from './portfolioRoutes.js'

export const apiRouter = Router()

apiRouter.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    database: env.hasSupabase ? 'configured' : 'missing',
    gemini: env.geminiApiKey ? 'configured' : 'missing',
    timestamp: new Date().toISOString(),
  })
})

apiRouter.use('/portfolio', portfolioRouter)
apiRouter.use('/chat', chatRouter)
apiRouter.use('/contact', contactRouter)
