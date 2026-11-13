export function createHttpError(status, code, message, expose = true) {
  const error = new Error(message)
  error.status = status
  error.code = code
  error.expose = expose
  return error
}
