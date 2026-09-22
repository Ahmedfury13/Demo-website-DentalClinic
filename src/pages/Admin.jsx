import { useEffect, useMemo, useRef, useState } from 'react'
import { useContent } from '../context/ContentContext.jsx'
import Icon from '../components/ui/Icon.jsx'
import { deepClone, downloadJSON, getPath, setPath } from '../utils/storage.js'

/* ------------------------------------------------------------------ */
/*  Section registry — every editable part of the site                */
/* ------------------------------------------------------------------ */

const SECTIONS = [
  { id: 'clinic', file: 'site', path: ['clinic'], label: 'Clinic Info', icon: 'tooth', hint: 'Name, logo, phone, WhatsApp, email, address, social links & opening hours' },
  { id: 'appointment-settings', file: 'site', path: ['appointment'], label: 'Appointment Settings', icon: 'calendar', hint: 'Time slots, closed days & booking window' },
  { id: 'hero', file: 'content', path: ['hero'], label: 'Hero Section', icon: 'sparkle', hint: 'Headline, description, image & trust badges' },
  { id: 'stats', file: 'content', path: ['stats'], label: 'Stats Bar', icon: 'monitor', hint: 'Numbers shown under the hero' },
  { id: 'about', file: 'content', path: ['about'], label: 'About Section', icon: 'heartPulse', hint: 'Story, points, image & signature' },
  { id: 'treatments', file: 'content', path: ['treatments'], label: 'Treatments & Prices', icon: 'toothCheck', hint: 'Add, edit or remove treatments and prices' },
  { id: 'why', file: 'content', path: ['why'], label: 'Why Choose Us', icon: 'shield', hint: 'Feature cards' },
  { id: 'doctors', file: 'content', path: ['doctors'], label: 'Doctors', icon: 'user', hint: 'Names, qualifications, photos & bios' },
  { id: 'testimonials', file: 'content', path: ['testimonials'], label: 'Testimonials', icon: 'quote', hint: 'Patient reviews shown in the carousel' },
  { id: 'cta', file: 'content', path: ['cta'], label: 'Final CTA Banner', icon: 'send', hint: 'Closing call-to-action' },
  { id: 'contact', file: 'content', path: ['contact'], label: 'Contact Section', icon: 'pin', hint: 'Contact section heading & labels' },
  { id: 'footer', file: 'content', path: ['footer'], label: 'Footer', icon: 'down', hint: 'Footer about text' },
]

const IMAGE_KEYS = /(image|logo|img|avatar|icon|url)/i
const LONG_TEXT_KEYS = /(description|text|message|note|quote|about|bio|address|paragraph|subtitle|story)/i
const PARAGRAPH_ARRAY_KEYS = /(paragraphs|lines)/i
const NAME_KEYS = /(name|title|label|days|time)/i

const MAX_UPLOAD_BYTES = 2.5 * 1024 * 1024 // 2.5 MB

/* ------------------------------------------------------------------ */
/*  Generic recursive JSON editor                                     */
/* ------------------------------------------------------------------ */

function JsonEditor({ value, onChange, path = [], depth = 0 }) {
  const key = path[path.length - 1] || ''

  if (Array.isArray(value)) {
    if (value.length && typeof value[0] === 'object') {
      return <ObjectList value={value} onChange={onChange} path={path} />
    }
    if (PARAGRAPH_ARRAY_KEYS.test(key)) {
      return <TextList value={value} onChange={onChange} label={key} />
    }
    return <TagList value={value} onChange={onChange} label={key} />
  }

  if (value !== null && typeof value === 'object') {
    const entries = Object.entries(value)
    return (
      <fieldset className="ae-group" key={key}>
        {depth > 0 && <legend>{humanize(key)}</legend>}
        <div className="ae-group__grid">
          {entries.map(([k, v]) => (
            <JsonEditor
              key={k}
              value={v}
              onChange={(next) => onChange({ ...value, [k]: next })}
              path={[...path, k]}
              depth={depth + 1}
            />
          ))}
        </div>
      </fieldset>
    )
  }

  return <ScalarField keyName={key} value={value} onChange={onChange} />
}

function ScalarField({ keyName, value, onChange }) {
  const isImage = IMAGE_KEYS.test(keyName) && typeof value === 'string'
  const isLong = LONG_TEXT_KEYS.test(keyName) && typeof value === 'string' && value.length > 40
  const isBool = typeof value === 'boolean'
  const isNum = typeof value === 'number'
  const label = humanize(keyName)

  if (isImage) return <ImageField label={label} value={value} onChange={onChange} />

  if (isBool) {
    return (
      <div className="ae-field ae-field--toggle">
        <span className="ae-label">{label}</span>
        <button
          type="button"
          role="switch"
          aria-checked={value}
          className={`ae-toggle ${value ? 'is-on' : ''}`}
          onClick={() => onChange(!value)}
        >
          <span className="ae-toggle__knob" />
        </button>
      </div>
    )
  }

  if (isNum) {
    return (
      <label className="ae-field">
        <span className="ae-label">{label}</span>
        <input
          type="number"
          className="ae-input"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      </label>
    )
  }

  return (
    <label className="ae-field">
      <span className="ae-label">{label}</span>
      {isLong ? (
        <textarea
          className="ae-input ae-input--area"
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className="ae-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  )
}

function ImageField({ label, value, onChange }) {
  const fileRef = useRef(null)
  const [err, setErr] = useState('')

  const onFile = (e) => {
    const file = e.target.files?.[0]
    setErr('')
    if (!file) return
    if (file.size > MAX_UPLOAD_BYTES) {
      setErr('Image too large (max 2.5 MB). Prefer a URL or a file in public/images.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => onChange(String(reader.result))
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  return (
    <div className="ae-field ae-field--image">
      <span className="ae-label">{label}</span>
      <div className="ae-image">
        {value ? (
          <img src={value} alt="" className="ae-image__preview" />
        ) : (
          <span className="ae-image__empty">No image</span>
        )}
        <div className="ae-image__actions">
          <input
            className="ae-input"
            type="text"
            placeholder="/images/…  or  https://…"
            value={value.startsWith('data:') ? '(uploaded image)' : value}
            onChange={(e) => onChange(e.target.value)}
          />
          <button type="button" className="ae-btn ae-btn--ghost" onClick={() => fileRef.current?.click()}>
            <Icon name="download" size={14} /> Upload
          </button>
          {value && (
            <button type="button" className="ae-btn ae-btn--ghost" onClick={() => onChange('')}>
              <Icon name="trash" size={14} /> Clear
            </button>
          )}
        </div>
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={onFile} />
        {err && <p className="ae-error">{err}</p>}
        <p className="ae-hint">Uploads are stored in your browser only — for production, save images in <code>public/images</code> and use a path like <code>/images/photo.jpg</code>.</p>
      </div>
    </div>
  )
}

function TagList({ value, onChange, label }) {
  const [draft, setDraft] = useState('')
  const add = () => {
    const v = draft.trim()
    if (!v) return
    onChange([...value, v])
    setDraft('')
  }
  return (
    <div className="ae-field ae-field--tags">
      <span className="ae-label">{humanize(label)}</span>
      <div className="ae-tags">
        {value.map((item, i) => (
          <span key={i} className="ae-tag">
            {item}
            <button type="button" aria-label={`Remove ${item}`} onClick={() => onChange(value.filter((_, j) => j !== i))}>
              <Icon name="close" size={11} />
            </button>
          </span>
        ))}
      </div>
      <div className="ae-tags__add">
        <input
          className="ae-input"
          value={draft}
          placeholder="Add item, press Enter"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              add()
            }
          }}
        />
        <button type="button" className="ae-btn" onClick={add}>
          <Icon name="plus" size={14} /> Add
        </button>
      </div>
    </div>
  )
}

function TextList({ value, onChange, label }) {
  return (
    <div className="ae-field">
      <span className="ae-label">{humanize(label)}</span>
      {value.map((item, i) => (
        <div key={i} className="ae-textrow">
          <textarea
            className="ae-input ae-input--area"
            rows={2}
            value={item}
            onChange={(e) => onChange(value.map((v, j) => (j === i ? e.target.value : v)))}
          />
          <button
            type="button"
            className="ae-btn ae-btn--ghost"
            aria-label="Remove paragraph"
            onClick={() => onChange(value.filter((_, j) => j !== i))}
          >
            <Icon name="trash" size={14} />
          </button>
        </div>
      ))}
      <button type="button" className="ae-btn" onClick={() => onChange([...value, ''])}>
        <Icon name="plus" size={14} /> Add {label}
      </button>
    </div>
  )
}

function ObjectList({ value, onChange, path }) {
  const titleOf = (item) =>
    item?.name || item?.title || item?.label || item?.days || `${humanize(path[path.length - 1] || 'item')} ${value.indexOf(item) + 1}`

  const addItem = () => {
    const template = value.length
      ? Object.fromEntries(
          Object.entries(value[value.length - 1]).map(([k, v]) => [k, typeof v === 'number' ? 0 : typeof v === 'boolean' ? false : ''])
        )
      : { name: 'New item' }
    onChange([...value, template])
  }

  return (
    <div className="ae-list">
      <div className="ae-list__head">
        <span className="ae-label">{humanize(path[path.length - 1] || 'items')}</span>
        <button type="button" className="ae-btn" onClick={addItem}>
          <Icon name="plus" size={14} /> Add
        </button>
      </div>
      {value.map((item, i) => (
        <div className="ae-item" key={i}>
          <div className="ae-item__bar">
            <span className="ae-item__title">{titleOf(item)}</span>
            <span className="ae-item__actions">
              <button type="button" aria-label="Move up" disabled={i === 0} onClick={() => move(value, i, -1, onChange)}>
                <Icon name="up" size={14} />
              </button>
              <button type="button" aria-label="Move down" disabled={i === value.length - 1} onClick={() => move(value, i, 1, onChange)}>
                <Icon name="down" size={14} />
              </button>
              <button type="button" aria-label="Delete item" onClick={() => onChange(value.filter((_, j) => j !== i))}>
                <Icon name="trash" size={14} />
              </button>
            </span>
          </div>
          <div className="ae-item__body">
            <JsonEditor
              value={item}
              onChange={(next) => onChange(value.map((v, j) => (j === i ? next : v)))}
              path={[...path, i]}
              depth={1}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function move(arr, i, delta, onChange) {
  const next = [...arr]
  const j = i + delta
  if (j < 0 || j >= next.length) return
  ;[next[i], next[j]] = [next[j], next[i]]
  onChange(next)
}

function humanize(key) {
  return String(key || '')
    .replace(/([A-Z])/g, ' $1')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim()
}

/* ------------------------------------------------------------------ */
/*  Admin page                                                         */
/* ------------------------------------------------------------------ */

export default function AdminPage() {
  const { site, content, setSite, setContent, resetSite, resetContent, defaults, isCustomized } = useContent()
  const [activeId, setActiveId] = useState(SECTIONS[0].id)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  const section = SECTIONS.find((s) => s.id === activeId)
  const fileData = section.file === 'site' ? site : content
  const current = getPath(fileData, section.path)
  const [draft, setDraft] = useState(() => deepClone(current))

  /* Re-sync the draft whenever the user switches sections */
  useEffect(() => {
    setDraft(deepClone(getPath(section.file === 'site' ? site : content, section.path)))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId])

  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(current), [draft, current])

  const notify = (msg, type = 'ok') => {
    setToast({ msg, type })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2800)
  }

  const commit = (value) => {
    const nextData = setPath(fileData, section.path, value)
    if (section.file === 'site') setSite(nextData)
    else setContent(nextData)
    setDraft(deepClone(value))
    notify('Saved — changes are now live on the website.')
  }

  const discard = () => setDraft(deepClone(current))

  const resetSection = () => {
    const def = getPath(defaults[section.file], section.path)
    commit(deepClone(def))
    notify('Section restored to default.')
  }

  const resetAll = () => {
    if (!window.confirm('Reset ALL content back to the default JSON files? Your edits will be lost.')) return
    resetSite()
    resetContent()
    setDraft(deepClone(getPath(defaults[section.file], section.path)))
    notify('All content reset to defaults.', 'warn')
  }

  const exportAll = () => {
    downloadJSON('siteConfig.json', site)
    downloadJSON('content.json', content)
    notify('Downloaded siteConfig.json & content.json — replace the files in src/data to make these the new defaults.')
  }

  return (
    <div className="admin">
      {/* Top bar */}
      <header className="admin__topbar">
        <div className="admin__topbar-title">
          <span className="admin__logo"><Icon name="tooth" size={20} /></span>
          <div>
            <strong>Admin Panel</strong>
            <small>XYZ Clinic — website content</small>
          </div>
        </div>
        <div className="admin__topbar-actions">
          {isCustomized && (
            <span className="admin__customized" title="You have unpublished local edits">
              <span /> Customized
            </span>
          )}
          <a className="ae-btn ae-btn--ghost" href="#/" >
            <Icon name="external" size={14} /> View Website
          </a>
          <button type="button" className="ae-btn ae-btn--ghost" onClick={resetAll}>
            <Icon name="reset" size={14} /> Reset All
          </button>
          <button type="button" className="ae-btn ae-btn--ghost" onClick={exportAll}>
            <Icon name="download" size={14} /> Export JSON
          </button>
          <button type="button" className="ae-btn ae-btn--ghost" onClick={discard} disabled={!dirty}>
            Discard
          </button>
          <button type="button" className="ae-btn ae-btn--primary" onClick={() => commit(draft)} disabled={!dirty}>
            <Icon name="save" size={14} /> {dirty ? 'Save Changes' : 'Saved'}
          </button>
        </div>
      </header>

      <div className="admin__body">
        {/* Sidebar */}
        <aside className="admin__sidebar">
          <p className="admin__sidebar-label">Content</p>
          <nav aria-label="Admin sections">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`admin__nav-item ${s.id === activeId ? 'is-active' : ''}`}
                onClick={() => setActiveId(s.id)}
              >
                <Icon name={s.icon} size={16} />
                <span>{s.label}</span>
                {s.file === 'site' && <em>config</em>}
              </button>
            ))}
          </nav>

          <div className="admin__info">
            <strong>How this works</strong>
            <p>
              All website text & images come from the JSON files in{' '}
              <code>src/data</code>. Edits here are saved to your browser and
              immediately reflected on the website.
            </p>
            <p>
              For production, click <strong>Export JSON</strong> and replace the files in{' '}
              <code>src/data</code> (or connect a real backend) so all visitors see the
              changes.
            </p>
          </div>
        </aside>

        {/* Editor */}
        <main className="admin__main">
          <div className="admin__section-head">
            <div>
              <h1>{section.label}</h1>
              <p>{section.hint}</p>
            </div>
            <button type="button" className="ae-btn ae-btn--ghost" onClick={resetSection}>
              <Icon name="reset" size={14} /> Restore defaults
            </button>
          </div>

          <div className="admin__editor">
            <JsonEditor value={draft} onChange={setDraft} path={section.path} depth={0} />
          </div>

          <div className="admin__sticky-actions">
            <button type="button" className="ae-btn ae-btn--primary" onClick={() => commit(draft)} disabled={!dirty}>
              <Icon name="save" size={15} /> {dirty ? 'Save Changes' : 'All changes saved'}
            </button>
            {dirty && <span className="admin__dirty-hint">You have unsaved changes in this section</span>}
          </div>
        </main>
      </div>

      {toast && (
        <div className={`admin__toast admin__toast--${toast.type}`} role="status">
          <Icon name="checkCircle" size={16} /> {toast.msg}
        </div>
      )}
    </div>
  )
}
