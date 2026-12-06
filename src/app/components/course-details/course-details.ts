import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Course } from '../../model/course';
import { Student } from '../../model/student';
import { CourseService } from '../../service/course.service';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './course-details.html',
  styleUrls: ['./course-details.css']
})
export class CourseDetailsComponent implements OnInit, OnDestroy {
  course?: Course;
  students: Student[] = [];
  rating: any;
  errorMessage = '';
  private routeSub?: Subscription;

  constructor(private route: ActivatedRoute, private courseService: CourseService) { }

  ngOnInit(): void {
    this.routeSub = this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.loadCourse(id);
      this.loadStudents(id);
      this.loadRating(id);
    });
  }

  loadCourse(id: number): void {
    this.courseService.getCourseById(id).subscribe({
      next: (data) => { this.course = data; this.errorMessage = ''; },
      error: (err) => { this.errorMessage = err.error?.message || 'Course not found.'; this.course = undefined; }
    });
  }

  loadStudents(id: number): void {
    this.courseService.getCourseStudents(id).subscribe({
      next: (data) => this.students = data,
      error: () => this.students = []
    });
  }

  loadRating(id: number): void {
    this.courseService.getCourseRating(id).subscribe({
      next: (data) => this.rating = data,
      error: () => this.rating = null
    });
  }

  ngOnDestroy(): void {
    if (this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }
}
