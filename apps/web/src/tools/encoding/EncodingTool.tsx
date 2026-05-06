import { useState } from 'react'
import { ArrowLeftRight } from 'lucide-react'

type EncodeType = 'base64' | 'url' | 'html' | 'unicode'

const htmlEncodeMap: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

const htmlDecodeMap: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
}

function encodeHtml(input: string): string {
  return input.replace(/[&<>"']/g, (m) => htmlEncodeMap[m] || m)
}

function decodeHtml(input: string): string {
  return input.replace(/&(amp|lt|gt|quot|#39);/g, (m) => htmlDecodeMap[m] || m)
}

const EncodingTool: React.FC = () => {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [encodeType, setEncodeType] = useState<EncodeType>('base64')

  const handleConvert = () => {
    try {
      if (mode === 'encode') {
        switch (encodeType) {
          case 'base64':
            setOutput(btoa(unescape(encodeURIComponent(input))))
            break
          case 'url':
            setOutput(encodeURIComponent(input))
            break
          case 'html':
            setOutput(encodeHtml(input))
            break
          case 'unicode':
            setOutput(
              input
                .split('')
                .map((c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))
                .join('')
            )
            break
        }
      } else {
        switch (encodeType) {
          case 'base64':
            setOutput(decodeURIComponent(escape(atob(input))))
            break
          case 'url':
            setOutput(decodeURIComponent(input))
            break
          case 'html':
            setOutput(decodeHtml(input))
            break
          case 'unicode':
            setOutput(input.replace(/\\u([0-9a-fA-F]{4})/g, (_, g) => String.fromCharCode(parseInt(g, 16))))
            break
        }
      }
    } catch {
      setOutput('转换失败，请检查输入')
    }
  }

  const copyResult = () => {
    navigator.clipboard.writeText(output)
  }

  const isEncode = mode === 'encode'
  const isBase64 = encodeType === 'base64'
  const isUrl = encodeType === 'url'
  const isHtml = encodeType === 'html'
  const isUnicode = encodeType === 'unicode'

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setMode('encode')}
          className={`px-4 py-2 rounded-md ${isEncode ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
        >
          编码
        </button>
        <button
          onClick={() => setMode('decode')}
          className={`px-4 py-2 rounded-md ${!isEncode ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
        >
          解码
        </button>
      </div>

      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setEncodeType('base64')}
          className={`px-3 py-1 rounded-md text-sm ${isBase64 ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
        >
          BASE64
        </button>
        <button
          onClick={() => setEncodeType('url')}
          className={`px-3 py-1 rounded-md text-sm ${isUrl ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
        >
          URL
        </button>
        <button
          onClick={() => setEncodeType('html')}
          className={`px-3 py-1 rounded-md text-sm ${isHtml ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
        >
          HTML
        </button>
        <button
          onClick={() => setEncodeType('unicode')}
          className={`px-3 py-1 rounded-md text-sm ${isUnicode ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
        >
          UNICODE
        </button>
      </div>

      <div className="grid gap-4">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入内容..."
          className="w-full h-32 px-3 py-2 border rounded-md bg-background resize-none"
        />
        <div className="flex justify-center">
          <button
            onClick={handleConvert}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90 flex items-center gap-2"
          >
            <ArrowLeftRight className="w-4 h-4" />
            转换
          </button>
        </div>
        <div className="relative">
          <textarea
            value={output}
            readOnly
            placeholder="结果..."
            className="w-full h-32 px-3 py-2 border rounded-md bg-background resize-none"
          />
          {output ? (
            <button
              onClick={copyResult}
              className="absolute top-2 right-2 px-2 py-1 text-xs bg-secondary rounded-md"
            >
              复制
            </button>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default EncodingTool