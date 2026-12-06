import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Enrollment } from '../../model/enrollment';
import { EnrollmentService } from '../../service/enrollment.service';

@Component({
  selector: 'app-enrollment-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './enrollment-list.html',
  styleUrls: ['./enrollment-list.css']
})
export class EnrollmentListComponent implements OnInit {
  enrollments: Enrollment[] = [];
  errorMessage = '';
  successMessage = '';

  constructor(private enrollmentService: EnrollmentService) { }

  ngOnInit(): void {
    this.loadEnrollments();
  }

  loadEnrollments(): void {
    this.enrollmentService.getEnrollments().subscribe({
      next: (data) => { this.enrollments = data; this.errorMessage = ''; },
      error: (err) => { this.errorMessage = err.error?.message || 'Could not load enrollments.'; }
    });
  }

  deleteEnrollment(id: number | undefined): void {
    if (!id) { return; }
    if (confirm('Delete this enrollment?')) {
      this.enrollmentService.deleteEnrollment(id).subscribe({
        next: () => { this.successMessage = 'Enrollment deleted.'; this.errorMessage = ''; this.loadEnrollments(); },
        error: (err) => { this.errorMessage = err.error?.message || 'Could not delete this enrollment.'; this.successMessage = ''; }
      });
    }
  }
}
