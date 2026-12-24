import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { JSDOM } from 'jsdom'
import { parseInline } from '@shelamkoff/rector-model/shared/sanitize/parseInline.js'
import { createEmbedRenderer } from '@shelamkoff/rector-renderer-embed'

const { window } = new JSDOM()
const { document: ownerDocument } = window
after(() => window.close())

const parse = text => parseInline(text, ownerDocument)

const renderer = createEmbedRenderer('article', { 'renderer.embed.play': 'Start video' }, {
  resolvePreview: false,
})

function render() {
  const data = { service: 'vimeo', videoId: '12345', title: 'Demo', caption: '<b>Scene</b> one' }
  return renderer.render({ data }, parse, { ownerDocument })
}

test('playback creates a single player on demand and disposal removes it', () => {
  const figure = render()
  assert.equal(figure.querySelector('figcaption b').textContent, 'Scene')
  const button = figure.querySelector('button')
  assert.equal(button.getAttribute('aria-label'), 'Start video')
  assert.equal(figure.querySelector('iframe'), null)
  button.click()
  button.click()
  assert.equal(figure.querySelectorAll('iframe').length, 1)
  const frame = figure.querySelector('iframe')
  assert.equal(new URL(frame.src).pathname, '/video/12345')
  assert.equal(frame.title, 'Demo')
  renderer.destroy(figure)
  assert.equal(figure.querySelector('iframe'), null)
})

test('a retained play button cannot start a video after disposal', () => {
  const figure = render()
  const button = figure.querySelector('button')
  renderer.destroy(figure)
  button.click()
  assert.equal(figure.querySelector('iframe'), null)
})
