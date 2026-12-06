import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EnrollmentService } from '../../service/enrollment.service';
import { StudentService } from '../../service/student.service';
import { CourseService } from '../../service/course.service';
import { Student } from '../../model/student';
import { Course } from '../../model/course';

@Component({
  selector: 'app-enrollment-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './enrollment-form.html',
  styleUrls: ['./enrollment-form.css']
})
export class EnrollmentFormComponent implements OnInit {
  enrollmentForm: FormGroup;
  isEditMode = false;
  enrollmentId?: number;
  errorMessage = '';
  students: Student[] = [];
  courses: Course[] = [];
  statuses = ['ACTIVE', 'COMPLETED', 'CANCELLED'];

  constructor(
    private fb: FormBuilder,
    private enrollmentService: EnrollmentService,
    private studentService: StudentService,
    private courseService: CourseService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.enrollmentForm = this.fb.group({
      studentId: [null, [Validators.required]],
      courseId: [null, [Validators.required]],
      progress: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
      status: ['ACTIVE', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.studentService.getStudents().subscribe({ next: (data) => this.students = data });
    this.courseService.getCourses().subscribe({ next: (data) => this.courses = data });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.enrollmentId = Number(id);
      this.enrollmentService.getEnrollmentById(this.enrollmentId).subscribe({
        next: (data) => {
          this.enrollmentForm.patchValue({
            studentId: data.student?.id,
            courseId: data.course?.id,
            progress: data.progress,
            status: data.status
          });
          this.enrollmentForm.get('studentId')?.disable();
          this.enrollmentForm.get('courseId')?.disable();
        },
        error: (err) => this.errorMessage = err.error?.message || 'Enrollment not found.'
      });
    }
  }

  onSubmit(): void {
    if (this.enrollmentForm.invalid) { this.enrollmentForm.markAllAsTouched(); return; }
    if (this.isEditMode && this.enrollmentId) {
      const payload = { progress: this.enrollmentForm.get('progress')?.value, status: this.enrollmentForm.get('status')?.value };
      this.enrollmentService.updateEnrollment(this.enrollmentId, payload as any).subscribe({
        next: () => this.router.navigate(['/enrollments']),
        error: (err) => this.errorMessage = err.error?.message || 'Could not update the enrollment.'
      });
    } else {
      const payload = { studentId: this.enrollmentForm.value.studentId, courseId: this.enrollmentForm.value.courseId };
      this.enrollmentService.addEnrollment(payload as any).subscribe({
        next: () => this.router.navigate(['/enrollments']),
        error: (err) => this.errorMessage = err.error?.message || 'Could not create the enrollment.'
      });
    }
  }
}
