import {z} from 'zod'

export const expenseSchema = z.object({
    title: z.string().min(2, 'Минимум 2 символа'),
    amount: z.number('Введите число').positive('Сумма должна быть больше 0'),
    category: z.enum(['food', 'transport', 'fun', 'other']),
    date: z.string().min(1, 'Выберите дату'),
})

export type ExpenseFormValues = z.infer<typeof expenseSchema>

export const categories = {
    food: 'Еда',
    transport: 'Транспорт',
    fun: 'Развлечения',
    other: 'Другое',
}
