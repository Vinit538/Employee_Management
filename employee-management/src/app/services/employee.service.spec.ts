
import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { EmployeeService } from './employee.service';
import { Employee } from '../models/employee';

describe('EmployeeService', () => {

  let service: EmployeeService;
  let httpMock: HttpTestingController;

  const apiUrl = 'http://localhost:9090/api/employees';

  beforeEach(() => {

    TestBed.configureTestingModule({
      providers: [
        EmployeeService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(EmployeeService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all employees', () => {

    // Arrange
    const mockEmployees: Employee[] = [
      {
        id: 1,
        name: 'Vinit',
        email: 'vinit@gmail.com',
        phone: '9876543210',
        gender: 'Male'
      },
      {
        id: 2,
        name: 'Rahul',
        email: 'rahul@gmail.com',
        phone: '9876543211',
        gender: 'Male'
      }
    ];

    // Act
    service.getEmployees().subscribe(employees => {

      // Assert
      expect(employees.length).toBe(2);
      expect(employees[0].name).toBe('Vinit');
      expect(employees[1].name).toBe('Rahul');

    });

    const req = httpMock.expectOne(apiUrl);

    expect(req.request.method).toBe('GET');

    req.flush(mockEmployees);
  });

  it('should add an employee', () => {

    const newEmployee: Employee = {
      name: 'John',
      email: 'john@gmail.com',
      phone: '9876543212',
      gender: 'Male'
    };

    service.addEmployee(newEmployee).subscribe(response => {
      expect(response.name).toBe('John');
      expect(response.email).toBe('john@gmail.com');
    });

    const req = httpMock.expectOne(apiUrl);

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newEmployee);

    req.flush({
      id: 3,
      ...newEmployee
    });
  });

  it('should delete an employee', () => {

    service.deleteEmployee(1).subscribe(response => {
      expect(response).toBeNull();
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);

    expect(req.request.method).toBe('DELETE');

    req.flush(null);
  });

});
