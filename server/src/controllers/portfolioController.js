import { getPortfolio } from '../services/portfolioService.js'

export async function getPortfolioHandler(req, res, next) {
  try {
    const portfolio = await getPortfolio()
    res.json(portfolio)
  } catch (error) {
    next(error)
  }
}
