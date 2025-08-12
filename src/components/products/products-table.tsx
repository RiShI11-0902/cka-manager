import { DataTable } from "@/components/ui/data-table"
import { ColumnDef } from "@tanstack/react-table"
import { useNavigate } from "react-router-dom"
import { Button } from "../ui/button"
import AddProductDialog from "./add-product"
import { useEffect, useState } from "react"

// Product type (each row is now a full product variant)
export type Product = {
  name: string
  description: string
  size: "S" | "M" | "L" | "XL"
  color?: string
  product_id: string
  quantity?: number
}

// Table columns
export const columns: ColumnDef<Product>[] = [
  { accessorKey: "name", header: "Product Name" },
  { accessorKey: "description", header: "Description" },
  { accessorKey: "product_id", header: "Product ID" },
  { accessorKey: "size", header: "Size" },
  { accessorKey: "color", header: "Color" },
]

// Products (each entry is unique)
const products: Product[] = [
  {
    name: "Gloves",
    description: "Comfortable winter gloves",
    size: "S",
    color: "Red",
    product_id: "G-R-S",
  },
  {
    name: "Gloves",
    description: "Comfortable winter gloves",
    size: "M",
    color: "Red",
    product_id: "G-R-M",
  },
  {
    name: "Gloves",
    description: "Comfortable winter gloves",
    size: "L",
    color: "Red",
    product_id: "G-R-L",
  },
  {
    name: "Gloves",
    description: "Comfortable winter gloves",
    size: "S",
    color: "Blue",
    product_id: "G-B-S",
  },
  {
    name: "Gloves",
    description: "Comfortable winter gloves",
    size: "M",
    color: "Blue",
    product_id: "G-B-M",
  },
  {
    name: "Shin Guard",
    description: "Protective shin guards",
    size: "M",
    color: "Red",
    product_id: "SG-R-M",
  },
  {
    name: "Karate Uniform",
    description: "Cotton karate uniform",
    size: "M",
    product_id: "KU-M",
  },
  {
    name: "Chest Guard",
    description: "Protective chest gear",
    size: "L",
    product_id: "CG-L",
  },
  // Add the rest similarly...
]

// Component
export default function ProductsTable() {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])

  const getProducts = async () => {
    const { products } = await window.electron.getAllProducts()
    setProducts(products)
  }

  useEffect(() => {
    getProducts()
  }, [])


  return (
    <div className="p-5 space-y-5">
      <div className="flex flex-row justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Products</h2>
        </div>
        <AddProductDialog />
      </div>
      <DataTable columns={columns} data={products} />
      <Button onClick={() => navigate("/dashboard")}>Go Back</Button>
    </div>
  )
}
