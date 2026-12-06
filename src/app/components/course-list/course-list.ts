import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Course } from '../../model/course';
import { CourseService } from '../../service/course.service';
import { CourseCardComponent } from '../course-card/course-card';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, CourseCardComponent],
  templateUrl: './course-list.html',
  styleUrls: ['./course-list.css']
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];
  errorMessage = '';
  successMessage = '';
  selectedCourseTitle = '';
  searchKeyword = '';
  maxPrice = 200;

  constructor(private courseService: CourseService) { }

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.courseService.getCourses().subscribe({
      next: (data) => { this.courses = data; this.errorMessage = ''; },
      error: (err) => { this.errorMessage = err.error?.message || 'Could not load courses.'; }
    });
  }

  onDeleteCourse(id: number): void {
    if (confirm('Delete this course?')) {
      this.courseService.deleteCourse(id).subscribe({
        next: () => { this.successMessage = 'Course deleted.'; this.errorMessage = ''; this.loadCourses(); },
        error: (err) => { this.errorMessage = err.error?.message || 'Could not delete this course.'; this.successMessage = ''; }
      });
    }
  }

  onSelectCourse(course: Course): void {
    this.selectedCourseTitle = course.title;
  }

  search(): void {
    this.courseService.searchCourses(this.searchKeyword, this.maxPrice).subscribe({
      next: (data) => { this.courses = data; this.errorMessage = ''; },
      error: (err) => { this.errorMessage = err.error?.message || 'Search failed.'; }
    });
  }

  reset(): void {
    this.searchKeyword = '';
    this.maxPrice = 200;
    this.loadCourses();
  }
}
