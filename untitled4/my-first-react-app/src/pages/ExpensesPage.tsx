import {useCallback} from 'react'
import {useSearchParams} from 'react-router-dom'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseItem from '../components/ExpenseItem'
import {useExpenses} from '../context/ExpensesContext'
import {categories} from '../schemas/expenseSchema'

export default function ExpensesPage() {
    const {expenses, addExpense, deleteExpense} = useExpenses()
    const [searchParams, setSearchParams] = useSearchParams()

    const category = searchParams.get('category') || 'all'
    const filtered = category === 'all' ? expenses : expenses.filter((e) => e.category === category)

    const handleDelete = useCallback((id: number) => {
        deleteExpense(id)
    }, [deleteExpense])

    function changeCategory(value: string) {
        if (value === 'all') {
            setSearchParams({})
        } else {
            setSearchParams({category: value})
        }
    }

    return (
        <div>
            <h1>Расходы</h1>
            <ExpenseForm buttonText="Добавить" onSubmit={addExpense}/>

            <p>
                Категория:{' '}
                <select value={category} onChange={(e) => changeCategory(e.target.value)}>
                    <option value="all">Все</option>
                    {Object.entries(categories).map(([key, label]) => (
                        <option key={key} value={key}>{label}</option>
                    ))}
                </select>
            </p>

            {filtered.length === 0 && <p>Расходов пока нет</p>}
            <ul className="list">
                {filtered.map((e) => (
                    <ExpenseItem key={e.id} expense={e} onDelete={handleDelete}/>
                ))}
            </ul>
        </div>
    )
}
