package com.employeemanagement.EmployeeManagementSystem.service;

import com.employeemanagement.EmployeeManagementSystem.dto.EmployeeDto;

import java.util.List;

public interface EmployeeService {
    EmployeeDto createEmployee(EmployeeDto employeeDto);
    EmployeeDto getEmployeeById(int id);
    List<EmployeeDto> getAllEmployees();
    EmployeeDto updateEmployee(int id , EmployeeDto employeeDto);
    void deleteEmployee(int id);
}
