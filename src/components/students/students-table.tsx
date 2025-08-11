import { ColumnDef } from "@tanstack/react-table"
import { DataTable } from "@/components/ui/data-table"

export type Student = {
  fullName: string
  dob: string
  age: number
  contact: string
  schoolOrCollege: string
  occupation: string
  hasDisease: boolean
  tshirtNo: number
}

const columns: ColumnDef<Student>[] = [
  {
    accessorKey: "fullName",
    header: "Full Name",
  },
  {
    accessorKey: "dob",
    header: "DOB",
  },
  {
    accessorKey: "age",
    header: "Age",
  },
  {
    accessorKey: "contact",
    header: "Contact Number",
  },
  {
    accessorKey: "schoolOrCollege",
    header: "School / College",
  },
  {
    accessorKey: "occupation",
    header: "Occupation",
  },
  {
    accessorKey: "hasDisease",
    header: "Any Disease?",
    cell: ({ row }) => (row.original.hasDisease ? "Yes" : "No"),
  },
]

type Props = {
  students: Student[]
}

export default function StudentTable({ students }: Props) {
  return <DataTable columns={columns} data={students} />
}
