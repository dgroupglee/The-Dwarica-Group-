import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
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
import { MARKETPLACE_ENABLED } from '../config/features';
import { initScrollEngine } from '../utils/scrollEngine';
import PillarInterlude from './PillarInterlude';

const V3_MOTTO = 'Own it. Grow it. Pass it on.';
const OPENING_VIDEO = {
  desktop: '/media/v7/hero-descent.mp4',
  mobile: '/media/v7/hero-descent_m.mp4',
  poster: '/media/v7/hero-poster.webp',
};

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

const compoundingSteps = [
  { title: 'Buy', body: 'We acquire strong businesses in the same industry.' },
  { title: 'Combine', body: <>We bring them under one team and one set of systems. That larger company is the <Term term="platform">platform</Term>.</> },
  { title: 'Grow', body: 'A larger company can win bigger customers and run more efficiently.' },
  { title: 'Reinvest', body: 'Cash flow goes back into the next step of growth and the next business.' },
  { title: 'Hold', body: 'We keep building with patience and stay close to the operators doing the work.' },
  { title: "Decide what's next", body: <>We decide with our partners whether to keep building or choose the next owner. The <Term term="exit">exit</Term> is that choice.</> },
];

function V3SymbolDefinitions() {
  return (
    <svg className="v3-symbol-definitions" aria-hidden="true" focusable="false">
      <defs>
        <symbol id="standard" viewBox="0 0 40 140">
          <rect x="18" y="0" width="4" height="140" fill="var(--steel-500)" />
          <rect x="22" y="8" width="16" height="22" fill="var(--steel-500)" />
        </symbol>
      </defs>
    </svg>
  );
}

function StandardIcon({ className = '' }) {
  return <svg className={className} viewBox="0 0 40 140" aria-hidden="true" focusable="false"><use href="#standard" /></svg>;
}

function OpeningMediaControls({ mode, onModeChange }) {
  return (
    <div className="opening-media-controls" role="group" aria-label="Opening footage mode">
      {[['hybrid', 'Hybrid'], ['flight', 'Flight'], ['video', 'Video']].map(([option, label]) => (
        <button
          key={option}
          type="button"
          aria-pressed={mode === option}
          onClick={() => onModeChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function OpeningMediaBackground({ mode }) {
  const videoRef = useRef(null);
  const reduced = useReducedMotion();
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  const [videoReady, setVideoReady] = useState(false);
  const { scrollYProgress } = useScroll();
  const syncVideoToPage = useCallback((progress) => {
    const video = videoRef.current;
    if (reduced || !video || video.readyState < 1 || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const endTime = Math.max(0, video.duration - 0.02);
    const nextTime = Math.min(endTime, Math.max(0, progress * endTime));
    if (Math.abs(video.currentTime - nextTime) <= 0.04) return;
    try {
      video.currentTime = nextTime;
    } catch (error) {
      console.error('Background footage could not follow page scroll.', error);
    }
  }, [reduced]);

  useMotionValueEvent(scrollYProgress, 'change', syncVideoToPage);

  useEffect(() => {
    const syncViewport = () => {
      setMobile(window.innerWidth < 768);
      setVideoReady(false);
    };
    window.addEventListener('resize', syncViewport, { passive: true });
    return () => window.removeEventListener('resize', syncViewport);
  }, []);

  return (
    <div className="v3-site-media" data-media-mode={mode} aria-hidden="true">
      <img
        className={videoReady ? 'v3-site-media__poster is-hidden' : 'v3-site-media__poster'}
        src={OPENING_VIDEO.poster}
        alt=""
        decoding="async"
      />
      {!reduced ? (
        <video
          key={mobile ? 'mobile' : 'desktop'}
          ref={videoRef}
          className="v3-site-media__video"
          muted
          playsInline
          preload="auto"
          poster={OPENING_VIDEO.poster}
          src={mobile ? OPENING_VIDEO.mobile : OPENING_VIDEO.desktop}
          onLoadedData={() => {
            videoRef.current?.pause();
            setVideoReady(true);
            syncVideoToPage(scrollYProgress.get());
          }}
          onError={(event) => {
            setVideoReady(false);
            console.error('Background footage could not be loaded.', event.currentTarget.error);
          }}
        />
      ) : null}
      <div className="v3-site-media__vignette" />
    </div>
  );
}

function OpeningSequence({ mediaMode, onMediaModeChange }) {
  const wrapperRef = useRef(null);
  const markRef = useRef(null);
  const reduced = useReducedMotion();
  const lowPower = typeof navigator !== 'undefined' && navigator.hardwareConcurrency != null && navigator.hardwareConcurrency <= 4;
  const [handoffTarget, setHandoffTarget] = useState({ x: 0, y: 0, scale: 1 });
  const { scrollYProgress: p } = useScroll({ target: wrapperRef, offset: ['start start', 'end end'] });
  const markScale = useMappedScrollValue(p, [0.1, 0.4], [1, handoffTarget.scale]);
  const markX = useMappedScrollValue(p, [0.1, 0.4], [0, handoffTarget.x]);
  const markY = useMappedScrollValue(p, [0.1, 0.4], [0, handoffTarget.y]);
  const markRotation = useMappedScrollValue(p, [0, 0.12, 0.4], [0, 360, 360]);
  const markOpacity = useMappedScrollValue(p, [0.36, 0.4], [1, 0]);
  const headerOpacity = useMappedScrollValue(p, [0.36, 0.4], [0, 1]);
  const lockupTextOpacity = useMappedScrollValue(p, [0.12, 0.3], [1, 0]);
  const mottoOpacity = useMappedScrollValue(p, [0.84, 0.94, 1], [0, 1, 1]);
  const mediaControls = reduced ? null : <OpeningMediaControls mode={mediaMode} onModeChange={onMediaModeChange} />;

  useLayoutEffect(() => {
    if (reduced || lowPower || !wrapperRef.current) return undefined;
    initScrollEngine();
    return undefined;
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
      const sourceCenterY = stageRect.top + stageRect.height * 0.55 - 42;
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
          <div className="opening-lockup">
            <span className="opening-mark-wrap" aria-hidden="true"><DGMark className="opening-mark" color="#F7FAFC" /></span>
            <div className="opening-lockup-copy"><h1>The Dwarica Group.</h1><p>PRIVATE EQUITY HOLDING COMPANY</p></div>
          </div>
          {mediaControls}
        </div>
      </section>
    );
  }

  return (
    <section ref={wrapperRef} className="opening" aria-label="The Dwarica Group">
      <div className="opening-stage">
        <div className="opening-lockup">
          <div className="opening-brand-mover">
            <motion.div
              ref={markRef}
              className="opening-mark-mover"
              style={{ x: markX, y: markY, scale: markScale, rotate: markRotation, opacity: markOpacity }}
              data-opening-animated="mark"
            >
              <DGMark className="opening-mark" color="#F7FAFC" aria-hidden="true" />
            </motion.div>
            <motion.div className="opening-lockup-copy" style={{ opacity: lockupTextOpacity }} data-opening-animated="lockup-copy">
              <h1>The Dwarica Group.</h1>
              <p>PRIVATE EQUITY HOLDING COMPANY</p>
            </motion.div>
          </div>
        </div>
        <motion.p className="opening-motto" style={{ opacity: mottoOpacity }} data-opening-animated="motto">{V3_MOTTO}</motion.p>
        {mediaControls}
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
        <div className="about-values" aria-label="Strength, honor, family, and legacy">
          {pillars.map(([title, detail]) => (
            <article key={title}>
              <svg className="about-value-icon" viewBox="0 0 56 56" aria-hidden="true" focusable="false">
                <path d="M8 48h40M12 46V19l16-10 16 10v27M20 46V24h16v22M17 19h22" />
                <path d="M24 28h8v8h-8zM15 27h5v7h-5zM36 27h5v7h-5z" />
              </svg>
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
  return <section className="v3-section v3-copy-section" id="private-equity" aria-labelledby="private-equity-title"><div className="v3-wrap"><span className="v3-kicker">Private equity</span><h2 id="private-equity-title">Private equity, in plain English.</h2><p className="v3-section-lead">We buy good businesses, make them better, and hand them to the next owner at the right time.</p><div className="v3-flash-list">{privateEquityCards.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>;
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
  return <section className="v3-section operate" id="operate" aria-labelledby="operate-title"><div className="v3-wrap"><header><span className="v3-kicker">How we operate</span><h2 id="operate-title">One operating model.</h2></header><div className="operate-ladder"><article><i>01</i><div><h3>General Manager</h3><p>Every business has a strong general manager. That person is accountable for the whole.</p></div></article><article><i>02</i><div><h3>Operating Managers</h3><p>Operating managers run the work beneath them. They make the standards real.</p></div></article><article><i>03</i><div><h3>Performance Pay</h3><p>Pay ties to performance. Commission-driven structures mean better results bring higher earnings.</p></div></article></div><p className="operate-copy">We set the standards and direction. Managers run the business day to day. They are rewarded for what they build.</p></div></section>;
}

function ExitSection() {
  return <section className="v3-section v3-copy-section" id="exit" aria-labelledby="exit-title"><div className="v3-wrap v3-copy-narrow"><span className="v3-kicker">Exit</span><h2 id="exit-title">Every exit starts before the entry.</h2><p>We think about the next owner before we become the current one. Who would buy this business? What would they need to see? A company that's well run, growing, and easy to understand has more buyers and a better chance at a fair outcome. That's what we build toward. When the time comes, we decide with our partners whether to keep building or hand it to the next owner.</p></div></section>;
}

function LimitedPartnerSection() {
  return <section className="v3-section v3-copy-section" id="for-lps" aria-labelledby="for-lps-title"><div className="v3-wrap v3-copy-narrow"><span className="v3-kicker">For LPs</span><h2 id="for-lps-title">What our partners can expect.</h2><p>A limited partner, or LP, brings capital and trusts us to do the work. We owe that trust four things. A disciplined price. A deep check on the business before we commit. A clear plan for how each investment ends. And plain words about how it's going.</p><p className="investor-legend">{'{{COUNSEL_LEGEND}}'}</p><Link className="v3-button" to="/auth/register">Request investor access</Link></div></section>;
}

function GPAdvisorySection() {
  return <section className="v3-section v3-copy-section" id="for-gps" aria-labelledby="for-gps-title"><div className="v3-wrap v3-copy-narrow"><span className="v3-kicker">For GPs and advising</span><h2 id="for-gps-title">Operators first. Advisors to GPs and deal teams.</h2><p>On our own acquisitions, we operate as the general partner. We source disciplined opportunities and run deep due diligence across the business and its leadership.</p><p>We back strong operators and build a bigger, more profitable company with a clear exit path. Alongside our own portfolio, we advise other GPs, emerging funds, and family or operating groups.</p><p>We help structure and position funds and transactions, align capital with motivated buyers and partners, and execute cleanly from entry to exit.</p></div></section>;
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
              <div><h3>{name}</h3><p>Co-Principal</p><small>Biography pending.</small></div>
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

export default function V3HomePage() {
  const [mediaMode, setMediaMode] = useState('hybrid');
  return (
    <div className="v3-public-home">
      <OpeningMediaBackground mode={mediaMode} />
      <V3SymbolDefinitions />
      <PageSectionMotion />
      <OpeningSequence mediaMode={mediaMode} onMediaModeChange={setMediaMode} />
      <div className="v3-content-flow">
        <AboutSection />
        <PillarInterlude label="Lead from the front" />
        <StrategiesSection />
        <StrategyColonnade />
        <PrivateEquitySection />
        <DecisionSection />
        <OperateSection />
        <section className="v3-section grow" id="grow" aria-labelledby="grow-title">
          <div className="v3-wrap"><header><span className="v3-kicker">How we grow</span><h2 id="grow-title">How we grow a company.</h2></header><ScrollChapters chapters={growChapters} sectionClassName="grow-chapters" /></div>
        </section>
        <CompoundingSection />
        <ExitSection />
        <PillarInterlude label="Build for the next owner" />
        <DiligenceSection />
        <PrinciplesSection />
        {MARKETPLACE_ENABLED ? <MarketplaceSection /> : null}
        <InvestorsSection />
        <LimitedPartnerSection />
        <GPAdvisorySection />
        <PillarInterlude label="One compounding system" />
        <TeamSection />
        <BusinessOwnersSection />
        <div id="contact"><CapitalDesk /></div>
        <footer className="v3-footer"><div className="v3-wrap footer-grid">
          <div><DGMark className="footer-mark" color="#5588c2" /><strong>The Dwarica Group</strong><p className="footer-motto">{V3_MOTTO}</p></div>
          <nav aria-label="Footer navigation"><a href="#about">About</a><a href="#strategies">Strategies</a><Link to="/market">Marketplace</Link><Link to="/lp-portal">LP Portal</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms of Sale</Link></nav>
          <p>Legal disclaimer pending counsel.</p><small>© {new Date().getFullYear()} The Dwarica Group</small>
        </div></footer>
      </div>
    </div>
  );
}
