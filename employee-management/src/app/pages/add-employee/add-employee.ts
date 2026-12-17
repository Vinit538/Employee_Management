import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css'
})
export class AddEmployee {

  private employeeService = inject(EmployeeService);
  private router = inject(Router);

  employee: Employee = {
    name: '',
    email: '',
    phone: '',
    gender: ''
  };

  saveEmployee() {

    this.employeeService.addEmployee(this.employee)
      .subscribe({
        next: (response) => {
          alert('Employee saved successfully!');

          this.employee = {
            name: '',
            email: '',
            phone: '',
            gender: ''
          };

          this.router.navigate(['/employee-list']);
        },

        error: (error) => {
          console.error(error);
          alert('Unable to save employee');
        }
      });
  }
}
