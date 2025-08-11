import { ColumnDef } from "@tanstack/react-table"
import { Vendor } from "./vendors"
import ViewVendorDialog from "./view-vendor"

export const columns: ColumnDef<Vendor>[] = [
  { accessorKey: "name", header: "Vendor Name" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "mobile", header: "Mobile" },
  { accessorKey: "date", header: "Date" },
  { accessorKey: "invoiceNo", header: "Invoice No" },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => <ViewVendorDialog vendor={row.original} />,
  },
]
