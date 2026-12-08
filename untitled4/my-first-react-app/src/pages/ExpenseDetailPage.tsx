import {Link, useNavigate, useParams} from 'react-router-dom'
import ExpenseForm from '../components/ExpenseForm'
import {useExpenses} from '../context/ExpensesContext'
import type {ExpenseFormValues} from '../schemas/expenseSchema'

export default function ExpenseDetailPage() {
    const {id} = useParams<{ id: string }>()
    const navigate = useNavigate()
    const {expenses, updateExpense, deleteExpense} = useExpenses()

    const expense = expenses.find((e) => e.id === Number(id))

    if (!expense) {
        return (
            <div>
                <p>Расход не найден</p>
                <Link to="/expenses">К списку</Link>
            </div>
        )
    }

    const expenseId = expense.id

    function handleSave(values: ExpenseFormValues) {
        updateExpense(expenseId, values)
        navigate('/expenses')
    }

    function handleDelete() {
        deleteExpense(expenseId)
        navigate('/expenses')
    }

    return (
        <div>
            <button onClick={() => navigate(-1)}>Назад</button>
            <h1>{expense.title}</h1>
            <ExpenseForm defaultValues={expense} buttonText="Сохранить" onSubmit={handleSave}/>
            <button onClick={handleDelete}>Удалить</button>
        </div>
    )
}
