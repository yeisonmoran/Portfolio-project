import { useRef, useState } from 'react'
import { sendContactMessage } from '../services/contactService.js'
import {
  CONTACT_FIELDS,
  CONTACT_FIELD_IDS,
  CONTACT_INITIAL_VALUES,
  validateContactField,
  validateContactForm,
} from '../utils/contactValidation.js'

// Estado y acciones del formulario de contacto. El componente ContactForm
// solo dibuja los campos; toda la lógica vive aquí.
export function useContactForm() {
  const [values, setValues] = useState(CONTACT_INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  // "touched" recuerda qué campos ya se visitaron para no mostrar errores
  // antes de que el usuario escriba.
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')
  const [serverError, setServerError] = useState('')
  // useRef evita un doble envío si se hace clic dos veces rápido.
  const submittingRef = useRef(false)

  // Se ejecuta en cada tecla. Actualiza el valor y, si el campo ya fue
  // tocado, vuelve a validarlo.
  const handleChange = (event) => {
    const { name, value } = event.target

    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }))
    setServerError('')
    setStatus((currentStatus) =>
      currentStatus === 'success' || currentStatus === 'error'
        ? 'idle'
        : currentStatus,
    )
    setErrors((currentErrors) => {
      if (!touched[name] && !currentErrors[name]) return currentErrors

      return {
        ...currentErrors,
        [name]: validateContactField(name, value),
      }
    })
  }

  // Se ejecuta al salir del campo: lo marca como tocado y lo valida.
  const handleBlur = (event) => {
    const { name, value } = event.target

    setTouched((currentTouched) => ({
      ...currentTouched,
      [name]: true,
    }))
    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: validateContactField(name, value),
    }))
  }

  // Se ejecuta al enviar el formulario.
  const handleSubmit = async (event) => {
    // Evita que el navegador recargue la página.
    event.preventDefault()

    if (submittingRef.current) return

    const nextErrors = validateContactForm(values)
    const hasErrors = CONTACT_FIELDS.some((field) => Boolean(nextErrors[field]))

    setErrors(nextErrors)
    setTouched(
      Object.fromEntries(CONTACT_FIELDS.map((field) => [field, true])),
    )
    setServerError('')
    setStatus('idle')

    // Si hay errores, enfoca el primer campo inválido y no llama a la API.
    if (hasErrors) {
      const firstInvalidField = CONTACT_FIELDS.find(
        (field) => nextErrors[field],
      )
      document.getElementById(CONTACT_FIELD_IDS[firstInvalidField])?.focus()
      return
    }

    submittingRef.current = true
    setStatus('submitting')

    try {
      await sendContactMessage({
        name: values.name.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        description: values.description.trim(),
      })

      // Solo se limpia el formulario si el backend respondió 201.
      setValues(CONTACT_INITIAL_VALUES)
      setErrors({})
      setTouched({})
      setStatus('success')
    } catch (error) {
      // Si falla, los datos escritos se conservan para reintentar.
      setServerError(
        error.message || 'No se pudo enviar el mensaje. Intenta de nuevo.',
      )
      setStatus('error')
    } finally {
      submittingRef.current = false
    }
  }

  return {
    values,
    errors,
    status,
    serverError,
    isSubmitting: status === 'submitting',
    handleChange,
    handleBlur,
    handleSubmit,
  }
}
