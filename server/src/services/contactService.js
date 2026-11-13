import { requireSupabase } from '../db/supabase.js'
import { createHttpError } from '../utils/httpError.js'

const NAME_PATTERN =
  /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?: [A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^[0-9]{7,15}$/

const NAME_MAX_LENGTH = 20
const EMAIL_MAX_LENGTH = 160
const DESCRIPTION_MIN_LENGTH = 10
const DESCRIPTION_MAX_LENGTH = 2000

function normalizeText(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function validateContactPayload(payload = {}) {
  const name = normalizeText(payload.name)
  const lastName = normalizeText(payload.lastName)
  const email = normalizeText(payload.email)
  const phone = normalizeText(payload.phone)
  const description = normalizeText(payload.description)

  if (!name) {
    throw createHttpError(400, 'VALIDATION_ERROR', 'El nombre es obligatorio.')
  }

  if (name.length > NAME_MAX_LENGTH) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      `El nombre no puede superar los ${NAME_MAX_LENGTH} caracteres.`,
    )
  }

  if (!NAME_PATTERN.test(name)) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      'El nombre solo puede contener letras y espacios.',
    )
  }

  if (!lastName) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      'Los apellidos son obligatorios.',
    )
  }

  if (lastName.length > NAME_MAX_LENGTH) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      `Los apellidos no pueden superar los ${NAME_MAX_LENGTH} caracteres.`,
    )
  }

  if (!NAME_PATTERN.test(lastName)) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      'Los apellidos solo pueden contener letras y espacios.',
    )
  }

  if (!email) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      'El correo electrónico es obligatorio.',
    )
  }

  if (email.length > EMAIL_MAX_LENGTH) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      `El correo no puede superar los ${EMAIL_MAX_LENGTH} caracteres.`,
    )
  }

  if (!EMAIL_PATTERN.test(email)) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      'Escribe un correo electrónico válido.',
    )
  }

  if (!phone) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      'El teléfono es obligatorio.',
    )
  }

  if (!PHONE_PATTERN.test(phone)) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      'El teléfono debe contener solo números, entre 7 y 15 dígitos.',
    )
  }

  if (!description) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      'La descripción del proyecto es obligatoria.',
    )
  }

  if (description.length < DESCRIPTION_MIN_LENGTH) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      `La descripción debe tener al menos ${DESCRIPTION_MIN_LENGTH} caracteres.`,
    )
  }

  if (description.length > DESCRIPTION_MAX_LENGTH) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      `La descripción no puede superar los ${DESCRIPTION_MAX_LENGTH} caracteres.`,
    )
  }

  return {
    name,
    lastName,
    email,
    phone,
    description,
  }
}

export async function saveContactMessage(payload) {
  const contact = validateContactPayload(payload)
  const client = requireSupabase()

  const result = await client
    .from('contact_messages')
    .insert({
      name: contact.name,
      last_name: contact.lastName,
      email: contact.email,
      phone: contact.phone,
      message: contact.description,
    })
    .select('id')
    .single()

  if (result.error) {
    const error = createHttpError(
      502,
      'DATABASE_QUERY_FAILED',
      'No se pudo guardar el mensaje. Intenta de nuevo.',
    )
    error.cause = result.error
    throw error
  }

  return {
    id: result.data.id,
    message: 'Mensaje recibido correctamente.',
  }
}
