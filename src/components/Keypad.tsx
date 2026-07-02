import React from 'react'
import type { Operator } from '../types'

interface KeypadProps {
  /** 按下数字/小数点时的回调 */
  onDigit: (digit: string) => void
  /** 按下运算符时的回调 */
  onOperator: (op: Operator) => void
  /** 按下等号时的回调 */
  onEqual: () => void
  /** 按下清除键时的回调 */
  onClear: () => void
  /** 按下退格键时的回调 */
  onBackspace: () => void
}

/** 按钮配置项 */
interface ButtonConfig {
  label: string
  type: 'digit' | 'operator' | 'control' | 'equal'
  action: () => void
  /** 占据的列数，默认 1 */
  span?: number
}

/**
 * 根据按钮类型返回对应的 CSS 类名
 */
function getButtonClass(type: ButtonConfig['type']): string {
  const base = 'calc-btn'
  switch (type) {
    case 'digit':   return `${base} digit-btn`
    case 'operator': return `${base} operator-btn`
    case 'control': return `${base} control-btn`
    case 'equal':   return `${base} equal-btn`
  }
}

/**
 * 计算器按钮键盘组件
 * 5 行网格布局，参考 iOS 计算器风格：
 *   [C]     [⌫]    [÷]
 *   [7]     [8]    [9]     [×]
 *   [4]     [5]    [6]     [−]
 *   [1]     [2]    [3]     [+]
 *   [0 ×2]  [.]    [=]
 */
const Keypad: React.FC<KeypadProps> = ({
  onDigit, onOperator, onEqual, onClear, onBackspace,
}) => {
  // 按行组织按钮，支持 span 跨列
  const rows: ButtonConfig[][] = [
    [
      { label: 'C',  type: 'control',  action: onClear },
      { label: '⌫', type: 'control',  action: onBackspace },
      { label: '÷', type: 'operator', action: () => onOperator('÷'), span: 2 },
    ],
    [
      { label: '7', type: 'digit', action: () => onDigit('7') },
      { label: '8', type: 'digit', action: () => onDigit('8') },
      { label: '9', type: 'digit', action: () => onDigit('9') },
      { label: '×', type: 'operator', action: () => onOperator('×') },
    ],
    [
      { label: '4', type: 'digit', action: () => onDigit('4') },
      { label: '5', type: 'digit', action: () => onDigit('5') },
      { label: '6', type: 'digit', action: () => onDigit('6') },
      { label: '−', type: 'operator', action: () => onOperator('-') },
    ],
    [
      { label: '1', type: 'digit', action: () => onDigit('1') },
      { label: '2', type: 'digit', action: () => onDigit('2') },
      { label: '3', type: 'digit', action: () => onDigit('3') },
      { label: '+', type: 'operator', action: () => onOperator('+') },
    ],
    [
      { label: '0', type: 'digit', action: () => onDigit('0'), span: 2 },
      { label: '.', type: 'digit', action: () => onDigit('.') },
      { label: '=', type: 'equal', action: onEqual },
    ],
  ]

  return (
    <div className="keypad">
      {rows.map((row, rowIdx) =>
        row.map((btn, colIdx) => (
          <button
            key={`${rowIdx}-${colIdx}`}
            className={getButtonClass(btn.type)}
            style={btn.span ? { gridColumn: `span ${btn.span}` } : undefined}
            onClick={btn.action}
          >
            {btn.label}
          </button>
        ))
      )}
    </div>
  )
}

export default Keypad
