import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Review } from '../../model/review';
import { ReviewService } from '../../service/review.service';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-review-list',
  standalone: true,
  imports: [CommonModule, RouterLink, TruncatePipe],
  templateUrl: './review-list.html',
  styleUrls: ['./review-list.css']
})
export class ReviewListComponent implements OnInit {
  reviews: Review[] = [];
  errorMessage = '';
  successMessage = '';

  constructor(private reviewService: ReviewService) { }

  ngOnInit(): void {
    this.loadReviews();
  }

  loadReviews(): void {
    this.reviewService.getReviews().subscribe({
      next: (data) => { this.reviews = data; this.errorMessage = ''; },
      error: (err) => { this.errorMessage = err.error?.message || 'Could not load reviews.'; }
    });
  }

  deleteReview(id: number | undefined): void {
    if (!id) { return; }
    if (confirm('Delete this review?')) {
      this.reviewService.deleteReview(id).subscribe({
        next: () => { this.successMessage = 'Review deleted.'; this.errorMessage = ''; this.loadReviews(); },
        error: (err) => { this.errorMessage = err.error?.message || 'Could not delete this review.'; this.successMessage = ''; }
      });
    }
  }
}

