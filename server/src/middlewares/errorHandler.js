export function notFound(req, res) {
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: 'Ruta no encontrada.',
    },
  })
}

export function errorHandler(error, req, res, _next) {
  const status = Number.isInteger(error.status) ? error.status : 500

  if (status >= 500) {
    console.error(error)
  }

  const message =
    status < 500 || error.expose
      ? error.message
      : 'No se pudo completar la solicitud.'

  res.status(status).json({
    error: {
      code: error.code ?? 'INTERNAL_ERROR',
      message,
    },
  })
}
