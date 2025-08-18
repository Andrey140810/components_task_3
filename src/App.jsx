import { useState } from 'react'
import styles from './App.module.css'

function App() {
  const [operand1, setOperand1] = useState('')
  const [operator, setOperator] = useState('')
  const [operand2, setOperand2] = useState('')
  const [result, setResult] = useState(false)

  const buttons = [
	{type: 'number', value: '1'},
	{type: 'number', value: '2'},
	{type: 'number', value: '3'},
	{type: 'number', value: '4'},
	{type: 'number', value: '5'},
	{type: 'number', value: '6'},
	{type: 'number', value: '7'},
	{type: 'number', value: '8'},
	{type: 'number', value: '9'},
	{type: 'number', value: '0'},
	{type: 'operation', value: '+'},
	{type: 'operation', value: '-'},
	{type: 'operation', value: '*'},
	{type: 'operation', value: '/'},
	{type: 'clear', value: 'C'},
	{type: 'equals', value: '='},
  ]

  const numberButtons = buttons.filter(button => button.type === 'number')
  const actionButtons = buttons.filter(button => ['operation', 'clear', 'equals'].includes(button.type))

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

	function multiplyNumber() {
		setResult(false)
		setOperator('*')
	}

	function divideNumber() {
		setResult(false)
		setOperator('/')
	}

	function resultAdd() {
		setOperand1(String(Number(operand1) + Number(operand2)))
		setOperand2('')
		setOperator('')
		setResult(true)
	}

	function resultSub() {
		setOperand1(String(Number(operand1) - Number(operand2)))
		setOperand2('')
		setOperator('')
		setResult(true)
	}

	function resultMply() {
		setOperand1(String(Number(operand1) * Number(operand2)))
		setOperand2('')
		setOperator('')
		setResult(true)
	}

	function resultDiv() {
		setOperand1(String(Number(operand1) / Number(operand2)))
		setOperand2('')
		setOperator('')
		setResult(true)
	}

	function resultAction() {
		if (operator && operand2 !== '') {
			switch(operator) {
				case '+':
					resultAdd();
					break;
				case '-':
					resultSub();
					break;
				case '*':
					resultMply();
					break;
				case '/':
					resultDiv()
					break;
			}
		}
	}

	function handleAction(value) {
		switch (value) {
			case 'C':
				resetValue();
				break;
			case '+':
				additionNumber();
				break;
			case '-':
				substractionNumber();
				break;
			case '=':
				resultAction();
				break;
			case '*':
				multiplyNumber();
				break;
			case '/':
				divideNumber();
				break;
		}
	}

  return (
    <>
		<div className={styles.app}>
			<div className={styles['input-container']}>
				<input className={result ? styles['input-result'] : styles.input} type="text" readOnly value={operand1 + operator + operand2} />
			</div>
			<div className={styles['container-button-number']}>
				{numberButtons.map((button, index) =>
					<button onClick={() => clickButtonNumber(button.value)} key={index} className={styles['button-number']}>{button.value}</button>
				)}
			</div>
			<div className={styles['container-button-action']}>
				{actionButtons.map((button, index) =>
					<button onClick={() => handleAction(button.value)} key={index} className={styles['button-action']}>{button.value}</button>
				)}
			</div>
		</div>
    </>
  )
}

export default App
