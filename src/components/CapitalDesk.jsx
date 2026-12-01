import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/useAuth';

export default function CapitalDesk() {
  const { requestAccess } = useAuth();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogTitle, setDialogTitle] = useState('Talk to us');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const openerRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    if (!dialogOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    formRef.current?.querySelector('input')?.focus();
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setDialogOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = previousOverflow;
      openerRef.current?.focus();
    };
  }, [dialogOpen]);

  const openDialog = (event, title) => {
    openerRef.current = event.currentTarget;
    setDialogTitle(title);
    setError('');
    setSubmitted(false);
    setDialogOpen(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setError('');
    setSubmitted(false);
    try {
      const result = await requestAccess(
        'capital_allocation_inquiry',
        Object.fromEntries(formData.entries()),
      );
      if (!result?.ok) {
        setError(result?.message || 'We could not submit your request. Please try again.');
        return;
      }
      setSubmitted(true);
      form.reset();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'We could not submit your request. Please try again.');
    }
  };

  return (
    <section
      className="jc-contact"
      id="capital-desk"
      data-section-label="13 / ONE DIRECT CONVERSATION"
      aria-labelledby="jc-contact-title"
    >
      <span className="jc-kicker" data-front-reveal>13 / One direct conversation</span>
      <h2 className="jc-section-title" id="jc-contact-title" data-front-reveal>
        One direct <em>conversation.</em>
      </h2>
      <p data-front-reveal>For investor access or a direct inquiry, start here.</p>
      <div className="jc-contact__actions" data-front-reveal>
        <button type="button" className="jc-button jc-button--light" onClick={(event) => openDialog(event, 'Request investor access')}>
          Request investor access
        </button>
        <button type="button" className="jc-button jc-button--quiet" onClick={(event) => openDialog(event, 'Talk to us')}>
          Talk to us
        </button>
      </div>
      <p className="jc-contact__privacy" data-front-reveal>Never include sensitive financial or banking details.</p>

      {dialogOpen ? (
        <div
          className="jc-inquiry"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDialogOpen(false);
          }}
        >
          <section className="jc-inquiry__panel" role="dialog" aria-modal="true" aria-labelledby="jc-inquiry-title">
            <button type="button" className="jc-inquiry__close" onClick={() => setDialogOpen(false)} aria-label="Close inquiry form">
              Close
            </button>
            <span className="jc-kicker">Private inquiry</span>
            <h2 id="jc-inquiry-title">{dialogTitle}</h2>
            <p>We&apos;ll continue through the existing secure email flow.</p>
            <form ref={formRef} className="jc-inquiry__form" onSubmit={handleSubmit}>
              <label>
                <span>Name</span>
                <input name="principalName" type="text" autoComplete="name" required />
              </label>
              <label>
                <span>Email</span>
                <input name="directContact" type="email" autoComplete="email" required />
              </label>
              <label>
                <span>Phone (optional)</span>
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
              <label className="jc-inquiry__note">
                <span>Short note</span>
                <textarea name="message" rows="3" maxLength="400" />
              </label>
              <button className="jc-button jc-button--light" type="submit">Continue securely</button>
              {error ? <p className="jc-inquiry__error" role="alert">{error}</p> : null}
              {submitted ? <p className="jc-inquiry__success" role="status">Check your email for the secure sign-in link.</p> : null}
            </form>
          </section>
        </div>
      ) : null}
    </section>
  );
}
