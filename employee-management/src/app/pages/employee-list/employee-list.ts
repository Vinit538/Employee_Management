
import { Component, OnInit, inject, signal, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList implements OnInit {

  private employeeService = inject(EmployeeService);
  private cdr = inject(ChangeDetectorRef);

  employees: Employee[] = [];

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    console.info('Loading employees...');
    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        console.info('Employees Api  request successful:');
        console.table(data);
        this.employees = [...data];
        this.cdr.detectChanges();
        console.info('Employees loaded successfully.');
      },
      error: (error) => {
        console.error('GET API Error:', error);
      }
    });
  }

  deleteEmployee(id: number): void {
    if (confirm('Are you sure you want to delete?')) {
      this.employeeService.deleteEmployee(id).subscribe({
        next: () => {
          alert('Employee deleted successfully');
          this.loadEmployees();
        },
        error: (error) => {
          console.error(error);
        }
      });
    }
  }
 
}
