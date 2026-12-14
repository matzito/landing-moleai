import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const landing = await readFile(new URL('../out/index.html', import.meta.url), 'utf8')

// Run after next build: these exercise the exported pages that are deployed.
test('landing navigation points to rendered sections', () => {
  for (const id of ['proyectos', 'soluciones', 'proceso', 'contact']) {
    assert.ok(landing.includes(`href="/#${id}"`), `Missing navigation link: ${id}`)
    assert.ok(landing.includes(`id="${id}"`), `Missing navigation target: ${id}`)
  }
  assert.ok(!landing.includes('href="#comparison"'))
  assert.ok(!landing.includes('href="#diferencial"'))
})

for (const [slug, name] of [
  ['monterrey-fwc26', 'Monterrey FWC26'],
  ['sorteos-tec', 'Sorteos Tec'],
  ['tripmex', 'TripMex'],
]) {
  test(`${name} has a linked, exported case page`, async () => {
    assert.ok(landing.includes(`href="/proyectos/${slug}/"`))
    const html = await readFile(new URL(`../out/proyectos/${slug}.html`, import.meta.url), 'utf8')
    assert.match(html, new RegExp(`<h1[^>]*>${name}</h1>`))
    assert.ok(html.includes('El reto'))
    assert.ok(html.includes('Lo que construimos'))
    assert.ok(html.includes('En el mundo real'))
    assert.ok(html.includes('href="/#proyectos"'))
    assert.ok(html.includes('href="/#contact"'))
  })
}

test('case claims retain their specific context without old generic metrics', () => {
  assert.ok(landing.includes('10 días'))
  assert.ok(landing.includes('25,000 personas'))
  assert.ok(landing.includes('de boletos al año en su operación'))
  assert.doesNotMatch(landing, /99\.9%|137 MB|Runtime Preview|10×|80%/)
})
