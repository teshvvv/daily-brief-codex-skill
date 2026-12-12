const fs = require('node:fs')
const scripts = ['planner.js', 'sample.js', 'ui.js']

function bundle(template, read) {
  const html = template.replaceAll('\r\n', '\n')
  const tags = scripts.map(file => '<script src="' + file + '"></script>').join('\n')
  // Only accept the repository's exact footer. Never derive file paths from HTML.
  const start = html.toLowerCase().indexOf('<script')
  if (start < 0 || html.slice(start).trimEnd() !== tags + '\n</html>') {
    throw new Error('Unexpected script footer in index.html')
  }
  const inline = scripts.map(file => '<script>\n' + read(file) + '\n</script>').join('\n')
  return html.slice(0, start) + inline + html.slice(start + tags.length)
}

if (require.main === module) {
  const read = file => fs.readFileSync(file, 'utf8')
  const page = bundle(read('index.html'), read)
  fs.mkdirSync('dist', {recursive: true})
  fs.writeFileSync('dist/DayPilot.html', page)
}

module.exports = bundle
