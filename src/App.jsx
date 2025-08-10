import { useState } from 'react'
import styles from './App.module.css'

function App() {
  const [operand1, setOperand1] = useState('')
  const [operator, setOperator] = useState('')
  const [operand2, setOperand2] = useState('')
  const [result, setResult] = useState(false)

  const NUMS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']

	function clickButtonNumber(num) {
		setResult(false)
		if (!operator) {
			setOperand1(operand1 + num)
		} else {
			setOperand2(operand2 + num)
		}
	}

	function resetValue() {
		setResult(false)
		setOperand1('')
		setOperand2('')
		setOperator('')
	}

	function additionNumber() {
		setResult(false)
		setOperator('+')
	}

	function substractionNumber() {
		setResult(false)
		setOperator('-')
	}

	function resultAction() {
		if (operator && operand2 !== '') {
			if (operator === '+') {
				setOperand1(String(Number(operand1) + Number(operand2)))
				setOperand2('')
				setOperator('')
				setResult(true)
			} else if (operator === '-') {
				setOperand1(String(Number(operand1) - Number(operand2)))
				setOperand2('')
				setOperator('')
				setResult(true)
			}
		}
	}

  return (
    <>
		<div className={styles.app}>
			<div className={styles['input-container']}>
				<input className={result ? styles['input-result'] : styles.input} type="text" readOnly value={operand1 + operator + operand2} />
			</div>
			<div className={styles['container-button-number']}>
				{NUMS.map((num, index) =>
					<button onClick={() => clickButtonNumber(num)} key={index} className={styles['button-number']}>{num}</button>
				)}
			</div>
			<div className={styles['container-button-action']}>
				<button onClick={resetValue} className={styles['button-action']}>c</button>
				<button onClick={additionNumber} className={styles['button-action']}>+</button>
				<button onClick={substractionNumber} className={styles['button-action']}>-</button>
				<button onClick={resultAction} className={styles['button-action']}>=</button>
			</div>
		</div>
    </>
  )
}

export default App
