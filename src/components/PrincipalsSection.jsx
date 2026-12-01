const principals = [
  { id: 'william', name: 'William Dwarica', label: '09 / WILLIAM DWARICA', className: 'jc-principal--william' },
  { id: 'dion', name: 'Dion Dwarica', label: '10 / DION DWARICA', className: 'jc-principal--dion' },
];

export default function PrincipalsSection() {
  return principals.map(({ id, name, label, className }) => (
    <section
      className={`jc-principal ${className}`}
      id={id}
      key={id}
      data-section-label={label}
      aria-labelledby={`jc-principal-title-${id}`}
    >
      <div className="jc-principal__content" data-front-reveal>
        <span className="jc-principal__role">Co-founder and Principal</span>
        <h2 id={`jc-principal-title-${id}`}>{name}</h2>
        <div className="jc-principal__photo-slot" data-photo-slot={id} hidden />
      </div>
    </section>
  ));
}
