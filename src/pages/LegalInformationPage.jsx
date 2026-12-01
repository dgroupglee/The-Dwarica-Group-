import { useEffect } from 'react';

const legalPages = {
  privacy: {
    title: 'Privacy',
    description: 'Privacy information for The Dwarica Group. Placeholder pending counsel review.',
  },
  terms: {
    title: 'Terms',
    description: 'Terms for The Dwarica Group. Placeholder pending counsel review.',
  },
  disclosures: {
    title: 'Disclosures',
    description: 'Disclosures for The Dwarica Group. Placeholder pending counsel review.',
  },
};

const defaultTitle = 'The Dwarica Group — Private Equity Holding Company';
const defaultDescription = 'The Dwarica Group is a private equity holding company focused on businesses and real assets.';

export default function LegalInformationPage({ type }) {
  const page = legalPages[type];

  useEffect(() => {
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = `${page.title} — The Dwarica Group`;
    if (description) description.content = page.description;
    return () => {
      document.title = defaultTitle;
      if (description) description.content = previousDescription || defaultDescription;
    };
  }, [page]);

  return (
    <article className="front-section front-legal" aria-labelledby="front-legal-title">
      <span className="front-kicker">Counsel to finalize</span>
      <h1 id="front-legal-title">{page.title}</h1>
      <p>This page is a placeholder and is not final. Counsel must review and finalize it before publication.</p>
      <p className="front-pending">Placeholder — counsel to finalize.</p>
    </article>
  );
}
