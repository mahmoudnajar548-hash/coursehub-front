import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CourseService } from '../../service/course.service';
import { CategoryService } from '../../service/category.service';
import { InstructorService } from '../../service/instructor.service';
import { Category } from '../../model/category';
import { Instructor } from '../../model/instructor';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './course-form.html',
  styleUrls: ['./course-form.css']
})
export class CourseFormComponent implements OnInit {
  courseForm: FormGroup;
  isEditMode = false;
  courseId?: number;
  errorMessage = '';
  categories: Category[] = [];
  instructors: Instructor[] = [];
  levels = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'];

  constructor(
    private fb: FormBuilder,
    private courseService: CourseService,
    private categoryService: CategoryService,
    private instructorService: InstructorService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.courseForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]],
      description: ['', [Validators.maxLength(2000)]],
      price: [0, [Validators.required, Validators.min(0)]],
      durationHours: [1, [Validators.required, Validators.min(1), Validators.max(1000)]],
      level: ['BEGINNER', [Validators.required]],
      categoryId: [null, [Validators.required]],
      instructorId: [null, [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadCategories();
    this.loadInstructors();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.courseId = Number(id);
      this.courseService.getCourseById(this.courseId).subscribe({
        next: (data) => {
          this.courseForm.patchValue({
            title: data.title,
            description: data.description,
            price: data.price,
            durationHours: data.durationHours,
            level: data.level,
            categoryId: data.category?.id,
            instructorId: data.instructor?.id
          });
        },
        error: (err) => this.errorMessage = err.error?.message || 'Course not found.'
      });
    }
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (data) => this.categories = data,
      error: () => this.errorMessage = 'Could not load categories.'
    });
  }

  loadInstructors(): void {
    this.instructorService.getInstructors().subscribe({
      next: (data) => this.instructors = data,
      error: () => this.errorMessage = 'Could not load instructors.'
    });
  }

  onSubmit(): void {
    if (this.courseForm.invalid) { this.courseForm.markAllAsTouched(); return; }
    const course = this.courseForm.value;
    if (this.isEditMode && this.courseId) {
      this.courseService.updateCourse(this.courseId, course).subscribe({
        next: () => this.router.navigate(['/courses']),
        error: (err) => this.errorMessage = err.error?.message || 'Could not update the course.'
      });
    } else {
      this.courseService.addCourse(course).subscribe({
        next: () => this.router.navigate(['/courses']),
        error: (err) => this.errorMessage = err.error?.message || 'Could not create the course.'
      });
    }
  }
}
