import {useMemo} from 'react'
import {Link} from 'react-router-dom'
import {useQuery} from '@tanstack/react-query'
import {getUsdRate} from '../api/rates'
import {useExpenses} from '../context/ExpensesContext'

export default function HomePage() {
    const {expenses, budget} = useExpenses()

    const {data: rate, isLoading, isError} = useQuery({
        queryKey: ['usdRate'],
        queryFn: getUsdRate,
    })

    // считаем только расходы за текущий месяц
    const spent = useMemo(() => {
        const month = new Date().toISOString().slice(0, 7)
        let sum = 0
        for (const e of expenses) {
            if (e.date.startsWith(month)) {
                sum += e.amount
            }
        }
        return sum
    }, [expenses])

    const left = budget - spent

    return (
        <div>
            <h1>Трекер расходов</h1>
            <p>Бюджет на месяц: {budget} ₽</p>
            <p>Потрачено за месяц: {spent} ₽</p>
            <p className={left < 0 ? 'error' : ''}>
                {left < 0 ? `Бюджет превышен на ${-left} ₽` : `Осталось: ${left} ₽`}
            </p>

            {isLoading && <p>Загрузка курса...</p>}
            {isError && <p className="error">Не удалось загрузить курс</p>}
            {rate && <p>Курс доллара: {rate.toFixed(2)} ₽ (осталось примерно {(left / rate).toFixed(0)} $)</p>}

            <p><Link to="/expenses">Перейти к расходам</Link></p>
        </div>
    )
}
