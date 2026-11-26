import { worldBox } from './real/geometry'

function B({ size, pos, m, tile = 2, r = 0.02, shadows, rot }) {
  return (
    <mesh geometry={worldBox(size[0], size[1], size[2], tile, r)} position={pos} rotation={rot} material={m} castShadow={shadows} receiveShadow={shadows} />
  )
}

/** Window: reflective glazing in a dark aluminium frame with mullions. Faces +z unless rotated. */
function Window({ w, h, pos, m, mullions = 0, rot }) {
  const t = 0.06
  return (
    <group position={pos} rotation={rot}>
      <mesh geometry={worldBox(w, h, 0.04, 1, 0)} material={m.glass} />
      <mesh geometry={worldBox(w + t * 2, t, 0.12, 1, 0.01)} material={m.frame} position={[0, h / 2 + t / 2, 0.02]} />
      <mesh geometry={worldBox(w + t * 2, t, 0.12, 1, 0.01)} material={m.frame} position={[0, -h / 2 - t / 2, 0.02]} />
      <mesh geometry={worldBox(t, h, 0.12, 1, 0.01)} material={m.frame} position={[-w / 2 - t / 2, 0, 0.02]} />
      <mesh geometry={worldBox(t, h, 0.12, 1, 0.01)} material={m.frame} position={[w / 2 + t / 2, 0, 0.02]} />
      {Array.from({ length: mullions }).map((_, i) => (
        <mesh key={i} geometry={worldBox(0.045, h, 0.1, 1, 0)} material={m.frame} position={[-w / 2 + ((i + 1) * w) / (mullions + 1), 0, 0.03]} />
      ))}
    </group>
  )
}

/**
 * Two-volume contemporary house: rendered white ground floor, teak-clad upper
 * floor, flat roofs with parapets for the panel arrays, full-height glazing.
 * Footprint x −6…6, z −4…4. Lower roof deck y≈3.48, upper roof deck y≈6.64.
 */
export default function House({ m, shadows = false }) {
  const s = shadows
  return (
    <group>
      {/* plinth + ground floor */}
      <B size={[12.4, 0.3, 8.4]} pos={[0, 0.15, 0]} m={m.plinth} shadows={s} />
      <B size={[12, 3.2, 8]} pos={[0, 1.9, 0]} m={m.plaster} tile={3} shadows={s} />
      {/* lower roof slab with parapet + coping */}
      <B size={[12.5, 0.28, 8.5]} pos={[0, 3.5, 0]} m={m.slab} tile={3} shadows={s} />
      <B size={[12.5, 0.36, 0.18]} pos={[0, 3.8, 4.16]} m={m.slab} shadows={s} />
      <B size={[12.5, 0.36, 0.18]} pos={[0, 3.8, -4.16]} m={m.slab} shadows={s} />
      <B size={[0.18, 0.36, 8.5]} pos={[6.16, 3.8, 0]} m={m.slab} shadows={s} />
      <B size={[0.18, 0.36, 8.5]} pos={[-6.16, 3.8, 0]} m={m.slab} shadows={s} />

      {/* upper floor: timber cladding */}
      <B size={[7.6, 2.9, 7]} pos={[-2.2, 5.09, -0.5]} m={m.timber} tile={2.4} shadows={s} />
      <B size={[8.0, 0.26, 7.4]} pos={[-2.2, 6.67, -0.5]} m={m.slab} tile={3} shadows={s} />
      <B size={[8.0, 0.3, 0.16]} pos={[-2.2, 6.95, 3.12]} m={m.slab} shadows={s} />
      <B size={[8.0, 0.3, 0.16]} pos={[-2.2, 6.95, -4.12]} m={m.slab} shadows={s} />
      <B size={[0.16, 0.3, 7.4]} pos={[1.72, 6.95, -0.5]} m={m.slab} shadows={s} />
      <B size={[0.16, 0.3, 7.4]} pos={[-6.12, 6.95, -0.5]} m={m.slab} shadows={s} />

      {/* entrance canopy */}
      <B size={[3.2, 0.16, 1.6]} pos={[-1.6, 3.05, 4.75]} m={m.slab} shadows={s} />
      {/* front step */}
      <B size={[2.4, 0.16, 0.9]} pos={[-1.6, 0.08, 4.6]} m={m.pavers} tile={1.5} shadows={s} />

      {/* ground floor glazing (living room) */}
      <Window w={5.2} h={2.55} pos={[2.6, 1.6, 4.01]} m={m} mullions={3} />
      {/* door */}
      <B size={[1.2, 2.45, 0.08]} pos={[-1.6, 1.55, 4.02]} m={m.door} tile={1.2} r={0.01} />
      <mesh geometry={worldBox(0.04, 0.9, 0.05, 1, 0)} material={m.metal} position={[-1.15, 1.5, 4.1]} />
      {/* small window left */}
      <Window w={2.2} h={1.0} pos={[-4.2, 2.1, 4.01]} m={m} mullions={1} />

      {/* upper ribbon window */}
      <Window w={5.6} h={1.35} pos={[-2.2, 5.1, 3.01]} m={m} mullions={2} />

      {/* side windows */}
      <Window w={3.2} h={1.6} pos={[6.01, 1.9, -1.5]} m={m} rot={[0, Math.PI / 2, 0]} mullions={1} />
      <Window w={2.4} h={1.2} pos={[-6.01, 2.0, 0.5]} m={m} rot={[0, -Math.PI / 2, 0]} />
      <Window w={3.6} h={1.2} pos={[1.61, 5.1, -0.6]} m={m} rot={[0, Math.PI / 2, 0]} mullions={1} />

      {/* inverter on the right wall */}
      <B size={[0.2, 0.75, 0.55]} pos={[6.11, 1.55, 1.6]} m={m.device} r={0.03} shadows={s} />
      <mesh geometry={worldBox(0.02, 0.06, 0.2, 1, 0)} material={m.led} position={[6.22, 1.75, 1.6]} />
      {/* conduit down the wall */}
      <mesh geometry={worldBox(0.06, 1.75, 0.06, 1, 0)} material={m.darkMetal} position={[6.08, 2.8, 1.6]} />
    </group>
  )
}
