// Smooth-scroll to a section by id, respecting the fixed header offset
// (scroll-margin-top is set in CSS on sections; this is just a helper).
export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
