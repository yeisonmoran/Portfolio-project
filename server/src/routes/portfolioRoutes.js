import { Router } from 'express'
import { getPortfolioHandler } from '../controllers/portfolioController.js'

export const portfolioRouter = Router()

portfolioRouter.get('/', getPortfolioHandler)
