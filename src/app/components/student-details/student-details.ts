import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Student } from '../../model/student';
import { StudentService } from '../../service/student.service';
import { EnrollmentService } from '../../service/enrollment.service';
import { Enrollment } from '../../model/enrollment';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './student-details.html',
  styleUrls: ['./student-details.css']
})
export class StudentDetailsComponent implements OnInit {
  student?: Student;
  enrollments: Enrollment[] = [];
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private studentService: StudentService,
    private enrollmentService: EnrollmentService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.studentService.getStudentById(id).subscribe({
      next: (data) => { this.student = data; this.loadEnrollments(id); },
      error: (err) => this.errorMessage = err.error?.message || 'Student not found.'
    });
  }

  loadEnrollments(studentId: number): void {
    this.enrollmentService.getEnrollmentsByStudent(studentId).subscribe({
      next: (data) => this.enrollments = data,
      error: () => this.enrollments = []
    });
  }
}
