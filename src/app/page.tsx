'use client'

import { useState, useEffect } from 'react'
import Chat from '@/components/chat'

export default function Home() {
  const [apiKey, setApiKey] = useState('')
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('ai-chat-api-key')
    if (saved) setApiKey(saved)
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    setDark(isDark)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const handleSetApiKey = (key: string) => {
    setApiKey(key)
    localStorage.setItem('ai-chat-api-key', key)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Theme Toggle */}
      <div className="fixed top-3 right-3 z-50">
        <button
          onClick={() => setDark(!dark)}
          className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow transition text-gray-600 dark:text-gray-300"
          title="切换主题"
        >
          {dark ? '☀️' : '🌙'}
        </button>
      </div>

      <Chat apiKey={apiKey} setApiKey={handleSetApiKey} />
    </div>
  )
}
