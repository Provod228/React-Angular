import {Route, Routes} from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import ExpensesPage from './pages/ExpensesPage'
import ExpenseDetailPage from './pages/ExpenseDetailPage'
import SettingsPage from './pages/SettingsPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
    return (
        <Routes>
            <Route element={<Layout/>}>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/expenses" element={<ExpensesPage/>}/>
                <Route path="/expenses/:id" element={<ExpenseDetailPage/>}/>
                <Route path="/settings" element={<SettingsPage/>}/>
            </Route>
            <Route path="*" element={<NotFoundPage/>}/>
        </Routes>
    )
}

export default App
