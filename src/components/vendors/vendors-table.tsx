import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import { columns } from "./columns"
// import { vendorsData } from "./data"
import AddVendorPage from "./add-vendor"
import { useEffect, useState } from "react"

export default function VendorsTable() {
  const navigate = useNavigate()

  const [vendors, setVendors] = useState([])
  
    const getVendors = async () => {
      const { vendors } = await window.electron.getAllVendors()      
      setVendors(vendors)
    }
  
    useEffect(() => {
      getVendors()
    }, [])

  return (
    <div className="p-5 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Vendors</h2>
        <AddVendorPage />
      </div>
      <DataTable columns={columns} data={vendors} />
      <Button onClick={() => navigate("/dashboard")}>Go Back</Button>
    </div>
  )
}
