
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
}

export interface Product {
  id: number;
  name: string;
  price: number;
  vendorId: number;
}

export interface Student {
  id: number;
  fullName: string
  dob: string
  age: number
  contact: string
  schoolOrCollege: string
  occupation: string
  hasDisease: boolean
  tshirtNo: number
}
