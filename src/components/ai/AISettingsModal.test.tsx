// @vitest-environment jsdom
import { renderToStaticMarkup } from 'react-dom/server'
import { assert, describe, expect, it } from 'vitest'

import { AISettingsModal } from './AISettingsModal'

describe('AI Settings accessible names', () => {
  it('names the dialog and its icon buttons and links labels to the default fields', () => {
    const container = document.createElement('div')
    container.innerHTML = renderToStaticMarkup(<AISettingsModal onClose={() => {}} />)

    const dialog = container.querySelector('[role="dialog"]')
    assert(dialog)
    const titleId = dialog.getAttribute('aria-labelledby')
    expect(dialog.querySelector(`[id="${titleId}"]`)?.textContent).toBe('AI Settings')
    expect(dialog.querySelector('button[aria-label="Close AI settings"]')).not.toBeNull()
    expect(dialog.querySelector('button[aria-label="Refresh available models"]')).not.toBeNull()

    const selects = Array.from(dialog.querySelectorAll('select'))
    expect(selects.map(select => select.labels?.[0]?.textContent)).toEqual([
      'Provider', 'Search engine provider',
    ])

    const inputs = Array.from(dialog.querySelectorAll<HTMLInputElement>('input:not([type="checkbox"])'))
    expect(inputs.map(input => input.labels?.[0]?.textContent)).toEqual([
      'Ollama URL', 'Model', 'Embedding model',
    ])
  })
})
