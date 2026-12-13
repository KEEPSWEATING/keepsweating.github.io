import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children }) => {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#211914" />
        <link rel="icon" type="image/png" href="/static/keep-sweating-logo.png?v=20261213-10" />
        <meta name="description" content="Training logs, personal routines, AI coaching, and live gym insights. KEEP SWEATING is the fitness app built around your gym." data-i18n-content="meta.description" />
        <title data-i18n="meta.title">KEEP SWEATING — Train smarter. Move better.</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="/static/style.css?v=20261213-11" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
})
