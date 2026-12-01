import IconButton from '../ui/IconButton'
import { SunIcon, MoonIcon } from '../ui/icons'
import { useTheme } from '../../hooks/useTheme'

export default function ThemeToggle() {
  const [theme, toggleTheme] = useTheme()
  const isDark = theme === 'dark'

  return (
    <IconButton
      label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggleTheme}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </IconButton>
  )
}
