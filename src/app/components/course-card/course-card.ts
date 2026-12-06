import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Course } from '../../model/course';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [CommonModule, RouterLink, TruncatePipe],
  templateUrl: './course-card.html',
  styleUrls: ['./course-card.css']
})
export class CourseCardComponent implements OnChanges {
  @Input() course!: Course;
  @Output() deleteCourse = new EventEmitter<number>();
  @Output() selectCourse = new EventEmitter<Course>();

  changeMessage = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['course'] && !changes['course'].firstChange) {
      this.changeMessage = 'Course data updated.';
    }
  }

  onDelete(): void {
    if (this.course.id) {
      this.deleteCourse.emit(this.course.id);
    }
  }

  onSelect(): void {
    this.selectCourse.emit(this.course);
  }
}
