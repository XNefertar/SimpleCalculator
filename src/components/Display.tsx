import React from 'react'

interface DisplayProps {
  /** 显示屏当前值 */
  value: string
  /** 是否处于错误状态 */
  error: boolean
}

/**
 * 计算器显示屏组件
 * - 右对齐显示
 * - 错误时红色显示 "Error"
 * - 文本过长时自动缩小字号
 */
const Display: React.FC<DisplayProps> = ({ value, error }) => {
  // 根据文本长度动态调整字号
  const getFontSize = (text: string): string => {
    if (text.length <= 8) return '3rem'
    if (text.length <= 12) return '2.2rem'
    if (text.length <= 16) return '1.6rem'
    return '1.2rem'
  }

  const displayStyle: React.CSSProperties = {
    fontSize: getFontSize(value),
    color: error ? '#ef4444' : '#ffffff',
    textAlign: 'right',
    padding: '20px 24px',
    fontFamily: "'SF Mono', 'Fira Code', 'Fira Mono', Menlo, Consolas, monospace",
    minHeight: '80px',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    wordBreak: 'break-all',
    lineHeight: 1.2,
    overflow: 'hidden',
    transition: 'font-size 0.15s ease',
  }

  return (
    <div style={displayStyle}>
      {error ? 'Error' : value}
    </div>
  )
}

export default Display
