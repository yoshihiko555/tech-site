import { describe, expect, it } from 'vitest'
import { isImeComposing } from '../../app/utils/keyboard'

describe('isImeComposing', () => {
  it('returns true while composing', () => {
    expect(isImeComposing({ isComposing: true, keyCode: 13 })).toBe(true)
  })

  it('returns true for Safari\'s confirming Enter', () => {
    expect(isImeComposing({ isComposing: false, keyCode: 229 })).toBe(true)
  })

  it('returns false for a normal Enter after composition ended', () => {
    expect(isImeComposing({ isComposing: false, keyCode: 13 })).toBe(false)
  })
})
