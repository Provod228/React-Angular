import {useExpenses} from '../context/ExpensesContext'
import {useTheme} from '../context/ThemeContext'

export default function SettingsPage() {
    const {theme, toggleTheme} = useTheme()
    const {budget, setBudget, resetAll} = useExpenses()

    function handleReset() {
        if (confirm('Точно удалить все данные?')) {
            resetAll()
        }
    }

    return (
        <div>
            <h1>Настройки</h1>
            <p>
                Бюджет на месяц:{' '}
                <input type="number" value={budget} onChange={(e) => setBudget(Number(e.target.value))}/>
            </p>
            <p>
                <button onClick={toggleTheme}>
                    {theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
                </button>
            </p>
            <p>
                <button onClick={handleReset}>Сбросить всё</button>
            </p>
        </div>
    )
}
