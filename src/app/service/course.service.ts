import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Course } from '../model/course';
import { Student } from '../model/student';
import { API_URL } from '../api.config';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private apiUrl = API_URL + '/courses';

  constructor(private http: HttpClient) { }

  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.apiUrl);
  }

  getCourseById(id: number): Observable<Course> {
    return this.http.get<Course>(this.apiUrl + '/' + id);
  }

  addCourse(course: Course): Observable<Course> {
    return this.http.post<Course>(this.apiUrl, course);
  }

  updateCourse(id: number, course: Course): Observable<Course> {
    return this.http.put<Course>(this.apiUrl + '/' + id, course);
  }

  deleteCourse(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/' + id);
  }

  searchCourses(keyword: string, maxPrice: number): Observable<Course[]> {
    return this.http.get<Course[]>(this.apiUrl + '/search?keyword=' + keyword + '&maxPrice=' + maxPrice);
  }

  getPopularCourses(limit: number): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl + '/popular?limit=' + limit);
  }

  getCourseStudents(id: number): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl + '/' + id + '/students');
  }

  getCourseRating(id: number): Observable<any> {
    return this.http.get<any>(this.apiUrl + '/' + id + '/rating');
  }
}
