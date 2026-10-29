// lib/functions/jsxToText.js
import { isValidElement } from 'react'

export function jsxToText(node) {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(jsxToText).join(' ')

  if (isValidElement(node)) {
    const { type, props } = node

    // Function components: call them to get their output
    if (typeof type === 'function' && !type.prototype?.isReactComponent) {
      try { return jsxToText(type(props)) } catch { return '' }
    }

    // Raw HTML strings
    const html = props?.dangerouslySetInnerHTML?.__html
    if (html) return html.replace(/<[^>]+>/g, ' ')

    return jsxToText(props?.children)
  }
  return ''
}