import { useState } from 'react'

const AccessibilityPanel = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [settings, setSettings] = useState({
    highContrast: false,
    largeText: false,
    reducedMotion: false,
    focusIndicators: true,
  })

  const toggle = (key) => {
    const updated = { ...settings, [key]: !settings[key] }
    setSettings(updated)
    const root = document.documentElement
    root.classList.toggle('high-contrast', updated.highContrast)
    root.classList.toggle('large-text', updated.largeText)
    root.classList.toggle('reduced-motion', updated.reducedMotion)
    root.classList.toggle('focus-indicators', updated.focusIndicators)
  }

  const options = [
    { key: 'highContrast', label: 'High Contrast', icon: '◐' },
    { key: 'largeText', label: 'Large Text', icon: 'Aa' },
    { key: 'reducedMotion', label: 'Reduce Motion', icon: '⏸' },
    { key: 'focusIndicators', label: 'Focus Indicators', icon: '◎' },
  ]

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[10000] bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition-all"
        aria-label="Accessibility Settings"
        title="Accessibility"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      </button>

      {isOpen && (
        <div className="fixed bottom-20 right-6 z-[10000] bg-white rounded-xl shadow-2xl p-6 w-72 border border-gray-100" role="dialog" aria-label="Accessibility Settings">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800">Accessibility</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="space-y-3">
            {options.map((opt) => (
              <button
                key={opt.key}
                onClick={() => toggle(opt.key)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm ${
                  settings[opt.key] ? 'bg-green-100 text-green-800 border-2 border-green-400' : 'bg-gray-50 text-gray-600 border-2 border-transparent hover:bg-gray-100'
                }`}
              >
                <span className="text-xl">{opt.icon}</span>
                <span className="font-medium">{opt.label}</span>
                {settings[opt.key] && (
                  <svg className="w-5 h-5 ml-auto text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

export default AccessibilityPanel