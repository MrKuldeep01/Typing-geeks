import { useCallback, useState } from 'react'
import Header from './components/Header.jsx'
import LoadingPassage from './components/LoadingPassage.jsx'
import SetupScreen from './components/SetupScreen.jsx'
import TestSession from './components/TestSession.jsx'
import { DEFAULT_SETTINGS, HISTORY_LIMIT, STORAGE_KEYS } from './config.js'
import { usePersistentState } from './hooks/usePersistentState.js'
import { useTheme } from './hooks/useTheme.js'
import { getPassage } from './lib/passageService.js'

const toTestConfig = ({ topic, mode, duration, words, difficulty }) => ({ topic, mode, duration, words, difficulty })

export default function App() {
  const [settings, setSettings] = usePersistentState(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  const [passage, setPassage] = usePersistentState(STORAGE_KEYS.passage, null)
  const [history, setHistory] = usePersistentState(STORAGE_KEYS.history, [])
  const [screen, setScreen] = useState(passage ? 'test' : 'setup')
  const [loadingTopic, setLoadingTopic] = useState(null)
  const [notice, setNotice] = useState('')
  useTheme(settings.theme)

  const generate = async (source) => {
    const config = toTestConfig(source)
    setSettings((current) => ({ ...current, ...config }))
    setLoadingTopic(config.topic)
    setNotice('')

    const { text, createdAt, source: origin, error } = await getPassage(config)
    setPassage({ ...config, text, createdAt })
    setNotice(origin === 'fallback' ? `AI is unavailable (${error}). Using a built-in passage instead.` : '')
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
        onNewText={() => generate(passage)}
        onNewTopic={openSetup}
      />
    )
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 sm:px-6">
      <Header theme={settings.theme} onToggleTheme={toggleTheme} onNewTopic={screen === 'test' && passage ? openSetup : null} />
      {notice && (
        <div className="mx-auto mb-4 flex w-full max-w-4xl items-center justify-between gap-4 rounded-lg border border-error/30 bg-error/10 px-4 py-2 text-sm">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice('')} className="text-subtle hover:text-fg" aria-label="Dismiss">
            ✕
          </button>
        </div>
      )}
      <main className="flex-1 pt-6 pb-16 sm:pt-12">{renderScreen()}</main>
    </div>
  )
}
