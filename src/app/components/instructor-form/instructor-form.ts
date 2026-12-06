import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { InstructorService } from '../../service/instructor.service';

@Component({
  selector: 'app-instructor-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './instructor-form.html',
  styleUrls: ['./instructor-form.css']
})
export class InstructorFormComponent implements OnInit {
  instructorForm: FormGroup;
  isEditMode = false;
  instructorId?: number;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private instructorService: InstructorService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.instructorForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      bio: ['', [Validators.maxLength(1000)]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.instructorId = Number(id);
      this.instructorService.getInstructorById(this.instructorId).subscribe({
        next: (data) => this.instructorForm.patchValue(data),
        error: (err) => this.errorMessage = err.error?.message || 'Instructor not found.'
      });
    }
  }

  onSubmit(): void {
    if (this.instructorForm.invalid) { this.instructorForm.markAllAsTouched(); return; }
    const instructor = this.instructorForm.value;
    if (this.isEditMode && this.instructorId) {
      this.instructorService.updateInstructor(this.instructorId, instructor).subscribe({
        next: () => this.router.navigate(['/instructors']),
        error: (err) => this.errorMessage = err.error?.message || 'Could not update the instructor.'
      });
    } else {
      this.instructorService.addInstructor(instructor).subscribe({
        next: () => this.router.navigate(['/instructors']),
        error: (err) => this.errorMessage = err.error?.message || 'Could not create the instructor.'
      });
    }
  }
}
