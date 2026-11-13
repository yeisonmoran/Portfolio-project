export const CONTACT_FIELDS = [
  'name',
  'lastName',
  'email',
  'phone',
  'description',
]

export const CONTACT_INITIAL_VALUES = {
  name: '',
  lastName: '',
  email: '',
  phone: '',
  description: '',
}

export const CONTACT_FIELD_IDS = {
  name: 'contact-name',
  lastName: 'contact-lastName',
  email: 'contact-email',
  phone: 'contact-phone',
  description: 'contact-description',
}

const NAME_PATTERN =
  /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?: [A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^\d{7,15}$/

const NAME_MAX_LENGTH = 20
const EMAIL_MAX_LENGTH = 160
const DESCRIPTION_MIN_LENGTH = 10
const DESCRIPTION_MAX_LENGTH = 2000

function normalize(value) {
  return typeof value === 'string' ? value.trim() : ''
}

export function validateContactField(field, value) {
  const normalizedValue = normalize(value)

  switch (field) {
    case 'name':
      if (!normalizedValue) return 'El nombre es obligatorio.'
      if (normalizedValue.length > NAME_MAX_LENGTH) {
        return `El nombre no puede superar los ${NAME_MAX_LENGTH} caracteres.`
      }
      if (!NAME_PATTERN.test(normalizedValue)) {
        return 'El nombre solo puede contener letras y espacios.'
      }
      return ''

    case 'lastName':
      if (!normalizedValue) return 'Los apellidos son obligatorios.'
      if (normalizedValue.length > NAME_MAX_LENGTH) {
        return `Los apellidos no pueden superar los ${NAME_MAX_LENGTH} caracteres.`
      }
      if (!NAME_PATTERN.test(normalizedValue)) {
        return 'Los apellidos solo pueden contener letras y espacios.'
      }
      return ''

    case 'email':
      if (!normalizedValue) return 'El correo electrónico es obligatorio.'
      if (normalizedValue.length > EMAIL_MAX_LENGTH) {
        return `El correo no puede superar los ${EMAIL_MAX_LENGTH} caracteres.`
      }
      if (!EMAIL_PATTERN.test(normalizedValue)) {
        return 'Escribe un correo electrónico válido.'
      }
      return ''

    case 'phone':
      if (!normalizedValue) return 'El teléfono es obligatorio.'
      if (!PHONE_PATTERN.test(normalizedValue)) {
        return 'El teléfono debe contener solo números, entre 7 y 15 dígitos.'
      }
      return ''

    case 'description':
      if (!normalizedValue) {
        return 'La descripción del proyecto es obligatoria.'
      }
      if (normalizedValue.length < DESCRIPTION_MIN_LENGTH) {
        return `La descripción debe tener al menos ${DESCRIPTION_MIN_LENGTH} caracteres.`
      }
      if (normalizedValue.length > DESCRIPTION_MAX_LENGTH) {
        return `La descripción no puede superar los ${DESCRIPTION_MAX_LENGTH} caracteres.`
      }
      return ''

    default:
      return ''
  }
}

export function validateContactForm(values) {
  return CONTACT_FIELDS.reduce((nextErrors, field) => {
    nextErrors[field] = validateContactField(field, values[field])
    return nextErrors
  }, {})
}
