import assert from 'node:assert/strict'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import { createEmbedRenderer } from '@shelamkoff/rector-renderer-embed'

test('retiring a playing Vimeo block removes only its own player', t => {
  const { window } = new JSDOM('<main></main>', { url: 'https://example.test/', pretendToBeVisual: true })
  const { document } = window
  t.after(() => window.close())
  const renderer = createEmbedRenderer('reader', {}, { resolvePreview: false })
  const render = data => renderer.render({ type: renderer.type, id: 'one', data },
    text => document.createTextNode(text), { ownerDocument: document })
  const data = { service: 'vimeo', videoId: '12345', caption: 'Listen', cover: '/cover.png' }
  const first = render(data)
  const second = render({ ...data, videoId: '67890', caption: 'Next' })
  document.body.append(first, second)
  first.querySelector('button').click()
  second.querySelector('button').click()
  renderer.destroy(first)
  assert.equal(first.querySelector('iframe'), null)
  assert.match(second.querySelector('iframe').src, /67890/)
  assert.equal(second.querySelector('figcaption').textContent, 'Next')
  renderer.destroy(second)
  assert.equal(document.querySelector('iframe'), null)
})
