const postcss = require('postcss')

const propReg = /^background(?:-image)?$/
const imageReg = /\.(png|jpe?g)(?=($|[?#]))/i
const cssImageReg = /\.(png|jpe?g)(?=($|[?#'")\s]))/i
const urlReg = /url\(([^)]+)\)/gi
const sourceAssetReg = /\/assets\/[^"'`\s)<>]+?\.(?:png|jpe?g)(?=($|[?#"'`\s)<>]))/gi

function normalizeUrl(rawUrl) {
  return rawUrl.trim().replace(/^['"]|['"]$/g, '')
}

function getQuote(rawUrl) {
  const value = rawUrl.trim()
  if (value.startsWith("'")) return "'"
  if (value.startsWith('"')) return '"'
  return ''
}

function shouldIgnoreUrl(url, query) {
  return (
    !url ||
    url.includes(query) ||
    url.startsWith('data:') ||
    url.startsWith('blob:') ||
    !imageReg.test(url)
  )
}

function appendWebpParam(url, query) {
  if (shouldIgnoreUrl(url, query)) return url
  const separator = url.includes('?') ? '&' : '?'
  return `${url}${separator}${query}`
}

function appendWebpParamToSource(url, query) {
  if (!url || url.includes(query)) return url
  const separator = url.includes('?') ? '&' : '?'
  return `${url}${separator}${query}`
}

function replaceImageUrls(value, query) {
  let changed = false
  const nextValue = value.replace(urlReg, (match, rawUrl) => {
    const imageUrl = normalizeUrl(rawUrl)
    const webpImageUrl = appendWebpParam(imageUrl, query)
    if (webpImageUrl === imageUrl) return match

    changed = true
    const quote = getQuote(rawUrl)
    return `url(${quote}${webpImageUrl}${quote})`
  })

  return changed ? nextValue : value
}

function splitSelectorList(selector) {
  const selectors = []
  let start = 0
  let depth = 0

  for (let index = 0; index < selector.length; index += 1) {
    const char = selector[index]
    if (char === '(' || char === '[') depth += 1
    if (char === ')' || char === ']') depth -= 1
    if (char === ',' && depth === 0) {
      selectors.push(selector.slice(start, index))
      start = index + 1
    }
  }

  selectors.push(selector.slice(start))
  return selectors
}

function prefixSelector(selector, webpClass) {
  const trimmed = selector.trim()
  if (!trimmed || trimmed.includes(`.${webpClass}`)) return trimmed
  if (trimmed === ':root') return `:root.${webpClass}`
  if (/^html(?:\b|[.#:[>+~\s])/.test(trimmed)) {
    return trimmed.replace(/^html/, `html.${webpClass}`)
  }
  return `.${webpClass} ${trimmed}`
}

function buildWebpSelector(selector, webpClass) {
  return splitSelectorList(selector)
    .map((item) => prefixSelector(item, webpClass))
    .filter(Boolean)
    .join(', ')
}

function hasIgnoreComment(node, ignoreComment) {
  const prev = node.prev?.()
  const next = node.next?.()
  return [prev, next].some((item) => item?.type === 'comment' && item.text?.trim() === ignoreComment)
}

function hasWebpSibling(rule, webpSelector) {
  let node = rule.next()
  while (node?.type === 'comment') node = node.next()
  return node?.type === 'rule' && node.selector === webpSelector
}

function processCss(css, options) {
  const root = postcss.parse(css)
  const { webpClass, query, ignoreComment } = options

  root.walkRules((rule) => {
    if (!rule.nodes || rule.selector.includes(`.${webpClass}`) || hasIgnoreComment(rule, ignoreComment)) return

    const declarations = []

    rule.walkDecls(propReg, (decl) => {
      if (hasIgnoreComment(decl, ignoreComment) || !cssImageReg.test(decl.value)) return

      const value = replaceImageUrls(decl.value, query)
      if (value !== decl.value) {
        declarations.push({
          prop: decl.prop,
          value,
          important: decl.important,
        })
      }
    })

    if (!declarations.length) return

    const webpSelector = buildWebpSelector(rule.selector, webpClass)
    if (!webpSelector || hasWebpSibling(rule, webpSelector)) return

    const webpRule = rule.clone({ selector: webpSelector })
    webpRule.removeAll()
    declarations.forEach((decl) => webpRule.append(decl))
    rule.after(webpRule)
  })

  return root.toString()
}

function isCssModule(id) {
  return id.endsWith('.css') || id.includes('.css?') || id.includes('type=style')
}

function isSourceModule(id) {
  return (
    !id.includes('node_modules') &&
    !id.includes('type=style') &&
    /\.(vue|mjs|js|ts)(?:$|\?)/.test(id)
  )
}

function looksLikeCss(code) {
  const value = code.trimStart()
  return !(
    value.startsWith('import ') ||
    value.startsWith('export ') ||
    value.startsWith('const ') ||
    value.startsWith('let ') ||
    value.startsWith('var ') ||
    value.startsWith('updateStyle')
  )
}

function prefixCssAssetUrls(css, assetBase) {
  if (!assetBase) return css
  return css.replace(/url\((['"]?)\/assets\//gi, `url($1${assetBase}/assets/`)
}

function prefixSourceAssetUrls(code, assetBase) {
  if (!assetBase) return code
  return code.replace(/(["'`])\/assets\//g, `$1${assetBase}/assets/`)
}

function replaceSourceImages(code, query) {
  sourceAssetReg.lastIndex = 0
  return code.replace(sourceAssetReg, (url) => appendWebpParamToSource(url, query))
}

function replaceVueSourceImages(code, query) {
  return code.replace(/<(template|script)\b[^>]*>[\s\S]*?<\/\1>/gi, (block) => replaceSourceImages(block, query))
}

module.exports = function webpCssPlugin(options = {}) {
  const pluginOptions = {
    webpClass: 'webp',
    query: 'x-oss-process=image/format,webp',
    ignoreComment: 'webp-ignore',
    assetBase: '',
    ...options,
  }

  return [
    {
      name: 'vite-webp-source-plugin',
      enforce: 'pre',
      transform(code, id) {
        if (!isSourceModule(id)) return null
        sourceAssetReg.lastIndex = 0
        const hasWebpTargets = sourceAssetReg.test(code)
        sourceAssetReg.lastIndex = 0
        if (!hasWebpTargets && !(pluginOptions.assetBase && code.includes('/assets/'))) return null

        let nextCode = code
        if (hasWebpTargets) {
          nextCode = id.includes('.vue') && !id.includes('?')
            ? replaceVueSourceImages(nextCode, pluginOptions.query)
            : replaceSourceImages(nextCode, pluginOptions.query)
        }
        nextCode = prefixSourceAssetUrls(nextCode, pluginOptions.assetBase)

        if (nextCode === code) return null

        return {
          code: nextCode,
          map: null,
        }
      },
    },
    {
      name: 'vite-webp-css-plugin',
      enforce: 'post',
      transform(code, id) {
        if (!isCssModule(id) || !looksLikeCss(code)) return null

        let nextCode = code
        if (cssImageReg.test(nextCode)) {
          nextCode = processCss(nextCode, pluginOptions)
        }
        nextCode = prefixCssAssetUrls(nextCode, pluginOptions.assetBase)

        if (nextCode === code) return null
        return {
          code: nextCode,
          map: null,
        }
      },
      generateBundle(_, bundle) {
        Object.entries(bundle).forEach(([fileName, asset]) => {
          if (asset.type !== 'asset' || !fileName.endsWith('.css')) return

          const css = Buffer.isBuffer(asset.source) ? asset.source.toString('utf8') : String(asset.source)
          let nextCss = cssImageReg.test(css) ? processCss(css, pluginOptions) : css
          nextCss = prefixCssAssetUrls(nextCss, pluginOptions.assetBase)
          if (nextCss === css) return

          asset.source = nextCss
        })
      },
    },
  ]
}
