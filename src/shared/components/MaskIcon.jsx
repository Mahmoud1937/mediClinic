import '../styles/mask-icon.css'

// Painted through a mask so one asset follows the surrounding text colour.
export default function MaskIcon({ src, size = 16 }) {
  return <span className="mask-icon" aria-hidden="true" style={{ width: size, height: size, maskImage: `url("${src}")`, WebkitMaskImage: `url("${src}")` }} />
}
