/**
 * 将表达式字符串拆分为 token 数组
 * 例如 "2+3×4" → [2, "+", 3, "×", 4]
 */
function tokenize(expr: string): (number | string)[] {
  const tokens: (number | string)[] = []
  let num = ''

  for (const ch of expr) {
    // 收集数字和小数点字符
    if ('0123456789.'.includes(ch)) {
      num += ch
    } else if ('+-×÷'.includes(ch)) {
      // 遇到运算符时，先将已收集的数字推入 token 列表
      if (num) {
        tokens.push(parseFloat(num))
        num = ''
      }
      tokens.push(ch)
    }
  }
  // 表达式末尾可能还剩一个数字
  if (num) tokens.push(parseFloat(num))

  return tokens
}

/**
 * 计算表达式的值
 * 支持 + - × ÷，遵循先乘除后加减的运算优先级
 * @param expression 表达式字符串，如 "2+3×4"
 * @returns 计算结果，除以零时返回 Infinity
 */
export function evaluate(expression: string): number {
  if (!expression) return 0

  const tokens = tokenize(expression)
  if (tokens.length === 0) return 0

  // 第一轮：处理所有乘除运算
  // 从头遍历 token 数组，遇到 × 或 ÷ 时优先计算
  const afterMulDiv: (number | string)[] = [tokens[0]]

  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i] as string
    const next = tokens[i + 1] as number

    if (op === '×') {
      // 乘法：取出前一个数，与当前数相乘后放回
      const prev = afterMulDiv.pop() as number
      afterMulDiv.push(prev * next)
    } else if (op === '÷') {
      // 除法：若除数为 0 则返回 Infinity 表示错误
      if (next === 0) return Infinity
      const prev = afterMulDiv.pop() as number
      afterMulDiv.push(prev / next)
    } else {
      // 加减法留到第二轮处理
      afterMulDiv.push(op, next)
    }
  }

  // 第二轮：处理剩余的加减运算（从左到右）
  let result = afterMulDiv[0] as number
  for (let i = 1; i < afterMulDiv.length; i += 2) {
    const op = afterMulDiv[i] as string
    const next = afterMulDiv[i + 1] as number
    if (op === '+') result += next
    else if (op === '-') result -= next
  }

  return result
}

/**
 * 格式化显示值，处理小数位和错误情况
 * @param value 计算结果
 * @returns 格式化后的字符串，无效值返回 'Error'
 */
export function formatDisplay(value: number): string {
  if (!isFinite(value)) return 'Error'
  // 避免浮点数精度问题导致的过长小数
  // 例如 0.1 + 0.2 = 0.30000000000000004
  const rounded = parseFloat(value.toPrecision(12))
  return String(rounded)
}

/**
 * 获取当前显示表达式文本
 * @param expression 原始表达式
 * @returns 用于展示的文本，空表达式返回 '0'
 */
export function getDisplayText(expression: string): string {
  return expression || '0'
}
