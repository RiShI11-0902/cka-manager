import { Button } from '@/components/ui/button'
import React from 'react'
import { useNavigate } from 'react-router-dom'

export const Bill = () => {
    const navigate = useNavigate()
  return (
    <>
    <p>Bill</p>
    <Button onClick={()=>navigate("/dashboard")}>Go Back</Button>
    </>
  )
}
