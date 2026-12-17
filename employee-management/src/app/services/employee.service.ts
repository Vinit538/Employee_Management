import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee';


@Injectable({
    providedIn: 'root'
})

export class EmployeeService {

    private http = inject(HttpClient);

    private apiUrl = 'http://localhost:9090/api/employees';

    //save employee
    addEmployee(employee: Employee): Observable<Employee> { 
        return this.http.post<Employee>(this.apiUrl, employee);
    }
    //get all employees
    getEmployees(): Observable<Employee[]> {
        return this.http.get<Employee[]>(this.apiUrl);
    }
    //Delete employee
    deleteEmployee(id: number): Observable<void> {
       return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
