import { useContext } from 'react'
import { PortfolioContext } from '../context/portfolioContext.js'

export function usePortfolio() {
  const context = useContext(PortfolioContext)

  if (!context) {
    throw new Error('usePortfolio debe usarse dentro de PortfolioProvider.')
  }

  return context
}
