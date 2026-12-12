const test = require('node:test')
const assert = require('node:assert/strict')
const bundle = require('../build')
const files = ['planner.js', 'sample.js', 'ui.js']
const footer = files.map(file => '<script src="' + file + '"></script>').join('\n') + '\n</html>\n'

test('inlines the fixed script list in order and preserves literal replacement characters', () => {
  const html = bundle(footer.replaceAll('\n', '\r\n'), file => '$&' + file)
  assert.equal(html, files.map(file => '<script>\n$&' + file + '\n</script>').join('\n') + '\n</html>\n')
})

test('rejects modified or duplicate tags before reading scripts', () => {
  for (const changed of [footer.replace('</script>', '</script >'),
    footer.replace('ui.js', 'other.js'), footer.slice(footer.indexOf('\n')), footer + footer]) {
    assert.throws(() => bundle(changed, () => assert.fail('unexpected read')), /Unexpected script footer/)
  }
})
