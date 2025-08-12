import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"

export type Product = {
  name: string
  description: string
  size: "S" | "M" | "L" | "XL"
  color?: "Red" | "Blue"
  product_id: string
  quantity?: number
}

export default function AddProductDialog() {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<Omit<Product, "product_id">>({
    name: "",
    description: "",
    size: "M",
    color: "Red",
    quantity: 0,
  })


  console.log(window.electron);
  

  const generateProductId = () => {
    const parts = [form.name[0]?.toUpperCase()]
    if (form.color) parts.push(form.color[0]?.toUpperCase())
    parts.push(form.size)
    return parts.filter(Boolean).join("-")
  }

  const handleSubmit = () => {
    const product: Product = {
      ...form,
      product_id: generateProductId(),
    }

    window.electron.addProduct(product)
    // onAdd(product)
    setOpen(false)

    // Reset
    setForm({
      name: "",
      description: "",
      size: "M",
      color: "Red",
      quantity: 0,
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add Product</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Product</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <div>
            <Label>Name</Label>
            <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <Label>Description</Label>
            <Input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>

          <div className="grid grid-cols-2 gap-2 gap-y-4">
            <div>
              <Label>Quantity</Label>
              <Input
                type="number"
                value={form.quantity}
                onChange={e => setForm({ ...form, quantity: Number(e.target.value) })}
              />
            </div>
            <div>
              <Label>Color (optional)</Label>
              <Select value={form.size} onValueChange={val => setForm({ ...form, color: val as Product["color"] })}>
                <SelectTrigger><SelectValue placeholder="Color" /></SelectTrigger>
                <SelectContent>
                  {["Red", "Blue"].map(color => (
                    <SelectItem key={color} value={color}>{color}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="">
              <Label>Size</Label>
              <Select value={form.size} onValueChange={val => setForm({ ...form, size: val as Product["size"] })}>
                <SelectTrigger><SelectValue placeholder="Size" /></SelectTrigger>
                <SelectContent>
                  {["S", "M", "L", "XL"].map(size => (
                    <SelectItem key={size} value={size}>{size}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="text-sm text-muted-foreground">
            Generated ID: <span className="font-mono">{generateProductId()}</span>
          </div>

          <Button className="w-full" onClick={handleSubmit}>Save</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
