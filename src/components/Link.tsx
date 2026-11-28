import { useCallback } from 'react'

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
  smooth?: boolean
  children: React.ReactNode
  className?: string
}

export function Link({ to, smooth, children, className = '', onClick, ...props }: LinkProps) {
  const handleClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    if (smooth && to.startsWith('#')) {
      e.preventDefault()
      const target = document.querySelector(to)
      if (target) {
        const headerHeight = 72
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight
        window.scrollTo({ top: targetPosition, behavior: 'smooth' })
        history.pushState(null, '', to)
      }
    }
    onClick?.(e)
  }, [smooth, to, onClick])

  return (
    <a href={to} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  )
}