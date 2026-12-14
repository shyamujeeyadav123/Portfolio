import { ArrowRight, CheckCircle2, Mail, MapPin, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { personal } from '../../data/personal'
import GlassCard from '../ui/GlassCard'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import SocialLinks from '../ui/SocialLinks'

type SubmissionState = { kind: 'success' | 'error'; message: string } | null

function Contact() {
  const [submission, setSubmission] = useState<SubmissionState>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSubmitting) return

    setSubmission(null)
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim()
    if (!endpoint) {
      setSubmission({
        kind: 'error',
        message: 'Your message has not been sent. Configure a Formspree endpoint in .env.local to enable this form, or email me directly:',
      })
      return
    }

    const formData = new FormData(form)
    setIsSubmitting(true)
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      })
      if (!response.ok) {
        setSubmission({ kind: 'error', message: `Message could not be sent (server returned ${response.status}). Your entries are still here; please try again or email me directly.` })
        return
      }
      form.reset()
      setSubmission({ kind: 'success', message: 'Thanks for reaching out. Your message was sent successfully.' })
    } catch {
      setSubmission({ kind: 'error', message: 'Message could not be sent because the service could not be reached. Your entries are still here; please try again or email me directly.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="content-section page-shell contact-section" id="contact">
      <Reveal><SectionHeading eyebrow="Let’s talk" title="Have a project in mind? Let’s build something together." description="Have a question, an idea, or just want to say hello? My inbox is open." /></Reveal>
      <div className="contact-layout">
        <Reveal className="contact-aside">
          <div className="contact-aside-copy">
            <span className="contact-orb"><Mail size={21} /></span>
            <h3>Good things start with a conversation.</h3>
            <p>Tell me a little about what you’re working on. I’d love to hear from you.</p>
          </div>
          <div className="contact-details">
            <div className="contact-detail">
              <span><Mail size={15} /></span>
              <div><small>Email</small><a href={`mailto:${personal.email}`}>{personal.email}</a></div>
            </div>
            <div className="contact-detail"><span><MapPin size={15} /></span><div><small>Based in</small><b>{personal.location}</b></div></div>
          </div>
          <div className="contact-social"><span>Connect with me</span><SocialLinks compact /></div>
        </Reveal>

        <Reveal delay={0.08}>
          <GlassCard className="contact-form-card">
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <label>Name<input name="name" autoComplete="name" placeholder="Your name" required maxLength={100} /></label>
                <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label>
              </div>
              <label>Subject<input name="subject" placeholder="What’s this about?" required maxLength={150} /></label>
              <label>Message<textarea name="message" rows={5} placeholder="Tell me a little about your project..." required maxLength={5000} /></label>
              {submission && (
                <div className={`form-feedback form-feedback--${submission.kind}`} role="status" aria-live="polite">
                  {submission.kind === 'success' && <CheckCircle2 size={16} />}
                  <span>{submission.message} {submission.kind === 'error' && <a href={`mailto:${personal.email}`}>{personal.email}</a>}</span>
                </div>
              )}
              <button className="button button--primary form-submit" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
                {isSubmitting ? 'Sending…' : 'Send message'} <Send size={15} />
              </button>
            </form>
          </GlassCard>
        </Reveal>
      </div>
      <div className="contact-bottom">
        <span>Have a different idea?</span><a href="#home">Let’s make it happen <ArrowRight size={14} /></a>
      </div>
    </section>
  )
}

export default Contact
