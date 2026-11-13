import { useRef, useState } from 'react'
import { sendContactMessage } from '../services/contactService.js'
import {
  CONTACT_FIELDS,
  CONTACT_FIELD_IDS,
  CONTACT_INITIAL_VALUES,
  validateContactField,
  validateContactForm,
} from '../utils/contactValidation.js'

export function useContactForm() {
  const [values, setValues] = useState(CONTACT_INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')
  const [serverError, setServerError] = useState('')
  const submittingRef = useRef(false)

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

  const handleSubmit = async (event) => {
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

      setValues(CONTACT_INITIAL_VALUES)
      setErrors({})
      setTouched({})
      setStatus('success')
    } catch (error) {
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
