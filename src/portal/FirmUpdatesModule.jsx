import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../utils/supabaseClient';

export default function FirmUpdatesModule({ entries }) {
  const [posts, setPosts] = useState(entries || []);

  useEffect(() => {
    if (entries?.length) {
      setPosts(entries);
      return undefined;
    }
    let active = true;
    supabase.from('firm_updates').select('*').eq('published', true).order('published_at', { ascending: false }).then(({ data }) => {
      if (active) setPosts(data || []);
    }).catch(() => undefined);
    return () => { active = false; };
  }, [entries]);

  return (
    <section className="firm-updates-module" aria-label="Firm pulses and updates">
      <div className="firm-updates-heading">
        <span className="portal-zone-label">Firm pulse / activity feed</span>
        <small>Published from the operations desk</small>
      </div>
      {posts.length ? (
        <div className="firm-updates-list">
          {posts.map((update, index) => (
            <motion.article key={update.id || update.title || index} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05, duration: 0.35 }}>
              <span>{update.label || update.category || 'Desk dispatch'}</span>
              <h3>{update.title || 'Firm activity'}</h3>
              <p>{update.content || update.body}</p>
              {update.created_at ? <time dateTime={update.created_at}>{new Date(update.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</time> : null}
            </motion.article>
          ))}
        </div>
      ) : (
        <div className="command-empty-state">
          <span>No firm pulses published yet</span>
          <p>When the Principal posts to the firm activity feed, those entries will appear here. This view does not invent sample deals.</p>
        </div>
      )}
    </section>
  );
}
