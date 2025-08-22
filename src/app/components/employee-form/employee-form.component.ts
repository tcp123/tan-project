import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html'
})
export class EmployeeFormComponent implements OnInit {
  empForm!: FormGroup;
  id!: string;
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private service: EmployeeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.empForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });

    this.id = this.route.snapshot.paramMap.get('id') || '';
    if (this.id) {
      this.isEditMode = true;
      this.service.getById(this.id).subscribe(emp => {
        this.empForm.patchValue(emp);
      });
    }
  }

  onSubmit() {
    if (this.empForm.invalid) return;

    if (this.isEditMode) {
      this.service.update(this.id, this.empForm.value).subscribe(() => {
        this.router.navigate(['/']);
      });
    } else {
      this.service.add(this.empForm.value).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }
}
