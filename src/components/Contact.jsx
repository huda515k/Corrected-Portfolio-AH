import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import toast from 'react-hot-toast'
import { contact, profile } from '../data/portfolio'
import Button from './Button'
import { Kicker, MaskText, ease } from './Reveal'

// FormSubmit emails each message to the contact address (same service as the old site).
// The very first submission sends a one-time activation email to that inbox.
function useContactForm() {
  const { register, formState, handleSubmit, reset } = useForm()
  const handleForm = async (data) => {
    try {
      await axios.post(`https://formsubmit.co/ajax/${contact.email}`, { ...data, _subject: 'New portfolio enquiry' }, { headers: { Accept: 'application/json' } })
      toast.success("Thanks! I'll get back to you soon.")
      reset()
    } catch {
      toast.error('Something went wrong! Please email me directly.')
    }
  }
  return { register, formState, handleSubmit, handleForm }
}

function Field({ id, label, type = 'text', textarea, error, reg }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <div className="float-field">
      <Tag id={id} type={textarea ? undefined : type} rows={textarea ? 4 : undefined} placeholder=" " aria-invalid={!!error} {...reg} />
      <label htmlFor={id}>{label}</label>
      <span className="bar" />
      {error && <p className="mt-2 text-xs text-[#f0a58f]">{error.message}</p>}
    </div>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const {
    register,
    handleSubmit,
    handleForm,
    formState: { errors, isSubmitting },
  } = useContactForm()

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }

  const rows = [
    { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, copy: true },
    { label: 'Address', value: contact.location },
  ]

  return (
    <section id="contact" className="relative overflow-hidden rounded-t-[2rem] bg-ink text-stone md:rounded-t-[3rem]">
      {/* slow drifting rings in the background */}
      <motion.svg
        className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] text-mint/[0.07]"
        viewBox="0 0 100 100"
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        aria-hidden
      >
        {[49, 42, 35, 28, 21, 14].map((r, i) => (
          <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="0.25" strokeDasharray={i % 2 ? '1 2' : '0'} />
        ))}
      </motion.svg>

      <div className="relative mx-auto grid max-w-[1240px] gap-14 px-5 pb-14 pt-24 md:px-8 md:pb-16 md:pt-32 lg:grid-cols-2 lg:gap-20">
        <div>
          <Kicker light>Keep in touch</Kicker>
          <MaskText lines={['Got a project?', "Let's talk."]} className="text-[2.4rem] font-semibold leading-[1.05] md:text-[3rem]" />
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 1 }} className="mt-6 max-w-md text-[16px] leading-relaxed text-stone/60">
            Please don't hesitate to contact me in order to transform your ideas into tangible products and ultimately facilitate profitable outcomes.
          </motion.p>

          <ul className="mt-10 border-t border-stone/10">
            {rows.map((r, i) => (
              <motion.li
                key={r.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.8, ease }}
                className="flex items-center justify-between gap-4 border-b border-stone/10 py-4"
              >
                <div className="min-w-0">
                  <p className="text-xs text-stone/45">{r.label}</p>
                  {r.href ? (
                    <a href={r.href} className="link-u break-words text-[16px]">
                      {r.value}
                    </a>
                  ) : (
                    <p className="text-[16px]">{r.value}</p>
                  )}
                </div>
                {r.copy && (
                  <button onClick={copy} className="h-9 shrink-0 rounded-full border border-stone/20 px-3.5 text-xs transition-colors hover:border-mint hover:text-mint">
                    {copied ? 'Copied ✓' : 'Copy'}
                  </button>
                )}
              </motion.li>
            ))}
          </ul>

          <a href={profile.bookDemo} target="_blank" rel="noopener noreferrer" className="group mt-8 flex items-center justify-between rounded-2xl bg-moss p-5 ring-1 ring-mint/20 transition-colors duration-300 hover:bg-[#25573f]">
            <span>
              <span className="block text-xs text-mint">Prefer a call?</span>
              <span className="font-display text-[17px] font-semibold">Book a demo meeting</span>
            </span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-mint text-ink transition-transform duration-500 group-hover:-rotate-45">→</span>
          </a>
        </div>

        <motion.form
          onSubmit={handleSubmit(handleForm)}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.15, ease }}
          className="flex flex-col gap-7 self-start lg:pt-16"
          noValidate
        >
          <Field id="name" label="Your name" error={errors.name} reg={register('name', { required: 'Name is required' })} />
          <Field
            id="email"
            label="Your email"
            type="email"
            error={errors.email}
            reg={register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Please enter a valid email' } })}
          />
          <Field id="message" label="Your message" textarea error={errors.message} reg={register('message', { required: 'Message is required' })} />
          <div className="pt-2">
            <Button type="submit" variant="mossOnDark" arrow disabled={isSubmitting}>
              {isSubmitting ? 'Sending…' : 'Send request'}
            </Button>
          </div>
        </motion.form>
      </div>
    </section>
  )
}
