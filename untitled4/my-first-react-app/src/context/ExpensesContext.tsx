import {createContext, useContext, type ReactNode} from 'react'
import {useLocalStorage} from '../hooks/useLocalStorage'
import type {ExpenseFormValues} from '../schemas/expenseSchema'

export interface Expense extends ExpenseFormValues {
    id: number
}

interface ExpensesContextValue {
    expenses: Expense[]
    budget: number
    setBudget: (value: number) => void
    addExpense: (values: ExpenseFormValues) => void
    updateExpense: (id: number, values: ExpenseFormValues) => void
    deleteExpense: (id: number) => void
    resetAll: () => void
}

const ExpensesContext = createContext<ExpensesContextValue | null>(null)

export function ExpensesProvider({children}: { children: ReactNode }) {
    const [expenses, setExpenses] = useLocalStorage<Expense[]>('expenses', [])
    const [budget, setBudget] = useLocalStorage<number>('budget', 30000)

    function addExpense(values: ExpenseFormValues) {
        setExpenses([...expenses, {...values, id: Date.now()}])
    }

    function updateExpense(id: number, values: ExpenseFormValues) {
        setExpenses(expenses.map((e) => (e.id === id ? {...values, id} : e)))
    }

    function deleteExpense(id: number) {
        setExpenses(expenses.filter((e) => e.id !== id))
    }

    function resetAll() {
        setExpenses([])
        setBudget(30000)
    }

    return (
        <ExpensesContext.Provider
            value={{expenses, budget, setBudget, addExpense, updateExpense, deleteExpense, resetAll}}>
            {children}
        </ExpensesContext.Provider>
    )
}

export function useExpenses() {
    const ctx = useContext(ExpensesContext)
    if (!ctx) throw new Error('нет ExpensesProvider')
    return ctx
}
