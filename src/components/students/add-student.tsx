"use client"

import { useState } from "react"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../ui/dialog"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Button } from "../ui/button"
import { Textarea } from "../ui/textarea"

export type Student = {
  fullName: string
  dob: string
  age: number
  contact: string
  schoolOrCollege: string
  occupation: string
  hasDisease: boolean
  tshirtNo: number
}


export default function AddStudent() {
  const [students, setStudents] = useState<Student[]>([])
  const [form, setForm] = useState<Student>({
    fullName: "",
    dob: "",
    age: 0,
    contact: "",
    schoolOrCollege: "",
    occupation: "",
    hasDisease: false,
    tshirtNo: 0
  })

  const handleChange = (key: keyof Student, value: string | boolean | number) => {
    setForm({ ...form, [key]: value })
  }  

  console.log(window.electron);
  
  const handleSubmit = () => {
    setStudents(prev => [...prev, form])
    window.electron.addStudent(form)
    setForm({
      fullName: "",
      dob: "",
      age: 0,
      contact: "",
      schoolOrCollege: "",
      occupation: "",
      hasDisease: false,
      tshirtNo: 0
    })
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Student</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Student</DialogTitle>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={form.fullName}
                  onChange={e => handleChange("fullName", e.target.value)}
                  className="col-span-3"
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="dob">DOB</Label>
                <Input
                  type="date"
                  id="dob"
                  value={form.dob}
                  onChange={e => handleChange("dob", e.target.value)}
                  className="col-span-3"
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="age">Age</Label>
                <Input
                  type="number"
                  id="age"
                  value={form.age}
                  onChange={e => handleChange("age", Number(e.target.value))}
                  className="col-span-3"
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="contact">Contact</Label>
                <Input
                  id="contact"
                  value={form.contact}
                  onChange={e => handleChange("contact", e.target.value)}
                  className="col-span-3"
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="school">School / College</Label>
                <Input
                  id="school"
                  value={form.schoolOrCollege}
                  onChange={e => handleChange("schoolOrCollege", e.target.value)}
                  className="col-span-3"
                />
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="occupation">Occupation</Label>
                <Input
                  id="occupation"
                  value={form.occupation}
                  onChange={e => handleChange("occupation", e.target.value)}
                  className="col-span-3"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Label htmlFor="disease">Any Disease?</Label>
                <Textarea id="occupation"
                  value={form.occupation}
                  onChange={e => handleChange("occupation", e.target.value)}/>
              </div>

              <div className="flex items-center space-x-2">
                <Label htmlFor="disease">T-shirt No</Label>
                <Textarea id="tshirtNo"
                  value={form.tshirtNo}
                  onChange={e => handleChange("tshirtNo", Number(e.target.value))}/>
              </div>

            </div>

            <DialogFooter>
              <Button onClick={handleSubmit}>Submit</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
