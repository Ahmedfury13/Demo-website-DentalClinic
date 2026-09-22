// Storage helpers: localStorage persistence + JSON path utilities.
// Content edited in the Admin panel is saved here and merged over the
// default JSON files at startup, so the site stays fully editable.

export function loadJSON(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function clearJSON(key) {
  try {
    localStorage.removeItem(key)
  } catch {
    /* ignore */
  }
}

export function deepClone(value) {
  return value === undefined ? undefined : JSON.parse(JSON.stringify(value))
}

// Deep-merge `extra` over `base`. Arrays are replaced wholesale.
export function mergeDeep(base, extra) {
  if (extra === undefined || extra === null) return base
  if (Array.isArray(base) || Array.isArray(extra)) return extra
  if (typeof base === 'object' && typeof extra === 'object') {
    const out = { ...base }
    for (const key of Object.keys(extra)) {
      out[key] = mergeDeep(base?.[key], extra[key])
    }
    return out
  }
  return extra
}

export function getPath(obj, path) {
  return path.reduce((o, k) => (o == null ? undefined : o[k]), obj)
}

export function setPath(obj, path, value) {
  const out = deepClone(obj)
  let cur = out
  for (const key of path.slice(0, -1)) {
    if (cur[key] === undefined || cur[key] === null || typeof cur[key] !== 'object') {
      cur[key] = {}
    }
    cur = cur[key]
  }
  cur[path[path.length - 1]] = value
  return out
}

export function downloadJSON(filename, obj) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
