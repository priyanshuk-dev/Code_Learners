import { useState } from 'react';
import { Mail, Phone, Send, Sparkles, User } from 'lucide-react';
import TiltCard from '../components/TiltCard';
import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  TelegramIcon,
  XIcon,
} from '../components/BrandIcons';

function encodeFormData(data) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData({ 'form-name': 'contact', ...form }),
      });

      if (response.ok && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        setStatus({
          type: 'success',
          text: 'Message sent successfully! We will get back to you soon.',
        });
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus({
          type: 'info',
          text: 'Local preview mode: Your message is ready — click "Open in Email App" below or submit on the live Netlify site.',
        });
      }
    } catch {
      setStatus({
        type: 'info',
        text: 'Could not reach form server right now. Use the direct email button below to send your message.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:projectteamlcet@gmail.com?subject=${encodeURIComponent(
    `CodeLearners Support: ${form.name || 'Question'}`
  )}&body=${encodeURIComponent(form.message || '')}`;

  return (
    <div>
      <section className="subpage-hero" style={{ paddingBottom: '2rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="eyebrow-pill">
            <Sparkles size={14} /> Direct Support
          </span>
          <h1 className="hero-title" style={{ marginTop: '1rem' }}>
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="hero-subtitle" style={{ margin: '0 auto' }}>
            Have a question about Python, JavaScript, C++, or setting up your workspace? Reach out anytime.
          </p>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: '1.5rem' }}>
        <div className="container">
          <div className="contact-grid">
            <TiltCard className="contact-card">
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem' }}>
                Contact Details
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Connect directly via email, phone, or our community channels.
              </p>

              <div className="contact-info-row">
                <Mail size={20} style={{ color: 'var(--cyan)', flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Email</div>
                  <a href="mailto:projectteamlcet@gmail.com" style={{ textDecoration: 'none', fontWeight: 600 }}>
                    projectteamlcet@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-info-row">
                <Phone size={20} style={{ color: 'var(--cyan)', flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Support Line 1</div>
                  <span style={{ fontWeight: 600 }}>1613523846</span>
                </div>
              </div>

              <div className="contact-info-row">
                <Phone size={20} style={{ color: 'var(--cyan)', flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Support Line 2</div>
                  <span style={{ fontWeight: 600 }}>9646100415</span>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                  Social Channels
                </div>
                <div className="footer-social">
                  <a href="https://github.com/" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="footer-social-btn">
                    <GitHubIcon size={18} />
                  </a>
                  <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="footer-social-btn">
                    <LinkedInIcon size={17} />
                  </a>
                  <a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="X" className="footer-social-btn">
                    <XIcon size={16} />
                  </a>
                  <a href="https://t.me/" target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="footer-social-btn">
                    <TelegramIcon size={18} />
                  </a>
                  <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="footer-social-btn">
                    <FacebookIcon size={18} />
                  </a>
                  <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="footer-social-btn">
                    <InstagramIcon size={18} />
                  </a>
                </div>
              </div>
            </TiltCard>

            <TiltCard className="contact-card">
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem' }}>
                Send Us a Message
              </h2>
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}
              >
                <input type="hidden" name="form-name" value="contact" />

                <div className="form-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <div className="form-input-wrap">
                    <User size={18} style={{ color: 'var(--cyan)' }} />
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Alex Developer"
                      required
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Your Email</label>
                  <div className="form-input-wrap">
                    <Mail size={18} style={{ color: 'var(--cyan)' }} />
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      required
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="form-textarea"
                    placeholder="Describe what you're building or where you're stuck..."
                    required
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <button type="submit" className="btn btn-primary" disabled={submitting} style={{ flex: 1 }}>
                    <Send size={16} />
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                  <a href={mailtoHref} className="btn btn-secondary">
                    <Mail size={16} /> Open in Email App
                  </a>
                </div>

                {status && (
                  <div className={`form-status ${status.type}`}>{status.text}</div>
                )}
              </form>
            </TiltCard>
          </div>
        </div>
      </section>
    </div>
  );
}
