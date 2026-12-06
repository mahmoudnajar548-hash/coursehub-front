import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Student } from '../../model/student';
import { StudentService } from '../../service/student.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './student-list.html',
  styleUrls: ['./student-list.css']
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  errorMessage = '';
  successMessage = '';

  constructor(private studentService: StudentService) { }

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getStudents().subscribe({
      next: (data) => { this.students = data; this.errorMessage = ''; },
      error: (err) => { this.errorMessage = err.error?.message || 'Could not load students.'; }
    });
  }

  deleteStudent(id: number | undefined): void {
    if (!id) { return; }
    if (confirm('Delete this student?')) {
      this.studentService.deleteStudent(id).subscribe({
        next: () => { this.successMessage = 'Student deleted.'; this.errorMessage = ''; this.loadStudents(); },
        error: (err) => { this.errorMessage = err.error?.message || 'Could not delete this student.'; this.successMessage = ''; }
      });
    }
  }
}
