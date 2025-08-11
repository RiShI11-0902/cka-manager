import { Vendor } from "./vendors"

export const vendorsData: Vendor[] = [
  {
    name: "SportsMart",
    email: "sportsmart@email.com",
    address: "123 Lane, City",
    mobile: "9876543210",
    date: "2024-02-11",
    invoiceNo: "INV001",
    purchases: [
      { product_id: "G-R-S", quantity: 10, rate: 150, total: 1500 },
    ],
  },
  {
    name: "KarateKrafts",
    email: "karate@krafts.in",
    address: "45 Main Rd",
    mobile: "8765432109",
    date: "2024-04-10",
    invoiceNo: "INV002",
    purchases: [
      { product_id: "KU-M", quantity: 5, rate: 350, total: 1750 },
    ],
  },
]
