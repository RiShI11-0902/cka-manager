import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Vendor } from "./vendors" // Adjust this if your type is elsewhere
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "../ui/dialog"

const availableProducts = [
    "G-R-S",
    "G-R-M",
    "KU-M",
    "SG-B-L",
    "CG-L",
] // This should come from product inventory in real app
type Purchase = Vendor["purchases"][number]

export default function AddVendorPage() {
    const [productsId, setProductsId] = useState<Purchase[]>([])

    const getproductsId = async () => {
        try {
            const { productsId } = await window.electron.getAllProductsId()
            setProductsId(productsId)
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        getproductsId()
    }, [])

    const [vendor, setVendor] = useState<Omit<Vendor, "purchases">>({
        name: "",
        email: "",
        address: "",
        mobile: "",
        date: "",
        invoiceNo: "",
    })

    const [purchases, setPurchases] = useState([
        { product_id: "", quantity: 1, rate: 0, total: 0 },
    ])

    const handleVendorChange = (key: keyof typeof vendor, value: string) => {
        setVendor(prev => ({ ...prev, [key]: value }))
    }

    const handlePurchaseChange = (index: number, field: string, value: string | number) => {
        const updated = [...purchases]
        const purchase = updated[index]
        if (field === "quantity" || field === "rate") {
            const qty = field === "quantity" ? +value : purchase.quantity
            const rate = field === "rate" ? +value : purchase.rate
            updated[index] = { ...purchase, [field]: +value, total: qty * rate }
        } else {
            updated[index] = { ...purchase, [field]: value }
        }
        setPurchases(updated)
    }

    const addMorePurchase = () => {
        setPurchases(prev => [...prev, { product_id: "", quantity: 1, rate: 0, total: 0 }])
    }

    const handleSubmit = async () => {
        try {
            const fullVendor: Vendor = {
                ...vendor,
                purchases,
            }

            await window.electron.addVendorWithPurchases(fullVendor)
            // Send this to backend or persist
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="">
            <Dialog>
                <DialogTrigger asChild>
                    <Button>Add Vendor</Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <h2 className="text-xl font-bold">New Vendor</h2>
                    </DialogHeader>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {(["name", "email", "mobile", "date", "invoiceNo"] as const).map(field => (
                            <div key={field}>
                                <Label>{field[0].toUpperCase() + field.slice(1)}</Label>
                                <Input
                                    value={vendor[field]}
                                    onChange={e => handleVendorChange(field, e.target.value)}
                                    placeholder={field === "date" ? "YYYY-MM-DD" : ""}
                                    type={field === "date" ? "date" : "text"}
                                />
                            </div>
                        ))}
                        <div className="md:col-span-2">
                            <Label>Address</Label>
                            <Textarea
                                value={vendor.address}
                                onChange={e => handleVendorChange("address", e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-2">Purchases</h3>
                        {purchases.map((p, idx) => (
                            <div
                                key={idx}
                                className="grid grid-cols-5 gap-4 items-end border p-3 mb-3 rounded-md"
                            >
                                <div>
                                    <Label>Product ID</Label>
                                    <select
                                        className="w-full border rounded px-2 py-1"
                                        value={p.product_id}
                                        onChange={e => handlePurchaseChange(idx, "product_id", e.target.value)}
                                    >
                                        <option value="">Select</option>
                                        {productsId?.map((id, index) => {
                                            return <option key={index} value={id.product_id}>
                                                {id.product_id}
                                            </option>
                                        })}
                                    </select>
                                </div>
                                <div>
                                    <Label>Quantity</Label>
                                    <Input
                                        type="number"
                                        value={p.quantity}
                                        onChange={e => handlePurchaseChange(idx, "quantity", e.target.value)}
                                    />
                                </div>
                                <div>
                                    <Label>Rate</Label>
                                    <Input
                                        type="number"
                                        value={p.rate}
                                        onChange={e => handlePurchaseChange(idx, "rate", e.target.value)}
                                    />
                                </div>
                                <div>
                                    <Label>Total</Label>
                                    <Input disabled value={p.total} />
                                </div>
                            </div>
                        ))}
                        <Button variant="secondary" onClick={addMorePurchase}>
                            + Add More
                        </Button>
                    </div>

                    <Button onClick={handleSubmit} className="w-full">
                        Save Vendor Purchase
                    </Button>
                </DialogContent>
            </Dialog>

        </div>
    )
}
