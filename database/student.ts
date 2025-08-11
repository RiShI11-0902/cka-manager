import db from "./index.js";
import { Student } from "./types.js";

// Create a new student
export function addStudent(studentData : Student) : Promise<{ success: boolean; message: string, id: number }>  {
  return new Promise((resolve, reject) => {
    const {
      fullName,
      dob,
      age,
      contact,
      schoolOrCollege,
      occupation,
      hasDisease,
      tshirtNo,
    } = studentData;

    db.run(
      `INSERT INTO students (
        fullName, dob, age, contact, schoolOrCollege, occupation, hasDisease, tshirtNo
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        fullName,
        dob,
        age,
        contact,
        schoolOrCollege,
        occupation,
        hasDisease ? 1 : 0, // boolean as integer
        tshirtNo,
      ],
      function (err) {
        if (err) {
          return reject({ success: false, message: err.message });
        }
        resolve({
          success: true,
          message: "Student added successfully.",
          id: this.lastID,
        });
      }
    );
  });
}

// Get all students
export function getAllStudents() : Promise<{ success: boolean; message: string, students: any }>  {
  return new Promise((resolve, reject) => {
    db.all(`SELECT * FROM students`, (err, rows) => {
      if (err) {
        return reject({ success: false, message: err.message });
      }
      resolve({ success: true, message:"Students List", students: rows });
    });
  });
}

// Get single student by ID
export function getStudentById(id: number) {
  return new Promise((resolve, reject) => {
    db.get(`SELECT * FROM students WHERE id = ?`, [id], (err, row) => {
      if (err) {
        return reject({ success: false, message: err.message });
      }
      if (!row) {
        return resolve({ success: false, message: "Student not found." });
      }
      resolve({ success: true, student: row });
    });
  });
}

// Update student by ID
export function updateStudent(id: number, studentData: Student) {
  return new Promise((resolve, reject) => {
    const {
      fullName,
      dob,
      age,
      contact,
      schoolOrCollege,
      occupation,
      hasDisease,
      tshirtNo,
    } = studentData;

    db.run(
      `UPDATE students SET 
        fullName = ?, 
        dob = ?, 
        age = ?, 
        contact = ?, 
        schoolOrCollege = ?, 
        occupation = ?, 
        hasDisease = ?, 
        tshirtNo = ?
      WHERE id = ?`,
      [
        fullName,
        dob,
        age,
        contact,
        schoolOrCollege,
        occupation,
        hasDisease ? 1 : 0,
        tshirtNo,
        id,
      ],
      function (err) {
        if (err) {
          return reject({ success: false, message: err.message });
        }
        if (this.changes === 0) {
          return resolve({ success: false, message: "No student updated." });
        }
        resolve({ success: true, message: "Student updated successfully." });
      }
    );
  });
}

// Delete student by ID
export function deleteStudent(id: number) {
  return new Promise((resolve, reject) => {
    db.run(`DELETE FROM students WHERE id = ?`, [id], function (err) {
      if (err) {
        return reject({ success: false, message: err.message });
      }
      if (this.changes === 0) {
        return resolve({ success: false, message: "No student deleted." });
      }
      resolve({ success: true, message: "Student deleted successfully." });
    });
  });
}
