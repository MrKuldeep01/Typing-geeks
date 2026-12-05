import Button from './ui/Button.jsx'
import { EditIcon, MoonIcon, SunIcon } from './ui/icons.jsx'

export default function Header({ theme, onToggleTheme, onNewTopic }) {
  return (
    <header className="flex items-center justify-between gap-4 py-6">
      <div className="flex items-center gap-2.5">
        <img src="/logo.png" alt="" className="size-9 rounded-lg" />
        <span className="text-xl font-bold tracking-tight">
          Type<span className="text-accent">Geek</span>
        </span>
      </div>
      <div className="flex items-center gap-1">
        {onNewTopic && (
          <Button variant="ghost" onClick={onNewTopic}>
            <EditIcon /> New topic
          </Button>
        )}
        <Button variant="ghost" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </Button>
      </div>
    </header>
  )
}
