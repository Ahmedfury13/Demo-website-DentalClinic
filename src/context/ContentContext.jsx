import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import defaultSite from '../data/siteConfig.json'
import defaultContent from '../data/content.json'
import { loadJSON, saveJSON, clearJSON, mergeDeep } from '../utils/storage'

/**
 * ContentContext — the single source of truth for ALL editable website
 * content. Defaults come from the JSON files in src/data; any edits made
 * in the Admin panel are persisted to localStorage and merged over the
 * defaults, so the frontend components never hardcode clinic information.
 */

const KEYS = {
  site: 'xyz-clinic:siteConfig',
  content: 'xyz-clinic:content',
}

const ContentContext = createContext(null)

export function ContentProvider({ children }) {
  const [site, setSiteState] = useState(() =>
    mergeDeep(defaultSite, loadJSON(KEYS.site, {}))
  )
  const [content, setContentState] = useState(() =>
    mergeDeep(defaultContent, loadJSON(KEYS.content, {}))
  )

  const setSite = useCallback((updater) => {
    setSiteState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      saveJSON(KEYS.site, next)
      return next
    })
  }, [])

  const setContent = useCallback((updater) => {
    setContentState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      saveJSON(KEYS.content, next)
      return next
    })
  }, [])

  const resetSite = useCallback(() => {
    clearJSON(KEYS.site)
    setSiteState(defaultSite)
  }, [])

  const resetContent = useCallback(() => {
    clearJSON(KEYS.content)
    setContentState(defaultContent)
  }, [])

  const isCustomized = useMemo(
    () =>
      JSON.stringify(site) !== JSON.stringify(defaultSite) ||
      JSON.stringify(content) !== JSON.stringify(defaultContent),
    [site, content]
  )

  const value = useMemo(
    () => ({
      site,
      content,
      setSite,
      setContent,
      resetSite,
      resetContent,
      isCustomized,
      defaults: { site: defaultSite, content: defaultContent },
    }),
    [site, content, setSite, setContent, resetSite, resetContent, isCustomized]
  )

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContent must be used inside <ContentProvider>')
  return ctx
}
