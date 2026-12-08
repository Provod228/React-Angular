import {NavLink, Outlet} from 'react-router-dom'

export default function Layout() {
    return (
        <div>
            <nav className="nav">
                <NavLink to="/" end>Главная</NavLink>
                <NavLink to="/expenses">Расходы</NavLink>
                <NavLink to="/settings">Настройки</NavLink>
            </nav>
            <main className="main">
                <Outlet/>
            </main>
        </div>
    )
}
