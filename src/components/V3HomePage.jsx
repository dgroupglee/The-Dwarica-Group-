import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import CapitalDesk from './CapitalDesk';
import DGMark from './DGMark';
import ScrollChapters from './ScrollChapters';
import { ESCROW_COPY_LIVE } from '../config/escrow';
import '../v3-home.css';

const strategies = [
  ['Commercial Real Estate', 'Commercial buildings, retail malls, commercial lots, and industrial real assets.'],
  ['Residential Real Estate', 'Single-family houses, duplexes, and residential properties.'],
  ['Private Equity and Acquisitions', 'We buy small and mid-sized companies, put strong operators in charge, and help them grow.'],
  ['Watches and Fine Jewelry', 'Timepieces and fine jewelry sourced through a trade network, with NY State licensing and private sourcing.'],
  ['Capital Markets', 'Secondary interests and LP portfolio mechanics, with clear checks on price, cash flow, ownership, and transfer terms.'],
  ['Luxury Automotive', 'Luxury and exotic vehicles sourced and brokered with discretion.'],
];

const growChapters = [
  { numeral: '01', headline: 'Buy it right.', body: 'We look for companies that already make money and have a loyal customer base. We would rather buy a solid business at a fair price than a hyped one.' },
  { numeral: '02', headline: 'Learn it inside out.', body: 'Before we change anything, we study how the business actually runs: the customers, the team, the numbers, and where the money leaks.' },
  { numeral: '03', headline: 'Put the right people in charge.', body: 'A business grows when the people running it are good at it and care about the result. We find them, or we build them.' },
  { numeral: '04', headline: 'Grow what works.', body: 'More customers, more locations, new services, better prices where they are earned. We put effort where it pays back.' },
  { numeral: '05', headline: 'Reinvest.', body: 'The cash a company earns goes back into the next step of growth, and into the next business.' },
  { numeral: '06', headline: 'Aim big.', body: 'Our goal is to grow each company we own five to ten times its original size over time. That is an ambition and a standard we hold ourselves to. It is not a promise or a forecast.' },
];

const principleChapters = [
  { numeral: '01', headline: 'Time is the asset.', body: 'Every decision is priced in time as well as dollars.' },
  { numeral: '02', headline: 'Discipline at entry.', body: 'How we buy decides most of what follows, and we walk away from deals that need a story to work.' },
  { numeral: '03', headline: 'Operators over spreadsheets.', body: 'Strong managers with clear incentives carry a business further than a clever model.' },
  { numeral: '04', headline: 'Protect the downside first.', body: 'We ask what can go wrong before we ask what can go right.' },
  { numeral: '05', headline: 'Compound patiently.', body: "Reinvest what works, fix what doesn't, and give good businesses time." },
  { numeral: '06', headline: 'Plain terms, direct conversations.', body: 'No surprises and no theater. Every deal starts with one direct conversation.' },
  { numeral: '07', headline: 'Protect the name.', body: 'Reputation is the longest-lived asset we hold.' },
];

function OpeningSequence() {
  const wrapperRef = useRef(null);
  const reduced = useReducedMotion();
  const lowPower = typeof navigator !== 'undefined' && navigator.hardwareConcurrency != null && navigator.hardwareConcurrency <= 4;
  const { scrollYProgress: p } = useScroll({ target: wrapperRef, offset: ['start start', 'end end'] });
  const markScale = useTransform(p, [0.12, 0.40], [1, 1.25]);
  const markOpacity = useTransform(p, [0.12, 0.40], [1, 0.08]);
  const nameY = useTransform(p, [0.12, 0.40], ['0vh', '-4vh']);
  const nameOpacity = useTransform(p, [0.12, 0.38], [1, 0]);
  const descriptorY = useTransform(p, [0.12, 0.40], ['0vh', '4vh']);
  const descriptorOpacity = useTransform(p, [0.12, 0.38], [1, 0]);
  const farOpacity = useTransform(p, [0.12, 0.28], [0, 0.35]);
  const farScale = useTransform(p, [0.12, 0.40], [0.95, 1.05]);
  const leftX = useTransform(p, [0.62, 0.90], ['-6vw', '0vw']);
  const rightX = useTransform(p, [0.62, 0.90], ['6vw', '0vw']);
  const bottomY = useTransform(p, [0.62, 0.90], ['6vh', '0vh']);
  const headlineOpacity = useTransform(p, [0.62, 0.68, 0.90], [0, 1, 1]);
  const passageOpacity = useTransform(p, [0.28, 0.38, 0.62, 0.72], [0, 0.7, 0.7, 0]);

  if (reduced || (lowPower && typeof window !== 'undefined' && window.innerWidth >= 768)) {
    return (
      <section className="opening opening--static" aria-label="The Dwarica Group">
        <div className="opening-stage">
          <div className="opening-lockup"><DGMark className="opening-mark" color="#5588c2" /><h1>The Dwarica Group</h1><p>PRIVATE EQUITY HOLDING COMPANY</p></div>
          <h2 className="opening-static-headline">Six strategies. One compounding system.</h2>
        </div>
      </section>
    );
  }

  return (
    <section ref={wrapperRef} className="opening" aria-label="The Dwarica Group">
      <div className="opening-stage">
        <svg className="opening-far" viewBox="0 0 1440 900" aria-hidden="true">
          <motion.g style={{ opacity: farOpacity, scale: farScale }} transform="translate(720 450)">
            {[0,30,60,90,120,150].map((angle) => <line key={angle} x1="0" y1="0" x2="620" y2="0" transform={`rotate(${angle})`} />)}
          </motion.g>
        </svg>
        <motion.div className="opening-lockup" style={{ scale: markScale, opacity: markOpacity }}>
          <DGMark className="opening-mark" color="#5588c2" />
          <motion.h1 style={{ y: nameY, opacity: nameOpacity }}>The Dwarica Group</motion.h1>
          <motion.p style={{ y: descriptorY, opacity: descriptorOpacity }}>PRIVATE EQUITY HOLDING COMPANY</motion.p>
        </motion.div>
        <div className="opening-words" aria-hidden="true">
          {['Private equity','Real estate','Capital markets','Watches','Automotive','Jewelry'].map((word, index) => {
            const start = 0.30 + index * 0.055;
            const opacity = useTransform(p, [start, start + 0.08, Math.min(0.70, start + 0.28)], [0, 1, 0]);
            const scale = useTransform(p, [start, Math.min(0.70, start + 0.28)], [0.85, 1.10]);
            return <motion.span key={word} style={{ opacity, scale }}>{word}</motion.span>;
          })}
        </div>
        {[['18%','14%','24vw'],['42%','28%','34vw'],['68%','58%','29vw'],['78%','72%','20vw']].map(([top,left,width], index) => (
          <motion.i key={left} className="opening-streak" style={{ top, left, width, opacity: useTransform(p, [0.30 + index * 0.05,0.38 + index * 0.05,0.70],[0,0.8,0]) }} />
        ))}
        <motion.h2 className="opening-headline" style={{ opacity: headlineOpacity }} aria-label="Six strategies. One compounding system.">
          <motion.span style={{ x: leftX }}>Six strategies.</motion.span>
          <motion.span style={{ x: rightX }}>One compounding</motion.span>
          <motion.span style={{ y: bottomY }}>system.</motion.span>
        </motion.h2>
        <motion.div className="opening-passage-mark" style={{ opacity: 0.7 }} aria-hidden="true">DG / 01</motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="v3-section about" id="about" aria-labelledby="about-title">
      <div className="v3-wrap about-grid">
        <header><span className="v3-kicker">About</span><div className="about-watermark" aria-hidden="true">DG</div></header>
        <div>
          <h2 id="about-title" className="pull-quote">The Dwarica Group is a family-owned holding company that buys good businesses and real assets, and grows them.</h2>
          <div className="about-copy"><p>We acquire profitable small and mid-sized companies, put strong operators in charge, and build them into something much bigger. We also own and develop real estate, and we trade in watches, fine jewelry, and luxury vehicles through a network we have built over years.</p><p>Everything we do is built to last. We buy carefully, we stay close to every business we own, and we reinvest what works. We would rather own a few things for a long time than chase a lot of things for a short one.</p></div>
        </div>
      </div>
    </section>
  );
}

function VisionSection() {
  return (
    <section className="v3-section vision" id="vision" aria-labelledby="vision-title">
      <div className="v3-watermark" aria-hidden="true">DG</div>
      <div className="v3-wrap">
        <h2 id="vision-title" className="pull-quote">Two brothers from New York, building something that outlasts both of us.</h2>
        <div className="vision-copy">
          <p>We came up without a head start. No family fortune, no shortcuts, just a decision to own real things, run them well, and keep growing them. That decision still sets the standard for everything we buy.</p>
          <p>The Dwarica Group exists to take good businesses and make them far bigger than they were. Every deal is a step toward a firm our families and our name can stand on for generations. Growth is the work, and legacy is the reason we do it.</p>
        </div>
        <p className="vision-signature">William Dwarica and Dion Dwarica, Co-Principals.</p>
      </div>
    </section>
  );
}

function StrategiesSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="v3-section strategies" id="strategies" aria-labelledby="strategies-title">
      <div className="v3-wrap strategies-grid">
        <header className="strategies-heading"><h2 id="strategies-title">Six ways to build.</h2><p>One operating standard across distinct lanes.</p></header>
        <div className="strategy-list">
          {strategies.map(([title, detail], index) => {
            const expanded = open === index;
            return (
              <div className={expanded ? 'strategy-row is-open' : 'strategy-row'} key={title}>
                <button type="button" aria-expanded={expanded} aria-controls={`strategy-detail-${index}`} onClick={() => setOpen(expanded ? -1 : index)}>
                  <span className="strategy-number">0{index + 1}</span><span className="strategy-title">{title}</span><span className="strategy-arrow" aria-hidden="true">→</span>
                </button>
                <div id={`strategy-detail-${index}`} className="strategy-detail" role="region"><div><p>{detail}</p></div></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CompoundingSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const pathLength = useTransform(scrollYProgress, [0.15, 0.7], [0, 1]);
  return (
    <section ref={ref} className="v3-section compounding" id="compounding-engine" aria-labelledby="compounding-title">
      <div className="v3-wrap"><span className="v3-kicker">How capital compounds</span><h2 id="compounding-title">How capital compounds.</h2>
        <svg viewBox="0 0 1000 260" role="img" aria-label="Capital, operators, cash flow, reinvest"><motion.path style={{ pathLength }} d="M40 210 C180 210 240 180 330 150 C440 112 500 128 590 96 C720 48 790 74 960 32" pathLength="1" /></svg>
        <ol><li>Capital</li><li>Operators</li><li>Cash flow</li><li>Reinvest</li></ol>
        <p className="compounding-copy">Capital goes in. Operators take over. Cash flow is reinvested. The cycle repeats.</p><small>Illustrative concept only. Not a projection.</small>
      </div>
    </section>
  );
}

function DiligenceSection() {
  const items = [
    ['01', 'We start with the profit, then dig deeper.', 'Yearly profit is where we begin. Then we check how much real cash the business brings in after bills, taxes, and equipment. Cash tells us what a business is actually worth.'],
    ['02', 'What is happening in each industry.', 'Before we trust any business, we look at whether its industry is growing, shrinking, or changing, and what that means for the next few years.'],
    ['03', 'Who owns what.', 'Before a deal closes, we get a clear list of who owns every share and what each owner is entitled to. No surprises after we sign.'],
    ['04', 'How investors come in and out.', 'Investors who back a deal put money in and leave the running to us. If an investor later wants to sell their stake to someone else, that is called a secondary sale. We explain how that works, step by step, before anyone commits.'],
    ['05', 'From the first call to the final handover.', 'One clear path: we talk, we check the books, we agree on terms, the lawyers put it on paper, and ownership moves to us. You know what comes next at every step.'],
  ];
  return (
    <section className="v3-section diligence" id="diligence" aria-labelledby="diligence-title">
      <div className="v3-wrap"><header><span className="v3-kicker">How we pick what to buy</span><h2 id="diligence-title">We check everything before we buy.</h2></header>
        <div className="diligence-grid">{items.map(([numeral,headline,body]) => <article key={numeral}><span>{numeral}</span><h3>{headline}</h3><p>{body}</p></article>)}</div>
      </div>
    </section>
  );
}

function EscrowSection() {
  if (!ESCROW_COPY_LIVE) return null;
  const steps = [
    'You choose a piece or ask us to source it.',
    'Payment is held by a licensed escrow provider.',
    'We deliver the piece to you.',
    'You inspect it.',
    'Funds are released when you approve.',
  ];
  return (
    <section className="v3-section escrow" id="escrow" aria-labelledby="escrow-title">
      <div className="v3-wrap"><span className="v3-kicker">Escrow and trust</span><h2 id="escrow-title">How a purchase works.</h2>
        <ol className="escrow-steps">{steps.map((step,index) => <li key={step}><span>0{index + 1}</span><p>{step}</p></li>)}</ol>
        <p className="escrow-note">If we can't source a piece, escrow returns your funds in full.</p>
      </div>
    </section>
  );
}

function PrinciplesSection() {
  return (
    <section className="v3-section principles" id="principles" aria-labelledby="principles-title">
      <div className="v3-wrap"><header><span className="v3-kicker">Principles in practice</span><h2 id="principles-title">The standard, stated plainly.</h2></header>
        <ScrollChapters chapters={principleChapters} counterPrefix="01" sectionClassName="principles-chapters" />
      </div>
    </section>
  );
}

function MarketplaceSection() {
  const [active, setActive] = useState('01');
  const categories = [['01','Timepieces'],['02','Fine Jewelry'],['03','Automobiles']];
  return (
    <section className="v3-section marketplace-preview" id="marketplace" aria-labelledby="marketplace-title">
      <div className="v3-wrap marketplace-grid">
        <header><span className="v3-kicker">Marketplace</span><h2 id="marketplace-title">Objects with value beyond the moment.</h2></header>
        <div className="marketplace-visual" aria-live="polite"><span>{active}</span></div>
        <div className="marketplace-categories">
          {categories.map(([number,title]) => <button key={title} type="button" onMouseEnter={() => setActive(number)} onFocus={() => setActive(number)}><span>{number}</span>{title}<b aria-hidden="true">→</b></button>)}
          <Link className="v3-button" to="/market">Explore the marketplace</Link>
        </div>
      </div>
    </section>
  );
}

function InvestorsSection() {
  return (
    <section className="v3-section investors" id="investors" aria-labelledby="investors-title">
      <div className="v3-wrap investors-grid"><h2 id="investors-title">For accredited investors.</h2><div><p>{'{{COUNSEL_LEGEND}}'}</p><Link className="v3-button" to="/auth/register">Request investor access</Link></div></div>
    </section>
  );
}

function TeamSection() {
  return (
    <section className="v3-section team" id="team" aria-labelledby="team-title">
      <div className="v3-wrap"><h2 id="team-title">Principals.</h2><div className="team-grid">
        {['William Dwarica','Dion Dwarica'].map((name) => <article key={name}><div className="portrait-slot" aria-label={`${name} portrait pending`} /><h3>{name}</h3><p>Co-Principal</p><small>Bio pending</small></article>)}
      </div></div>
    </section>
  );
}

export default function V3HomePage() {
  return (
    <div className="v3-public-home">
      <OpeningSequence />
      <AboutSection />
      <VisionSection />
      <StrategiesSection />
      <span id="operate" className="anchor-alias" aria-hidden="true" />
      <section className="v3-section grow" id="grow" aria-labelledby="grow-title">
        <div className="v3-wrap"><header><span className="v3-kicker">How we grow</span><h2 id="grow-title">How we grow a company.</h2></header><ScrollChapters chapters={growChapters} counterPrefix="01" sectionClassName="grow-chapters" /></div>
      </section>
      <CompoundingSection />
      <DiligenceSection />
      <PrinciplesSection />
      <MarketplaceSection />
      <EscrowSection />
      <InvestorsSection />
      <TeamSection />
      <div id="contact"><CapitalDesk /></div>
      <footer className="v3-footer"><div className="v3-wrap footer-grid">
        <div><DGMark className="footer-mark" color="#5588c2" /><strong>The Dwarica Group</strong></div>
        <nav aria-label="Footer navigation"><a href="#about">About</a><a href="#strategies">Strategies</a><Link to="/market">Marketplace</Link><Link to="/lp-portal">LP Portal</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms of Sale</Link></nav>
        <p>Disclaimer placeholder. Counsel to supply.</p><small>© {new Date().getFullYear()} The Dwarica Group</small>
      </div></footer>
    </div>
  );
}
