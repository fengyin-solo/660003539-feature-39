// 全局可视化颜色语义定义
// 图例组件与各可视化面板共用同一份配置，保证颜色含义始终一致

export interface ComplexityLevel {
  label: string
  range: string      // 分值区间说明（图例展示用）
  max: number        // 复杂度分值上限（含）
  textClass: string  // 文本颜色（Tailwind class）
  dotClass: string   // 图例色点（Tailwind class）
}

export const COMPLEXITY_LEVELS: ComplexityLevel[] = [
  { label: '简单', range: '0–2', max: 2, textClass: 'text-green-400', dotClass: 'bg-green-400' },
  { label: '中等', range: '3–5', max: 5, textClass: 'text-yellow-400', dotClass: 'bg-yellow-400' },
  { label: '复杂', range: '6–8', max: 8, textClass: 'text-orange-400', dotClass: 'bg-orange-400' },
  { label: '非常复杂', range: '≥ 9', max: Infinity, textClass: 'text-red-400', dotClass: 'bg-red-400' },
]

export function complexityLevel(score: number): ComplexityLevel {
  return COMPLEXITY_LEVELS.find(l => score <= l.max) ?? COMPLEXITY_LEVELS[COMPLEXITY_LEVELS.length - 1]
}

export interface PlanOpStyle {
  match: string  // 匹配操作名关键字，空串表示兜底
  label: string  // 图例展示名
  color: string  // 渲染颜色（hex）
}

export const PLAN_OP_STYLES: PlanOpStyle[] = [
  { match: 'Scan', label: 'Scan 扫描', color: '#22c55e' },
  { match: 'Join', label: 'Join 连接', color: '#f97316' },
  { match: 'Sort', label: 'Sort 排序', color: '#8b5cf6' },
  { match: '', label: '其他操作', color: '#06b6d4' },
]

// 执行计划中索引标记 [idx_...] 的颜色
export const INDEX_COLOR = '#eab308'

export function planOpColor(operation: string): string {
  const style = PLAN_OP_STYLES.find(s => s.match && operation.includes(s.match))
    ?? PLAN_OP_STYLES[PLAN_OP_STYLES.length - 1]
  return style.color
}
