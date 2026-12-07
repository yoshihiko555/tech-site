/**
 * True while an IME is converting text (e.g. Japanese input): Enter then confirms the
 * conversion, not the form. Safari sends that confirming keydown with isComposing false
 * but keyCode 229, so both are checked.
 */
export function isImeComposing(e: Pick<KeyboardEvent, 'isComposing' | 'keyCode'>): boolean {
  return e.isComposing || e.keyCode === 229
}
