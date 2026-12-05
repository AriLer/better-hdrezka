// Better HDRezka: tag <body> and #wrapper with our own classes so the
// stylesheet (src/rezka.css) can override the site's !important rules.

const BODY_CLASS = 'bhd-body'
const WRAPPER_CLASS = 'bhd-wrapper'

function applyClasses() {
  const body = document.body
  const wrapper = document.getElementById('wrapper')

  if (body) body.classList.add(BODY_CLASS)
  if (wrapper) wrapper.classList.add(WRAPPER_CLASS)

  return Boolean(body && wrapper)
}

// Runs at document_start, before <body> exists, so wait for both elements.
if (!applyClasses()) {
  const observer = new MutationObserver(() => {
    if (applyClasses()) observer.disconnect()
  })
  observer.observe(document.documentElement, { childList: true, subtree: true })

  // Make sure we stop watching once the page has finished parsing.
  document.addEventListener('DOMContentLoaded', () => {
    applyClasses()
    observer.disconnect()
  })
}
