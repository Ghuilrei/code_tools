import type { ReactNode } from 'react'
import TimestampTool from './timestamp/TimestampTool'
import EncodingTool from './encoding/EncodingTool'

export interface Tool {
  id: string
  name: string
  description: string
  icon?: ReactNode
  category: 'time' | 'encode' | 'crypto' | 'jwt' | 'json' | 'other'
  component: React.ComponentType
}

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

// 所有工具定义（静态注册）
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
]

// 获取所有工具
export function getTools(): Tool[] {
  return tools
}