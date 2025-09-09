import React, { useEffect, useState } from "react";
import { deleteEmployee, listEmployees } from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";

const ListEmployeeComponent = () => {
  const [employees, setEmployees] = useState([]);
  const navigator = useNavigate();
  useEffect(() => {
    getAllEmployees();
  }, []);

  function getAllEmployees() {
    listEmployees()
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  //     const randomData = [
  //   {
  //     id: 1,
  //     firstName: "Ethan",
  //     lastName: "Miller",
  //     email: "ethan.miller@example.com",
  //     phoneNumber: "+1-555-741-2589"
  //   },
  //   {
  //     id: 2,
  //     firstName: "Ava",
  //     lastName: "Wilson",
  //     email: "ava.wilson@example.com",
  //     phoneNumber: "+1-555-369-1470"
  //   },
  //   {
  //     id: 3,
  //     firstName: "James",
  //     lastName: "Anderson",
  //     email: "james.anderson@example.com",
  //     phoneNumber: "+1-555-852-9630"
  //   },
  //   {
  //     id: 4,
  //     firstName: "Isabella",
  //     lastName: "Thomas",
  //     email: "isabella.thomas@example.com",
  //     phoneNumber: "+1-555-456-7891"
  //   },
  //   {
  //     id: 5,
  //     firstName: "Benjamin",
  //     lastName: "Clark",
  //     email: "benjamin.clark@example.com",
  //     phoneNumber: "+1-555-987-6540"
  //   }
  // ];

  function addNewEmployee() {
    navigator("/add-employee");
  }
  function updateEmployee(id) {
    navigator(`/edit-employee/${id}`);
  }

  function removeEmployee(id) {
    console.log(id);

    deleteEmployee(id)
      .then(() => {
        getAllEmployees();
      })
      .catch((error) => console.log(error));
  }

  return (
    <div className="container">
      <h2 className="text-center">List of Employees</h2>
      <button className="btn btn-primary me-2" onClick={addNewEmployee}>
        Add Employee
      </button>
      <table className="table table-striped  table-bordered">
        <thead>
          <tr>
            <th>Employee Id</th>
            <th>Employee First Name</th>
            <th>Employee Last Name</th>
            <th>Employee Email</th>
            <th>Employee Phone Number</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.email}</td>
              <td>{emp.phoneNumber}</td>
              <td>
                <button
                  className="btn btn-primary"
                  onClick={() => updateEmployee(emp.id)}
                >
                  Update
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => removeEmployee(emp.id)}
                  style={{ marginLeft: "10px" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListEmployeeComponent;
