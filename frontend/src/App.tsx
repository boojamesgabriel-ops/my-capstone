import { type ChangeEvent, type FormEvent, useMemo, useState } from 'react'
import './App.css'

type FormValues = {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

type TouchedFields = Partial<Record<keyof FormValues, boolean>>

const initialValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const message = values.message.trim()

  if (!name) {
    errors.name = 'Name is required.'
  }

  if (!email) {
    errors.email = 'Email is required.'
  } else if (!emailPattern.test(email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (!message) {
    errors.message = 'Message is required.'
  } else if (message.length < 20) {
    errors.message = 'Message must be at least 20 characters.'
  }

  return errors
}

function App() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [touched, setTouched] = useState<TouchedFields>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const errors = useMemo(() => validateForm(values), [values])
  const isValid = Object.keys(errors).length === 0

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target

    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }))
    setIsSubmitted(false)
  }

  function handleBlur(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setTouched((currentTouched) => ({
      ...currentTouched,
      [event.target.name]: true,
    }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const allTouched = Object.keys(values).reduce<TouchedFields>(
      (fields, fieldName) => ({
        ...fields,
        [fieldName]: true,
      }),
      {},
    )

    setTouched(allTouched)

    if (!isValid) {
      return
    }

    setIsSubmitting(true)
    window.setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      setValues(initialValues)
      setTouched({})
    }, 700)
  }

  function getErrorId(fieldName: keyof FormValues) {
    return `${fieldName}-error`
  }

  function getDescribedBy(fieldName: keyof FormValues) {
    return touched[fieldName] && errors[fieldName]
      ? getErrorId(fieldName)
      : undefined
  }

  function shouldShowError(fieldName: keyof FormValues) {
    return Boolean(touched[fieldName] && errors[fieldName])
  }

  return (
    <main className="portfolio-contact">
      <section className="contact-intro" aria-labelledby="contact-heading">
        <p className="eyebrow">Portfolio inquiry</p>
        <h1 id="contact-heading">Let's work together</h1>
        <p>
          Send a project note, collaboration idea, or question. This form checks
          the details locally and shows a confirmation without contacting a
          server.
        </p>
      </section>

      <section className="contact-panel" aria-label="Contact form">
        <form className="contact-form" noValidate onSubmit={handleSubmit}>
          <div className="field-grid">
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={values.name}
                onBlur={handleBlur}
                onChange={handleChange}
                aria-describedby={getDescribedBy('name')}
                aria-invalid={shouldShowError('name')}
                autoComplete="name"
                required
              />
              {shouldShowError('name') && (
                <p className="field-error" id={getErrorId('name')}>
                  {errors.name}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onBlur={handleBlur}
                onChange={handleChange}
                aria-describedby={getDescribedBy('email')}
                aria-invalid={shouldShowError('email')}
                autoComplete="email"
                required
              />
              {shouldShowError('email') && (
                <p className="field-error" id={getErrorId('email')}>
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="field">
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={values.subject}
              onBlur={handleBlur}
              onChange={handleChange}
              aria-describedby={getDescribedBy('subject')}
              aria-invalid={shouldShowError('subject')}
              autoComplete="off"
            />
            {shouldShowError('subject') && (
              <p className="field-error" id={getErrorId('subject')}>
                {errors.subject}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={values.message}
              onBlur={handleBlur}
              onChange={handleChange}
              aria-describedby={getDescribedBy('message')}
              aria-invalid={shouldShowError('message')}
              required
              rows={7}
            />
            <div className="message-meta">
              {shouldShowError('message') ? (
                <p className="field-error" id={getErrorId('message')}>
                  {errors.message}
                </p>
              ) : (
                <span>Minimum 20 characters</span>
              )}
              <span>{values.message.trim().length}/20</span>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="submit-button"
              disabled={!isValid || isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send message'}
            </button>
          </div>

          {isSubmitted && (
            <p className="success-message" role="status">
              Thanks. Your message is ready to send when a backend is connected.
            </p>
          )}
        </form>
      </section>
    </main>
  )
}

export default App
