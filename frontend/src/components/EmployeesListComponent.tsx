import type { EmployeeType } from "../types/EmployeeType"

interface EmployeesListComponentProps{
    employeesList: EmployeeType[];
}
const EmployeesListComponent = ({employeesList}: EmployeesListComponentProps) => {
  return (
    <div >
        <ul className="flex">
            {employeesList.map((employee) => (
                <li key={employee.id} className="border rounded-2xl p-2 m-2 w-fit">
                    <h1>name: {employee.name} </h1>
                    <h1>salary: {employee.salary} </h1>
                    <h1>address: {employee.address.city} - {employee.address.country} </h1>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default EmployeesListComponent
