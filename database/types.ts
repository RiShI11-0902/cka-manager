export interface User {
  id: number;
  email: string;
  password?: string;
  role: string;
}

export interface Vendor {
  id: number;
  name: string;
  email: string;
  address: string;
  mobile: string;
  date: string;
  invoiceNo: string;
  purchases: {
    product_id: string;
    quantity: number;
    rate: number;
    total: number;
  }[];
}

export interface Product {
  id: number;
  name: string;
  description: string;
  size: string;
  color: string;
  product_id: string;
}

export interface Student {
  id: number;
  fullName: string;
  dob: string;
  age: number;
  contact: string;
  schoolOrCollege: string;
  occupation: string;
  hasDisease: boolean;
  tshirtNo: number;
}
