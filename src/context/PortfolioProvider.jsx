import { useEffect, useState } from 'react'
import { getPortfolio } from '../services/portfolioService.js'
import { PortfolioContext } from './portfolioContext.js'

// Este componente hace UNA sola petición al backend y comparte el resultado
// con todas las páginas a través del contexto. Así no se repite la misma
// consulta en Inicio, Proyectos, Stack y Propuesta de valor.
export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  // Cambiar reloadKey vuelve a ejecutar el useEffect (botón Reintentar).
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    // isActive evita actualizar el estado si el componente se desmonta
    // antes de que responda la API (por ejemplo, al cambiar de ruta).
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

    // Función de limpieza: se ejecuta al desmontar o al repetir el efecto.
    return () => {
      isActive = false
    }
  }, [reloadKey])

  // Vuelve a intentar la carga desde cero.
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
