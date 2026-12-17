export default function ClinicAvatar({ initials, size = 'medium', className = '' }) {
  return <span className={`clinic-avatar clinic-avatar-${size} ${className}`} aria-hidden="true">{initials}</span>
}
