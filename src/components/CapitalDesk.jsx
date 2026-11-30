import { useState } from 'react';
import { useAuth } from '../context/useAuth';

export default function CapitalDesk() {
  const { requestAccess } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setError('');
    setSubmitted(false);
    try {
      const result = await requestAccess('capital_allocation_inquiry', Object.fromEntries(formData.entries()));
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
    <section className="front-section front-contact" id="capital-desk" data-section-label="14 / CAPITAL DESK" aria-labelledby="front-contact-title">
      <div className="front-contact__card" data-front-reveal>
        <span className="front-kicker">Capital Desk</span>
        <h2 id="front-contact-title">One direct <em>conversation</em>.</h2>
        <p>Request access through our existing email flow. Name and message details are not delivered.</p>
        <p className="front-contact__privacy">Never include sensitive financial or banking details.</p>
        <a className="front-button front-button--quiet front-contact__talk" href="#contact-form">Talk to us</a>
        <form className="front-contact__form" id="contact-form" onSubmit={handleSubmit}>
          <label>
            <span>Name</span>
            <input name="principalName" type="text" autoComplete="name" required />
          </label>
          <label>
            <span>Email</span>
            <input name="directContact" type="email" autoComplete="email" required />
          </label>
          <label className="front-contact__message">
            <span>Message</span>
            <textarea name="message" rows="4" required />
          </label>
          <button className="front-button front-button--primary" type="submit">Request investor access</button>
          {error ? <p className="front-contact__error" role="alert">{error}</p> : null}
          {submitted ? <p className="front-contact__success" role="status">Check your email for the secure sign-in link.</p> : null}
        </form>
      </div>
    </section>
  );
}
