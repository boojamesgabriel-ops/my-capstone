import { type ChangeEvent, type FormEvent, useMemo, useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

type ContactForm = {
  name: string
  email: string
  projectType: string
  budget: string
  message: string
  consent: boolean
}

type FormErrors = Partial<Record<keyof ContactForm, string>>

const initialForm: ContactForm = {
  name: '',
  email: '',
  projectType: 'Website design',
  budget: '',
  message: '',
  consent: false,
}

const contactEmail = 'hello@example.com'

const projectTypes = [
  'Website design',
  'React application',
  'AI-assisted workflow',
  'Consulting',
  'Other',
]

const budgetRanges = [
  'Less than $1,000',
  '$1,000 - $3,000',
  '$3,000 - $5,000',
  '$5,000+',
  'Not sure yet',
]

function App() {
  const [form, setForm] = useState<ContactForm>(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'ready'>('idle')

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`Portfolio inquiry: ${form.projectType}`)
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Project type: ${form.projectType}`,
        `Budget: ${form.budget || 'Not provided'}`,
        '',
        form.message,
      ].join('\n'),
    )

    return `mailto:${contactEmail}?subject=${subject}&body=${body}`
  }, [form])

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, type, value } = event.target
    const nextValue =
      type === 'checkbox' ? (event.target as HTMLInputElement).checked : value

    setForm((currentForm) => ({
      ...currentForm,
      [name]: nextValue,
    }))
    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: undefined,
    }))
    setStatus('idle')
  }

  function validateForm() {
    const nextErrors: FormErrors = {}
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!form.name.trim()) {
      nextErrors.name = 'Enter your name.'
    }

    if (!emailPattern.test(form.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!form.message.trim() || form.message.trim().length < 20) {
      nextErrors.message = 'Share at least 20 characters about the project.'
    }

    if (!form.consent) {
      nextErrors.consent = 'Confirm that I can reply to your message.'
    }

    return nextErrors
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateForm()

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus('idle')
      return
    }

    setErrors({})
    setStatus('ready')
  }

  return (
    <main className="portfolio-shell">
      <section className="contact-intro" aria-labelledby="contact-heading">
        <div className="intro-copy">
          <p className="eyebrow">Portfolio contact</p>
          <h1 id="contact-heading">Let&apos;s talk about your next project.</h1>
          <p className="intro-text">
            Tell me what you&apos;re building, what you need help with, and the
            best way to reach you. I&apos;ll use the details to start a focused
            conversation.
          </p>
        </div>

        <div className="profile-panel" aria-label="Availability details">
          <img src={heroImg} alt="" />
          <dl>
            <div>
              <dt>Availability</dt>
              <dd>Open for selected projects</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>React, TypeScript, AI tooling</dd>
            </div>
            <div>
              <dt>Response</dt>
              <dd>Usually within 2 business days</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="contact-form-section" aria-label="Contact form">
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-heading">
            <h2>Send an inquiry</h2>
            <p>Fields marked with an asterisk are required.</p>
          </div>

          <div className="field-grid">
            <label className="field" htmlFor="name">
              <span>Name *</span>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
                aria-describedby={errors.name ? 'name-error' : undefined}
                aria-invalid={Boolean(errors.name)}
                placeholder="Your name"
              />
              {errors.name && (
                <small className="error" id="name-error">
                  {errors.name}
                </small>
              )}
            </label>

            <label className="field" htmlFor="email">
              <span>Email *</span>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                aria-describedby={errors.email ? 'email-error' : undefined}
                aria-invalid={Boolean(errors.email)}
                placeholder="you@example.com"
              />
              {errors.email && (
                <small className="error" id="email-error">
                  {errors.email}
                </small>
              )}
            </label>
          </div>

          <div className="field-grid">
            <label className="field" htmlFor="projectType">
              <span>Project type</span>
              <select
                id="projectType"
                name="projectType"
                value={form.projectType}
                onChange={handleChange}
              >
                {projectTypes.map((projectType) => (
                  <option key={projectType} value={projectType}>
                    {projectType}
                  </option>
                ))}
              </select>
            </label>

            <label className="field" htmlFor="budget">
              <span>Estimated budget</span>
              <select
                id="budget"
                name="budget"
                value={form.budget}
                onChange={handleChange}
              >
                <option value="">Select a range</option>
                {budgetRanges.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="field" htmlFor="message">
            <span>Project details *</span>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={7}
              aria-describedby={errors.message ? 'message-error' : undefined}
              aria-invalid={Boolean(errors.message)}
              placeholder="Share the goal, timeline, and what a successful outcome looks like."
            />
            {errors.message && (
              <small className="error" id="message-error">
                {errors.message}
              </small>
            )}
          </label>

          <label className="consent" htmlFor="consent">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              checked={form.consent}
              onChange={handleChange}
              aria-describedby={errors.consent ? 'consent-error' : undefined}
              aria-invalid={Boolean(errors.consent)}
            />
            <span>You can use these details to reply to my inquiry.</span>
          </label>
          {errors.consent && (
            <small className="error" id="consent-error">
              {errors.consent}
            </small>
          )}

          <div className="form-actions">
            <button type="submit">Review message</button>
            {status === 'ready' && (
              <a href={mailtoHref} className="email-link">
                Open email app
              </a>
            )}
          </div>

          {status === 'ready' && (
            <p className="success" role="status">
              Your message is ready. Use the email button to send it from your
              mail app, or connect this form to a service later.
            </p>
          )}
        </form>
      </section>
    </main>
  )
}

export default App
