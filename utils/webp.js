export const WEBP_QUERY = 'x-oss-process=image/format,webp'

const imageReg = /\.(png|jpe?g)(?=($|[?#]))/i
const assetImageReg = /\/assets\/[^"'`\s)<>]+?\.(?:png|jpe?g)(?:\?[^"'`\s)<>]*)?/gi

export function transWebp(imageUrl = '') {
  if (!imageUrl || imageUrl.includes(WEBP_QUERY) || !imageReg.test(imageUrl)) return imageUrl

  if (!imageUrl.startsWith('http') && !imageUrl.startsWith('//') && !imageUrl.startsWith('/')) {
    return imageUrl
  }

  if (!imageUrl.includes('?')) return `${imageUrl}?${WEBP_QUERY}`

  const [path, ...queryParts] = imageUrl.split('?')
  let query = queryParts.join('?')

  if (query.includes('x-oss-process=image/resize') && !query.includes('/format,webp')) {
    query += '/format,webp'
  } else {
    query += `&${WEBP_QUERY}`
  }

  return `${path}?${query}`
}

export function transWebpInHtml(html = '') {
  return html.replace(assetImageReg, (url) => transWebp(url))
}

// 把根相对的 /assets/ 资源（图片、视频、svg 等全部类型）改写为 CDN 绝对地址。
// 仅匹配引号/括号/逗号/等号/空白后的 "/assets/"，已带域名的地址不会二次加前缀。
export function prefixAssetUrls(text = '', base = '') {
  if (!base) return text
  return text.replace(/(["'(,=]|\s)\/assets\//g, `$1${base}/assets/`)
}

export function transWebpStyle(style = '') {
  return style.replace(assetImageReg, (url) => transWebp(url))
}
