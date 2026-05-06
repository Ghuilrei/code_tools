# Code Tools

开发者常用工具集 - 一个可扩展的在线工具集合。

## 技术栈

| 类别 | 技术 |
|------|------|
| 前端框架 | React 18 + TypeScript |
| 构建工具 | Vite 5 |
| 样式 | Tailwind CSS 4.x |
| 图标 | Lucide React |

## 项目结构

```
code_tools/
├── apps/web/                    # Web 应用
│   ├── src/
│   │   ├── tools/               # 工具模块
│   │   │   ├── index.ts      # 工具注册中心
│   │   │   ├── timestamp/  # 时间戳工具
│   │   │   │   └── TimestampTool.tsx
│   │   │   └── encoding/   # 编码解码工具
│   │   │       └── EncodingTool.tsx
│   │   ├── lib/
│   │   │   └── utils.ts   # 工具函数 (cn)
│   │   ├── App.tsx        # 主应用
│   │   ├── index.css     # 全局样式
│   │   └── main.tsx      # 入口文件
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
├── README.md
└── history_cmd.txt         # 命令记录
```

## 已集成的工具

| 分类 | 工具 | 说明 |
|------|------|------|
| 时间工具 | 时间戳转换 | Unix 时间戳与日期格式相互转换 |
| 编码解码 | 编码解码 | Base64、URL、HTML、Unicode 编码解码 |

## 扩展新工具

### 1. 创建工具组件

在 `apps/web/src/tools/` 下新建目录，例如 `jwt/`，创建 `JwtTool.tsx`:

```tsx
import { useState } from 'react'

const JwtTool = () => {
  const [input, setInput] = useState('')

  return (
    <div className="space-y-4">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="输入 JWT..."
        className="w-full h-32 px-3 py-2 border rounded-md bg-background"
      />
    </div>
  )
}

export default JwtTool
```

### 2. 注册工具

在 `apps/web/src/tools/index.ts` 中添加导入:

```tsx
import type { ReactNode } from 'react'
import TimestampTool from './timestamp/TimestampTool'
import EncodingTool from './encoding/EncodingTool'
import JwtTool from './jwt/JwtTool'  // 新增

export interface Tool {
  id: string
  name: string
  description: string
  icon?: ReactNode
  category: 'time' | 'encode' | 'crypto' | 'jwt' | 'json' | 'other'
  component: React.ComponentType
}

export const tools: Tool[] = [
  {
    id: 'timestamp',
    name: '时间戳转换',
    description: 'Unix 时间戳与日期格式相互转换',
    category: 'time',
    component: TimestampTool,
  },
  {
    id: 'encoding',
    name: '编码解码',
    description: 'Base64、URL、HTML、Unicode 编码解码',
    category: 'encode',
    component: EncodingTool,
  },
  // 新增工具
  {
    id: 'jwt',
    name: 'JWT 解析',
    description: '解析 JWT Token',
    category: 'jwt',
    component: JwtTool,
  },
]

// 分类映射
export const categoryLabels: Record<Tool['category'], string> = {
  time: '时间工具',
  encode: '编码解码',
  crypto: '加密解密',
  jwt: 'JWT',
  json: 'JSON',
  other: '其他',
}

export const categoryIcons: Record<Tool['category'], string> = {
  time: '🕐',
  encode: '🔤',
  crypto: '🔐',
  jwt: '🔑',
  json: '📋',
  other: '🔧',
}

export function getTools(): Tool[] {
  return tools
}
```

### 3. 分类说明

支持以下分类:
- `time`: 时间工具
- `encode`: 编码解码
- `crypto`: 加密解密
- `jwt`: JWT
- `json`: JSON
- `other`: 其他

## 运行命令

```bash
# 进入项目目录
cd apps/web

# 安装依赖
npm install

# 开发模式
npm run dev

# 生产构建
npm run build
```

## 部署

构建后可部署到 Vercel、Netlify 或任何静态托管服务:

```bash
npm run build
# 产物在 dist/ 目录
```