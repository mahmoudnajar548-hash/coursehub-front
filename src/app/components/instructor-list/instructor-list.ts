import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Instructor } from '../../model/instructor';
import { InstructorService } from '../../service/instructor.service';

@Component({
  selector: 'app-instructor-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './instructor-list.html',
  styleUrls: ['./instructor-list.css']
})
export class InstructorListComponent implements OnInit {
  instructors: Instructor[] = [];
  errorMessage = '';
  successMessage = '';

  constructor(private instructorService: InstructorService) { }

  ngOnInit(): void {
    this.loadInstructors();
  }

  loadInstructors(): void {
    this.instructorService.getInstructors().subscribe({
      next: (data) => { this.instructors = data; this.errorMessage = ''; },
      error: (err) => { this.errorMessage = err.error?.message || 'Could not load instructors.'; }
    });
  }

  deleteInstructor(id: number | undefined): void {
    if (!id) { return; }
    if (confirm('Delete this instructor?')) {
      this.instructorService.deleteInstructor(id).subscribe({
        next: () => { this.successMessage = 'Instructor deleted.'; this.errorMessage = ''; this.loadInstructors(); },
        error: (err) => { this.errorMessage = err.error?.message || 'Could not delete this instructor.'; this.successMessage = ''; }
      });
    }
  }
}
