import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children }) => {
  return (
    <html lang="ko">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#101210" />
        <meta name="description" content="운동 기록부터 루틴, AI 피드백, GYM 혼잡도까지. 내 GYM에 딱 맞는 무료 피트니스 앱 KEEP SWEATING." />
        <title>KEEP SWEATING — 운동에만 집중하세요</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="/static/style.css" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
})
