import { Bloom, BrightnessContrast, EffectComposer, HueSaturation, N8AO, SMAA, ToneMapping, Vignette } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'

/**
 * Camera-style finishing: ambient occlusion (contact shading in corners),
 * bloom on bright highlights, filmic tone mapping, light grade and vignette.
 * Ambient occlusion (the most expensive pass) runs only on desktops with a
 * dedicated GPU (`ao`). Bloom spreads any invalid (NaN) pixel over the whole
 * frame, so every material and geometry must stay NaN-free.
 */
export default function Effects({ tier, vignette = 0.5, ao = true }) {
  const full = tier === 'full'
  // testing switches: ?fx=0 (no post-processing), ?ao=0 / ?ao=1 (force ambient occlusion)
  const q = new URLSearchParams(window.location.search)
  if (q.get('fx') === '0') return null
  if (q.has('ao')) ao = q.get('ao') === '1'
  const effects = [
    full && ao && <N8AO key="ao" aoRadius={1.6} distanceFalloff={1.2} intensity={2.4} quality="medium" halfRes />,
    <Bloom key="bloom" intensity={0.45} luminanceThreshold={0.92} luminanceSmoothing={0.15} mipmapBlur radius={0.7} />,
    <ToneMapping key="tone" mode={ToneMappingMode.ACES_FILMIC} />,
    <BrightnessContrast key="bc" brightness={0} contrast={0.06} />,
    <HueSaturation key="hs" saturation={0.04} />,
    <Vignette key="vig" offset={0.28} darkness={vignette} />,
    full && <SMAA key="smaa" />,
  ].filter(Boolean)
  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      {effects}
    </EffectComposer>
  )
}
