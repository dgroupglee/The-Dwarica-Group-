export default function DGMark({ className = '', label = 'The Dwarica Group DG monogram', color = 'currentColor', ...attributes }) {
  return (
    <svg {...attributes} className={className} viewBox="0 0 300 210" role="img" aria-label={label}>
      <text
        x="150"
        y="168"
        textAnchor="middle"
        fill={color}
        fontFamily="'Playfair Display', 'Bodoni 72', Didot, Georgia, serif"
        fontSize="182"
        fontWeight="400"
        letterSpacing="-13"
      >
        DG
      </text>
    </svg>
  );
}
