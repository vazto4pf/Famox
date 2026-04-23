import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2, Loader2, X } from 'lucide-react'
import { getSiteCopy } from '../content/siteCopy'

const defaultFieldConfig = [
  { key: 'name', type: 'text' },
  { key: 'phone', type: 'tel' },
  { key: 'address', type: 'text' },
  { key: 'service', type: 'text' },
  { key: 'details', type: 'textarea' },
]

const getText = (value, fallback = '') => {
  if (typeof value === 'string' && value.trim()) return value
  if (typeof value === 'number') return String(value)
  return fallback
}

const normalizePhoneNumber = (value) => String(value || '').replace(/[^\d]/g, '')

const normalizeFields = (copy, validationCopy) => {
  const rawFields = Array.isArray(copy?.fields) && copy.fields.length ? copy.fields : defaultFieldConfig

  return rawFields.map((field) => {
    const key = field?.key || field?.name || field?.id || 'field'
    const fallbackLabel = key.charAt(0).toUpperCase() + key.slice(1)

    const label = getText(
      field?.label
      ?? field?.title
      ?? copy?.[`${key}Label`]
      ?? copy?.[`${key}Title`]
      ?? validationCopy?.labels?.[key]
      ?? validationCopy?.[key],
      fallbackLabel,
    )

    const placeholder = getText(
      field?.placeholder
      ?? copy?.[`${key}Placeholder`]
      ?? copy?.placeholders?.[key],
      label,
    )

    const type = field?.type || (key === 'details' ? 'textarea' : key === 'phone' ? 'tel' : 'text')

    return {
      key,
      type,
      label,
      placeholder,
      required: field?.required !== false,
      options: Array.isArray(field?.options) ? field.options : [],
      rows: field?.rows || 4,
    }
  })
}

const buildWhatsAppMessage = (title, fields, values, labels, checkboxLabel, checkboxValue) => {
  const lines = [title]

  fields.forEach((field, index) => {
    if (field.type === 'checkbox') return

    const value = values[field.key]
    if (!String(value || '').trim()) return

    const label = Array.isArray(labels)
      ? getText(labels[index], field.label)
      : getText(labels?.[field.key], field.label)

    lines.push(`${label}: ${String(value).trim()}`)
  })

  if (checkboxLabel && checkboxValue) {
    lines.push(`${checkboxLabel}: ${checkboxValue}`)
  }

  return lines.join('\n')
}

export default function QuickOrderForm({ isOpen, onClose, language }) {
  const copy = getSiteCopy(language)
  const q = copy.quickOrderForm ?? {}
  const validationCopy = q.validation ?? {}
  const fieldConfig = normalizeFields(q, validationCopy)
  const fieldSignature = fieldConfig.map((field) => `${field.key}:${field.type}`).join('|')

  const [formData, setFormData] = useState(() =>
    fieldConfig.reduce((acc, field) => {
      acc[field.key] = field.type === 'checkbox' ? false : ''
      return acc
    }, { consent: false }),
  )
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!isOpen) return undefined

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  useEffect(() => {
    if (!isOpen) return
    setErrors({})
  }, [isOpen])

  useEffect(() => {
    setFormData((current) => {
      let changed = false
      const next = { ...current }

      fieldConfig.forEach((field) => {
        if (!(field.key in next)) {
          next[field.key] = field.type === 'checkbox' ? false : ''
          changed = true
        }
      })

      return changed ? next : current
    })
  }, [fieldSignature])

  const title = getText(q.modalTitle ?? q.title, 'Quick order')
  const closeLabel = getText(q.closeAriaLabel ?? q.closeLabel, 'Close form')
  const checkboxLabel = getText(q.checkboxLabel ?? q.termsLabel, '')
  const submitLabel = getText(q.submitButtonText ?? q.submitText ?? q.submit, 'Send via WhatsApp')
  const noteText = getText(q.noteText ?? q.note, '')
  const whatsappTitle = getText(q.whatsappTitle, title)
  const whatsappLabels = q.whatsappFields ?? q.messageFields ?? {}
  const checkboxCheckedText = getText(q.checkboxCheckedText ?? q.confirmedText, 'Yes')
  const whatsappNumber = normalizePhoneNumber(
    q.whatsappNumber ?? q.phoneNumber ?? q.contactNumber ?? q.number ?? copy.whatsappNumber ?? copy.contact?.whatsappNumber ?? '',
  )

  const requiredError = getText(validationCopy.required ?? validationCopy.mandatory, 'This field is required.')
  const phoneError = getText(validationCopy.phone ?? validationCopy.phoneInvalid, 'Please enter a valid phone number.')
  const checkboxError = getText(validationCopy.checkbox ?? validationCopy.terms, 'Please confirm to continue.')
  const genericError = getText(validationCopy.generic ?? validationCopy.default, 'Please correct the highlighted fields.')

  const handleChange = (key, value) => {
    setFormData((current) => ({ ...current, [key]: value }))
  }

  const validate = () => {
    const nextErrors = {}

    fieldConfig.forEach((field) => {
      if (!field.required) return

      const value = formData[field.key]

      if (field.type === 'checkbox') {
        if (!value) nextErrors[field.key] = checkboxError
        return
      }

      if (!String(value || '').trim()) {
        nextErrors[field.key] = getText(validationCopy[field.key] ?? validationCopy.required, requiredError)
        return
      }

      if (field.key === 'phone' && !/^[0-9+()\-\s]{7,}$/.test(String(value).trim())) {
        nextErrors[field.key] = phoneError
      }
    })

    if (q.requireConsent && !formData.consent) {
      nextErrors.consent = checkboxError
    }

    return nextErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    const message = buildWhatsAppMessage(
      whatsappTitle,
      fieldConfig,
      formData,
      whatsappLabels,
      checkboxLabel,
      formData.consent ? checkboxCheckedText : '',
    )

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    setIsSubmitting(true)

    try {
      window.open(url, '_blank', 'noopener,noreferrer')
      onClose?.()
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-famox-navy/70 px-4 py-6 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.()
        }
      }}
      role="presentation"
    >
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl shadow-famox-navy/40">
        <div className="flex items-center justify-between border-b border-famox-navy/10 px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-famox-orange">
              {getText(q.kicker ?? q.badge, 'Quick order')}
            </p>
            <h2 className="mt-1 text-xl font-semibold text-famox-navy sm:text-2xl">{title}</h2>
          </div>

          <button
            type="button"
            onClick={() => onClose?.()}
            aria-label={closeLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-famox-navy/10 text-famox-slate transition hover:bg-famox-mist hover:text-famox-navy"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 px-5 py-6 sm:px-6">
          <div className="grid gap-4 md:grid-cols-2">
            {fieldConfig.map((field) => {
              const value = formData[field.key] ?? ''
              const error = errors[field.key]

              if (field.type === 'textarea') {
                return (
                  <label key={field.key} className="md:col-span-2">
                    <span className="mb-2 block text-sm font-medium text-famox-navy">{field.label}</span>
                    <textarea
                      rows={field.rows}
                      value={value}
                      onChange={(event) => handleChange(field.key, event.target.value)}
                      placeholder={field.placeholder}
                      className={`w-full rounded-2xl border px-4 py-3 text-famox-navy outline-none transition placeholder:text-famox-slate/80 focus:border-famox-orange focus:ring-2 focus:ring-famox-orange/20 ${error ? 'border-famox-orange/40 bg-famox-orange/5' : 'border-famox-navy/10 bg-white'
                        }`}
                    />
                    {error ? <p className="mt-2 text-sm text-famox-orange-deep">{error}</p> : null}
                  </label>
                )
              }

              if (field.type === 'select') {
                return (
                  <label key={field.key}>
                    <span className="mb-2 block text-sm font-medium text-famox-navy">{field.label}</span>
                    <select
                      value={value}
                      onChange={(event) => handleChange(field.key, event.target.value)}
                      className={`w-full rounded-2xl border px-4 py-3 text-famox-navy outline-none transition focus:border-famox-orange focus:ring-2 focus:ring-famox-orange/20 ${error ? 'border-famox-orange/40 bg-famox-orange/5' : 'border-famox-navy/10 bg-white'
                        }`}
                    >
                      <option value="">{field.placeholder}</option>
                      {field.options.map((option) => (
                        <option key={option.value ?? option.label} value={option.value ?? option.label}>
                          {option.label ?? option.value}
                        </option>
                      ))}
                    </select>
                    {error ? <p className="mt-2 text-sm text-famox-orange-deep">{error}</p> : null}
                  </label>
                )
              }

              return (
                <label key={field.key}>
                  <span className="mb-2 block text-sm font-medium text-famox-navy">{field.label}</span>
                  <input
                    type={field.type}
                    value={value}
                    onChange={(event) => handleChange(field.key, event.target.value)}
                    placeholder={field.placeholder}
                    className={`w-full rounded-2xl border px-4 py-3 text-famox-navy outline-none transition placeholder:text-famox-slate/80 focus:border-famox-orange focus:ring-2 focus:ring-famox-orange/20 ${error ? 'border-famox-orange/40 bg-famox-orange/5' : 'border-famox-navy/10 bg-white'
                      }`}
                  />
                  {error ? <p className="mt-2 text-sm text-famox-orange-deep">{error}</p> : null}
                </label>
              )
            })}
          </div>

          <label className="flex items-start gap-3 rounded-2xl border border-famox-navy/10 bg-famox-mist p-4">
            <input
              type="checkbox"
              checked={Boolean(formData.consent)}
              onChange={(event) => handleChange('consent', event.target.checked)}
              className="mt-1 h-4 w-4 rounded border-famox-navy/20 text-famox-orange focus:ring-famox-orange"
            />
            <span className="text-sm leading-6 text-famox-navy">
              {checkboxLabel || getText(q.checkboxFallback, 'I agree to be contacted on WhatsApp.')}
            </span>
          </label>
          {errors.consent ? <p className="-mt-2 text-sm text-famox-orange-deep">{errors.consent}</p> : null}

          {noteText ? <p className="text-sm leading-6 text-famox-slate">{noteText}</p> : null}
          {Object.keys(errors).length > 0 ? <p className="rounded-2xl bg-famox-orange/10 px-4 py-3 text-sm text-famox-orange-deep">{genericError}</p> : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-famox-orange px-6 py-3 text-sm font-semibold text-famox-navy transition hover:bg-famox-orange-deep disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
            <span>{submitLabel}</span>
            {!isSubmitting ? <ArrowRight className="h-4 w-4" /> : null}
          </button>
        </form>
      </div>
    </div>
  )
}
