/**
 * Company logo (from the client's own artwork, rebuilt as web images in /public/brand).
 * `variant="mark"` = sun + rooftop icon with the name set beside it (header);
 * `variant="full"` = the full stacked logo (footer, large placements).
 */
export default function Logo({ variant = 'mark', className = '', light = false }) {
  if (variant === 'full') {
    return (
      <img
        src="/brand/logo-full.webp"
        width="520"
        height="451"
        alt="Shiridi Sai Green Energy logo"
        className={`h-auto ${className}`}
        loading="lazy"
      />
    )
  }
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <img src="/brand/logo-mark.webp" width="240" height="231" alt="" className="h-11 w-auto shrink-0" />
      <span className="whitespace-nowrap leading-none">
        <span className={`block text-[1.02rem] font-extrabold tracking-tight ${light ? 'text-white' : 'text-solar-900'}`}>
          Shri Shiridi Sai Solar
        </span>
        <span className="mt-1 block text-[0.66rem] font-bold tracking-[0.22em] uppercase">
          <span className="text-leaf-600">Green</span> <span className={light ? 'text-solar-100' : 'text-solar-600'}>Energy</span>
        </span>
      </span>
    </span>
  )
}
