"use client"

import AddStudent from "@/components/students/add-student"
import StudentTable, { Student } from "../components/students/students-table"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"
import Navbar from "@/components/Navbar"
import { useEffect, useState } from "react"

// const students: Student[] = [
//     {
//         fullName: "Rishi Kumar",
//         dob: "2001-08-15",
//         age: 24,
//         contact: "9876543210",
//         schoolOrCollege: "ABC College",
//         occupation: "Student",
//         hasDisease: false,
//         tshirtNo: 0
//     },
//     {
//         fullName: "Anya Sharma",
//         dob: "2002-01-20",
//         age: 23,
//         contact: "9123456789",
//         schoolOrCollege: "XYZ School",
//         occupation: "Intern",
//         hasDisease: true,
//         tshirtNo: 0
//     },
// ]

export default function Page() {
    const navigate = useNavigate()
    const [students, setStudents] = useState([])

    const getStudents = async () => {
        const { students } = await window.electron.getAllStudents();
        setStudents(students);
    }

    useEffect(() => {
        getStudents()
    }, [])
    return (
        <>
            <Navbar />
            <div className="p-10 bg-gradient-to-br from-white via-slate-100 to-slate-200 h-screen">
                <div className="flex flex-row justify-between items-center">
                    <h2 className="text-2xl font-semibold mb-4">Registered Students</h2>
                    <AddStudent />
                </div>
                <StudentTable students={students} />
                <Button onClick={() => navigate("/dashboard")}>Go Back</Button>
            </div>
        </>
    )
}
