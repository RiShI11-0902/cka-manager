import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import './App.css'
import Login from '@/pages/Login'
import Dashboard from '@/pages/Dashboard'
import StudentRegistration from '@/pages/StudentRegistration'
import Inventory from '@/pages/Inventory'
import FinancialYear from '@/pages/FinancialYear'
import { Bill } from '@/pages/Bill'

function App() {

    return (
        <>
            <Router>
                <Routes>
                    <Route path='/' element={<Login />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/registration" element={<StudentRegistration />} />
                    <Route path="/inventory" element={<Inventory />} />
                    <Route path="/financial-year" element={<FinancialYear />} />
                    <Route path="/bill" element={<Bill />} />
                </Routes>
            </Router>
        </>
    )
}

export default App
