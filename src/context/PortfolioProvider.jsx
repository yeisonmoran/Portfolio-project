import { useEffect, useState } from 'react'
import { getPortfolio } from '../services/portfolioService.js'
import { PortfolioContext } from './portfolioContext.js'

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let isActive = true

    getPortfolio()
      .then((data) => {
        if (!isActive) return
        setPortfolio(data)
        setStatus('success')
      })
      .catch((requestError) => {
        if (!isActive) return
        setError(requestError.message)
        setStatus('error')
      })

    return () => {
      isActive = false
    }
  }, [reloadKey])

  const reload = () => {
    setStatus('loading')
    setError('')
    setReloadKey((currentKey) => currentKey + 1)
  }

  return (
    <PortfolioContext.Provider value={{ portfolio, status, error, reload }}>
      {children}
    </PortfolioContext.Provider>
  )
}
