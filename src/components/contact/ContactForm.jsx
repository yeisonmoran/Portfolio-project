import { useContactForm } from '../../hooks/useContactForm.js'
import { CONTACT_FIELD_IDS } from '../../utils/contactValidation.js'
import { Button } from '../ui/Button.jsx'
import { FormField } from '../ui/FormField.jsx'

export function ContactForm() {
  const {
    values,
    errors,
    status,
    serverError,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useContactForm()

  return (
    <section className="contact-panel" aria-labelledby="contact-form-title">
      <header className="contact-panel__header">
        <span className="eyebrow">Contacto</span>
        <h2 id="contact-form-title">Cuéntanos tu proyecto</h2>
        <p>
          Completa los campos para que podamos entender qué necesitas. Todos son
          obligatorios.
        </p>
      </header>

      {status === 'success' && (
        <div className="form-alert form-alert--success" role="status">
          <span className="form-alert__mark" aria-hidden="true">
            ✓
          </span>
          <div>
            <strong>Mensaje enviado correctamente.</strong>
            <p>
              Gracias por escribir. El mensaje quedó guardado para revisarlo.
            </p>
          </div>
        </div>
      )}

      {serverError && (
        <div className="form-alert form-alert--error" role="alert">
          <span className="form-alert__mark" aria-hidden="true">
            !
          </span>
          <div>
            <strong>No se pudo enviar el mensaje.</strong>
            <p>{serverError}</p>
          </div>
        </div>
      )}

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="contact-form__grid">
          <FormField
            id={CONTACT_FIELD_IDS.name}
            name="name"
            label="Nombre"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.name}
            hint="Solo letras · máx. 20"
            autoComplete="given-name"
            placeholder="María"
            maxLength={20}
            disabled={isSubmitting}
          />

          <FormField
            id={CONTACT_FIELD_IDS.lastName}
            name="lastName"
            label="Apellidos"
            value={values.lastName}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.lastName}
            hint="Solo letras · máx. 20"
            autoComplete="family-name"
            placeholder="Pérez Gómez"
            maxLength={20}
            disabled={isSubmitting}
          />

          <FormField
            id={CONTACT_FIELD_IDS.email}
            name="email"
            label="Correo electrónico"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.email}
            autoComplete="email"
            placeholder="tu-correo@ejemplo.com"
            maxLength={160}
            disabled={isSubmitting}
          />

          <FormField
            id={CONTACT_FIELD_IDS.phone}
            name="phone"
            label="Teléfono"
            type="tel"
            inputMode="numeric"
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.phone}
            hint="Solo números · 7 a 15 dígitos"
            autoComplete="tel"
            placeholder="3001234567"
            maxLength={15}
            disabled={isSubmitting}
          />
        </div>

        <FormField
          id={CONTACT_FIELD_IDS.description}
          name="description"
          label="Descripción del proyecto"
          as="textarea"
          rows={6}
          value={values.description}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.description}
          hint="Mínimo 10 caracteres"
          placeholder="Cuéntame qué quieres construir, para quién y qué problema resuelve."
          maxLength={2000}
          disabled={isSubmitting}
        />

        <div className="contact-form__footer">
          <p className="contact-form__privacy">
            Usaremos estos datos únicamente para responder a tu mensaje.
          </p>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Enviando…' : 'Enviar mensaje'}
          </Button>
        </div>
      </form>
    </section>
  )
}
