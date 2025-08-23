import { app, BrowserWindow } from "electron";
import { ipcMainHandle, isDev } from "./util.js";
import { getPreloadPath, getUIPath } from "./pathResolver.js";
import { getStaticData, pollResources } from "./test.js";
import { signup, login } from "../../database/users.js";
import {
  addStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} from "../../database/student.js";

import {
  addProduct,
  getAllProducts,
  getAllProductsId,
} from "../../database/products.js";
import {
  addVendorWithPurchases,
  getAllVendors,
} from "../../database/vendorPurchase.js";

app.on("ready", () => {
  const mainWindow = new BrowserWindow({
    // Shouldn't add contextIsolate or nodeIntegration because of security vulnerabilities
    webPreferences: {
      preload: getPreloadPath(),
    },
  });

  mainWindow.webContents.openDevTools();

  if (isDev()) mainWindow.loadURL("http://localhost:3524");
  else mainWindow.loadFile(getUIPath());

  pollResources(mainWindow);

  ipcMainHandle("signup", (_, { email, password, role }: any) => {
    return signup(email, password, role); // returns success & message
  });

  ipcMainHandle(
    "login",
    async (
      _,
      { email, password }: any
    ): Promise<{ success: boolean; message: string }> => {
      const { success, message } = await login(email, password);
      return { success, message }; // user is dropped
    }
  );

  ipcMainHandle("addStudent", (_, studentData) => addStudent(studentData));

  ipcMainHandle("getAllStudents", () => getAllStudents());

  ipcMainHandle("addProduct", (_, productData: any) => {
    return addProduct(productData);
  });

  ipcMainHandle("getAllProducts", () => {
    return getAllProducts();
  });

  ipcMainHandle("getAllProductsId", () => {
    return getAllProductsId();
  });

  ipcMainHandle("addVendorWithPurchases", (_, vendorData: any) => {
    return addVendorWithPurchases(vendorData);
  });

  ipcMainHandle("getAllVendors", () => {
    return getAllVendors();
  });
});
