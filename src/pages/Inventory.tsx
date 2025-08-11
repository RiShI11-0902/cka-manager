import React, { useState } from 'react'
import Sidebar from '../components/sidebar'
import VendorsTable from '../components/vendors/vendors-table'
import Navbar from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import ProductsTable from '@/components/products/products-table'
// import ProductsTable from '@/components/inventory/ProductsTable'
// import SalesTable from '@/components/inventory/SalesTable'
// import CustomersTable from '@/components/inventory/CustomersTable'

const Inventory = () => {
  const [active, setActive] = useState('vendors')

  const renderTable = () => {
    switch (active) {
      case 'vendors':
        return <VendorsTable />
      case 'products':
        return <ProductsTable />
      // case 'sales':
      //   return <SalesTable />
      // case 'customers':
      //   return <CustomersTable />
      default:
        return null
    }
  }

  return (
    <>

      <div className="min-h-screen flex flex-col">
        {/* Navbar */}
        <Navbar />

        {/* Page Body: Sidebar + Content */}
        <div className="flex flex-1">
          <Sidebar active={active} setActive={setActive} />

          {/* Main Content Area */}
          <div className="flex-1 p-6 overflow-auto">
            {/* Page content like tables/cards/etc */}
            <div className="flex-1 overflow-auto">{renderTable()}</div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Inventory
