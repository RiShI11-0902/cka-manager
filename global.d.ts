export {};

declare global {
  interface Window {
    electron: Window["electron"] & {
      signup: (email: string, password: string) => Promise<any>;
      login: (email: string, password: string) => Promise<any>;
      getAllStudents:()=>Promise<any>;
      addStudent: (student: {
        fullName: string;
        dob: string;
        age: number;
        contact: string;
        schoolOrCollege: string;
        occupation: string;
        hasDisease: boolean;
        tshirtNo: number;
      }) => Promise<any>;
    };
  }
}
