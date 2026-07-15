import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Moon, Sun } from 'lucide-react'

type Theme = 'dark' | 'light'
const STORAGE_KEY = 'optichain-theme'

function getInitial(): Theme {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.dataset.theme
    if (attr === 'light' || attr === 'dark') return attr
  }
  return 'dark'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitial)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      /* ignore storage errors (private mode) */
    }
  }, [theme])

  return {
    theme,
    toggle: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
  }
}

/** Compact sun/moon switch — labelled "Midnight" / "Daylight". */
export function ThemeToggle({
  theme,
  onToggle,
  className = '',
}: {
  theme: Theme
  onToggle: () => void
  className?: string
}) {
  const isDark = theme === 'dark'
  return (
    <button
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      title={isDark ? 'Switch to Daylight' : 'Switch to Midnight'}
      className={`relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-fill text-mist-200 transition-colors duration-300 hover:border-line-strong hover:text-mist-50 ${className}`}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-center"
      >
        {isDark ? (
          <Moon className="h-[18px] w-[18px]" strokeWidth={1.75} />
        ) : (
          <Sun className="h-[18px] w-[18px] text-gold-500" strokeWidth={1.75} />
        )}
      </motion.span>
    </button>
  )
}
