import assert from 'node:assert/strict'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import { createEmbedRenderer } from '@shelamkoff/rector-renderer-embed'

test('an authored video cover stays visible until play and a retired button cannot reopen the player', t => {
  const { window } = new JSDOM('<main></main>', { url: 'https://reader.test/', pretendToBeVisual: true })
  const { document } = window
  const renderer = createEmbedRenderer('reader', {}, { resolvePreview: false })
  const data = {
    service: 'youtube', videoId: '0123456789A', title: 'Winter',
    caption: 'Day <b>one</b>', cover: '/winter.png',
  }
  const parse = html => {
    const template = document.createElement('template')
    template.innerHTML = html
    return template.content
  }
  const output = renderer.render({ type: renderer.type, id: 'one', data }, parse, { ownerDocument: document })
  t.after(() => { renderer.destroy?.(output); window.close() })
  document.querySelector('main').append(output)
  const play = output.querySelector('button')
  assert.equal(output.querySelector('iframe'), null)
  assert.equal(output.querySelector('figcaption b').textContent, 'one')
  play.click()
  assert.match(output.querySelector('iframe').src, /0123456789A/)
  renderer.destroy(output)
  play.click()
  assert.equal(output.querySelector('iframe'), null)
})

test('preview metadata supplies duration while respecting existing title and cancellation', async t => {
  const { window } = new JSDOM('<main></main>', { url: 'https://reader.test/' })
  const { document } = window
  const requests = []
  const renderer = createEmbedRenderer('reader', {}, {
    resolvePreview: ({ signal }) => new Promise(resolve => requests.push({ signal, resolve })),
  })
  const data = { service: 'vimeo', videoId: '12345', title: 'Winter' }
  const mount = () => {
    const node = renderer.render({ type: renderer.type, id: 'one', data }, null, { ownerDocument: document })
    document.querySelector('main').append(node)
    return node
  }
  const previous = mount()
  renderer.destroy(previous)
  const active = mount()
  t.after(() => { renderer.destroy(active); window.close() })
  assert.equal(requests[0].signal.aborted, true)
  assert.equal(requests[1].signal.aborted, false)
  const original = previous.innerHTML
  requests[1].resolve({ title: 'Other', duration: 3661, thumbnailUrl: '/preview.jpg' })
  requests[0].resolve({ title: 'Stale', duration: '23', thumbnailUrl: '/stale.jpg' })
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(previous.innerHTML, original)
  assert.match(active.textContent, /1:01:01/)
  assert.match(active.textContent, /Winter/)
  assert.doesNotMatch(active.textContent, /Other|Stale/)
  assert.equal(data.duration, undefined)
})
