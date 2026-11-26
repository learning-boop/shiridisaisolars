/**
 * Visual for sections that will hold real project photography.
 * Pass `src` to show a photo instead (e.g. /images/residential.jpg).
 */
export default function PanelArt({ src, alt = '', variant = 'roof', label, className = '' }) {
  if (src) {
    return (
      <div className={`relative overflow-hidden rounded-[1.75rem] ${className}`}>
        <img src={src} alt={alt} loading="lazy" className="size-full object-cover" />
        {label && (
          <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-solar-900 backdrop-blur">{label}</span>
        )}
      </div>
    )
  }
  const cols = variant === 'array' ? 9 : 6
  const rows = variant === 'array' ? 5 : 4
  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-solar-700 via-solar-900 to-solar-950 ${className}`} role="img" aria-label={alt}>
      <div className="absolute -top-1/4 -right-1/4 size-[85%] rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.55),rgba(240,168,24,0.15)_45%,transparent_65%)]" />
      <div className="absolute inset-0 grid place-items-center [perspective:1100px]" data-parallax="0.18">
        <div
          className="grid gap-[6px] [transform:rotateX(58deg)_rotateZ(-32deg)] [transform-style:preserve-3d]"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, width: variant === 'array' ? '95%' : '78%' }}
        >
          {Array.from({ length: cols * rows }).map((_, i) => (
            <div
              key={i}
              className="aspect-[1/1.6] rounded-[3px] border border-white/30 shadow-[0_8px_16px_-6px_rgba(0,0,0,0.6)]"
              style={{
                backgroundImage:
                  'linear-gradient(135deg,rgba(255,255,255,0.28) 0%,transparent 35%),linear-gradient(90deg,rgba(255,255,255,0.1) 1px,transparent 1px),linear-gradient(rgba(255,255,255,0.1) 1px,transparent 1px),linear-gradient(135deg,#2563eb 0%,#1e3a8a 60%,#1d4ed8 100%)',
                backgroundSize: '100% 100%, 33.3% 100%, 100% 16.6%, 100% 100%',
              }}
            />
          ))}
        </div>
      </div>
      {label && (
        <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-solar-900 backdrop-blur">{label}</span>
      )}
    </div>
  )
}
