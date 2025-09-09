import React, { useEffect, useState } from "react";
import {
  createEmployee,
  getEmployee,
  updateEmployee,
} from "../services/EmployeeService";
import { useNavigate, useParams } from "react-router-dom";

const EmployeeComponent = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const navigator = useNavigate();
  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
  });
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      getEmployee(id)
        .then((response) => {
          setFirstName(response.data.firstName);
          setLastName(response.data.lastName);
          setEmail(response.data.email);
          setPhoneNumber(response.data.phoneNumber);
        })
        .catch((error) => console.log(error));
    }
  }, [id]);

  function saveOrUpdateEmployee(e) {
    e.preventDefault();

    if (validateForm()) {
      const employee = { firstName, lastName, email, phoneNumber };
      console.log(employee);
      if (id) {
        updateEmployee(id, employee)
          .then((response) => {
            console.log(response.data);
            navigator("/employees");
          })
          .catch((error) => console.log(error));
      } else {
        createEmployee(employee)
          .then((response) => {
            console.log(response.data);
            navigator("/employees");
          })
          .catch((error) => console.log(error));
      }
    }
  }
  function validateForm() {
    let valid = true;

    const errorsCopy = { ...errors };

    // Validate firstName
    if (firstName.trim()) {
      errorsCopy.firstName = "";
    } else {
      errorsCopy.firstName = "First Name is required";
      valid = false;
    }

    // Validate lastName
    if (lastName.trim()) {
      errorsCopy.lastName = "";
    } else {
      errorsCopy.lastName = "Last Name is required";
      valid = false;
    }

    // Validate email
    if (email.trim()) {
      errorsCopy.email = "";
    } else {
      errorsCopy.email = "Email is required";
      valid = false;
    }

    // Validate phoneNumber
    if (phoneNumber.trim()) {
      errorsCopy.phoneNumber = "";
    } else {
      errorsCopy.phoneNumber = "Phone Number is required";
      valid = false;
    }

    setErrors(errorsCopy); // Update the state with all the new errors
    return valid; // Return the final validation status
  }

  function pageTitle() {
    if (id) {
      return <h2 className="text-center mb-4">Update Employee</h2>;
    } else {
      <h2 className="text-center mb-4">Add Employee</h2>;
    }
  }

  return (
    <div className="container">
      {pageTitle()}

      <form className="p-4 border rounded shadow-lg bg-white">
        <div className="row g-3">
          {/* First Name */}
          <div className="col-md-6">
            <label htmlFor="firstName" className="form-label fw-semibold">
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              value={firstName}
              placeholder="Enter first name"
              className={`form-control ${errors.firstName ? "is-invalid" : ""}`}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
            {errors.firstName && (
              <div className="invalid-feedback">{errors.firstName}</div>
            )}
          </div>
          {/* Last Name */}
          <div className="col-md-6">
            <label htmlFor="lastName" className="form-label fw-semibold">
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              value={lastName}
              placeholder="Enter last name"
              className={`form-control ${errors.lastName ? "is-invalid" : ""}`}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
            {errors.lastName && (
              <div className="invalid-feedback">{errors.lastName}</div>
            )}
          </div>

          {/* Email */}
          <div className="col-md-6">
            <label htmlFor="email" className="form-label fw-semibold">
              Email
            </label>
            <input
              type="text"
              name="email"
              value={email}
              placeholder="Enter email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          {/* Phone Number */}
          <div className="col-md-6">
            <label htmlFor="phoneNumber" className="form-label fw-semibold">
              Phone Number
            </label>
            <input
              type="text"
              name="phoneNumber"
              value={phoneNumber}
              placeholder="Enter phone number"
              className={`form-control ${
                errors.phoneNumber ? "is-invalid" : ""
              }`}
              onChange={(e) => setPhoneNumber(e.target.value)}
              required
            />
            {errors.phoneNumber && (
              <div className="invalid-feedback">{errors.phoneNumber}</div>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="d-grid mt-4">
          <button
            type="submit"
            className="btn btn-primary btn-lg shadow-sm"
            onClick={saveOrUpdateEmployee}
          >
            🚀 Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeComponent;
