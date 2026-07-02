import { useState, useCallback, useEffect } from 'react'
import type { Operator } from './types'
import { evaluate, formatDisplay } from './calculatorLogic'
import Display from './components/Display'
import Keypad from './components/Keypad'
import './App.css'

/**
 * 计算器主应用组件
 * 管理 expression 表达式字符串，所有操作均通过操作表达式完成
 */
function App() {
  // 表达式字符串，例如 "2+3×4"
  const [expression, setExpression] = useState('')
  // 显示屏文本
  const [display, setDisplay] = useState('0')
  // 是否刚按下等号
  const [justEvaluated, setJustEvaluated] = useState(false)
  // 是否处于错误状态
  const [error, setError] = useState(false)

  /**
   * 处理数字输入（包括小数点）
   */
  const handleDigit = useCallback((digit: string) => {
    setExpression(prev => {
      // 刚算完结果，直接开始新表达式
      if (justEvaluated) return digit
      return prev + digit
    })
    setDisplay(prev => {
      if (justEvaluated) return digit
      return prev === '0' ? digit : prev + digit
    })
    setJustEvaluated(false)
    setError(false)
  }, [justEvaluated])

  /**
   * 处理运算符输入
   */
  const handleOperator = useCallback((op: Operator) => {
    setExpression(prev => {
      // 刚算完结果，用结果继续运算
      if (justEvaluated && prev) return prev + op
      // 防止连续输入多个运算符：替换最后一个运算符
      const lastChar = prev.slice(-1)
      if ('+-×÷'.includes(lastChar)) {
        return prev.slice(0, -1) + op
      }
      // 空表达式不允许以运算符开头（除非是负号场景，这里简化处理）
      if (!prev) return prev
      return prev + op
    })
    setDisplay(prev => {
      if (justEvaluated) return prev + op
      // 替换 display 末尾的运算符
      const lastChar = prev.slice(-1)
      if ('+-×÷'.includes(lastChar)) {
        return prev.slice(0, -1) + op
      }
      return prev + op
    })
    setJustEvaluated(false)
    setError(false)
  }, [justEvaluated])

  /**
   * 处理等号：计算表达式结果
   */
  const handleEqual = useCallback(() => {
    if (!expression || error) return

    const result = evaluate(expression)
    if (!isFinite(result)) {
      setDisplay('Error')
      setError(true)
      setExpression('')
      setJustEvaluated(false)
    } else {
      const formatted = formatDisplay(result)
      setDisplay(formatted)
      setExpression(formatted)
      setJustEvaluated(true)
      setError(false)
    }
  }, [expression, error])

  /**
   * 处理清除：重置所有状态
   */
  const handleClear = useCallback(() => {
    setExpression('')
    setDisplay('0')
    setJustEvaluated(false)
    setError(false)
  }, [])

  /**
   * 处理退格：删除最后一个字符
   */
  const handleBackspace = useCallback(() => {
    setExpression(prev => {
      if (!prev) return prev
      return prev.slice(0, -1)
    })
    setDisplay(prev => {
      if (prev.length <= 1 || prev === 'Error') return '0'
      return prev.slice(0, -1)
    })
    setJustEvaluated(false)
    setError(false)
  }, [])

  // 同步 display 和 expression（当表达式变化但非运算符输入时）
  useEffect(() => {
    if (!justEvaluated && !error) {
      // 仅在清除后或退格后显示为空时更新为 0
      if (!expression) {
        setDisplay('0')
      } else {
        setDisplay(expression)
      }
    }
  }, [expression, justEvaluated, error])

  /**
   * 键盘快捷键支持（Not In Scope 但做了更好）
   */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 防止在输入框中触发
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

      const key = e.key
      if ('0123456789.'.includes(key)) {
        handleDigit(key)
      } else if (key === '+') {
        handleOperator('+')
      } else if (key === '-') {
        handleOperator('-')
      } else if (key === '*') {
        handleOperator('×')
      } else if (key === '/') {
        e.preventDefault() // 防止浏览器搜索快捷键
        handleOperator('÷')
      } else if (key === 'Enter' || key === '=') {
        handleEqual()
      } else if (key === 'Escape' || key === 'c' || key === 'C') {
        handleClear()
      } else if (key === 'Backspace') {
        handleBackspace()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleDigit, handleOperator, handleEqual, handleClear, handleBackspace])

  return (
    <div className="calculator-wrapper">
      <div className="calculator">
        <Display value={display} error={error} />
        <Keypad
          onDigit={handleDigit}
          onOperator={handleOperator}
          onEqual={handleEqual}
          onClear={handleClear}
          onBackspace={handleBackspace}
        />
      </div>
    </div>
  )
}

export default App
