/** 当前是否为本地或 IP，这类地址不跳转交易站 */
export function isLocalOrIp(host) {
  if (!host || host === 'localhost' || host.endsWith('.localhost')) return true
  if (host.includes(':')) return true
  return /^\d{1,3}(\.\d{1,3}){3}$/.test(host)
}

/**
 * 根据当前官网域名推导交易站地址。
 * https://bbhyperliquid.cam/ → https://hy.bbhyperliquid.cam/#/tradeS?coinType=1
 * 本地或 IP 返回空字符串，调用方应阻止跳转。
 */
export function getTradeUrl() {
  if (typeof window === 'undefined') return ''
  const host = window.location.hostname
  if (isLocalOrIp(host)) return ''
  return `https://hy.${host}/#/tradeS?coinType=1`
}

export function getTradeLinkAttrs() {
  const href = getTradeUrl()
  if (!href) {
    return {
      href: undefined,
      onClick: (e) => e.preventDefault(),
    }
  }
  return {
    href,
    target: '_blank',
    rel: 'noreferrer',
  }
}
