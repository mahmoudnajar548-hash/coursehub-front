import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Instructor } from '../../model/instructor';
import { InstructorService } from '../../service/instructor.service';

@Component({
  selector: 'app-instructor-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './instructor-details.html',
  styleUrls: ['./instructor-details.css']
})
export class InstructorDetailsComponent implements OnInit {
  instructor?: Instructor;
  revenue: any;
  errorMessage = '';

  constructor(private route: ActivatedRoute, private instructorService: InstructorService) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.instructorService.getInstructorById(id).subscribe({
      next: (data) => {
        this.instructor = data;
        this.loadRevenue(id);
      },
      error: (err) => this.errorMessage = err.error?.message || 'Instructor not found.'
    });
  }

  loadRevenue(id: number): void {
    this.instructorService.getRevenue(id).subscribe({
      next: (data) => this.revenue = data,
      error: () => this.revenue = null
    });
  }
}
