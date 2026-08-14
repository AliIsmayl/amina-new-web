import { useState } from 'react'
import { Check, Loader2, Mail, MapPin, Phone } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import { usePageTitle } from '../hooks/usePageTitle'
import { contact, site } from '../data'
import { submitContactForm } from '../data'

const EMPTY = { name: '', email: '', phone: '', subject: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = contact.requiredError
  if (!values.email.trim()) errors.email = contact.requiredError
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = contact.emailError
  if (!values.message.trim()) errors.message = contact.requiredError
  return errors
}

export default function ContactPage() {
  usePageTitle('Əlaqə')
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }))
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return

    setStatus('sending')
    try {
      await submitContactForm(values)
      setStatus('sent')
      setValues(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  const field = (name, type = 'text') => ({
    id: name,
    name,
    type,
    value: values[name],
    onChange: update(name),
    placeholder: contact.fields[name].placeholder,
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    className: `w-full rounded-soft border bg-card/60 px-4 py-3 text-sm text-fg placeholder:text-fg-muted/60 transition-colors focus:outline-none ${
      errors[name] ? 'border-red-500/70' : 'border-line-subtle focus:border-gold'
    }`,
  })

  return (
    <>
      <PageHero
        eyebrow={contact.eyebrow}
        title={contact.title}
        intro={contact.subtitle}
        breadcrumbs={[{ label: 'Əlaqə' }]}
      />

      <section className="bg-base relative overflow-hidden py-16 lg:py-24">
        <div
          className="field-grid pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
            {/* Forma */}
            <Reveal>
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="text-fg mb-2 block text-sm font-medium">
                      {contact.fields.name.label} <span className="text-accent-text">*</span>
                    </label>
                    <input {...field('name')} />
                    {errors.name && (
                      <p id="name-error" className="mt-1.5 text-xs text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="text-fg mb-2 block text-sm font-medium">
                      {contact.fields.email.label} <span className="text-accent-text">*</span>
                    </label>
                    <input {...field('email', 'email')} />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-xs text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="text-fg mb-2 block text-sm font-medium">
                      {contact.fields.phone.label}
                    </label>
                    <input {...field('phone', 'tel')} />
                  </div>

                  <div>
                    <label htmlFor="subject" className="text-fg mb-2 block text-sm font-medium">
                      {contact.fields.subject.label}
                    </label>
                    <input {...field('subject')} />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="text-fg mb-2 block text-sm font-medium">
                    {contact.fields.message.label} <span className="text-accent-text">*</span>
                  </label>
                  <textarea {...field('message')} rows={6} className={`${field('message').className} resize-y`} />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-xs text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={status === 'sending'}
                    className="disabled:opacity-60"
                    icon={status === 'sending' ? undefined : Check}
                  >
                    {status === 'sending' && (
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    )}
                    {status === 'sending' ? 'Göndərilir…' : contact.submitLabel}
                  </Button>

                  <p aria-live="polite" className="text-sm">
                    {status === 'sent' && (
                      <span className="text-accent-text">{contact.successNote}</span>
                    )}
                    {status === 'error' && (
                      <span className="text-red-400">Göndərilmədi. Yenidən cəhd edin.</span>
                    )}
                  </p>
                </div>
              </form>
            </Reveal>

            {/* Əlaqə məlumatları */}
            <Reveal delay={0.12}>
              <div className="border-line rounded-card bg-card/60 border p-7">
                <h2 className="text-fg text-sm font-semibold tracking-[0.16em] uppercase">
                  {contact.addressTitle}
                </h2>

                <dl className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="text-gold mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-fg-muted text-xs">Ünvan</dt>
                      <dd className="text-fg mt-0.5 text-sm">{site.address}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="text-gold mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-fg-muted text-xs">E-poçt</dt>
                      <dd className="mt-0.5 text-sm">
                        <a
                          href={`mailto:${site.email}`}
                          className="text-fg hover:text-accent-text transition-colors"
                        >
                          {site.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="text-gold mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-fg-muted text-xs">Telefon</dt>
                      <dd className="mt-0.5 text-sm">
                        <a
                          href={`tel:${site.phone.replace(/\s/g, '')}`}
                          className="text-fg hover:text-accent-text transition-colors"
                        >
                          {site.phone}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="border-line-subtle mt-7 border-t pt-6">
                  <p className="text-fg-muted text-xs leading-relaxed">
                    Müraciətlər iş günləri ərzində cavablandırılır. Yarışlarda iştirak üçün
                    müraciətləri tədbir tarixindən ən azı 14 gün əvvəl göndərin.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
