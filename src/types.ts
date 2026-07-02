/** 四则运算运算符类型 */
export type Operator = '+' | '-' | '×' | '÷'

/** 计算器全局状态 */
export interface CalculatorState {
  /** 显示屏当前文本 */
  display: string
  /** 完整表达式（用于计算） */
  expression: string
  /** 是否刚按了等号（用于重置输入） */
  justEvaluated: boolean
  /** 是否出错 */
  error: boolean
}
