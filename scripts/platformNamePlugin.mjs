import { PLATFORM_NAME, PLATFORM_NAME_TOKEN } from '../src/config.js'

const UNSAFE_NAME = /['"\\`${}<>]/

/**
 * Replace the platform-name token in app source and HTML.
 * The displayed name lives in src/config.js.
 */
export function platformNamePlugin() {
  const token = PLATFORM_NAME_TOKEN
  const name = PLATFORM_NAME
  if (!token) throw new Error('PLATFORM_NAME_TOKEN is empty')
  if (UNSAFE_NAME.test(name)) {
    throw new Error('PLATFORM_NAME cannot contain quotes, braces, or HTML characters')
  }

  function replace(code, id = '') {
    if (!code.includes(token) || name === token) return null
    const normalized = id.replaceAll('\\', '/')
    if (normalized.includes('/node_modules/') || normalized.endsWith('/src/config.js')) return null
    return code.replaceAll(token, name)
  }

  return {
    name: 'platform-name',
    enforce: 'pre',
    transform(code, id) {
      return replace(code, id)
    },
    transformIndexHtml(html) {
      return replace(html) ?? html
    },
  }
}
