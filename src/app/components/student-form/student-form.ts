import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StudentService } from '../../service/student.service';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './student-form.html',
  styleUrls: ['./student-form.css']
})
export class StudentFormComponent implements OnInit {
  studentForm: FormGroup;
  isEditMode = false;
  studentId?: number;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.studentForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      birthDate: ['']
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.studentId = Number(id);
      this.studentService.getStudentById(this.studentId).subscribe({
        next: (data) => this.studentForm.patchValue(data),
        error: (err) => this.errorMessage = err.error?.message || 'Student not found.'
      });
    }
  }

  onSubmit(): void {
    if (this.studentForm.invalid) { this.studentForm.markAllAsTouched(); return; }
    const student = this.studentForm.value;
    if (this.isEditMode && this.studentId) {
      this.studentService.updateStudent(this.studentId, student).subscribe({
        next: () => this.router.navigate(['/students']),
        error: (err) => this.errorMessage = err.error?.message || 'Could not update the student.'
      });
    } else {
      this.studentService.addStudent(student).subscribe({
        next: () => this.router.navigate(['/students']),
        error: (err) => this.errorMessage = err.error?.message || 'Could not create the student.'
      });
    }
  }
}
