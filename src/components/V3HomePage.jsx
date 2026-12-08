import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { Link } from 'react-router-dom';
import CapitalDesk from './CapitalDesk';
import DGMark from './DGMark';
import ImageSequenceScene from './ImageSequenceScene';
import ScrollChapters from './ScrollChapters';
import Term from './Term';
import { ESCROW_COPY_LIVE } from '../config/escrow';
import useMappedScrollValue from '../motion/useMappedScrollValue';
import '../v3-home.css';
import { MARKETPLACE_ENABLED, INVESTOR_SECTIONS_ENABLED } from '../config/features';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initScrollEngine } from '../utils/scrollEngine';
import BackgroundVideo from './BackgroundVideo';
import { BACKGROUND_CLIPS } from '../data/backgrounds';
import SceneStage from './SceneStage';
import HorizontalTrack from './HorizontalTrack';

gsap.registerPlugin(ScrollTrigger);

const V3_MOTTO = 'Own it. Grow it. Pass it on.';

const strategies = [
  {
    title: 'Commercial Real Estate',
    detail: 'Commercial buildings. Retail centers and malls. Commercial lots and land. Industrial properties and other property.',
    whyBackUs: 'real-estate',
  },
  {
    title: 'Residential Real Estate',
    detail: 'Single-family houses. Duplexes. Institutional residential properties.',
    whyBackUs: 'real-estate',
  },
  {
    title: 'Private Equity and Acquisitions',
    detail: ['We acquire profitable small and mid-sized businesses, install management, and scale them.', 'Our targets include automotive, watches and jewelry, HVAC and home services, home care and healthcare, assisted living, restaurants, commercial cleaning, modeling agencies, recording studios, and lending.'],
    whyBackUs: 'private-equity',
  },
  {
    title: 'Watches and Fine Jewelry',
    detail: 'Luxury timepieces and fine jewelry, sourced through our trade network. Members see full detail on every piece.',
  },
  {
    title: 'Capital Markets',
    detail: ['Liquid markets reward process over opinion. Our approach rests on three disciplines.', 'Liquidity structure: know how fast you can exit before you enter. Disciplined execution: size every position to its risk and follow written rules, not impulses.', "Risk management: decide the loss you'll accept before you take the position, and protect capital first."],
  },
  {
    title: 'Luxury Automotive',
    detail: ['Luxury and exotic vehicles.', 'Sourced and brokered with discretion.'],
  },
];

const realEstateReasons = [
  ['A clear focus.', 'We concentrate on commercial and residential property in the markets we know.'],
  ['Before the market.', 'We look for opportunities before they reach open listings.'],
];

const privateEquityReasons = [
  ['More than one bet.', 'We combine similar businesses into larger platforms, which are often worth more together than apart.'],
  ['Operators in charge.', 'We put strong managers in place and stay close to the work.'],
  ['A long view.', 'We plan to hold good companies for the long run.'],
  ['Wide reach.', 'We review opportunities across many industries, so capital goes where the best deals are.'],
];

const leaders = [
  ['Cyrus the Great', 'Kept what worked and respected the people who made it work.'],
  ['Alexander the Great', 'Moved early and led from the front.'],
  ['Julius Caesar', 'Decided, then committed.'],
  ['Napoleon Bonaparte', 'Promoted on merit and built systems that outlived him.'],
  ['Marcus Aurelius', 'Did the work in front of him with discipline.'],
];

const growChapters = [
  { numeral: '01', headline: 'Buy well.', body: 'The price we pay shapes everything after it. We hold the line on price.' },
  { numeral: '02', headline: 'Know the business.', body: 'The numbers are the starting point. We study the industry, how cash moves, what the business owes, and the people who run it.' },
  { numeral: '03', headline: 'Grow what it earns.', body: 'Owners measure a business by what it earns: EBITDA for larger companies and SDE for smaller ones. We grow that number by adding customers, tightening costs, and strengthening the team.' },
  { numeral: '04', headline: 'Combine like businesses.', body: "In a market with many small players and no clear leader, bringing several together can create a company none of them could be alone. That's called a roll-up. A larger, steadier company is often valued higher than small ones." },
  { numeral: '05', headline: 'Plan the exit first.', body: "Before we buy, we ask who buys it next and why. If we can't answer, we keep looking." },
  { numeral: '06', headline: 'Say it plainly.', body: "Our partners hear how it's going in plain words, the good news and the bad." },
  { numeral: '07', headline: 'Aim high.', body: 'Our goal is to grow each company we own five to ten times its original size over time. It is a standard we hold ourselves to, not a forecast.' },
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

const compoundingSteps = [
  { title: 'Buy', body: 'We acquire strong businesses in the same industry.' },
  { title: 'Combine', body: <>We bring them under one team and one set of systems. That larger company is the <Term term="platform">platform</Term>.</> },
  { title: 'Grow', body: 'A larger company can win bigger customers and run more efficiently.' },
  { title: 'Reinvest', body: 'Cash flow goes back into the next step of growth and the next business.' },
  { title: 'Hold', body: 'We keep building with patience and stay close to the operators doing the work.' },
  { title: "Decide what's next", body: <>We decide with our partners whether to keep building or choose the next owner. The <Term term="exit">exit</Term> is that choice.</> },
];

function ColumnSymbolDefinitions() {
  return (
    <svg className="v3-symbol-definitions" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="doric-shade" x1="0" x2="1">
          <stop offset="0" stopColor="#C9D3E0" stopOpacity=".9" />
          <stop offset=".28" stopColor="#86ACD9" stopOpacity=".62" />
          <stop offset=".62" stopColor="#274D7C" stopOpacity=".72" />
          <stop offset="1" stopColor="#111B2E" stopOpacity=".96" />
        </linearGradient>
      </defs>
      <symbol id="column" viewBox="0 0 80 400">
        <rect x="2" y="14" width="76" height="10" rx="2" fill="url(#doric-shade)" />
        <rect x="6" y="24" width="68" height="16" rx="3" fill="url(#doric-shade)" />
        <path d="M14 40 Q11 190 14 340 H66 Q69 190 66 40 Z" fill="url(#doric-shade)" />
        <g fill="#0B1220" opacity=".26">
          <path d="M18 47 Q16 190 18 333 H22 Q20 190 22 47Z" />
          <path d="M27 43 Q25 190 27 337 H31 Q29 190 31 43Z" />
          <path d="M36 41 Q34 190 36 339 H40 Q38 190 40 41Z" />
          <path d="M45 41 Q43 190 45 339 H49 Q47 190 49 41Z" />
          <path d="M54 43 Q52 190 54 337 H58 Q56 190 58 43Z" />
        </g>
        <rect x="6" y="340" width="68" height="14" rx="2" fill="url(#doric-shade)" />
        <rect x="2" y="354" width="76" height="10" rx="2" fill="url(#doric-shade)" />
      </symbol>
      <symbol id="standard" viewBox="0 0 40 140">
        <rect x="18" y="0" width="4" height="140" fill="var(--steel-500)" />
        <rect x="22" y="8" width="16" height="22" fill="var(--steel-500)" />
      </symbol>
    </svg>
  );
}

function StandardIcon({ className = '' }) {
  return <svg className={className} viewBox="0 0 40 140" aria-hidden="true" focusable="false"><use href="#standard" /></svg>;
}

function ColumnLayer({ count, className = '' }) {
  return (
    <div className={`opening-column-layer ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <svg className="opening-column" key={index} viewBox="0 0 80 400" focusable="false">
          <use href="#column" />
        </svg>
      ))}
    </div>
  );
}

function OpeningSequence() {
  const wrapperRef = useRef(null);
  const markRef = useRef(null);
  const reduced = useReducedMotion();
  const lowPower = typeof navigator !== 'undefined' && navigator.hardwareConcurrency != null && navigator.hardwareConcurrency <= 4;
  const mobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const [handoffTarget, setHandoffTarget] = useState({ x: 0, y: 0, scale: 1 });
  const { scrollYProgress: p } = useScroll({ target: wrapperRef, offset: ['start start', 'end end'] });
  const markScale = useMappedScrollValue(p, [0.1, 0.4], [1, handoffTarget.scale]);
  const markX = useMappedScrollValue(p, [0.1, 0.4], [0, handoffTarget.x]);
  const markY = useMappedScrollValue(p, [0.1, 0.4], [0, handoffTarget.y]);
  const markOpacity = useMappedScrollValue(p, [0.36, 0.4], [1, 0]);
  const headerOpacity = useMappedScrollValue(p, [0.36, 0.4], [0, 1]);
  const lockupTextOpacity = useMappedScrollValue(p, [0.12, 0.3], [1, 0]);
  const backX = useMappedScrollValue(p, [0.25, 0.7], ['10vw', '-10vw']);
  const backOpacity = useMappedScrollValue(p, [0.25, 0.34], [0, 0.35]);
  const midX = useMappedScrollValue(p, [0.25, 0.7], ['22vw', '-22vw']);
  const midOpacity = useMappedScrollValue(p, [0.25, 0.34], [0, 0.6]);
  const frontX = useMappedScrollValue(p, [0.25, 0.7], ['40vw', '-40vw']);
  const frontOpacity = useMappedScrollValue(p, [0.25, 0.34], [0, 1]);
  const leftX = useMappedScrollValue(p, [0.55, 0.75], ['-6vw', '0vw']);
  const rightX = useMappedScrollValue(p, [0.55, 0.75], ['6vw', '0vw']);
  const bottomY = useMappedScrollValue(p, [0.55, 0.75], ['6vh', '0vh']);
  const headlineOpacity = useMappedScrollValue(p, [0.55, 0.72, 1], [0, 1, 1]);
  const mottoOpacity = useMappedScrollValue(p, [0.75, 0.9, 1], [0, 1, 1]);

  useLayoutEffect(() => {
    if (reduced || lowPower || !wrapperRef.current) return undefined;
    initScrollEngine();
    const context = gsap.context(() => {
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
        .to('.opening-sky', { yPercent: -12 }, 0.1)
        .fromTo('.opening-horizon', { yPercent: 35, opacity: 0.2 }, { yPercent: -8, opacity: 0.85 }, 0.12)
        .fromTo('.opening-platform', { yPercent: 30 }, { yPercent: 0 }, 0.1)
        .to('.opening-watermark', { opacity: 0.08 }, 0.2);
    }, wrapperRef);
    return () => context.revert();
  }, [lowPower, reduced]);

  useLayoutEffect(() => {
    if (reduced || lowPower) return undefined;
    const stageMark = markRef.current;
    const headerMark = document.querySelector('[data-opening-header-mark]');
    if (!stageMark || !headerMark) {
      console.error('Opening mark handoff requires both the stage mark and header mark.');
      return undefined;
    }
    if (typeof ResizeObserver === 'undefined') {
      console.error('Opening mark handoff requires ResizeObserver.');
      return undefined;
    }

    const updateTarget = () => {
      const rect = headerMark.getBoundingClientRect();
      const stage = stageMark.closest('.opening-stage');
      const stageRect = stage?.getBoundingClientRect();
      if (!stageRect) {
        console.error('Opening mark handoff could not measure the sticky stage.');
        return;
      }
      const sourceCenterX = window.innerWidth / 2;
      const sourceCenterY = stageRect.top + stageRect.height / 2 - 42;
      setHandoffTarget({
        x: rect.left + rect.width / 2 - sourceCenterX,
        y: rect.top + rect.height / 2 - sourceCenterY,
        scale: rect.width / stageMark.offsetWidth,
      });
    };

    const observer = new ResizeObserver(updateTarget);
    observer.observe(headerMark);
    const nav = headerMark.closest('.front-nav');
    if (nav) observer.observe(nav);
    window.addEventListener('resize', updateTarget, { passive: true });
    updateTarget();
    const unsubscribe = headerOpacity.on('change', (opacity) => {
      headerMark.style.opacity = String(opacity);
    });
    headerMark.style.opacity = String(headerOpacity.get());

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateTarget);
      unsubscribe();
      headerMark.style.opacity = '';
    };
  }, [headerOpacity, lowPower, reduced]);

  if (reduced || lowPower) {
    return (
      <section className="opening opening--static" aria-label="The Dwarica Group">
        <div className="opening-stage">
          <div className="opening-sky" aria-hidden="true"><div className="opening-clouds"><span /><span /><span /></div><div className="opening-horizon" /></div>
          <DGMark className="opening-watermark" color="#86ACD9" aria-hidden="true" />
          <div className="opening-platform" aria-hidden="true"><span /><span /><span /></div>
          <div className="opening-lockup">
            <span className="opening-mark-wrap" aria-hidden="true"><DGMark className="opening-mark" color="#FFFFFF" /></span>
            <div className="opening-lockup-copy"><h1>The Dwarica Group.</h1><p>PRIVATE EQUITY HOLDING COMPANY</p></div>
          </div>
          <div className="opening-colonnade opening-colonnade--static" aria-hidden="true">
            <div className="opening-colonnade-layer opening-colonnade-layer--back"><ColumnLayer count={6} /></div>
            <div className="opening-colonnade-layer opening-colonnade-layer--mid"><ColumnLayer count={4} /></div>
            <div className="opening-colonnade-layer opening-colonnade-layer--front"><ColumnLayer count={2} /></div>
          </div>
          <div className="opening-static-claim">
            <h2 className="opening-static-headline">A friendly firm built to leave something behind.</h2>
            <p className="opening-motto">{V3_MOTTO}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={wrapperRef} className="opening" aria-label="The Dwarica Group">
      <div className="opening-stage">
        <div className="opening-sky" aria-hidden="true"><div className="opening-clouds"><span /><span /><span /></div><div className="opening-horizon" /></div>
        <DGMark className="opening-watermark" color="#86ACD9" aria-hidden="true" />
        <div className="opening-platform" aria-hidden="true"><span /><span /><span /></div>
        <div className="opening-colonnade" aria-hidden="true">
          <motion.div className="opening-colonnade-layer opening-colonnade-layer--back" style={{ x: backX, opacity: backOpacity }} data-opening-animated="columns-back">
            <ColumnLayer count={6} />
          </motion.div>
          <motion.div className="opening-colonnade-layer opening-colonnade-layer--mid" style={{ x: midX, opacity: midOpacity }} data-opening-animated="columns-mid">
            <ColumnLayer count={4} />
          </motion.div>
          <motion.div className="opening-colonnade-layer opening-colonnade-layer--front" style={{ x: frontX, opacity: frontOpacity }} data-opening-animated="columns-front">
            <ColumnLayer count={2} />
          </motion.div>
        </div>
        <div className="opening-lockup">
          <motion.div
            ref={markRef}
            className="opening-mark-mover"
            style={{ x: markX, y: markY, scale: markScale, opacity: markOpacity }}
            data-opening-animated="mark"
          >
            <DGMark className="opening-mark" color="#FFFFFF" aria-hidden="true" />
          </motion.div>
          <motion.div className="opening-lockup-copy" style={{ opacity: lockupTextOpacity }} data-opening-animated="lockup-copy">
            <h1>The Dwarica Group.</h1>
            <p>PRIVATE EQUITY HOLDING COMPANY</p>
          </motion.div>
        </div>
        <motion.h2 className="opening-headline" aria-label="A friendly firm built to leave something behind.">
          <motion.span style={{ x: leftX, opacity: headlineOpacity }} data-opening-animated="headline-left">A friendly firm</motion.span>
          <motion.span style={{ x: rightX, opacity: headlineOpacity }} data-opening-animated="headline-middle">built to leave</motion.span>
          <motion.span style={{ y: bottomY, opacity: headlineOpacity }} data-opening-animated="headline-bottom">something behind.</motion.span>
        </motion.h2>
        <motion.p className="opening-motto" style={{ opacity: mottoOpacity }} data-opening-animated="motto">{V3_MOTTO}</motion.p>
      </div>
    </section>
  );
}

function PageSectionMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.hardwareConcurrency <= 4) return undefined;
    const root = document.querySelector('.v3-public-home');
    if (!root || !('IntersectionObserver' in window)) return undefined;
    const targets = [
      ...root.querySelectorAll('.v3-section h2, .v3-section h3, .v3-section .v3-kicker'),
    ].filter((element) => !element.closest('.scroll-chapters'));
    const rules = [...root.querySelectorAll('.v3-section article, .v3-section .strategy-row, .v3-section .escrow-steps li, .v3-section .compounding li')]
      .filter((element) => !element.closest('.scroll-chapters'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('v3-motion-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    targets.forEach((element, index) => {
      element.classList.add(element.matches('.v3-kicker') ? 'v3-motion-label' : 'v3-motion-heading');
      element.style.setProperty('--motion-x', `${index % 2 === 0 ? -32 : 32}px`);
      element.style.setProperty('--motion-delay', `${index % 3 * 60}ms`);
      observer.observe(element);
    });
    rules.forEach((element, index) => {
      element.classList.add('v3-motion-rule');
      element.setAttribute('data-rule', 'true');
      element.style.setProperty('--motion-delay', `${index % 3 * 60}ms`);
      observer.observe(element);
    });

    root.classList.add('v3-motion-ready');
    return () => {
      observer.disconnect();
      root.classList.remove('v3-motion-ready');
    };
  }, []);

  return null;
}

function AboutSection() {
  const pillars = [
    ['Strength', 'We build businesses that can carry weight.'],
    ['Honor', 'We keep our word and deal straight.'],
    ['Family', "We're a family firm, and we treat partners like family."],
    ['Legacy', "We're building something meant to outlive us."],
  ];

  return (
    <section className="v3-section about" id="about" aria-labelledby="about-title">
      <div className="v3-wrap">
        <div className="about-grid">
          <header><span className="v3-kicker">About</span></header>
          <div>
            <h2 id="about-title" className="pull-quote">A family firm built to leave something behind.</h2>
            <div className="about-copy">
              <p>The Dwarica Group began with two brothers and a plain idea: own what is real and grow it for a long time. That means private equity, property, and the businesses we're building toward.</p>
              <p>We buy carefully. We learn a business before we change it. We put strong people in charge, and we decide how an investment ends before we begin it.</p>
              <p>Some of what we build will help put families in homes. Some will become companies another owner is proud to take over. All of it is meant to outlast us.</p>
            </div>
          </div>
        </div>
        <div className="about-pillars" aria-label="Strength, honor, family, and legacy">
          {pillars.map(([title, detail]) => (
            <article key={title}>
              <svg className="about-pillar-column" viewBox="0 0 80 400" aria-hidden="true" focusable="false"><use href="#column" /></svg>
              <span>{title}</span>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StandardSection() {
  const [activeLeader, setActiveLeader] = useState(leaders[0][0]);
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const nearest = entries
        .filter((entry) => entry.isIntersecting)
        .sort((left, right) => (
          Math.abs(left.boundingClientRect.top + left.boundingClientRect.height / 2 - window.innerHeight / 2)
          - Math.abs(right.boundingClientRect.top + right.boundingClientRect.height / 2 - window.innerHeight / 2)
        ))[0];
      if (nearest) setActiveLeader(nearest.target.getAttribute('data-leader'));
    }, { rootMargin: '-38% 0px -38% 0px', threshold: 0 });
    const rows = [...list.querySelectorAll('[data-leader]')];
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="v3-section leaders" id="standard" aria-labelledby="standard-title">
      <div className="v3-wrap leaders-grid">
        <div className="leaders-copy">
          <header>
            <span className="v3-kicker">The standard we study</span>
            <h2 id="standard-title">We study the leaders who built things that lasted.</h2>
          </header>
          <ul className="leader-list" ref={listRef}>
            {leaders.map(([name, lesson]) => (
              <li key={name} data-leader={name}>
                <button
                  type="button"
                  aria-pressed={activeLeader === name}
                  onMouseEnter={() => setActiveLeader(name)}
                  onFocus={() => setActiveLeader(name)}
                  onClick={() => setActiveLeader(name)}
                >
                  <span className="leader-thumbnail" aria-hidden="true"><span>{name}</span></span>
                  <span className="leader-copy">
                    <strong>{name}</strong>
                    <span>{lesson}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="leader-standard-close">Their eras were different. The standard is the same: organize well, treat people right, and plan for the day you're gone.</p>
        </div>
        <div className="leader-portrait" aria-hidden="true">
          <span key={activeLeader} className="leader-portrait-name">{activeLeader}</span>
        </div>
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
          {strategies.map((strategy, index) => {
            const { title, detail, whyBackUs } = strategy;
            const expanded = open === index;
            return (
              <div className={expanded ? 'strategy-row is-open' : 'strategy-row'} key={title}>
                <button type="button" aria-expanded={expanded} aria-controls={`strategy-detail-${index}`} onClick={() => setOpen(expanded ? -1 : index)}>
                  <span className="strategy-number">0{index + 1}</span><span className="strategy-title">{title}</span><span className="strategy-arrow" aria-hidden="true">→</span>
                </button>
                <div id={`strategy-detail-${index}`} className="strategy-detail" role="region" aria-label={`${title} details`} aria-hidden={!expanded} inert={expanded ? undefined : ''}>
                  <div>
                    {Array.isArray(detail) ? detail.map((part) => <p key={part}>{part}</p>) : <p>{detail}</p>}
                    {whyBackUs ? (
                      <div className="strategy-reasons">
                        <h3>Why back us</h3>
                        <ul>
                          {(whyBackUs === 'real-estate' ? realEstateReasons : privateEquityReasons).map(([label, body]) => (
                            <li key={label}><strong>{label}</strong> {body}</li>
                          ))}
                          {whyBackUs === 'real-estate' ? (
                            <li>
                              <strong>Clear roles.</strong>
                              <p>As the <Term term="gp">GP</Term>, we find the deal and run it.</p>
                              <p>As an <Term term="lp">LP</Term>, you back it. We keep you informed at every step.</p>
                            </li>
                          ) : null}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function StrategyColonnade() {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (!root.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    initScrollEngine();
    const context = gsap.context(() => {
      const columns = gsap.utils.toArray('.strategy-colonnade__column');
      gsap.fromTo(columns, { yPercent: 34, opacity: 0.45 }, { yPercent: -12, opacity: (index) => index === 0 ? 1 : 0.45, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    }, root);
    return () => context.revert();
  }, []);
  return <section ref={root} className="strategy-colonnade" aria-label="Six strategies in a Doric colonnade"><div className="strategy-colonnade__stage"><div className="strategy-colonnade__columns">{strategies.map((strategy, index) => <div className="strategy-colonnade__item" key={strategy.title}><svg className="strategy-colonnade__column" viewBox="0 0 80 400" aria-hidden="true"><use href="#column" /></svg><span>{String(index + 1).padStart(2, '0')} {strategy.title}</span></div>)}</div><p>Six lanes. One operating standard.</p></div></section>;
}

const privateEquityCards = [
  ['Buy well.', 'The price we pay shapes everything after it. Overpay, and you can own a good business for years and still be let down. We hold the line on price.'],
  ['Know the business.', 'The numbers are the starting point. We study the industry, how cash really moves, what the business owes, and the people who run it.'],
  ['Build it bigger and better.', 'We improve operations, strengthen the team, and add to the business. A bigger, stronger company is worth more to the next owner.'],
  ['Combine like businesses.', <>In a market with many small players and no clear leader, bringing several together can create a company none of them could be alone. That's called a <Term term="roll-up">roll-up</Term>.</>],
  ['Plan the exit first.', "Before we buy, we ask who buys it next and why. If we can't answer, we keep looking."],
  ['Say it plainly.', 'Our partners hear how it\'s going in plain words, the good news and the bad.'],
];

function PrivateEquitySection() {
  return <section className="v3-section v3-copy-section" id="private-equity" aria-labelledby="private-equity-title"><BackgroundVideo clip={BACKGROUND_CLIPS.equity} /><div className="v3-wrap"><span className="v3-kicker">Private equity</span><h2 id="private-equity-title">Private equity, in plain English.</h2><p className="v3-section-lead">We buy good businesses, make them better, and hand them to the next owner at the right time.</p><div className="v3-flash-list">{privateEquityCards.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>;
}

const decisionQuestions = [
  ['What are we really buying?', "Customers, contracts, people, equipment, and reputation. A profit number alone doesn't tell us."],
  ['How does the cash move?', 'How fast customers pay, what we owe suppliers, and what the business needs to keep running.'],
  ['What could break?', 'Hidden debts, messy ownership, legal and environmental problems, and a key person who might leave.'],
  ['Who runs it?', 'Whether the leaders can run a bigger company, and how to make changes without breaking what works.'],
  ['Who buys it next?', "The likely next owner and what they'll want to see."],
];

function DecisionSection() {
  return <section className="v3-section v3-copy-section" id="how-we-decide" aria-labelledby="how-we-decide-title"><div className="v3-wrap"><span className="v3-kicker">How we decide</span><h2 id="how-we-decide-title">How we decide.</h2><div className="v3-stepped-list">{decisionQuestions.map(([question, answer], index) => <article key={question}><span>0{index + 1}</span><div><h3>{question}</h3><p>{answer}</p></div></article>)}</div><p className="v3-section-close">We check all five before we commit. If an answer is unclear, we keep asking.</p></div></section>;
}

function OperateSection() {
  return <section className="v3-section operate" id="operate" aria-labelledby="operate-title"><div className="v3-wrap"><header><span className="v3-kicker">How we operate</span><h2 id="operate-title">One operating model.</h2></header><p className="operate-copy">We set the direction, study the work closely, and give capable leaders room to execute. Clear ownership, direct conversations, and written standards keep each business moving.</p></div></section>;
}

function ExitSection() {
  return <section className="v3-section v3-copy-section" id="exit" aria-labelledby="exit-title"><BackgroundVideo clip={BACKGROUND_CLIPS.exit} /><div className="v3-wrap v3-copy-narrow"><span className="v3-kicker">Exit</span><h2 id="exit-title">Every exit starts before the entry.</h2><p>We think about the next owner before we become the current one. Who would buy this business? What would they need to see? A company that's well run, growing, and easy to understand has more buyers and a better chance at a fair outcome. That's what we build toward. When the time comes, we decide with our partners whether to keep building or hand it to the next owner.</p></div></section>;
}

function LimitedPartnerSection() {
  return <section className="v3-section v3-copy-section" id="for-lps" aria-labelledby="for-lps-title"><div className="v3-wrap v3-copy-narrow"><span className="v3-kicker">For LPs</span><h2 id="for-lps-title">What our partners can expect.</h2><p>A limited partner, or LP, brings capital and trusts us to do the work. We owe that trust four things. A disciplined price. A deep check on the business before we commit. A clear plan for how each investment ends. And plain words about how it's going.</p><p className="investor-legend">Securities are offered only to verified accredited investors under Rule 506(c) of Regulation D. Nothing on this site is an offer or a solicitation.</p><Link className="v3-button" to="/auth/register">Request investor access</Link></div></section>;
}

function GPAdvisorySection() {
  /* COUNSEL REVIEW: keep this copy pending legal clearance. */
  return <section className="v3-section v3-copy-section" id="for-gps" aria-labelledby="for-gps-title"><div className="v3-wrap v3-copy-narrow"><span className="v3-kicker">For GPs and advising</span><h2 id="for-gps-title">Advisory and consulting.</h2><p>We're developing two services for owners and operators: consulting to help a business grow, and M&amp;A advisory for owners preparing for what's next. We help owners get ready, find the right next owner, and structure the transaction.</p></div></section>;
}

function CodeFormationScene({ progress, staticScene }) {
  const [stepIndex, setStepIndex] = useState(0);
  const headingOpacity = useMappedScrollValue(progress, [0, 0.08], [0.95, 1]);
  const firstX = useMappedScrollValue(progress, [0, 0.2, 0.55, 0.8], ['-50vw', '0vw', '0vw', '-6vw']);
  const firstOpacity = useMappedScrollValue(progress, [0, 0.08], [0, 1]);
  const backX = useMappedScrollValue(progress, [0.2, 0.55, 0.8], ['-52vw', '0vw', '6vw']);
  const backOpacity = useMappedScrollValue(progress, [0.2, 0.32], [0, 1]);
  const frontX = useMappedScrollValue(progress, [0.2, 0.55, 0.8], ['-70vw', '0vw', '-8vw']);
  const frontOpacity = useMappedScrollValue(progress, [0.2, 0.34], [0, 1]);
  const bannerY = useMappedScrollValue(progress, [0.55, 0.8], ['6vh', '0vh']);
  const bannerOpacity = useMappedScrollValue(progress, [0.55, 0.72], [0, 1]);
  const stepsOpacity = useMappedScrollValue(progress, [0.16, 0.26], [0, 1]);
  const captionOpacity = useMappedScrollValue(progress, [0.8, 0.9], [0, 1]);

  useMotionValueEvent(progress, 'change', (value) => {
    if (staticScene) return;
    const next = Math.min(compoundingSteps.length - 1, Math.floor(Math.max(0, value) * compoundingSteps.length));
    setStepIndex((current) => current === next ? current : next);
  });

  if (staticScene) {
    return (
      <div className="v3-wrap compounding-static-content">
        <span className="v3-kicker">How capital compounds</span>
        <h2 id="compounding-title">How capital compounds.</h2>
        <p className="compounding-subline">The <Term term="roll-up">roll-up</Term>.</p>
        <div className="compounding-static-formation" aria-hidden="true">
          {compoundingSteps.map((step) => <StandardIcon className="compounding-standard" key={step.title} />)}
          <StandardIcon className="compounding-banner" />
        </div>
        <ol className="compounding-static-steps">
          {compoundingSteps.map((step) => <li key={step.title}><strong>{step.title}</strong><p>{step.body}</p></li>)}
        </ol>
        <p className="compounding-caption">Illustrative concept only. Not a projection.</p>
      </div>
    );
  }

  return (
    <div className="compounding-stage">
      <header className="compounding-heading">
        <span className="v3-kicker">How capital compounds</span>
        <motion.div style={{ opacity: headingOpacity }}>
          <h2 id="compounding-title">How capital compounds.</h2>
          <p className="compounding-subline">The <Term term="roll-up">roll-up</Term>.</p>
        </motion.div>
      </header>
      <motion.div className="compounding-standard-layer compounding-standard-layer--mid" style={{ x: firstX, opacity: firstOpacity }} aria-hidden="true">
        <StandardIcon className="compounding-standard compounding-standard--mid" />
      </motion.div>
      <motion.div className="compounding-standard-layer compounding-standard-layer--back" style={{ x: backX, opacity: backOpacity }} aria-hidden="true">
        <StandardIcon className="compounding-standard compounding-standard--back-a" />
        <StandardIcon className="compounding-standard compounding-standard--back-b" />
      </motion.div>
      <motion.div className="compounding-standard-layer compounding-standard-layer--front" style={{ x: frontX, opacity: frontOpacity }} aria-hidden="true">
        <StandardIcon className="compounding-standard compounding-standard--front" />
      </motion.div>
      <motion.div className="compounding-banner-layer" style={{ y: bannerY, opacity: bannerOpacity }} aria-hidden="true">
        <StandardIcon className="compounding-banner" />
      </motion.div>
      <motion.div className="compounding-active-step" style={{ opacity: stepsOpacity }} aria-live="polite">
        <strong>{compoundingSteps[stepIndex].title}</strong>
        <p>{compoundingSteps[stepIndex].body}</p>
      </motion.div>
      <motion.p className="compounding-caption" style={{ opacity: captionOpacity }}>Illustrative concept only. Not a projection.</motion.p>
    </div>
  );
}

function CompoundingSection() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const lowPower = typeof navigator !== 'undefined' && navigator.hardwareConcurrency != null && navigator.hardwareConcurrency <= 4;
  const [mobile, setMobile] = useState(typeof window !== 'undefined' && window.innerWidth < 768);
  const [sequence, setSequence] = useState(null);
  const { scrollYProgress: progress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const handleSequenceFailure = useCallback(() => setSequence(null), []);

  useEffect(() => {
    const updateViewport = () => setMobile(window.innerWidth < 768);
    window.addEventListener('resize', updateViewport, { passive: true });
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const sequenceSet = lowPower || mobile ? 'mobile' : 'desktop';
  useEffect(() => {
    const controller = new AbortController();
    setSequence(null);
    const url = `/sequences/legion/${sequenceSet}/manifest.json`;
    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (response.status === 404) return null;
        if (!response.ok) throw new Error(`Could not load sequence manifest ${url}: HTTP ${response.status}`);
        if (!response.headers.get('content-type')?.toLowerCase().includes('application/json')) return null;
        return response.json();
      })
      .then((manifest) => {
        if (!manifest || controller.signal.aborted) return;
        const maxFrames = sequenceSet === 'mobile' ? 60 : 120;
        const expectedWidth = sequenceSet === 'mobile' ? 720 : 1280;
        if (!Number.isInteger(manifest.frameCount) || manifest.frameCount < 1 || manifest.frameCount > maxFrames
          || manifest.width !== expectedWidth || !Number.isInteger(manifest.height) || manifest.height < 1) {
          throw new Error(`Invalid ${sequenceSet} sequence manifest: ${JSON.stringify(manifest)}`);
        }
        setSequence(manifest);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') console.error('Image sequence unavailable; keeping the code formation scene.', error);
      });
    return () => controller.abort();
  }, [sequenceSet]);

  const staticFallback = (reduced || lowPower) && !sequence;
  const staticLayout = reduced || staticFallback;
  return (
    <section
      ref={ref}
      className={staticLayout ? 'compounding compounding--static' : 'compounding-scene'}
      id="compounding-engine"
      aria-labelledby="compounding-title"
    >
      {sequence ? (
        <ImageSequenceScene manifest={sequence} sequenceSet={sequenceSet} progress={progress} reduced={reduced} onFailure={handleSequenceFailure} />
      ) : (
        <CodeFormationScene progress={progress} staticScene={reduced || lowPower} />
      )}
    </section>
  );
}

function DiligenceSection() {
  const items = [
    ['01', 'Profit and cash.', 'We check reported profit against cash left after bills, taxes, and equipment.'],
    ['02', 'Industry and competition.', 'We look at the market, competitors, suppliers, customers, and what may change.'],
    ['03', 'How the business runs.', 'We check customers, the team, stock, supplier terms, and how money moves.'],
    ['04', 'Ownership and obligations.', 'We check the owners and read the contracts. We check land for damage, waste, or cleanup costs.'],
    ['05', 'People and handover.', 'We plan the handover with lawyers and accountants. We work with people who run the business.'],
  ];
  return (
    <section className="v3-section diligence" id="diligence" aria-labelledby="diligence-title">
      <div className="v3-wrap"><header><span className="v3-kicker">How we pick what to buy</span><h2 id="diligence-title">We check a business before we buy.</h2></header>
        <p className="diligence-intro"><Term term="diligence">Diligence</Term> is a full check of a business before we buy it.</p>
        <ol className="diligence-list">{items.map(([numeral, headline, body]) => (
          <li key={numeral}><span>{numeral}</span><h3>{headline}</h3><p>{body}</p></li>
        ))}</ol>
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
        <ScrollChapters chapters={principleChapters} sectionClassName="principles-chapters" />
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
        <div className="marketplace-visual" aria-hidden="true"><span>{active}</span></div>
        <div className="marketplace-categories">
          {categories.map(([number,title]) => <button key={title} type="button" aria-pressed={active === number} onMouseEnter={() => setActive(number)} onFocus={() => setActive(number)}><span>{number}</span>{title}<b aria-hidden="true">→</b></button>)}
          <Link className="v3-button" to="/market">Explore the marketplace</Link>
        </div>
      </div>
    </section>
  );
}

function InvestorsSection() {
  return (
    <section className="v3-section investors" id="investors" aria-labelledby="investors-title">
      <div className="v3-wrap investors-grid">
        <h2 id="investors-title">How we work with investors.</h2>
        <div className="investor-explainer">
          <p>We're the general partner, or <Term term="gp">GP</Term>. We find the deal, run the company, and make the decisions.</p>
          <p>Our limited partners, or <Term term="lp">LP</Term>s, back the deal with capital and share in the outcome. LPs don't run anything. We keep them informed, and we put our standards in writing.</p>
          <p className="investor-legend">{'{{COUNSEL_LEGEND}}'}</p>
          <Link className="v3-button" to="/auth/register">Request investor access</Link>
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section className="v3-section team" id="team" aria-labelledby="team-title">
      <div className="v3-wrap">
        <span className="v3-kicker">Our leadership</span>
        <h2 id="team-title">Principals.</h2>
        <ul className="team-list">
          {['William Dwarica', 'Dion Dwarica'].map((name) => (
            <li key={name}>
              <div className="team-portrait" aria-hidden="true"><span>{name}</span></div>
              <div><h3>{name}</h3><p>Co-Principal</p><small>Biography will be added when supplied.</small></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function BusinessOwnersSection() {
  return (
    <section className="v3-section owners" id="owners" aria-labelledby="owners-title">
      <div className="v3-wrap owners-grid">
        <h2 id="owners-title">Thinking about what's next for your business?</h2>
        <div>
          <p>You built something real. If you're deciding what comes next, we'd like to hear about it. We look for companies that are well run and well loved, and we plan to hold them for the long haul. Whether you want to step back, bring in a partner, or hand it to the right hands, start with one direct conversation.</p>
          <a className="v3-button" href="#contact">Start the conversation</a>
        </div>
      </div>
    </section>
  );
}

function FooterColonnade() {
  return (
    <div className="footer-colonnade" aria-hidden="true">
      {Array.from({ length: 12 }, (_, index) => (
        <svg className="footer-column" key={index} viewBox="0 0 80 400" focusable="false">
          <use href="#column" />
        </svg>
      ))}
    </div>
  );
}

function SlideCounter() {
  const [current, setCurrent] = useState(1);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('.v3-content-flow > section, .v3-content-flow > div[id="contact"]'));
    const update = () => {
      const index = sections.reduce((active, section, i) => section.getBoundingClientRect().top <= window.innerHeight * 0.42 ? i + 1 : active, 1);
      setCurrent(Math.min(15, index));
    };
    update(); window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <span className="v3-slide-counter" aria-label={`Slide ${current} of 15`}>{String(current).padStart(2, '0')} / 15</span>;
}

export default function V3HomePage() {
  return (
    <div className="v3-public-home">
      <ColumnSymbolDefinitions />
      <SceneStage />
      <SlideCounter />
      <PageSectionMotion />
      <OpeningSequence />
      <div className="v3-content-flow">
        <AboutSection />
        <HorizontalTrack id="how-we-grow" label="How we make money grow" panels={growChapters.map(({ headline, body }) => ({ title: headline, body }))} />
        <HorizontalTrack id="how-we-decide-track" label="How we decide" panels={decisionQuestions.map(([title, body]) => ({ title, body }))} />
        <OperateSection />
        <HorizontalTrack id="exit-track" label="Exit" panels={[{ title: 'Plan first', body: 'We think about the next owner before we become the current one.' }, { title: 'Build clearly', body: 'A company that is well run and easy to understand has more choices.' }, { title: 'Choose what is next', body: 'We decide with our partners whether to keep building or hand it to the next owner.' }]} />
        <HorizontalTrack id="what-we-grow" label="What we grow" panels={[
          ['Commercial real estate', 'Commercial buildings, retail centers, and commercial land. We look for strong locations and room to improve.'],
          ['Residential real estate', 'Single-family homes, duplexes, and larger residential properties. We look for homes that can be improved and held, or handed to the next owner.'],
          ['HVAC and home services', 'Trades with steady local demand and repeat customers. We add systems, sales, and management so the business can grow beyond its founder.'],
          ['Restaurants and hospitality', 'Concepts with loyal guests and room to grow. We tighten operations, protect quality, and expand with care.'],
          ['Jewelry and luxury retail', 'Stores and sources with trusted reputations. We grow the customer base and the supply behind it.'],
          ['Healthcare and care services', 'Practices and providers with steady demand. We strengthen operations and staffing.'],
          ['Automotive and transportation', 'Dealers, limousine services, and fleets with reliable cash flow. We improve utilization and service.'],
          ['Energy and industrial', 'Industrial and energy businesses where steady operations and sound equipment create lasting value. We study them closely before we commit.']
        ].map(([title, body]) => ({ title, body }))} />
        <DiligenceSection />
        <PrinciplesSection />
        {MARKETPLACE_ENABLED ? <MarketplaceSection /> : null}
        {INVESTOR_SECTIONS_ENABLED ? <><InvestorsSection /><LimitedPartnerSection /><GPAdvisorySection /></> : null}
        <TeamSection />
        <BusinessOwnersSection />
        <div id="contact"><CapitalDesk /></div>
        <footer className="v3-footer"><FooterColonnade /><div className="v3-wrap footer-grid">
          <div><DGMark className="footer-mark" color="#5588c2" /><strong>The Dwarica Group</strong><p className="footer-motto">{V3_MOTTO}</p></div>
          <nav aria-label="Footer navigation"><a href="#about">About</a><a href="#strategies">Strategies</a>{MARKETPLACE_ENABLED ? <Link to="/market">Marketplace</Link> : null}<Link to="/lp-portal">LP Portal</Link></nav>
          <p>Nothing on this site is an offer or a solicitation.</p><small>© {new Date().getFullYear()} The Dwarica Group</small>
        </div></footer>
      </div>
    </div>
  );
}
