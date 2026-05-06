import { useState, useMemo } from 'react'
import { getTools, categoryLabels, categoryIcons, type Tool } from './tools'
import './tools' // 触发工具注册

function App() {
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null)

  // 使用 useMemo 确保工具只在注册后获取一次
  const tools = useMemo(() => getTools(), [])

  // 按分类分组工具
  const groupedTools = tools.reduce((acc, tool) => {
    if (!acc[tool.category]) {
      acc[tool.category] = []
    }
    acc[tool.category].push(tool)
    return acc
  }, {} as Record<string, Tool[]>)

  return (
    <div className="min-h-screen bg-background">
      {/* 头部 */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold">Code Tools</h1>
          <p className="text-muted-foreground">开发者常用工具集</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {selectedTool ? (
          <div>
            <button
              onClick={() => setSelectedTool(null)}
              className="mb-4 text-sm text-muted-foreground hover:text-foreground"
            >
              ← 返回工具列表
            </button>
            <div className="bg-card rounded-lg border p-6">
              <h2 className="text-xl font-semibold mb-4">{selectedTool.name}</h2>
              <selectedTool.component />
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(groupedTools).map(([category, categoryTools]) => (
              <div key={category}>
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <span>{categoryIcons[category as Tool['category']]}</span>
                  {categoryLabels[category as Tool['category']]}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categoryTools.map((tool) => (
                    <button
                      key={tool.id}
                      onClick={() => setSelectedTool(tool)}
                      className="text-left p-4 rounded-lg border bg-card hover:bg-accent transition-colors"
                    >
                      <h3 className="font-medium">{tool.name}</h3>
                      <p className="text-sm text-muted-foreground">{tool.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default App