import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDualBrain } from './useDualBrain';
import { supabase } from '../utils/supabaseClient';
import BespokeDiscoveryFeed from './BespokeDiscoveryFeed';
import ErrorBoundary from './ErrorBoundary';
import FirmUpdatesModule from './FirmUpdatesModule';
import TimepiecesRealm from '../market/TimepiecesRealm';
import AutomobilesRealm from '../market/AutomobilesRealm';
import ConsignmentRealm from '../market/ConsignmentRealm';
import AccountSettings from './AccountSettings';
import RegulatoryDisclaimer from './RegulatoryDisclaimer';

const TABS = [
  { id: 'vault', label: 'Vault & Allocations' },
  { id: 'timepieces', label: 'Timepiece & Fine Jewelry Stream' },
  { id: 'automobiles', label: 'Automobile Realm' },
  { id: 'pulses', label: 'Firm Pulses & Updates' },
  { id: 'sourcing', label: 'Sourcing & Concierge Desk' },
  { id: 'account', label: 'Account Settings & Profile' },
];

const metrics = [
  ['favorites', 'Saved allocations'],
  ['inquiries', 'Active inquiries'],
  ['consignments', 'Consignment submissions'],
  ['deals', 'Closed deals'],
];

const eventActionLabels = { view: 'Viewed', click: 'Opened', dwell: 'Reviewed', favorite: 'Saved', inquiry: 'Requested details for', reserve: 'Requested allocation for' };

function eventItemName(event) {
  const itemName = event.metadata?.item_name || event.metadata?.model || event.item_name;
  if (itemName) return itemName;
  const itemId = String(event.item_id || event.category || 'member event').replaceAll('-', ' ');
  return event.metadata?.brand ? `${event.metadata.brand} ${itemId}` : itemId;
}

function relativeTime(value) {
  const elapsedSeconds = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 1000));
  if (elapsedSeconds < 60) return 'just now';
  const units = [['year', 31536000], ['month', 2592000], ['day', 86400], ['hour', 3600], ['minute', 60]];
  const [unit, seconds] = units.find(([, secondsPerUnit]) => elapsedSeconds >= secondsPerUnit) || ['minute', 60];
  const count = Math.floor(elapsedSeconds / seconds);
  return `${count} ${unit}${count === 1 ? '' : 's'} ago`;
}

export default function PrivateCommandCenter({ user, activity, loading, signOut, memberSince, syncPulse, tab, setTab, firmPulse, updateFavoriteNote, onRequestAuth }) {
  const { dualWrite } = useDualBrain(user);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const submitMandate = async (event) => {
    event.preventDefault();
    if (!user) { onRequestAuth?.(); return; }
    setSubmitting(true);
    const form = Object.fromEntries(new FormData(event.currentTarget).entries());
    dualWrite({ preferences: { last_mandate: form, mandate_updated_at: Date.now() } });
    const { error } = await supabase.from('inquiries').insert({ account_id: user.id, item_name: form.mandate, item_category: 'Private sourcing desk', message: `Target valuation: ${form.valuation}\n${form.detail}`, status: 'received' });
    setSubmitting(false);
    if (!error) { setSubmitted(true); event.currentTarget.reset(); }
  };

  const displayUser = user || { email: 'Guest preview' };
  const activeTab = TABS.some((item) => item.id === tab) ? tab : 'vault';
  const allocationTotal = activity.favorites.reduce((total, item) => total + Number(item.item_price || item.price || 0), 0);
  const allocationMix = Object.entries(activity.favorites.reduce((mix, item) => {
    const category = item.item_category || item.category || 'Other';
    mix[category] = (mix[category] || 0) + 1;
    return mix;
  }, {})).sort((left, right) => right[1] - left[1]).slice(0, 4);

  return (
    <section className="command-center-shell">
      <CommandSidebar activeTab={activeTab} onSelect={setTab} user={user} onRequestAuth={onRequestAuth} />
      <div className={`command-center ${user ? '' : 'command-center--teaser'}`}>
        <header className="command-center-header">
          <div>
            <span className="section-kicker">Private client command center</span>
            <h1>Capital, curated around your mandate.</h1>
            <p>{displayUser.email} <span>·</span> {user ? `Member since ${memberSince}` : 'Sign in required'}</p>
          </div>
          <div className="command-center-status">
            <span className={syncPulse ? 'is-live' : ''} />
            {syncPulse ? 'Live sync received' : user ? 'Private session active' : 'Awaiting authentication'}
            {user ? <button type="button" onClick={signOut}>Sign out</button> : <button type="button" onClick={onRequestAuth}>Sign in</button>}
          </div>
        </header>

        <section className="command-overview" aria-label="Private account overview">
          <div className="command-overview-heading"><span className="portal-zone-label">Account overview</span><small>{loading ? 'Synchronizing records' : 'Current account record'}</small></div>
          <div className="command-overview-grid">
            <button type="button" className="command-overview-card command-overview-card--lead" onClick={() => setTab('vault')}><span>Tracked allocation value</span><strong>{allocationTotal ? `$${allocationTotal.toLocaleString('en-US')}` : 'No positions yet'}</strong><small>{activity.favorites.length ? `${activity.favorites.length} saved allocation${activity.favorites.length === 1 ? '' : 's'}` : 'Browse the private inventory to begin'}</small></button>
            <button type="button" className="command-overview-card" onClick={() => setTab('sourcing')}><span>Open inquiries</span><strong>{activity.inquiries.length}</strong><small>Active desk requests</small></button>
            <button type="button" className="command-overview-card" onClick={() => setTab('sourcing')}><span>Files in review</span><strong>{activity.consignments.length}</strong><small>Consignment submissions</small></button>
            <button type="button" className="command-overview-card" onClick={() => setTab('vault')}><span>Closed movement</span><strong>{activity.deals.length}</strong><small>Recorded account history</small></button>
          </div>
          <div className="command-overview-lower">
            <div><span className="portal-zone-label">Allocation mix</span>{allocationMix.length ? <div className="command-allocation-bars">{allocationMix.map(([category, count]) => <div className="command-allocation-bar" key={category}><div><span>{category}</span><b>{count}</b></div><i style={{ '--bar-width': `${Math.max(12, (count / activity.favorites.length) * 100)}%` }} /></div>)}</div> : <p className="command-overview-empty">No allocation data has been recorded yet.</p>}</div>
            <div className="command-overview-note"><span className="portal-zone-label">Record standard</span><strong>Only confirmed account data appears here.</strong><p>Recommendations and desk activity remain separate from confirmed positions.</p></div>
          </div>
        </section>

        <ErrorBoundary key={activeTab}>
          {activeTab === 'vault' ? (
            <div className="command-center-grid" id="vault">
              <aside className="command-lane command-lane--vault">
                <div className="command-lane-heading"><span className="portal-zone-label">01 / Active vault</span><strong>Live position record</strong></div>
                <div className="command-metrics">{metrics.map(([key, label]) => <div className="command-metric" key={key}><strong>{activity[key].length}</strong><span>{label}</span></div>)}</div>
                <div className="command-vault-list">
                  <div className="command-subheading"><span>Recent allocations</span><small>{loading ? 'Syncing' : `${activity.favorites.length} recorded`}</small></div>
                  {activity.favorites.length ? activity.favorites.map((item) => (
                    <button type="button" className="command-vault-item" key={item.id} onClick={() => setSelected(item)}>
                      <span>
                        <strong>{item.item_name || item.item_id}</strong>
                        <small>{item.item_category || 'Private allocation'} {item.item_price ? `· $${Number(item.item_price).toLocaleString()}` : ''}</small>
                      </span>
                      <b>→</b>
                    </button>
                  )) : (
                    <div className="command-empty-state">
                      <span>No active allocations yet</span>
                      <p>Saved marketplace pieces and confirmed positions will appear here. Nothing is invented for this view.</p>
                      <button type="button" className="primary-button" onClick={() => setTab('timepieces')}>Open timepiece stream →</button>
                    </div>
                  )}
                  <div className="command-activity-feed"><div className="command-subheading"><span>Recent activity</span><small>Live member events</small></div>{activity.events.length ? activity.events.map((event) => <div key={event.id}><strong>{eventActionLabels[event.action] || event.action} {eventItemName(event)}</strong><small>{relativeTime(event.created_at)} · {new Date(event.created_at).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}</small></div>) : <p className="command-empty-copy">No member activity recorded yet.</p>}</div>
                  <div className="command-firm-preview"><div className="command-subheading"><span>Firm pulses</span><small>Live published updates</small></div>{firmPulse.slice(0, 3).map((update) => <Link key={update.id} to="/portal?tab=pulses"><strong>{update.title}</strong><small>{update.published_at || update.created_at ? new Date(update.published_at || update.created_at).toLocaleDateString('en-US') : 'Current'}</small></Link>)}{!firmPulse.length ? <p className="command-empty-copy">No published pulses yet.</p> : null}<Link to="/portal?tab=pulses" className="command-pulse-view-all">View all firm pulses →</Link></div>
                  {!loading && !activity.inquiries.length ? <p className="command-empty-copy">No active inquiries yet.</p> : null}
                  {!loading && !activity.consignments.length ? <p className="command-empty-copy">No consignment files in review.</p> : null}
                  {activity.favorites.map((item) => item.id ? (
                    <label key={`note-${item.id}`} className="vault-note-field">
                      Note
                      <input
                        defaultValue={item.notes || ''}
                        onFocus={() => setEditingNote(item.id)}
                        onBlur={(event) => { updateFavoriteNote?.(item.id, event.target.value); setEditingNote(null); }}
                      />
                      {editingNote === item.id ? <small>Saving to your file…</small> : null}
                    </label>
                  ) : null)}
                </div>
              </aside>
              <main className="command-lane command-lane--discovery">
                <div className="command-lane-heading"><span className="portal-zone-label">02 / Discovery stream</span><strong>Budget-band recommendations</strong></div>
                <ErrorBoundary><BespokeDiscoveryFeed /></ErrorBoundary>
              </main>
              <aside className="command-lane command-lane--sourcing">
                <div className="command-lane-heading"><span className="portal-zone-label">03 / Desk pulse</span><strong>Your account state</strong></div>
                <p className="command-sourcing-intro">Inquiries, consignments, and closed movement from your records only.</p>
                <ul className="account-state-list">
                  {activity.inquiries.slice(0, 4).map((item) => <li key={item.id}><strong>{item.item_name || 'Inquiry'}</strong><span>{item.status || 'received'}</span></li>)}
                  {activity.deals.slice(0, 3).map((item) => <li key={item.id}><strong>{item.item_name || 'Closed movement'}</strong><span>Closed</span></li>)}
                </ul>
                {submitted ? (
                  <div className="command-confirmation"><strong>Mandate received.</strong><p>A principal will review your criteria.</p><button type="button" className="secondary-button" onClick={() => setSubmitted(false)}>Submit another mandate</button></div>
                ) : (
                  <form className="command-sourcing-form" onSubmit={submitMandate}>
                    <label>Mandate type<select required name="mandate" defaultValue=""><option value="" disabled>Select a focus</option><option>Specific timepiece or reference</option><option>Automobile acquisition</option><option>Private equity opportunity</option><option>Structured acquisition</option><option>Fine jewelry allocation</option></select></label>
                    <label>Target valuation<input required name="valuation" placeholder="$50,000 — $250,000" /></label>
                    <label>Brief criteria<textarea required name="detail" placeholder="Reference, geography, or acquisition criteria..." /></label>
                    <button type="submit" className="primary-button" disabled={submitting}>{submitting ? 'Routing securely…' : 'Send to sourcing desk →'}</button>
                  </form>
                )}
              </aside>
            </div>
          ) : null}

          {activeTab === 'timepieces' ? <TimepiecesRealm embedded /> : null}
          {activeTab === 'automobiles' ? <AutomobilesRealm embedded /> : null}
          {activeTab === 'pulses' ? <FirmUpdatesModule entries={firmPulse} /> : null}
          {activeTab === 'sourcing' ? <ConsignmentRealm embedded /> : null}
          {activeTab === 'account' ? <AccountSettings user={user} onRequestAuth={onRequestAuth} /> : null}
        </ErrorBoundary>
        <RegulatoryDisclaimer />
      </div>
      {selected ? (
        <div className="command-quick-drawer">
          <button type="button" className="modal-close" onClick={() => setSelected(null)} aria-label="Close allocation details">×</button>
          <span className="portal-zone-label">Vault allocation</span>
          <h2>{selected.item_name || selected.item_id}</h2>
          <p>{selected.item_category || 'Private allocation'} {selected.item_price ? `· $${Number(selected.item_price).toLocaleString()}` : ''}</p>
          <Link to="/market" className="primary-button">Coordinate securely →</Link>
        </div>
      ) : null}
    </section>
  );
}

function CommandSidebar({ activeTab, onSelect, user, onRequestAuth }) {
  return (
    <aside className="command-sidebar">
      <Link to="/" className="command-sidebar-brand"><span>D</span><strong>DGroup<br /><small>Private workspace</small></strong></Link>
      <div className="command-sidebar-label">Workspace</div>
      <nav>
        {TABS.map((item) => (
          <button type="button" key={item.id} className={activeTab === item.id ? 'is-active' : ''} onClick={() => onSelect(item.id)}>
            {item.label}<b>{activeTab === item.id ? '●' : '○'}</b>
          </button>
        ))}
      </nav>
      <div className="command-sidebar-bottom">
        <span>Access layer</span>
        <strong>{user ? 'Authenticated member' : 'Invitation only'}</strong>
        {user ? <Link to="/market">Public marketplace →</Link> : <button type="button" onClick={onRequestAuth}>Request profile →</button>}
      </div>
    </aside>
  );
}
