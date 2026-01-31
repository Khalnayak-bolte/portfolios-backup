

import React, { useState } from 'react';
import emailjs from 'emailjs-com';

export default function ContactForm({ emailjsServiceId = '', emailjsTemplateId = '', emailjsUserId = '' }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: null, error: null });

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function validate() {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return 'Please fill name, email and message.';
    // basic email regex
    const re = /^(([^<>()[\\]\\.,;:\\s@\"]+(\.[^<>()[\\]\\.,;:\\s@\"]+)*)|(\".+\"))@(([^<>()[\\]\\.,;:\\s@\"]+\.)+[^<>()[\\]\\.,;:\\s@\"]{2,})$/i;
    if (!re.test(form.email)) return 'Please provide a valid email address.';
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ loading: true, success: null, error: null });

    const err = validate();
    if (err) {
      setStatus({ loading: false, success: null, error: err });
      return;
    }

    if (emailjsServiceId && emailjsTemplateId && emailjsUserId) {
      try {
        const templateParams = {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject || 'Contact from portfolio',
          message: form.message,
        };

        await emailjs.send(emailjsServiceId, emailjsTemplateId, templateParams, emailjsUserId);
        setStatus({ loading: false, success: 'Message sent — thank you!', error: null });
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch (e) {
        console.error(e);
        setStatus({ loading: false, success: null, error: 'Failed to send message. Please try again later.' });
      }
    } else {
      // fallback to mailto
      const mailto = `mailto:your.email@example.com?subject=${encodeURIComponent(form.subject || 'Contact from portfolio')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
      window.location.href = mailto;
      setStatus({ loading: false, success: 'Opened your mail client.', error: null });
    }
  }

  return (
    <section id="contact" className="pt-24">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold neon-text">Contact</h2>
        <p className="mt-2 text-white/80">Want to work together? Send me a message.</p>

        <form className="mt-6 grid grid-cols-1 gap-4" onSubmit={handleSubmit}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" className="px-4 py-3 rounded-lg bg-white/3 border border-white/8" />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Your email" className="px-4 py-3 rounded-lg bg-white/3 border border-white/8" />
          <input name="subject" value={form.subject} onChange={handleChange} placeholder="Subject (optional)" className="px-4 py-3 rounded-lg bg-white/3 border border-white/8" />
          <textarea name="message" value={form.message} onChange={handleChange} rows={6} placeholder="Message" className="px-4 py-3 rounded-lg bg-white/3 border border-white/8" />

          <div className="flex items-center gap-4">
            <button type="submit" className="px-5 py-3 rounded-lg neon-hover border border-white/10" disabled={status.loading}>
              {status.loading ? 'Sending...' : 'Send Message'}
            </button>

            {status.success && <div className="text-sm text-green-400">{status.success}</div>}
            {status.error && <div className="text-sm text-red-400">{status.error}</div>}
          </div>
        </form>

        <div className="mt-6 text-sm text-white/70">Prefer email? <a href="mailto:your.email@example.com" className="underline neon-hover">your.email@example.com</a></div>
      </div>
    </section>
  );
}
