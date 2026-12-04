import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { supabase, triggerAutoAccountProvisioning } from '../utils/supabaseClient';
import { Form } from '../components/ui/form';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

const initialForm = { category: 'Timepiece', brand: '', reference_number: '', description: '', asking_price: '', email: '', condition: '', box_papers: '', gemstone_type: '', gemstone_details: '' };

const categoryConfigs = {
  Timepiece: {
    headline: 'Submit your piece for principal review.',
    copy: 'Share the asset class, condition, and outline details. A principal will evaluate it and identify the right buyer within 24 hours.',
    fields: [
      ['Brand', 'brand', 'e.g. Patek Philippe, Rolex, Cartier'],
      ['Reference Number', 'reference_number', 'e.g. 5711/1A-010'],
      ['Condition', 'condition', 'Unworn / Excellent / Good / Fair'],
      ['Box & Papers', 'box_papers', 'Full set / papers only / none'],
      ['Asking Price (USD)', 'asking_price', '0.00'],
      ['Your Email', 'email', 'your@email.com'],
    ],
  },
  'Fine Jewelry': {
    headline: 'Submit your jewelry for principal review.',
    copy: 'Share the setting, stone quality, provenance, and any certification details. A principal will route it to the right buyer or sale path.',
    fields: [
      ['Designer / Maker', 'brand', 'e.g. Cartier, Van Cleef & Arpels, Chopard'],
      ['Gemstone Type', 'gemstone_type', 'e.g. diamond, sapphire, emerald'],
      ['Carat Weight / Setting', 'gemstone_details', 'e.g. 2.4 ct total / platinum pavé'],
      ['Reference / Style', 'reference_number', 'Collection, model, or design reference'],
      ['Condition', 'condition', 'Excellent / Very good / Light wear'],
      ['Certificates', 'box_papers', 'GIA / appraisal / none'],
      ['Asking Price (USD)', 'asking_price', '0.00'],
      ['Your Email', 'email', 'your@email.com'],
    ],
  },
  Automobile: {
    headline: 'Submit your vehicle for principal review.',
    copy: 'Share the vehicle details, history, and asking price. A principal will route it through the right acquisition or seller channel.',
    fields: [
      ['Make / Brand', 'brand', 'e.g. Ferrari, Lamborghini, Bentley'],
      ['VIN', 'reference_number', 'e.g. ZFF82A...'],
      ['Condition', 'condition', 'Excellent / Very good / Needs attention'],
      ['Title / Vehicle History', 'box_papers', 'Clean title / lien / service history'],
      ['Asking Price (USD)', 'asking_price', '0.00'],
      ['Your Email', 'email', 'your@email.com'],
    ],
  },
  Other: {
    headline: 'Submit your asset for principal review.',
    copy: 'Share the item details, provenance, and sale context. A principal will identify the right buyer or disposition path.',
    fields: [
      ['Asset / Maker', 'brand', 'Name the premium asset, maker, or collection'],
      ['Reference / Identifier', 'reference_number', 'e.g. edition, serial, or provenance note'],
      ['Condition', 'condition', 'Excellent / Very good / Good'],
      ['Documentation', 'box_papers', 'Appraisal / papers / none'],
      ['Asking Price (USD)', 'asking_price', '0.00'],
      ['Your Email', 'email', 'your@email.com'],
    ],
  },
};

export default function ConsignmentRealm() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [fileNames, setFileNames] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const currentConfig = categoryConfigs[form.category] || categoryConfigs.Timepiece;

  const updateField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    if (!form.category.trim() || !form.brand.trim() || !form.condition.trim() || !form.description.trim() || !form.email.trim()) {
      setError('Complete every required field before submitting.');
      return;
    }
    setSubmitting(true);
    const provisioning = await triggerAutoAccountProvisioning('consignment', {
      item_type: form.category,
      brand: form.brand,
      reference_number: form.reference_number,
      description: form.description,
      email: form.email,
    });
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      setError(provisioning.error || 'Your submission could not be routed. Please try again.');
      setSubmitting(false);
      return;
    }

    const { error: insertError } = await supabase.from('consignment_submissions').insert({
      account_id: user.id,
      item_description: `${form.category} — ${form.brand}${form.reference_number ? ` / ${form.reference_number}` : ''} — Condition: ${form.condition} — Documentation: ${form.box_papers || 'Not specified'}${form.gemstone_type ? ` — Gemstone: ${form.gemstone_type}` : ''}${form.gemstone_details ? ` — Gemstone details: ${form.gemstone_details}` : ''} — ${form.description}`,
      asking_price: Number.parseFloat(form.asking_price) || null,
      photos: fileNames,
      status: 'received',
    });

    if (insertError) {
      setError(insertError.message);
      setSubmitting(false);
      return;
    }
    setSubmitted(true);
    setSubmitting(false);
  }

  const handleFiles = (files) => setFileNames([...files].map((file) => file.name));

  return (
    <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mx-auto w-full max-w-[1380px] px-4 pb-20 pt-10 md:px-6">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <div className="mb-4 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-[var(--silver)] before:h-px before:w-6 before:bg-[var(--silver)]">Consignment & Placements</div>
          <h1 className="max-w-[800px] font-serif text-4xl uppercase leading-none tracking-[-0.05em] text-white md:text-6xl">Place a premium asset with the firm.</h1>
        </div>
        <Link to="/market" className="secondary-button inline-flex items-center">← Back to doors</Link>
      </div>

      <div className="grid gap-6 border border-white/10 bg-[var(--card)] p-6 shadow-[inset_0_0_20px_rgba(255,255,255,0.02)] md:p-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-center">
          <span className="mb-3 text-[9px] uppercase tracking-[0.2em] text-[var(--silver)]">Private desk routing</span>
          <h2 className="font-serif text-4xl uppercase leading-none tracking-[-0.04em] text-white md:text-5xl">{currentConfig.headline}</h2>
          <p className="mt-4 max-w-[38ch] text-base leading-8 text-white/75">{currentConfig.copy}</p>
          <div className="consignment-shipping-note"><span>Secure direct shipping only</span><p>Accepted pieces move through a fully insured courier workflow. We do not conduct in-person handoffs or meetings.</p></div>
        </div>

        {submitted ? (
          <motion.div role="status" aria-live="polite" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex min-h-[320px] flex-col justify-center border border-[var(--silver)]/30 bg-[var(--silver)]/5 p-8">
            <p className="mb-2 font-serif text-3xl italic text-[var(--silver)]">Received.</p>
            <p className="text-sm leading-7 text-white/60">A principal will confirm your details within 24 hours.</p>
          </motion.div>
        ) : (
          <Form className="consignment-review-form" onSubmit={handleSubmit}>
            <label className="consignment-field"><span>Asset Type</span><Select value={form.category} onValueChange={(category) => setForm((current) => ({ ...current, category }))}><SelectTrigger aria-label="Asset Type" className="consignment-select-trigger"><SelectValue placeholder="Select an asset type" /></SelectTrigger><SelectContent><SelectItem value="Timepiece">Timepiece</SelectItem><SelectItem value="Automobile">Automobile</SelectItem><SelectItem value="Fine Jewelry">Fine Jewelry</SelectItem><SelectItem value="Other">Other</SelectItem></SelectContent></Select></label>
            <div className="grid gap-5 md:grid-cols-2">
              {currentConfig.fields.map(([label, name, placeholder]) => (
                <label key={name} className="consignment-field"><span>{label}</span><Input className="consignment-input" name={name} type={name === 'asking_price' ? 'number' : name === 'email' ? 'email' : 'text'} value={form[name]} onChange={updateField} required={['brand', 'condition', 'email'].includes(name)} placeholder={placeholder} /></label>
              ))}
            </div>
            <label className="consignment-field"><span>Description</span><textarea className="consignment-textarea" name="description" value={form.description} onChange={updateField} required placeholder={`Describe the ${form.category.toLowerCase()} — model, condition, documentation, and relevant history...`} /></label>
            <label className={`consignment-upload ${dragOver ? 'is-drag-over' : ''}`} onDragOver={(event) => { event.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)} onDrop={(event) => { event.preventDefault(); setDragOver(false); handleFiles(event.dataTransfer.files); }}>
              <Input className="sr-only" type="file" accept="image/jpeg,image/png,image/heic" multiple onChange={(event) => handleFiles(event.target.files)} />
              <p className="text-xs text-[var(--ink-200)]">{fileNames.length ? fileNames.join(', ') : 'Drop photos here — or click to upload'}</p><p className="mt-1 text-[10px] text-[var(--ink-200)]">JPEG, PNG, HEIC accepted</p>
            </label>
            {error ? <p role="alert" className="text-xs text-[var(--silver)]">{error}</p> : null}
            <button type="submit" disabled={submitting} className="primary-button w-full">{submitting ? 'Routing securely…' : 'Submit for Review'}</button>
          </Form>
        )}
      </div>
    </motion.section>
  );
}
