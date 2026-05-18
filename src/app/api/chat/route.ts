import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  const { messages } = await req.json()
  const apiKey = req.headers.get('x-api-key') || process.env.API_KEY
  const model = req.headers.get('x-model') || process.env.MODEL || 'gpt-4o-mini'
  const apiBase = req.headers.get('x-api-base') || process.env.API_BASE || 'https://api.openai.com/v1'

  if (!apiKey) {
    return Response.json({ error: '请在设置中填写 API Key' }, { status: 401 })
  }

  try {
    const res = await fetch(`${apiBase.replace(/\/+$/, '')}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        stream: true,
      }),
    })

    if (!res.ok) {
      const err = await res.text()
      return Response.json({ error: `API 错误: ${res.status} - ${err}` }, { status: res.status })
    }

    const encoder = new TextEncoder()
    const stream = new ReadableStream({
      async start(controller) {
        const reader = res.body!.getReader()
        try {
          while (true) {
            const { done, value } = await reader.read()
            if (done) break
            controller.enqueue(value)
          }
        } finally {
          reader.releaseLock()
          controller.close()
        }
      },
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })
  } catch (err: any) {
    return Response.json({ error: `请求失败: ${err.message}` }, { status: 500 })
  }
}
