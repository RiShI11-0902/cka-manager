import { Student } from "@/components/students/add-student";

type Statistics = {
    cpuUsage: number;
    ramUsage: number;
    storageData: number;
}

type SignupPayload = {
  email: string;
  password: string;
  role: string;
};

type SignupResponse = {
  success: boolean;
  message: string;
};

type LoginPayload = {
  email: string;
  password: string;
};

type LoginResponse = {
  success: boolean;
  message: string;
  token?: string;
};

type StaticData = {
    totalStorage: number;
    cpuModel: string;
    totalMemoryGB: number;
}

type UnsubscribeFunction = () => void;

type EventPayloadMapping = {
    statistics: Statistics;
    getStaticData: StaticData;
    signup: { success: boolean; message: string }; // Response payload
    login: { success: boolean; message: string }; // Response payload
    addStudent: { success: boolean; message: string, id: number }
    getAllStudents:{ success: boolean; message: string, students: any }
    addProduct:{ success: boolean; message: string, id: number }
    getAllProducts:{ success: boolean; message: string, products: any } 
    getAllProductsId:{ success: boolean; message: string, productsId: any }
    addVendorWithPurchases:{ success: boolean; message: string}
    getAllVendors:{ success: boolean; message: string, vendors: any } 
}

interface Window {
    electron: {
        addStudent(form: Student): unknown;
        subscribeStatistics: (callback: (statistics: Statistics) => void) => UnsubscribeFunction;
        getStaticData: () => Promise<StaticData>;
        signup: (email: string, password: string, role: string) => Promise<any>;
        login: (email: string, password: string) => Promise<any>;
    }
}
