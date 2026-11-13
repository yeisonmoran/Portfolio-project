import cors from 'cors'
import express from 'express'
import { env } from './config/env.js'
import { errorHandler, notFound } from './middlewares/errorHandler.js'
import { apiRouter } from './routes/index.js'

export const app = express()

app.disable('x-powered-by')
app.use(cors({ origin: env.clientOrigins }))
app.use(express.json({ limit: '100kb' }))

app.use('/api', apiRouter)

app.use(notFound)
app.use(errorHandler)
