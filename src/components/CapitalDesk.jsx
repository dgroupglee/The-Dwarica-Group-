import { useState } from 'react';
import { useAuth } from '../context/useAuth';
import ExecutiveIntelligenceCockpit from '../portal/ExecutiveIntelligenceCockpit';

const cards = [
  {
    label: 'Allocation',
    title: 'Direct capital access',
    copy: 'The desk is designed for serious capital conversations that require discretion, precision, and a clear path to principal review rather than a generic intake process.'
  },
  {
    label: 'Desk',
    title: 'Private market intelligence',
    copy: 'Institutional diligence, operating insight, pricing context, and macro awareness are synthesized into a usable decision framework before capital is deployed.'
  },
  {
    label: 'Continuity',
    title: 'White-glove execution',
    copy: 'Every inquiry is routed with a named principal, a structured review process, and a direct path toward follow-up, discussion, and execution when appropriate.'
  }
];

export default function CapitalDesk() {
  const { requestAccess } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const paymentProtectionSteps = [
    { step: '01', title: 'Funds are secured', copy: 'Buyer funds are placed with a licensed third-party custodian and held in a segregated account until the transaction meets the agreed conditions.' },
    { step: '02', title: 'Verification is completed', copy: 'Ownership, condition, and transfer documents are verified before release is approved, which reduces counterparty risk in a private inventory market.' },
    { step: '03', title: 'Release is documented', copy: 'Once the asset is delivered and accepted, the release is executed and recorded through the same institutional settlement trail.' }
  ];

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    await requestAccess('capital_allocation_inquiry', Object.fromEntries(formData.entries()));
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <section id="capital-desk" className="capital-desk">
      <div className="section-frame">
        <div className="section-kicker">Capital desk</div>
        <h2 className="section-title">Private allocation begins with direct principal continuity.</h2>
        <ExecutiveIntelligenceCockpit />

        <div className="investment-mandate-module">
          <div className="investment-mandate-header"><span className="section-kicker">Acquisition mandate / principal standard</span><h3>Control positions with an operating edge.</h3><p>The desk prioritizes durable cash flow, clear ownership pathways, and assets where disciplined execution can improve the basis over time.</p></div>
          <div className="investment-mandate-grid">
            <div><span>Target profile</span><strong>$200K–$2M SDE / EBITDA</strong><p>Established operating businesses with resilient demand and identifiable improvement levers.</p></div>
            <div><span>Preferred verticals</span><strong>Real assets / services / specialty operators</strong><p>Fragmented categories where local knowledge and operating control create a durable advantage.</p></div>
            <div><span>Ownership posture</span><strong>Control or aligned governance</strong><p>We seek a defined decision-rights framework and a credible path to long-duration ownership.</p></div>
          </div>
          <div className="settlement-protocol">
            <span>Institutional settlement protocol</span>
            <p>When terms are confirmed, settlement is coordinated through documented bank-to-bank wire execution, legal escrow where appropriate, and verified physical asset handover or insured direct shipping.</p>
            <div className="payment-protection-grid">
              <div className="payment-protection-card">
                <span>How payment protection works</span>
                <strong>Protected until completion.</strong>
                <p>Funds are segregated and only released when the transaction condition set is satisfied, creating a clear institutional trust layer for private-market purchase activity.</p>
              </div>
              {paymentProtectionSteps.map((item) => (
                <div key={item.step} className="payment-protection-card">
                  <span>{item.step}</span>
                  <strong>{item.title}</strong>
                  <p>{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="capital-intake-wrap">
          <div className="capital-intake-copy">
            <span className="capital-card-label">Principal portal</span>
            <h3>One direct conversation.</h3>
            <p>The Capital Desk is the firm’s principal entry point for capital allocation, strategic partnerships, and high-conviction opportunities. It is built for clients who need a confidential, direct path to evaluation rather than an endless sales funnel.</p>
            <p>By sharing the mandate, timing, and structure clearly, a principal can quickly understand whether the opportunity aligns with the firm’s platform, risk framework, and deployment priorities.</p>
            <div className="desk-notes">{cards.map((card) => <div key={card.label}><span>{card.label}</span><strong>{card.title}</strong><p>{card.copy}</p></div>)}</div>
          </div>

          <form className="capital-intake-form" onSubmit={handleSubmit}>
            <div className="capital-form-grid">
              <label><span>Principal name</span><input name="principalName" type="text" placeholder="Your name" required /></label>
              <label><span>Entity / institution</span><input name="entity" type="text" placeholder="Institution or family office" required /></label>
              <label>
                <span>Target allocation range</span>
                <select name="allocationRange" defaultValue="">
                  <option value="" disabled>Select a range</option>
                  <option>$1M - $5M</option>
                  <option>$5M - $25M</option>
                  <option>$25M+</option>
                </select>
              </label>
              <label>
                <span>Deployment horizon</span>
                <input name="deploymentHorizon" type="text" placeholder="30 / 90 / 180 days" required />
              </label>
              <label className="full-width"><span>Direct contact</span><input name="directContact" type="email" placeholder="you@example.com" required /></label>
              <label className="full-width">
                <span>Message</span>
                <textarea name="message" rows="5" placeholder="Describe the mandate, timing, and desired structure." required />
              </label>
            </div>
            <button type="submit">Route to principal desk</button>
            {submitted ? <span className="success-note">Inquiry routed to the principal desk.</span> : null}
          </form>
        </div>
      </div>
    </section>
  );
}
