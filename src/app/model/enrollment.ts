import { Course } from './course';
import { Student } from './student';

export interface Enrollment {
  id?: number;
  student?: Student;
  course?: Course;
  studentId?: number;
  courseId?: number;
  enrolledAt?: string;
  progress: number;
  status: string;
}
