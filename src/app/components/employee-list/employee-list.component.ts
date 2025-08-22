import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html'
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];

  constructor(private service: EmployeeService, private router: Router) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees() {
    this.service.getAll().subscribe(data => {
      this.employees = data;
    });
  }

  onEdit(id: string) {
    this.router.navigate(['/edit', id]);
  }

  onDelete(id: string) {
    if (confirm('Are you sure?')) {
      this.service.delete(id).subscribe(() => {
        this.loadEmployees();
      });
    }
  }

  onAdd() {
    this.router.navigate(['/add']);
  }
}
