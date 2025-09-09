package com.employeemanagement.EmployeeManagementSystem.mapper;

import com.employeemanagement.EmployeeManagementSystem.dto.EmployeeDto;
import com.employeemanagement.EmployeeManagementSystem.entity.Employee;

public class EmployeeMapper {

    public static EmployeeDto maptoEmployeeDto(Employee employee) {
        return new EmployeeDto(
                employee.getId(),
                employee.getFirstName(),
                employee.getLastName(),
                employee.getEmail(),
                employee.getPhoneNumber()
        );
    }
    public static Employee maptoEmployee(EmployeeDto employeeDto) {
        return new Employee(
                employeeDto.getId(),
                employeeDto.getFirstName(),
                employeeDto.getLastName(),
                employeeDto.getEmail(),
                employeeDto.getPhoneNumber()
        );
    }
}
