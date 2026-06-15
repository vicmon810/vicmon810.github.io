import { useEffect, useState } from 'react'

type ThemeMode = 'system' | 'light' | 'dark'
type ResolvedTheme = 'light' | 'dark'

const storageKey = 'theme-mode'

function getSystemTheme(): ResolvedTheme {
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }

  return 'light'
}

function resolveTheme(mode: ThemeMode): ResolvedTheme {
  if (mode === 'system') {
    return getSystemTheme()
  }

  return mode
}

function applyTheme(theme: ResolvedTheme) {
  const root = document.documentElement

  if (theme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }

  root.style.colorScheme = theme
}

function getInitialMode(): ThemeMode {
  const savedMode = localStorage.getItem(storageKey)

  if (savedMode === 'system' || savedMode === 'light' || savedMode === 'dark') {
    return savedMode
  }

  return 'system'
}

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>(getInitialMode)
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() =>
    resolveTheme(getInitialMode()),
  )

  useEffect(() => {
    const nextResolvedTheme = resolveTheme(mode)

    setResolvedTheme(nextResolvedTheme)
    applyTheme(nextResolvedTheme)
    localStorage.setItem(storageKey, mode)
  }, [mode])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handleSystemThemeChange = () => {
      if (mode === 'system') {
        const nextResolvedTheme = getSystemTheme()
        setResolvedTheme(nextResolvedTheme)
        applyTheme(nextResolvedTheme)
      }
    }

    mediaQuery.addEventListener('change', handleSystemThemeChange)

    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange)
    }
  }, [mode])

  const cycleThemeMode = () => {
    setMode((currentMode) => {
      if (currentMode === 'system') return 'light'
      if (currentMode === 'light') return 'dark'
      return 'system'
    })
  }

  return {
    mode,
    resolvedTheme,
    cycleThemeMode,
  }
}