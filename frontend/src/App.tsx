import { useEffect, useState } from "react"
import EmployeesListComponent from "./components/EmployeesListComponent"
import type { EmployeeType } from "./types/EmployeeType"
import AddEmployeeComponent from "./components/AddEmployeeComponent"





function App() {
  const [employees, setEmployees] = useState<EmployeeType[]>([])

  const fetchData = async () => {
    const response = await fetch("http://localhost:3000/employees");
    const data = await response.json();
    setEmployees(data)

  }

  const addEmployee = (newEmployee: EmployeeType) => {
    setEmployees((prev) => [...prev, newEmployee])
  }

  useEffect(() => {
    fetchData()
  }, [])



  return (
    <>
      <div className="flex flex-col gap-2">
        <AddEmployeeComponent onClick={addEmployee} />

        <hr />
        <EmployeesListComponent employeesList={employees} />
      </div>

    </>
  )
}

export default App
