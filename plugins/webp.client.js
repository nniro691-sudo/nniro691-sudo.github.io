import { transWebp, transWebpStyle } from '~/utils/webp'

const WEBP_CLASS = 'webp'

function supportsWebp() {
  return new Promise((resolve) => {
    const image = new Image()
    image.onload = () => resolve(image.width === 1)
    image.onerror = () => resolve(false)
    image.src = 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA'
  })
}

function rewriteImageElement(image) {
  const src = image.getAttribute('src')
  const nextSrc = transWebp(src)
  if (nextSrc !== src) image.setAttribute('src', nextSrc)

  const srcset = image.getAttribute('srcset')
  if (!srcset) return

  const nextSrcset = srcset
    .split(',')
    .map((item) => {
      const parts = item.trim().split(/\s+/)
      parts[0] = transWebp(parts[0])
      return parts.join(' ')
    })
    .join(', ')

  if (nextSrcset !== srcset) image.setAttribute('srcset', nextSrcset)
}

function rewriteInlineBackground(element) {
  const style = element.getAttribute('style')
  if (!style || !style.includes('/assets/')) return

  const nextStyle = transWebpStyle(style)
  if (nextStyle !== style) element.setAttribute('style', nextStyle)
}

function rewriteNode(node) {
  if (!(node instanceof Element)) return

  if (node.matches('img')) rewriteImageElement(node)
  if (node.hasAttribute('style')) rewriteInlineBackground(node)

  node.querySelectorAll('img').forEach(rewriteImageElement)
  node.querySelectorAll('[style*="/assets/"]').forEach(rewriteInlineBackground)
}

export default defineNuxtPlugin(async () => {
  if (!(await supportsWebp())) return

  document.documentElement.classList.add(WEBP_CLASS)
  rewriteNode(document.body)

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach(rewriteNode)
      if (mutation.type === 'attributes') rewriteNode(mutation.target)
    })
  })

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['src', 'srcset', 'style'],
  })
})
