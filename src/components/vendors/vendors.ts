export type Vendor = {
  name: string
  email: string
  address: string
  mobile: string
  date: string
  invoiceNo: string
  purchases: {
    product_id: string
    quantity: number
    rate: number
    total: number
  }[]
}
