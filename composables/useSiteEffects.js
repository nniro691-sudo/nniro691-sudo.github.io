export function initReveal() {
  if (!import.meta.client) return

  const targets = Array.from(document.querySelectorAll('.reveal'))
  if (!targets.length) return

  if (window.__siteRevealObserver) {
    window.__siteRevealObserver.disconnect()
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('in')
      })
    },
    { threshold: 0.12 },
  )

  targets.forEach((target) => observer.observe(target))
  window.__siteRevealObserver = observer
}

export function fillMarquee(id, items) {
  if (!import.meta.client) return
  const row = document.getElementById(id)
  if (!row) return

  const html = items
    .map((item) => {
      if (typeof item === 'string') {
        return `<div class="logo-pill"><img src="/assets/logos/${item}.png" alt="" onerror="this.outerHTML='<span style=&quot;font-weight:700;color:var(--ink-2)&quot;>${item}</span>'"></div>`
      }
      return `<div class="logo-pill"><span style="font-weight:700;color:var(--ink-2)">${item}</span></div>`
    })
    .join('')

  row.innerHTML = html + html
}
