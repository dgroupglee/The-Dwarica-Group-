import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import CapitalDesk from './CapitalDesk';
import DGMark from './DGMark';
import '../v3-home.css';

const strategies = [
  ['Commercial Real Estate', 'Commercial buildings, retail malls, commercial lots, and industrial real assets. Underwrite cash flow, credit quality, capex needs, and basis—not just the last cap rate.'],
  ['Residential Real Estate', 'Single-family houses, duplexes, and institutional residential properties. Focus on durable locations, operational control, and disciplined entry pricing.'],
  ['Private Equity and Acquisitions', 'Acquire profitable or fixable small and mid-sized operating businesses, install a General Manager and operating managers, and build sales, marketing, working-capital discipline, and free cash flow conversion. Automotive dealerships require inventory turn and floor-plan discipline. Sales-driven firms require a sales-floor buildout, leadership, marketing, and conversion systems.'],
  ['Watches and Fine Jewelry', 'NY State-licensed luxury watch and jewelry sourcing, authentication, private sourcing, and full multi-photo presentation.'],
  ['Capital Markets', 'Secondary and LP portfolio mechanics, NAV and unfunded exposure, liquidity planning, GP consent, ROFRs, qualified matching services, and transaction execution across a typical 10-to-14-week arc.'],
  ['Luxury Automotive', 'Luxury and exotic vehicles sourced with discretion. Dealer and auction access, floor-plan discipline, and inventory turnover drive the operating playbook.'],
];

const principles = [
  ['Time is the asset.', 'Every decision is priced in time as well as dollars.'],
  ['Discipline at entry.', "How we buy decides most of what follows, and we walk away from deals that need a story to work."],
  ['Operators over spreadsheets.', 'Strong managers with clear incentives carry a business further than a clever model.'],
  ['Protect the downside first.', 'We ask what can go wrong before we ask what can go right.'],
  ['Compound patiently.', "Reinvest what works, fix what doesn't, and give good businesses time."],
  ['Plain terms, direct conversations.', 'No surprises and no theater. Every deal starts with one direct conversation.'],
  ['Protect the name.', 'Reputation is the longest-lived asset we hold.'],
];

function OpeningSequence() {
  const wrapperRef = useRef(null);
  const reduced = useReducedMotion();
  const lowPower = typeof navigator !== 'undefined'
    && navigator.hardwareConcurrency != null
    && navigator.hardwareConcurrency <= 4
    && typeof window !== 'undefined'
    && window.innerWidth >= 768;
  const { scrollYProgress: progress } = useScroll({ target: wrapperRef, offset: ['start start', 'end end'] });
  const markScale = useTransform(progress, [0.1, 0.32], [1, 2.4]);
  const markOpacity = useTransform(progress, [0.1, 0.32], [1, 0.06]);
  const nameY = useTransform(progress, [0.1, 0.32], ['0vh', '-12vh']);
  const nameX = useTransform(progress, [0.1, 0.32], ['0vw', '-8vw']);
  const nameOpacity = useTransform(progress, [0.1, 0.3], [1, 0]);
  const descriptorY = useTransform(progress, [0.1, 0.32], ['0vh', '8vh']);
  const descriptorX = useTransform(progress, [0.1, 0.32], ['0vw', '8vw']);
  const descriptorOpacity = useTransform(progress, [0.1, 0.3], [1, 0]);
  const farOpacity = useTransform(progress, [0.1, 0.28], [0, 0.45]);
  const farScale = useTransform(progress, [0.1, 0.32], [0.8, 1.2]);
  const leftX = useTransform(progress, [0.58, 0.82], ['-34vw', '0vw']);
  const rightX = useTransform(progress, [0.58, 0.82], ['34vw', '0vw']);
  const bottomY = useTransform(progress, [0.58, 0.82], ['28vh', '0vh']);
  const fragmentOpacity = useTransform(progress, [0.58, 0.64, 0.82], [0, 1, 1]);

  if (reduced || lowPower) {
    return (
      <section className="opening opening--static" aria-label="The Dwarica Group">
        <div className="opening-stage">
          <div className="opening-lockup"><DGMark className="opening-mark" color="#5588c2" /><h1>The Dwarica Group</h1><p>Private Equity Holding Company</p></div>
        </div>
      </section>
    );
  }

  return (
    <section ref={wrapperRef} className="opening" aria-label="The Dwarica Group">
      <div className="opening-stage">
        <svg className="opening-far" viewBox="0 0 1440 900" aria-hidden="true">
          <motion.g style={{ opacity: farOpacity, scale: farScale }} transform="translate(720 450)">
            {[0,30,60,90,120,150].map((angle) => <line key={angle} x1="0" y1="0" x2="680" y2="0" transform={`rotate(${angle})`} />)}
          </motion.g>
        </svg>
        <motion.div className="opening-lockup" style={{ scale: markScale, opacity: markOpacity }}>
          <DGMark className="opening-mark" color="#5588c2" />
          <motion.h1 style={{ x: nameX, y: nameY, opacity: nameOpacity }}>The Dwarica Group</motion.h1>
          <motion.p style={{ x: descriptorX, y: descriptorY, opacity: descriptorOpacity }}>Private Equity Holding Company</motion.p>
        </motion.div>
        <div className="opening-words" aria-hidden="true">
          {['Private equity','Real estate','Capital markets','Watches','Automotive','Jewelry'].map((word, index) => {
            const start = 0.28 + index * 0.045;
            const end = Math.min(0.62, start + 0.22);
            const opacity = useTransform(progress, [start, start + 0.07, end], [0, 0.9, 0]);
            const scale = useTransform(progress, [start, end], [0.5, 1.8]);
            return <motion.span key={word} style={{ opacity, scale }}>{word}</motion.span>;
          })}
        </div>
        {[['18%','14%','24vw','0.18'],['42%','28%','34vw','0.26'],['68%','58%','29vw','0.22']].map(([top,left,width,opacity], index) => (
          <motion.i key={left} className="opening-streak" style={{ top, left, width, opacity: useTransform(progress, [0.28 + index * 0.06,0.38 + index * 0.06,0.62], [0,opacity,0]) }} />
        ))}
        <motion.h2 className="opening-headline" style={{ opacity: fragmentOpacity }} aria-label="Six strategies. One compounding system.">
          <motion.span style={{ x: leftX }}>Six strategies.</motion.span>
          <motion.span style={{ x: rightX }}>One compounding</motion.span>
          <motion.span style={{ y: bottomY }}>system.</motion.span>
        </motion.h2>
      </div>
    </section>
  );
}

function VisionSection() {
  return (
    <section className="v3-section vision" id="vision" aria-labelledby="vision-title">
      <div className="v3-watermark" aria-hidden="true">DG</div>
      <div className="v3-wrap">
        <h2 id="vision-title" className="pull-quote">We're two brothers from New York, and we hold one conviction above the rest: time is money, and money is time.</h2>
        <div className="vision-copy">
          <p>Money buys time. Time is the one thing you never get back. That idea runs The Dwarica Group. It decides where we put capital, who we trust to run what we own, and how long we're willing to wait.</p>
          <p>The Dwarica Group is a New York-rooted private holding company led by twin-brother principals William and Dion Dwarica. We operate across direct private equity, operating business acquisitions, real assets, secondary and LP portfolio mechanics, and luxury assets—with institutional rigor and no performance theater.</p>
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
        <header className="strategies-heading">
          <h2 id="strategies-title">Six ways to build.</h2>
          <p>One operating standard across distinct lanes.</p>
        </header>
        <div className="strategy-list">
          {strategies.map(([title, detail], index) => {
            const expanded = open === index;
            return (
              <div className={expanded ? 'strategy-row is-open' : 'strategy-row'} key={title}>
                <button type="button" aria-expanded={expanded} aria-controls={`strategy-detail-${index}`} onClick={() => setOpen(expanded ? -1 : index)}>
                  <span className="strategy-number">0{index + 1}</span>
                  <span className="strategy-title">{title}</span>
                  <span className="strategy-arrow" aria-hidden="true">→</span>
                </button>
                <div id={`strategy-detail-${index}`} className="strategy-detail" role="region">
                  <div><p>{detail}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function OperateSection() {
  const items = [
    ['General Manager', 'One accountable leader sets the direction and owns the result.'],
    ['Operating Managers', 'Specialists run the business day to day beneath clear standards.'],
    ['Performance Pay', 'Commission-driven structures tie better results to higher earnings.'],
  ];
  return (
    <section className="v3-section operate" id="operate" aria-labelledby="operate-title">
      <div className="v3-wrap">
        <header><span className="v3-kicker">How we operate</span><h2 id="operate-title">The same standard in every company.</h2></header>
        <div className="operate-ladder">
          {items.map(([title, copy], index) => (
            <article key={title}><i aria-hidden="true">{index + 1}</i><div><h3>{title}</h3><p>{copy}</p></div></article>
          ))}
        </div>
        <p className="operate-copy">Every business we own runs on the same operating model. A strong general manager. Operating managers beneath them. Pay tied to performance, with commission-driven structures where better results mean higher earnings. We set the standards and the direction. Managers run the business day to day, and they're rewarded for what they build. For food, hospitality, home services, and commercial cleaning, we install one operating standard: accountable leadership, repeatable sales, and manager incentives tied to results. The strategic playbook goal is 5x–10x post-acquisition operational expansion where the fundamentals support it.</p>
      </div>
    </section>
  );
}

function DiligenceSection() {
  const pillars = [
    ['Macro + sector', 'Competitive position, supplier and buyer power, barriers to entry, industry trajectory, and real-world downside.'],
    ['Operations + cash', 'Inventory turns, supplier credit, payment terms, working-capital movement, and cash conversion.'],
    ['Hidden liabilities', 'Uncataloged inventory, ownership and partnership structure, environmental exposure, contracts, and legal landmines.'],
    ['Management + execution', 'Leadership depth, transition risk, special counsel, accounting, strategic, and executive diligence.'],
  ];
  return (
    <section className="v3-section diligence" id="diligence" aria-labelledby="diligence-title">
      <div className="v3-wrap">
        <header><span className="v3-kicker">Diligence</span><h2 id="diligence-title">Headline EBITDA is a starting point, not the answer.</h2></header>
        <div className="diligence-grid">
          {pillars.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </div>
    </section>
  );
}

function SecondarySection() {
  const mechanics = [
    ['Price', 'NAV trajectory, DPI and TVPI, reference-date calls and distributions, base versus adjusted price, and discount to total exposure.'],
    ['Liquidity', 'Denominator effects, distribution pressure, upcoming calls, monitoring overhead, GP carry, and buyer-pool differences.'],
    ['Execution', 'ROFRs, price allocation, portfolio slicing, GP consent, matching services, transfer windows, and stapled dynamics.'],
    ['Structure', 'Hold-versus-sell judgment and synthetic or swap alternatives across a typical 10-to-14-week execution arc.'],
  ];
  return (
    <section className="v3-section secondary" id="secondary" aria-labelledby="secondary-title">
      <div className="v3-wrap">
        <header><span className="v3-kicker">Secondary and LP mechanics</span><h2 id="secondary-title">Institutional precision from first question to final transfer.</h2></header>
        <div className="secondary-grid">
          {mechanics.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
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
      <div className="v3-wrap">
        <span className="v3-kicker">How capital compounds</span>
        <h2 id="compounding-title">How capital compounds.</h2>
        <svg viewBox="0 0 1000 260" role="img" aria-label="Capital, operators, cash flow, reinvest">
          <motion.path style={{ pathLength }} d="M40 210 C180 210 240 180 330 150 C440 112 500 128 590 96 C720 48 790 74 960 32" pathLength="1" />
        </svg>
        <ol><li>Capital</li><li>Operators</li><li>Cash flow</li><li>Reinvest</li></ol>
        <p className="compounding-copy">Capital goes in. Operators take over. Cash flow is reinvested. The cycle repeats.</p>
        <small>Illustrative concept only. Not a projection.</small>
      </div>
    </section>
  );
}

function PrinciplesSection() {
  return (
    <section className="v3-section principles" id="principles" aria-labelledby="principles-title">
      <div className="v3-wrap">
        <header><span className="v3-kicker">Principles in practice</span><h2 id="principles-title">The standard, stated plainly.</h2></header>
        <div className="principle-list">{principles.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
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

function EscrowSection() {
  return (
    <section className="v3-section escrow" id="escrow" aria-labelledby="escrow-title">
      <div className="v3-wrap">
        <span className="v3-kicker">Escrow and trust</span>
        <h2 id="escrow-title">Purchase process pending provider confirmation.</h2>
        <p>Escrow copy and the purchase process will go live after the provider account is active and the process is confirmed.</p>
      </div>
    </section>
  );
}

function InvestorsSection() {
  return (
    <section className="v3-section investors" id="investors" aria-labelledby="investors-title">
      <div className="v3-wrap investors-grid">
        <h2 id="investors-title">For accredited investors.</h2>
        <div><p>{'{{COUNSEL_LEGEND}}'}</p><Link className="v3-button" to="/auth/register">Request investor access</Link></div>
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section className="v3-section team" id="team" aria-labelledby="team-title">
      <div className="v3-wrap">
        <h2 id="team-title">Principals.</h2>
        <div className="team-grid">
          {['William Dwarica','Dion Dwarica'].map((name) => <article key={name}><div className="portrait-slot" aria-label={`${name} portrait pending`} /><h3>{name}</h3><p>Co-Principal</p><small>Bio pending</small></article>)}
        </div>
      </div>
    </section>
  );
}

export default function V3HomePage() {
  return (
    <div className="v3-public-home">
      <OpeningSequence />
      <VisionSection />
      <StrategiesSection />
      <OperateSection />
      <DiligenceSection />
      <SecondarySection />
      <CompoundingSection />
      <PrinciplesSection />
      <MarketplaceSection />
      <EscrowSection />
      <InvestorsSection />
      <TeamSection />
      <div id="contact"><CapitalDesk /></div>
      <footer className="v3-footer">
        <div className="v3-wrap footer-grid">
          <div><DGMark className="footer-mark" color="#5588c2" /><strong>The Dwarica Group</strong></div>
          <nav aria-label="Footer navigation"><a href="#strategies">Strategies</a><a href="#vision">Vision</a><Link to="/market">Marketplace</Link><Link to="/lp-portal">LP Portal</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms of Sale</Link></nav>
          <p>Disclaimer placeholder. Counsel to supply.</p>
          <small>© {new Date().getFullYear()} The Dwarica Group</small>
        </div>
      </footer>
    </div>
  );
}
