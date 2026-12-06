import { Category } from './category';
import { Instructor } from './instructor';

export interface Course {
  id?: number;
  title: string;
  description: string;
  price: number;
  durationHours: number;
  level: string;
  category?: Category;
  instructor?: Instructor;
  categoryId?: number;
  instructorId?: number;
}
