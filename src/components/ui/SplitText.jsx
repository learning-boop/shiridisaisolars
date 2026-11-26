/** Splits text into masked words so useScrollAnimations can reveal them one by one. */
export default function SplitText({ as: Tag = 'h2', text, className = '', accent = [], accentClass = 'text-gradient-sun' }) {
  const words = text.split(' ')
  return (
    <Tag className={className} data-split aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="split-word" aria-hidden="true">
          <span className={`split-inner ${accent.includes(i) ? accentClass : ''}`}>{w}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
