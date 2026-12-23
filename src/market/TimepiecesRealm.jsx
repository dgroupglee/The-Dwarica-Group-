import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { useCart } from '../context/useCart';
import { supabase } from '../utils/supabaseClient';
import { TelemetryDrawer } from '../components/CinematicSystems';
import { AspectRatio } from '../components/ui/aspect-ratio';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { timepieceCatalog as inventory } from '../data/marketplaceCatalog';
import './TimepiecesRealm.css';

const formatPrice = (value) => value == null ? 'Inquire for pricing' : `$${Number(value).toLocaleString('en-US')}`;
const statusClass = (status) => `inventory-status--${(status || 'Available').toLowerCase().replace(/\s+/g, '-')}`;
const backgroundGifPath = '/assets/slapss/geemvideo.gif';
const backgroundFallbackPath = '/media/dgroup-source/lucid-origin_monochrome_stone_architecture_brutalist_slate-blue_shadows_soft_overcast_light_n-0-9.jpg';

export default function TimepiecesRealm() {
  const { toggleFavorite, savedItems, favoritePulseId, notice, user, setEmailPrompt } = useAuth();
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('Newest');
  const [searchTerm, setSearchTerm] = useState('');
  const [expanded, setExpanded] = useState(null);
  const [customInquiry, setCustomInquiry] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedInquiryId, setSubmittedInquiryId] = useState(null);
  const [drawerItem, setDrawerItem] = useState(null);
  const { items: cartItems, open: cartOpen, setOpen: setCartOpen, toggleItem, removeItem, clear: clearCart } = useCart();
  const isMember = Boolean(user && !user.is_anonymous);
  const [memberDetails, setMemberDetails] = useState({});
  const [memberDetailsLoading, setMemberDetailsLoading] = useState(false);
  const [backgroundSource, setBackgroundSource] = useState(backgroundGifPath);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frameId = 0;
    const blendVisibleCards = () => {
      const viewportHeight = window.innerHeight || 1;
      const page = document.querySelector('.timepieces-vault-page');
      const scrollRange = Math.max(1, document.documentElement.scrollHeight - viewportHeight);
      page?.style.setProperty('--dwarica-scroll-blend', Math.max(0, Math.min(1, window.scrollY / scrollRange)).toFixed(3));
      document.querySelectorAll('.timepieces-vault-page .dwarica-lot-card').forEach((card) => {
        const bounds = card.getBoundingClientRect();
        const blend = Math.max(0, Math.min(1, (viewportHeight - bounds.top) / (viewportHeight + bounds.height)));
        card.style.setProperty('--dwarica-scroll-blend', blend.toFixed(3));
      });
    };
    const onScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        blendVisibleCards();
      });
    };

    blendVisibleCards();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.cancelAnimationFrame(frameId);
    };
  }, [category, searchTerm, sort]);

  useEffect(() => {
    if (!isMember || !expanded || Object.prototype.hasOwnProperty.call(memberDetails, expanded)) return undefined;
    let active = true;
    setMemberDetailsLoading(true);
    supabase.from('member_listing_intelligence').select('listing_id, papers_status, previous_owner_count, service_history, serial, provenance, allocation_margin, reserve_value, sourcing_notes').eq('listing_id', expanded).maybeSingle().then(({ data }) => {
      if (!active) return;
      setMemberDetails((current) => ({ ...current, [expanded]: data || null }));
      setMemberDetailsLoading(false);
    }).catch(() => { if (active) setMemberDetailsLoading(false); });
    return () => { active = false; };
  }, [expanded, isMember, memberDetails]);

  const visibleItems = useMemo(() => inventory
    .filter((item) => {
      const query = searchTerm.trim().toLowerCase();
      const matchesCategory = category === 'All' || item.category === category || (category === 'Diamonds' && (item.category === 'Fine Jewelry' || item.model.toLowerCase().includes('diamond')));
      const matchesSearch = !query || [item.brand, item.model, item.reference || item.model].some((value) => (value || '').toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    })
    .sort((left, right) => {
      if (sort === 'Price (Low-High)') return (left.price ?? Number.POSITIVE_INFINITY) - (right.price ?? Number.POSITIVE_INFINITY);
      if (sort === 'Price (High-Low)') return (right.price ?? -1) - (left.price ?? -1);
      if (sort === 'Brand') return left.brand.localeCompare(right.brand);
      return 0;
    }), [category, searchTerm, sort]);

  const toggleCartItem = (item) => {
    if (!user || user.is_anonymous) {
      setEmailPrompt({ type: 'guest_cart', item });
      return;
    }
    toggleItem(item);
  };

  const submitListingInquiry = async (event, item) => {
    event.preventDefault();
    event.stopPropagation();
    const formData = new FormData(event.currentTarget);
    const inquiry = {
      item_name: item.model,
      item_category: item.category,
      item_reference: item.reference || item.model,
      message: `${item.reference || item.model}\n${String(formData.get('message') || '')}`,
      email: String(formData.get('email') || ''),
    };

    const { data: { user: currentUser } } = await supabase.auth.getUser();
    if (!currentUser || currentUser.is_anonymous) {
      window.localStorage.setItem('pendingInquiry', JSON.stringify(inquiry));
      setEmailPrompt({ type: 'inquiry', inquiry });
      return;
    }

    const { error } = await supabase.from('inquiries').insert({
      account_id: currentUser.id,
      item_name: inquiry.item_name,
      item_category: inquiry.item_category,
      message: inquiry.message,
      status: 'received',
    });

    if (!error) setSubmittedInquiryId(item.id);
  };

  const submitInquiry = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setCustomInquiry(false);
  };

  return (
    <section className="realm-shell timepieces-vault-page">
      <div className="dwarica-bg-media" aria-hidden="true">
        <img
          src={backgroundSource}
          alt=""
          className="dwarica-bg-gif"
          decoding="async"
          onError={() => { if (backgroundSource !== backgroundFallbackPath) setBackgroundSource(backgroundFallbackPath); }}
        />
        <div className="dwarica-bg-scrim" />
      </div>
      <div className="realm-header">
        <div className="realm-title">
          <span className="section-kicker">Timepieces & Fine Jewelry</span>
          <h1 className="section-title">Finished pieces. Immediate availability.</h1>
          <p className="realm-intro">Authenticated watches and finished diamond pieces presented with transparent pricing and confirmed ship-by timing.</p>
        </div>
        <div className="realm-header-actions">
          <button type="button" className="market-cart-trigger" onClick={() => setCartOpen(true)} aria-expanded={cartOpen}>Allocation cart <span>{cartItems.length}</span></button>
          <Link to="/market" className="back-link">Back to doors</Link>
        </div>
      </div>

      <label className="market-search">
        <span>Search inventory</span>
        <input type="search" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search by brand, model, or reference..." />
      </label>

      <div className="market-filter-bar">
        <div className="market-filters">
          {['All', 'Watches', 'Chains & Links', 'Bracelets', 'Rings', 'Diamonds'].map((item) => (
            <button key={item} type="button" className={category === item ? 'market-filter market-filter--active' : 'market-filter'} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
        <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort inventory">
          <option>Newest</option>
          <option>Price (Low-High)</option>
          <option>Price (High-Low)</option>
          <option>Brand</option>
        </select>
      </div>

      {notice ? <div className="access-banner">{notice}</div> : null}

      <motion.div layout className="realm-grid realm-grid--three">
        <AnimatePresence mode="popLayout">
          {visibleItems.map((item) => {
            const isSaved = savedItems.includes(item.id);
            const isOpen = expanded === item.id;
            const inCart = cartItems.some((selected) => selected.id === item.id);
            const isSold = item.status === 'Sold';

            return (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45 }}
                key={item.id}
                className="inventory-card-motion"
              >
                <Card className={`realm-card inventory-card dwarica-lot-card ${isOpen ? 'inventory-card--expanded' : ''} border-zinc-800/60 bg-zinc-950/40 p-5 backdrop-blur-md`} data-photo-slot={item.id}>
                  <div className="inventory-image-placeholder">
                    <AspectRatio ratio={4 / 3} className="inventory-image-ratio dwarica-lot-card__cradle">
                      {item.image ? (
                        <img className="dwarica-lot-card__image" src={item.image} alt={item.imageAlt || `${item.brand} ${item.model}`} loading="lazy" decoding="async" />
                      ) : (
                        <div className="dwarica-lot-card__photo-slot" data-photo-slot-label={`${item.brand} / ${item.model}`}>
                          <span className="dwarica-lot-card__photo-brand">{item.brand}</span>
                          <span className="dwarica-lot-card__photo-coming-soon">Photos coming soon</span>
                        </div>
                      )}
                    </AspectRatio>
                  </div>

                <button type="button" className="inventory-card-main" onClick={() => setExpanded(isOpen ? null : item.id)} aria-expanded={isOpen}>
                  <span className="inventory-label">{item.brand}</span>
                  <h2>{item.model}</h2>
                  <p>{item.descriptor}</p>
                  <strong className="inventory-price">{formatPrice(item.price)}</strong>
                  <div className="inventory-badges">
                    <Badge variant="outline" className={`inventory-status ${statusClass(item.status)}`}>{item.status || 'Available'}</Badge>
                    <Badge variant="outline" className="inventory-condition-badge">{item.condition}</Badge>
                  </div>
                  <span className="ship-badge">{item.ship}</span>
                  <div className="inventory-public-specs" aria-label={`${item.model} public specifications`}>
                    <div><span>Reference</span><strong>{item.reference || item.model}</strong></div>
                    <div><span>Price</span><strong>{formatPrice(item.price)}</strong></div>
                    <div><span>Condition</span><strong>{item.condition}</strong></div>
                    <div><span>Ship timing</span><strong>{item.ship}</strong></div>
                  </div>
                </button>

                <button
                  type="button"
                  className={`favorite-button ${isSaved ? 'favorite-button--saved' : ''} ${favoritePulseId === item.id ? 'favorite-button--pulse' : ''}`}
                  aria-label={isSaved ? `Remove ${item.model}` : `Save ${item.model}`}
                  aria-pressed={isSaved}
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleFavorite({ id: item.id, name: item.model, category: item.category, price: item.price });
                  }}
                >
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l7.78-7.78a5.5 5.5 0 0 0 1.06-8.84Z" />
                  </svg>
                </button>

                <div className="inventory-actions">
                  <span className="inventory-hint">{isOpen ? 'Collapse details' : 'Open details'}</span>
                  <button type="button" className="inventory-hint-button" onClick={(event) => { event.stopPropagation(); setDrawerItem(item); }}>Open telemetry →</button>
                  <button type="button" className={`reserve-inline-button ${inCart ? 'reserve-inline-button--active' : ''}`} disabled={isSold} onClick={(event) => { event.stopPropagation(); toggleCartItem(item); }}>
                    {isSold ? 'Sold / unavailable' : inCart ? 'In allocation cart' : item.status === 'Reserved' ? 'Join reserve review' : 'Reserve asset'}
                  </button>
                  <button type="button" className="dwarica-lot-card__direct-message" onClick={(event) => { event.stopPropagation(); setExpanded(item.id); }} aria-expanded={isOpen}>DIRECT MESSAGE</button>
                </div>

                {isOpen ? (
                  <>
                    <div
                      className={`inventory-detail-wrap ${!isMember ? 'inventory-detail-wrap--locked' : ''}`}
                    >
                      {isMember ? <div className="inventory-detail">
                        <div><span>Full papers status</span><strong>{memberDetails[item.id]?.papers_status || 'Not recorded'}</strong></div>
                        <div><span>Previous owner count</span><strong>{memberDetails[item.id]?.previous_owner_count ?? 'Not recorded'}</strong></div>
                        <div><span>Service history</span><strong>{memberDetails[item.id]?.service_history || 'Not recorded'}</strong></div>
                        <div><span>Serial number</span><strong>{memberDetails[item.id]?.serial || 'Not recorded'}</strong></div>
                        <div><span>Provenance notes</span><strong>{memberDetails[item.id]?.provenance || 'Not recorded'}</strong></div>
                        {memberDetailsLoading ? <p className="inventory-private-status">Loading private file…</p> : null}
                        {memberDetails[item.id]?.sourcing_notes ? <p>{memberDetails[item.id].sourcing_notes}</p> : null}
                      </div> : null}

                      {!isMember ? (
                        <div className="inventory-private-note">
                          <span>PRIVATE INTELLIGENCE — ACCOUNT HOLDERS ONLY</span>
                          <div className="inventory-private-fields">
                            <span>Papers Status</span>
                            <span>Previous owner count</span>
                            <span>Service history</span>
                            <span>Serial number</span>
                            <span>Provenance notes</span>
                          </div>
                          <button type="button" onClick={(event) => { event.stopPropagation(); setEmailPrompt({ type: 'guest_cart', item }); }}>Join to view details</button>
                        </div>
                      ) : null}
                    </div>

                    <div className="listing-inquiry" onClick={(event) => event.stopPropagation()}>
                      {submittedInquiryId === item.id ? (
                        <p className="listing-inquiry-confirmation">Inquiry received. A principal will confirm your details within 24 hours.</p>
                      ) : (
                        <form onSubmit={(event) => submitListingInquiry(event, item)}>
                          <span className="listing-inquiry-label">INQUIRE ABOUT THIS PIECE</span>
                          <input type="hidden" name="item" value={`${item.model} / ${item.reference || item.model}`} />
                          <label>
                            Your Email
                            <input required type="email" name="email" placeholder="your@email.com" />
                          </label>
                          <label>
                            Inquiry
                            <textarea required name="message" rows="4" placeholder="Tell the desk what you need and your preferred delivery timeline." />
                          </label>
                          <button type="submit" className="primary-button dwarica-lot-card__direct-message">Send message</button>
                        </form>
                      )}
                    </div>
                  </>
                ) : null}
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <TelemetryDrawer item={drawerItem} onClose={() => setDrawerItem(null)} category="Timepiece" />
      <div className="custom-inquiry">
        <p>Looking for something specific? The desk can facilitate a private inquiry.</p>
        <button type="button" className="secondary-button" onClick={() => setCustomInquiry(true)}>Inquire</button>
      </div>

      {customInquiry ? (
        <div className="market-modal-backdrop" onClick={() => setCustomInquiry(false)}>
          <div className="market-modal" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setCustomInquiry(false)} aria-label="Close inquiry">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18" /></svg>
            </button>
            <span className="section-kicker">Private inquiry</span>
            <h2>Describe the piece.</h2>
            <form onSubmit={submitInquiry}>
              <label>
                What are you looking for?
                <input required name="item" placeholder="Piece, brand, or reference" />
              </label>
              <label>
                Your Email
                <input required name="email" type="email" placeholder="Direct email" />
              </label>
              <button type="submit" className="primary-button">Submit inquiry</button>
            </form>
          </div>
        </div>
      ) : null}

      {submitted ? <div className="market-toast" role="status">Inquiry received. A principal will confirm the next step within 24 hours.</div> : null}
    </section>
  );
}
