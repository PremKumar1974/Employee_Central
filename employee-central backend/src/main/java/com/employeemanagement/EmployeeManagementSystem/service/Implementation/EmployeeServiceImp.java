package com.employeemanagement.EmployeeManagementSystem.service.Implementation;

import com.employeemanagement.EmployeeManagementSystem.Exception.ResourceNotFound;
import com.employeemanagement.EmployeeManagementSystem.dto.EmployeeDto;
import com.employeemanagement.EmployeeManagementSystem.entity.Employee;
import lombok.AllArgsConstructor;
import com.employeemanagement.EmployeeManagementSystem.mapper.EmployeeMapper;
import org.springframework.stereotype.Service;
import com.employeemanagement.EmployeeManagementSystem.repository.EmployeeRepository;
import com.employeemanagement.EmployeeManagementSystem.service.EmployeeService;

import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class EmployeeServiceImp implements EmployeeService {

    private EmployeeRepository employeeRepository;
    @Override
    public EmployeeDto createEmployee(EmployeeDto employeeDto) {
       Employee employee= EmployeeMapper.maptoEmployee(employeeDto);
        Employee savedEmployee = employeeRepository.save(employee);
        return EmployeeMapper.maptoEmployeeDto(savedEmployee);
    }


    public EmployeeDto getEmployeeById(int id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFound("Employee not found with id: " + id));

        return EmployeeMapper.maptoEmployeeDto(employee);
    }

    public List<EmployeeDto> getAllEmployees() {
        return employeeRepository.findAll().stream()
                .map(EmployeeMapper::maptoEmployeeDto)
                .collect(Collectors.toList());
    }

    @Override
    public EmployeeDto updateEmployee(int id, EmployeeDto employeeDto) {
    Employee existingEmployee = employeeRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFound("Employee not found with id: " + id));

    existingEmployee.setFirstName(employeeDto.getFirstName());
    existingEmployee.setLastName(employeeDto.getLastName());
    existingEmployee.setEmail(employeeDto.getEmail());
    existingEmployee.setPhoneNumber(employeeDto.getPhoneNumber());
    Employee updatedEmployee = employeeRepository.save(existingEmployee);
        return EmployeeMapper.maptoEmployeeDto(updatedEmployee);
    }

    @Override
    public void deleteEmployee(int id) {
        Employee existingEmployee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFound("Employee not found with id: " + id));

        employeeRepository.delete(existingEmployee);

    }
}
