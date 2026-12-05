import { useCallback, useState } from 'react'
import Header from './components/Header.jsx'
import LoadingPassage from './components/LoadingPassage.jsx'
import SetupScreen from './components/SetupScreen.jsx'
import TestSession from './components/TestSession.jsx'
import { DEFAULT_SETTINGS, HISTORY_LIMIT, STORAGE_KEYS } from './config.js'
import { usePersistentState } from './hooks/usePersistentState.js'
import { useTheme } from './hooks/useTheme.js'
import { findCategory, getPassage } from './lib/passageService.js'

const FALLBACK_NOTICE =
  'Our AI writer is not responding at the moment, so we have prepared a practice passage for you. Your speed and accuracy will be measured as usual.'

const RATE_LIMIT_NOTICE =
  'You have requested several passages in a short time, so we have prepared a practice passage for you. New AI passages will be available again in a minute.'

// A picked category wins over the AI topic; old saved settings have no category.
const toTestConfig = ({ topic, category, mode, duration, words, difficulty }) => {
  const picked = findCategory(category)?.value ?? null
  return { topic: picked ? '' : topic, category: picked, mode, duration, words, difficulty }
}

export default function App() {
  const [settings, setSettings] = usePersistentState(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  const [passage, setPassage] = usePersistentState(STORAGE_KEYS.passage, null)
  const [history, setHistory] = usePersistentState(STORAGE_KEYS.history, [])
  const [screen, setScreen] = useState(passage ? 'test' : 'setup')
  const [loadingTopic, setLoadingTopic] = useState(null)
  const [notice, setNotice] = useState('')
  useTheme(settings.theme)

  const generate = async (source, previousText) => {
    const config = toTestConfig(source)
    const label = findCategory(config.category)?.label
    setSettings((current) => ({ ...current, ...config }))
    if (!label) setLoadingTopic(config.topic) // library passages are instant
    setNotice('')

    const { text, createdAt, source: origin, error, rateLimited } = await getPassage(config, previousText)
    setPassage({ ...config, topic: label ?? config.topic, text, createdAt })
    if (origin === 'fallback') console.warn('AI passage failed, using built-in text:', error)
    setNotice(origin !== 'fallback' ? '' : rateLimited ? RATE_LIMIT_NOTICE : FALLBACK_NOTICE)
    setLoadingTopic(null)
    setScreen('test')
  }

  const openSetup = useCallback(() => setScreen('setup'), [])
  const toggleTheme = () => setSettings((current) => ({ ...current, theme: current.theme === 'dark' ? 'light' : 'dark' }))
  const saveResult = useCallback(
    (result) => setHistory((current) => [result, ...current].slice(0, HISTORY_LIMIT)),
    [setHistory],
  )

  const renderScreen = () => {
    if (loadingTopic) return <LoadingPassage topic={loadingTopic} />
    if (screen === 'setup' || !passage) {
      return (
        <SetupScreen
          initialConfig={toTestConfig(settings)}
          onGenerate={generate}
          onCancel={passage ? () => setScreen('test') : null}
        />
      )
    }
    return (
      <TestSession
        key={passage.createdAt}
        passage={passage}
        history={history}
        onComplete={saveResult}
        onNewText={() => generate(passage, passage.text)}
        onNewTopic={openSetup}
      />
    )
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 sm:px-6">
      <Header theme={settings.theme} onToggleTheme={toggleTheme} onNewTopic={screen === 'test' && passage ? openSetup : null} />
      {notice && (
        <div className="mx-auto mb-4 flex w-full max-w-4xl items-center justify-between gap-4 rounded-lg border border-accent/30 bg-accent/10 px-4 py-2.5 text-sm">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice('')} className="text-subtle hover:text-fg" aria-label="Dismiss">
            ✕
          </button>
        </div>
      )}
      <main className="relative z-10 flex-1 pt-6 pb-16 sm:pt-12">{renderScreen()}</main>
      <footer className="pointer-events-none fixed inset-x-0 bottom-3 z-0 text-center text-xs text-muted">
        TypeGeek · Practice • Improve • Type Smarter
      </footer>
    </div>
  )
}
