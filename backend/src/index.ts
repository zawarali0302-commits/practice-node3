import { EmployeeType } from "../types/EmployeeType";
import express from 'express'
import cors from 'cors'


let employees: EmployeeType[] = [
  {
    id: 1,
    name: "zawar",
    salary: 100000,
    address: {
      city: "Lahore",
      country: "Pakistan",
    }
  },
  {
    id: 2,
    name: "zawar",
    salary: 100000,
    address: {
      city: "Lahore",
      country: "Pakistan",
    }
  },
  {
    id: 3,
    name: "zawar",
    salary: 100000,
    address: {
      city: "Lahore",
      country: "Pakistan",
    }
  }
]

const app = express();
const PORT: number = Number(process.env.PORT) || 3000;

app.use(cors())

app.get('/employees', (req, res) => {
  return res.status(200).json(employees);
})

app.get('/employees/:id', (req, res) => {
  const employee_id = Number(req.params.id);
  const employee: EmployeeType | undefined = employees.find((employee) => employee.id == employee_id);
  if (!employee) {
    res.status(404).send("employee not found")
  }
  return res.json(employee);
})


app.post('/employees', (req, res) => {
  console.log("in the post method");

  return res.status(201).json({
    message: "employee created successfully!",
    data: {
      id: 4,
      name: "new employee",
      salary: 50000,
      address: {
        city: "new city",
        country: "new country",
      }
    }
  })
})


app.delete('/employees/:id', (req, res) => {
  const employee_id = Number(req.params.id);
  const employee = employees.find((employee) => employee.id == employee_id);
  if (!employee) {
    res.status(404).send("employee not found");
  }

  deleteEmployee(employee_id);

  res.json({ message: "employee deleted successfully!" });
})


app.listen(PORT, () => console.log(`server is running on http://localhost:${PORT}/`));


const deleteEmployee = (id: number) => {
  employees = employees.filter((emp) => emp.id != id)
  return true;
}