package com.employeemanagement.EmployeeManagementSystem.controller;

import com.employeemanagement.EmployeeManagementSystem.dto.EmployeeDto;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.employeemanagement.EmployeeManagementSystem.service.EmployeeService;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5176")
@RestController
@AllArgsConstructor
@RequestMapping("/api/employees")
public class EmployeeController {
    private EmployeeService employeeService;

    @PostMapping()
    public ResponseEntity<EmployeeDto> createEmployee(@RequestBody EmployeeDto employeeDto) {
        EmployeeDto savedEmployee = employeeService.createEmployee(employeeDto);
        return ResponseEntity
                .status(201)
                .body(savedEmployee);
    }

    @GetMapping("/{id}")
    public EmployeeDto getEmployeeById(@PathVariable("id") int id) {
        // This method is not implemented in the original code snippet.
        // You can implement it similarly to createEmployee if needed.
      return  employeeService.getEmployeeById(id);

    }

    @GetMapping()
    public List<EmployeeDto> getAllEmployees() {
        // This method is not implemented in the original code snippet.
        // You can implement it similarly to createEmployee if needed.
        return employeeService.getAllEmployees();

    }
    @PutMapping("/{id}")
    public ResponseEntity<EmployeeDto> updateEmployee(@PathVariable("id") int id, @RequestBody EmployeeDto employeeDto) {
        EmployeeDto updatedEmployee = employeeService.updateEmployee(id, employeeDto);
        return ResponseEntity
                .status(200)
                .body(updatedEmployee);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable("id") int id) {
        employeeService.deleteEmployee(id);
        return ResponseEntity
                .status(204)
                .build();
    }
}
