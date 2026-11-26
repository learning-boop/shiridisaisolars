import SplitText from './SplitText'

/** Eyebrow + split-reveal heading + lead. Colours adapt inside `.on-dark` sections. */
export default function SectionHeader({ eyebrow, title, accent, lead, className = '', align = 'left' }) {
  const center = align === 'center'
  return (
    <header className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <p className="eyebrow mb-5" data-reveal>
        {eyebrow}
      </p>
      <SplitText text={title} className="h2" accent={accent} />
      {lead && (
        <p className={`lead mt-6 max-w-2xl ${center ? 'mx-auto' : ''}`} data-reveal data-reveal-delay="0.1">
          {lead}
        </p>
      )}
    </header>
  )
}
