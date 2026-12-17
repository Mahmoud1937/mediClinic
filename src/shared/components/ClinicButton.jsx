export default function ClinicButton({ children, variant = 'secondary', size = 'small', className = '', type = 'button', ...props }) {
  return <button type={type} className={`clinic-button clinic-button-${variant} clinic-button-${size} ${className}`} {...props}>{children}</button>
}
