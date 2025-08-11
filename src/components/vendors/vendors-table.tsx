import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import { columns } from "./columns"
import { vendorsData } from "./data"
import AddVendorPage from "./add-vendor"

export default function VendorsTable() {
  const navigate = useNavigate()

  return (
    <div className="p-5 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Vendors</h2>
        <AddVendorPage />
      </div>
      <DataTable columns={columns} data={vendorsData} />
      <Button onClick={() => navigate("/dashboard")}>Go Back</Button>
    </div>
  )
}
