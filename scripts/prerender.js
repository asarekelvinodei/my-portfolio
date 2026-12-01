import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const server = await createServer({
  appType: 'custom',
  server: { middlewareMode: true },
})

try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const markup = renderToString(React.createElement(App))
  const htmlPath = resolve('dist/index.html')
  const html = await readFile(htmlPath, 'utf8')
  const root = /<div id="root">[\s\S]*?<\/div>/.exec(html)

  if (!root) throw new Error('Could not find the app root in dist/index.html')

  await writeFile(htmlPath, html.replace(root[0], `<div id="root">${markup}</div>`))
} finally {
  await server.close()
}
