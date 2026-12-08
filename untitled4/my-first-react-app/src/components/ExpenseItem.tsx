import {memo} from 'react'
import {Link} from 'react-router-dom'
import type {Expense} from '../context/ExpensesContext'
import {categories} from '../schemas/expenseSchema'

interface Props {
    expense: Expense
    onDelete: (id: number) => void
}

const ExpenseItem = memo(function ExpenseItem({expense, onDelete}: Props) {
    return (
        <li className="item">
            <Link to={`/expenses/${expense.id}`}>{expense.title}</Link>
            <span>{categories[expense.category]}</span>
            <span>{expense.date}</span>
            <b>{expense.amount} ₽</b>
            <button onClick={() => onDelete(expense.id)}>Удалить</button>
        </li>
    )
})

export default ExpenseItem
