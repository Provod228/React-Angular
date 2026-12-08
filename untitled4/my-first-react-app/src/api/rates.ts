// курс доллара с открытого апи
export async function getUsdRate(): Promise<number> {
    const res = await fetch('https://open.er-api.com/v6/latest/USD')
    if (!res.ok) {
        throw new Error('Ошибка ' + res.status)
    }
    const data = await res.json()
    return data.rates.RUB
}
