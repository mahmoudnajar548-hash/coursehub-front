import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Review } from '../model/review';
import { API_URL } from '../api.config';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private apiUrl = API_URL + '/reviews';

  constructor(private http: HttpClient) { }

  getReviews(): Observable<Review[]> {
    return this.http.get<Review[]>(this.apiUrl);
  }

  getReviewById(id: number): Observable<Review> {
    return this.http.get<Review>(this.apiUrl + '/' + id);
  }

  getReviewsByCourse(courseId: number): Observable<Review[]> {
    return this.http.get<Review[]>(this.apiUrl + '/course/' + courseId);
  }

  addReview(review: Review): Observable<Review> {
    return this.http.post<Review>(this.apiUrl, review);
  }

  updateReview(id: number, review: Review): Observable<Review> {
    return this.http.put<Review>(this.apiUrl + '/' + id, review);
  }

  deleteReview(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/' + id);
  }
}
