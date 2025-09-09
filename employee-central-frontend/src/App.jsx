import React from "react";
import ListEmployeeComponent from "./components/ListEmployeeComponent";
import HeaderComponent from "./components/HeaderComponent";
import EmployeeComponent from "./components/EmployeeComponent";
import FooterComponent from "./components/FooterComponent";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          {/* //hhtp://localhost:3000 */}
          <Route path="/" element={<ListEmployeeComponent />}></Route>
          {/* hhtp://localhost:3000/employees  */}
          <Route path="/employees" element={<ListEmployeeComponent />}></Route>
          {/* hhtp://localhost:3000/employees/add-employee  */}
          <Route path="/add-employee" element={<EmployeeComponent />}></Route>
          {/* hhtp://localhost:3000/employees/edit-employee/{id}  */}
          <Route
            path="/edit-employee/:id"
            element={<EmployeeComponent />}
          ></Route>
        </Routes>

        <FooterComponent />
      </BrowserRouter>
    </>
  );
};

export default App;
