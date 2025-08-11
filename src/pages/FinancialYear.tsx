import { Button } from '@/components/ui/button'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const FinancialYear = () => {
    const navigate = useNavigate()

    return (
        <>FinancialYear
            <Button onClick={() => navigate("/dashboard")}>Go Back</Button>

        </>
    )
}

export default FinancialYear