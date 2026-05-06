import { useState, useEffect } from 'react'
import { Clock } from 'lucide-react'

const TimestampTool = () => {
  const [currentTimestamp, setCurrentTimestamp] = useState(Math.floor(Date.now() / 1000))
  const [inputValue, setInputValue] = useState('')
  const [result, setResult] = useState('')
  const [mode, setMode] = useState<'timestampToDate' | 'dateToTimestamp'>('timestampToDate')

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTimestamp(Math.floor(Date.now() / 1000))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const handleConvert = () => {
    try {
      if (mode === 'timestampToDate') {
        const ts = parseInt(inputValue)
        if (isNaN(ts)) {
          setResult('请输入有效的时间戳')
          return
        }
        const date = new Date(ts > 9999999999 ? ts : ts * 1000)
        setResult(date.toLocaleString('zh-CN'))
      } else {
        const date = new Date(inputValue)
        if (isNaN(date.getTime())) {
          setResult('请输入有效的日期格式')
          return
        }
        setResult(String(Math.floor(date.getTime() / 1000)))
      }
    } catch {
      setResult('转换失败，请检查输入')
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-lg font-medium">
        <Clock className="w-5 h-5" />
        <span>当前时间戳: {currentTimestamp}</span>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => { setMode('timestampToDate'); setResult('') }}
          className={`px-4 py-2 rounded-md ${mode === 'timestampToDate' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
        >
          时间戳 → 日期
        </button>
        <button
          onClick={() => { setMode('dateToTimestamp'); setResult('') }}
          className={`px-4 py-2 rounded-md ${mode === 'dateToTimestamp' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
        >
          日期 → 时间戳
        </button>
      </div>

      <div className="space-y-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={mode === 'timestampToDate' ? '输入时间戳' : '输入日期 (如: 2024-01-01 12:00:00)'}
          className="w-full px-3 py-2 border rounded-md bg-background"
        />
        <button
          onClick={handleConvert}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90"
        >
          转换
        </button>
      </div>

      {result && (
        <div className="p-4 bg-muted rounded-md">
          <p className="text-sm text-muted-foreground">结果:</p>
          <p className="text-lg font-mono">{result}</p>
        </div>
      )}
    </div>
  )
}

export default TimestampTool