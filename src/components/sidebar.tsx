import React from 'react'
import { Button } from '@/components/ui/button'

type SidebarProps = {
  setActive: (value: string) => void
  active: string
}

const Sidebar = ({ setActive, active }: SidebarProps) => {
  const options = ['products', 'stock', 'vendors', 'customers']

  return (
    <div className="w-48 border-r max-h-screen p-4 space-y-2 overflow-y-auto">
      {options.map((item) => (
        <Button
          key={item}
          variant={active === item ? 'default' : 'ghost'}
          className="w-full capitalize"
          onClick={() => setActive(item)}
        >
          {item}
        </Button>
      ))}
    </div>
  )
}

export default Sidebar
