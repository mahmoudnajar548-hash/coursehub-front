import { Course } from './course';
import { Student } from './student';

export interface Review {
  id?: number;
  student?: Student;
  course?: Course;
  studentId?: number;
  courseId?: number;
  rating: number;
  comment: string;
  createdAt?: string;
}
