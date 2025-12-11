import { useForm } from "react-hook-form";
import type { EmployeeType } from "../types/EmployeeType";

interface AddEmployeeComponentProps {
  onClick: (newEmployee: EmployeeType) => void;
}

const AddEmployeeComponent = ({ onClick }: AddEmployeeComponentProps) => {
  const { register, handleSubmit } = useForm<EmployeeType>();

  return (
    <div className="flex flex-col items-center mt-6">
      <h1 className="text-2xl font-bold mb-4">Add Employee</h1>

      <form
        onSubmit={handleSubmit(onClick)}
        className="max-w-md w-full mx-auto p-6 border rounded-2xl shadow-sm space-y-4 bg-white"
      >
        <div className="flex flex-col">
          <label htmlFor="name" className="font-medium">Name</label>
          <input
            id="name"
            placeholder="Enter employee name"
            {...register("name", { required: true })}
            autoComplete="name"
            className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="salary" className="font-medium">Salary</label>
          <input
            id="salary"
            placeholder="e.g., 100000"
            {...register("salary", { required: true })}
            autoComplete="off"
            className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <h2 className="font-semibold text-lg mb-2">Address</h2>

          <div className="space-y-3">
            <div className="flex flex-col">
              <label htmlFor="city" className="font-medium">City</label>
              <input
                id="city"
                placeholder="City"
                {...register("address.city", { required: true })}
                autoComplete="address-level2"
                className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="country" className="font-medium">Country</label>
              <input
                id="country"
                placeholder="Country"
                {...register("address.country", { required: true })}
                autoComplete="country-name"
                className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-2 bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
        >
          Add Employee
        </button>
      </form>
    </div>
  );
};

export default AddEmployeeComponent;
