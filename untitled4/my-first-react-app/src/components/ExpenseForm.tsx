import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import {categories, expenseSchema, type ExpenseFormValues} from '../schemas/expenseSchema'

interface Props {
    defaultValues?: ExpenseFormValues
    buttonText: string
    onSubmit: (values: ExpenseFormValues) => void
}

const emptyValues: ExpenseFormValues = {
    title: '',
    amount: 0,
    category: 'food',
    date: new Date().toISOString().slice(0, 10),
}

export default function ExpenseForm({defaultValues = emptyValues, buttonText, onSubmit}: Props) {
    const {register, handleSubmit, reset, formState: {errors}} = useForm<ExpenseFormValues>({
        resolver: zodResolver(expenseSchema),
        defaultValues: defaultValues,
    })

    function submit(values: ExpenseFormValues) {
        onSubmit(values)
        reset()
    }

    return (
        <form className="form" onSubmit={handleSubmit(submit)}>
            <input placeholder="Название" {...register('title')}/>
            {errors.title && <p className="error">{errors.title.message}</p>}

            <input type="number" placeholder="Сумма" {...register('amount', {valueAsNumber: true})}/>
            {errors.amount && <p className="error">{errors.amount.message}</p>}

            <select {...register('category')}>
                {Object.entries(categories).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                ))}
            </select>

            <input type="date" {...register('date')}/>
            {errors.date && <p className="error">{errors.date.message}</p>}

            <button type="submit">{buttonText}</button>
        </form>
    )
}
