import { Vendor } from "./vendors"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

export default function ViewVendorDialog({ vendor }: { vendor: Vendor }) {  
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">View</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{vendor.name} — Details</DialogTitle>
        </DialogHeader>
        <div className="space-y-2 text-sm">
          <div><strong>Email:</strong> {vendor.email}</div>
          <div><strong>Address:</strong> {vendor.address}</div>
          <div><strong>Mobile:</strong> {vendor.mobile}</div>
          <div><strong>Date:</strong> {vendor.date}</div>
          <div><strong>Invoice:</strong> {vendor.invoiceNo}</div>

          <div className="mt-4">
            <strong>Purchases:</strong>
            <table className="mt-2 w-full text-left text-sm border">
              <thead>
                <tr className="border-b font-medium">
                  <th className="p-1">Product ID</th>
                  <th className="p-1">Qty</th>
                  <th className="p-1">Rate</th>
                  <th className="p-1">Total</th>
                </tr>
              </thead>
              <tbody>
                {vendor?.purchases?.map((p, idx) => (
                  <tr key={idx} className="border-t">
                    <td className="p-1">{p.product_id}</td>
                    <td className="p-1">{p.quantity}</td>
                    <td className="p-1">{p.rate}</td>
                    <td className="p-1">{p.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
