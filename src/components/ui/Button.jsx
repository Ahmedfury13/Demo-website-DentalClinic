import Icon from './Icon.jsx'

/**
 * Reusable button. Renders an <a> when `href` is provided, otherwise a <button>.
 * Variants: primary | gold | outline | white | ghost
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  href,
  onClick,
  children,
  className = '',
  type,
  ariaLabel,
  disabled,
  ...rest
}) {
  const cls = `btn btn--${variant} btn--${size} ${className}`.trim()
  const inner = (
    <>
      {icon && <Icon name={icon} size={size === 'sm' ? 16 : 18} />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} size={size === 'sm' ? 16 : 18} />}
    </>
  )

  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick} aria-label={ariaLabel} {...rest}>
        {inner}
      </a>
    )
  }
  return (
    <button
      type={type || 'button'}
      className={cls}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      {...rest}
    >
      {inner}
    </button>
  )
}
