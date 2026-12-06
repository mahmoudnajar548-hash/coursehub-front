import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReviewService } from '../../service/review.service';
import { StudentService } from '../../service/student.service';
import { CourseService } from '../../service/course.service';
import { Student } from '../../model/student';
import { Course } from '../../model/course';

@Component({
  selector: 'app-review-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './review-form.html',
  styleUrls: ['./review-form.css']
})
export class ReviewFormComponent implements OnInit {
  reviewForm: FormGroup;
  isEditMode = false;
  reviewId?: number;
  errorMessage = '';
  students: Student[] = [];
  courses: Course[] = [];

  constructor(
    private fb: FormBuilder,
    private reviewService: ReviewService,
    private studentService: StudentService,
    private courseService: CourseService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.reviewForm = this.fb.group({
      studentId: [null, [Validators.required]],
      courseId: [null, [Validators.required]],
      rating: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
      comment: ['', [Validators.maxLength(1000)]]
    });
  }

  ngOnInit(): void {
    this.studentService.getStudents().subscribe({ next: (data) => this.students = data });
    this.courseService.getCourses().subscribe({ next: (data) => this.courses = data });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.reviewId = Number(id);
      this.reviewService.getReviewById(this.reviewId).subscribe({
        next: (data) => {
          this.reviewForm.patchValue({
            studentId: data.student?.id,
            courseId: data.course?.id,
            rating: data.rating,
            comment: data.comment
          });
          this.reviewForm.get('studentId')?.disable();
          this.reviewForm.get('courseId')?.disable();
        },
        error: (err) => this.errorMessage = err.error?.message || 'Review not found.'
      });
    }
  }

  onSubmit(): void {
    if (this.reviewForm.invalid) { this.reviewForm.markAllAsTouched(); return; }
    if (this.isEditMode && this.reviewId) {
      const payload = { rating: this.reviewForm.get('rating')?.value, comment: this.reviewForm.get('comment')?.value };
      this.reviewService.updateReview(this.reviewId, payload as any).subscribe({
        next: () => this.router.navigate(['/reviews']),
        error: (err) => this.errorMessage = err.error?.message || 'Could not update the review.'
      });
    } else {
      const payload = this.reviewForm.value;
      this.reviewService.addReview(payload).subscribe({
        next: () => this.router.navigate(['/reviews']),
        error: (err) => this.errorMessage = err.error?.message || 'Could not create the review.'
      });
    }
  }
}
