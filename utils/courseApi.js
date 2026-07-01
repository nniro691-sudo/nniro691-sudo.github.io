const DEFAULT_COURSE_API_BASE = 'https://b-api.51cto.com/portpc'
let publicTokenPromise = null

function stripEnvQuotes(value) {
  return String(value || '').trim().replace(/^['"]|['"]$/g, '')
}

export function resolveCourseApiBase(rawBase) {
  const base = stripEnvQuotes(rawBase)
  if (!base || base === '/') return DEFAULT_COURSE_API_BASE
  if (base.includes('/portpc')) return base
  if (base.startsWith('//')) return `https:${base}/portpc`
  return `${base.replace(/\/$/, '')}/portpc`
}

async function getPublicToken(base) {
  if (typeof window !== 'undefined' && window.__cto51_token) {
    return window.__cto51_token
  }

  if (!publicTokenPromise) {
    publicTokenPromise = fetch(`${base}/token/public`, {
      method: 'GET',
      credentials: 'omit',
    })
      .then((response) => {
        if (!response.ok) throw new Error(`Public token ${response.status}`)
        return response.json()
      })
      .then((res) => {
        const accessToken = res?.data?.access_token
        if (!accessToken) throw new Error('Public token missing')
        const token = `bearer ${accessToken}`
        if (typeof window !== 'undefined') window.__cto51_token = token
        return token
      })
      .catch((error) => {
        publicTokenPromise = null
        throw error
      })
  }

  return publicTokenPromise
}

async function requestCourseApi(path, options = {}, rawBase = '') {
  const base = resolveCourseApiBase(rawBase)
  const token = await getPublicToken(base)
  const response = await fetch(`${base}${path}`, {
    credentials: 'omit',
    ...options,
    headers: {
      Authorization: token,
      ...(options.headers || {}),
    },
  })

  if (!response.ok) {
    throw new Error(`Course API ${response.status}: ${path}`)
  }

  return response.json()
}

export async function getCourseApi(path, params = {}, rawBase = '') {
  const base = resolveCourseApiBase(rawBase)
  const query = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return
    if (Array.isArray(value)) {
      value.forEach((item) => query.append(key, item))
      return
    }
    query.append(key, value)
  })

  const url = `${base}${path}${query.toString() ? `?${query.toString()}` : ''}`
  return requestCourseApi(url.replace(base, ''), {
    method: 'GET',
  }, base)
}

export async function postCourseApi(path, data = {}, rawBase = '') {
  return requestCourseApi(path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  }, rawBase)
}
