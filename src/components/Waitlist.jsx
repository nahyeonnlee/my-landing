import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'condition-forecast.waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlist() {
  try {
    const savedEmails = window.localStorage.getItem(STORAGE_KEY)

    if (savedEmails === null) {
      return { emails: [], failed: false }
    }

    const parsedEmails = JSON.parse(savedEmails)

    if (
      !Array.isArray(parsedEmails) ||
      !parsedEmails.every((email) => typeof email === 'string')
    ) {
      return { emails: [], failed: true }
    }

    return { emails: parsedEmails, failed: false }
  } catch {
    return { emails: [], failed: true }
  }
}

function Waitlist() {
  const [waitlist, setWaitlist] = useState(readWaitlist)
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState(
    waitlist.failed ? 'storageError' : '',
  )

  function handleSubmit(event) {
    event.preventDefault()

    if (waitlist.failed) {
      setMessage('storageError')
      return
    }

    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessage('error')
      return
    }

    const alreadyRegistered = waitlist.emails.some(
      (registeredEmail) => registeredEmail.toLowerCase() === normalizedEmail,
    )

    if (alreadyRegistered) {
      setMessage('duplicate')
      return
    }

    const emails = [...waitlist.emails, normalizedEmail]

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(emails))
      setWaitlist({ emails, failed: false })
      setEmail('')
      setMessage('done')
    } catch {
      setWaitlist((currentWaitlist) => ({
        ...currentWaitlist,
        failed: true,
      }))
      setMessage('storageError')
    }
  }

  return (
    <section
      className="content-section waitlist-section"
      id={content.waitlist.id}
    >
      <div className="page-width">
        <div className="section-heading is-centered">
          <p className="eyebrow">{content.waitlist.eyebrow}</p>
          <h2>{content.waitlist.title}</h2>
          <p className="section-description">
            {content.waitlist.description}
          </p>
        </div>
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="waitlist-email">{content.waitlist.emailLabel}</label>
          <div className="waitlist-controls">
            <input
              id="waitlist-email"
              type="email"
              autoComplete="email"
              placeholder={content.waitlist.emailPlaceholder}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setMessage(waitlist.failed ? 'storageError' : '')
              }}
            />
            <button type="submit" disabled={waitlist.failed}>
              {content.waitlist.submitLabel}
            </button>
          </div>
          <div className="waitlist-feedback" aria-live="polite">
            {message && (
              <p
                className={message === 'done' ? 'is-success' : 'is-error'}
                role={message === 'error' ? 'alert' : 'status'}
              >
                {content.waitlist[message]}
              </p>
            )}
          </div>
        </form>
        <p className="waitlist-count">
          {content.waitlist.countLabel} <strong>{waitlist.emails.length}</strong>
          {content.waitlist.countUnit}
        </p>
      </div>
    </section>
  )
}

export default Waitlist
