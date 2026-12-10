'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Mail, MessageSquare, BookOpen, FileText, HelpCircle, Send, CheckCircle } from 'lucide-react'

const topics = [
  { icon: FileText, label: 'Submission enquiry', value: 'submission' },
  { icon: BookOpen, label: 'Editorial / review', value: 'editorial' },
  { icon: MessageSquare, label: 'General enquiry', value: 'general' },
  { icon: HelpCircle, label: 'Technical support', value: 'technical' },
]

const contacts = [
  {
    title: 'Editorial Office',
    description: 'Submission status, review process, editorial decisions.',
    email: 'editorial@regsm.org',
  },
  {
    title: 'Author Support',
    description: 'Help with the online submission system, account issues.',
    email: 'authors@regsm.org',
  },
  {
    title: 'Permissions & Licensing',
    description: 'Reuse of published content, licence queries.',
    email: 'permissions@regsm.org',
  },
]

export default function ContactPage() {
  const [topic, setTopic] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <>
      {/* Hero */}
      <section
        className="relative text-white pt-16 pb-20"
        style={{
          backgroundColor: '#025134',
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-emerald-300/80 mb-4">
            Support
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-4">
            Contact Us
          </h1>
          <p className="max-w-lg text-sm sm:text-[15px] text-emerald-100/80 leading-relaxed">
            Our editorial and support teams are here to help. Choose the right team below, or
            send a message and we will route it for you.
          </p>
        </div>
      </section>

      <div className="bg-[#f7f8fa] border-b border-gray-200/60 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {contacts.map(({ title, description, email: addr }) => (
              <div
                key={title}
                className="bg-white rounded-xl border border-gray-200/75 p-5 flex gap-4"
              >
                <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#025134]" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#111827] mb-0.5">{title}</p>
                  <p className="text-xs text-[#6b7280] leading-relaxed mb-2">{description}</p>
                  <a
                    href={`mailto:${addr}`}
                    className="text-xs font-medium text-[#025134] hover:underline truncate block"
                  >
                    {addr}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

            {/* Info panel */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#025134] mb-2">
                  Response times
                </span>
                <h2 className="text-xl font-bold text-[#111827] tracking-tight">
                  We'll get back to you
                </h2>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'General enquiries', time: 'Within 2 business days' },
                  { label: 'Submission status', time: 'Within 1 business day' },
                  { label: 'Technical issues', time: 'Within 4 hours (weekdays)' },
                ].map(({ label, time }) => (
                  <div
                    key={label}
                    className="bg-[#f7f8fa] rounded-xl border border-gray-200/75 px-4 py-3 flex justify-between items-center gap-4"
                  >
                    <span className="text-xs text-[#374151]">{label}</span>
                    <span className="text-[11px] font-semibold text-[#025134] shrink-0">{time}</span>
                  </div>
                ))}
              </div>
              <div className="bg-[#f7f8fa] rounded-xl border border-gray-200/75 p-4">
                <p className="text-xs font-semibold text-[#111827] mb-1">Looking for quick answers?</p>
                <p className="text-xs text-[#6b7280] mb-3">Most common questions are already answered in our help centre.</p>
                <Link
                  href="/help"
                  className="text-xs font-medium text-[#025134] hover:underline"
                >
                  Visit the Help Centre →
                </Link>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-6 h-6 text-[#025134]" />
                  </div>
                  <h3 className="text-base font-bold text-[#111827] mb-2">Message received</h3>
                  <p className="text-sm text-[#6b7280] mb-6">
                    Thank you for getting in touch. We'll respond to <strong>{email}</strong> within 2 business days.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setName(''); setEmail(''); setMessage(''); setTopic('') }}
                    className="text-xs font-medium text-[#025134] hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-5"
                >
                  <h3 className="text-base font-bold text-[#111827]">Send a message</h3>

                  {/* Topic */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-2">Topic</label>
                    <div className="grid grid-cols-2 gap-2">
                      {topics.map(({ icon: Icon, label, value }) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setTopic(value)}
                          className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-xs font-medium transition-all text-left ${
                            topic === value
                              ? 'border-[#025134] bg-emerald-50 text-[#025134]'
                              : 'border-gray-200 text-[#374151] hover:border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name + email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Full name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Dr. Jane Smith"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#025134] focus:ring-1 focus:ring-[#025134] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email address</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="you@university.edu"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#025134] focus:ring-1 focus:ring-[#025134] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      placeholder="Describe your question or issue in as much detail as possible…"
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#025134] focus:ring-1 focus:ring-[#025134] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-[#025134] hover:bg-[#01442b] disabled:opacity-60 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors"
                  >
                    {loading ? (
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    {loading ? 'Sending…' : 'Send message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
