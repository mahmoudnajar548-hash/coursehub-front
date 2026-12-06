import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Instructor } from '../model/instructor';
import { API_URL } from '../api.config';

@Injectable({
  providedIn: 'root'
})
export class InstructorService {
  private apiUrl = API_URL + '/instructors';

  constructor(private http: HttpClient) { }

  getInstructors(): Observable<Instructor[]> {
    return this.http.get<Instructor[]>(this.apiUrl);
  }

  getInstructorById(id: number): Observable<Instructor> {
    return this.http.get<Instructor>(this.apiUrl + '/' + id);
  }

  getRevenue(id: number): Observable<any> {
    return this.http.get<any>(this.apiUrl + '/' + id + '/revenue');
  }

  addInstructor(instructor: Instructor): Observable<Instructor> {
    return this.http.post<Instructor>(this.apiUrl, instructor);
  }

  updateInstructor(id: number, instructor: Instructor): Observable<Instructor> {
    return this.http.put<Instructor>(this.apiUrl + '/' + id, instructor);
  }

  deleteInstructor(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/' + id);
  }
}
