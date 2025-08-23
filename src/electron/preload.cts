import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electron", {
  signup: (email: string, password: string, role: string) =>
    ipcRenderer.invoke("signup", { email, password, role }),

  login: (email: string, password: string) =>
    ipcRenderer.invoke("login", { email, password }),

  addStudent: (student: {
    fullName: string;
    dob: string;
    age: number;
    contact: string;
    schoolOrCollege: string;
    occupation: string;
    hasDisease: boolean;
    tshirtNo: number;
  }) => ipcRenderer.invoke("addStudent", student),
  getAllStudents: () => ipcRenderer.invoke("getAllStudents"),

  addProduct: (product: {
    name: string;
    description: string;
    size: string;
    color: string;
    product_id: string;
  }) => ipcRenderer.invoke("addProduct", product),
  getAllProducts: () => ipcRenderer.invoke("getAllProducts"),
  getAllProductsId: () => ipcRenderer.invoke("getAllProductsId"),

  addVendorWithPurchases: (vendor: {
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
  }) => ipcRenderer.invoke("addVendorWithPurchases", vendor),
  getAllVendors: () => ipcRenderer.invoke("getAllVendors"),
});
