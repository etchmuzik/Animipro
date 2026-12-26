import { describe, expect, it } from 'vitest'
import { SALES_EMAIL, field, salesMailto } from './sales-email'

describe('field()', () => {
  it('trims, caps and falls back to a dash', () => {
    expect(field('  Sofia ')).toBe('Sofia')
    expect(field('   ')).toBe('-')
    expect(field('abcdef', 3)).toBe('abc')
  })

  it('never cuts an emoji in half', () => {
    expect(() => encodeURIComponent(field('ab😀', 3))).not.toThrow()
  })
})

describe('salesMailto()', () => {
  it('keeps symbols, Arabic and line breaks intact', () => {
    const link = salesMailto('Order: A & B #1', ['Name: منى', 'Line 1\nLine 2 = 50%'])
    expect(link.startsWith(`mailto:${SALES_EMAIL}?subject=`)).toBe(true)
    const [, subject, body] = link.match(/subject=([^&]*)&body=(.*)$/)!
    expect(decodeURIComponent(subject)).toBe('Order: A & B #1')
    expect(decodeURIComponent(body)).toBe('Name: منى\r\nLine 1\r\nLine 2 = 50%')
  })
})
