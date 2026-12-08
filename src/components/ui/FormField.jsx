export function FormField({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  error = '',
  hint = '',
  type = 'text',
  as = 'input',
  rows = 5,
  autoComplete,
  inputMode,
  placeholder,
  maxLength,
  disabled = false,
}) {
  const describedBy =
    [hint ? `${id}-hint` : '', error ? `${id}-error` : '']
      .filter(Boolean)
      .join(' ') || undefined
  const isTextarea = as === 'textarea'

  const sharedProps = {
    id,
    name,
    value,
    onChange,
    onBlur,
    placeholder,
    maxLength,
    required: true,
    disabled,
    'aria-required': 'true',
    'aria-invalid': Boolean(error),
    'aria-describedby': describedBy,
  }

  return (
    <div className={`form-field${error ? ' form-field--error' : ''}`}>
      <div className="form-field__meta">
        <label className="form-field__label" htmlFor={id}>
          {label}{' '}
          <span className="form-field__required" aria-hidden="true">
            *
          </span>
        </label>
        {hint && (
          <span className="form-field__hint" id={`${id}-hint`}>
            {hint}
          </span>
        )}
      </div>

      {isTextarea ? (
        <textarea {...sharedProps} rows={rows} />
      ) : (
        <input
          {...sharedProps}
          type={type}
          autoComplete={autoComplete}
          inputMode={inputMode}
        />
      )}

      {error && (
        <p className="form-field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
