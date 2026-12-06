import { Routes } from '@angular/router';
import { CategoryListComponent } from './components/category-list/category-list';
import { CategoryFormComponent } from './components/category-form/category-form';
import { CategoryDetailsComponent } from './components/category-details/category-details';
import { InstructorListComponent } from './components/instructor-list/instructor-list';
import { InstructorFormComponent } from './components/instructor-form/instructor-form';
import { InstructorDetailsComponent } from './components/instructor-details/instructor-details';
import { StudentListComponent } from './components/student-list/student-list';
import { StudentFormComponent } from './components/student-form/student-form';
import { StudentDetailsComponent } from './components/student-details/student-details';
import { CourseListComponent } from './components/course-list/course-list';
import { CourseFormComponent } from './components/course-form/course-form';
import { CourseDetailsComponent } from './components/course-details/course-details';
import { EnrollmentListComponent } from './components/enrollment-list/enrollment-list';
import { EnrollmentFormComponent } from './components/enrollment-form/enrollment-form';
import { ReviewListComponent } from './components/review-list/review-list';
import { ReviewFormComponent } from './components/review-form/review-form';

export const routes: Routes = [
  { path: '', redirectTo: 'courses', pathMatch: 'full' },

  { path: 'categories', component: CategoryListComponent },
  { path: 'categories/add', component: CategoryFormComponent },
  { path: 'categories/edit/:id', component: CategoryFormComponent },
  { path: 'categories/:id', component: CategoryDetailsComponent },

  { path: 'instructors', component: InstructorListComponent },
  { path: 'instructors/add', component: InstructorFormComponent },
  { path: 'instructors/edit/:id', component: InstructorFormComponent },
  { path: 'instructors/:id', component: InstructorDetailsComponent },

  { path: 'students', component: StudentListComponent },
  { path: 'students/add', component: StudentFormComponent },
  { path: 'students/edit/:id', component: StudentFormComponent },
  { path: 'students/:id', component: StudentDetailsComponent },

  { path: 'courses', component: CourseListComponent },
  { path: 'courses/add', component: CourseFormComponent },
  { path: 'courses/edit/:id', component: CourseFormComponent },
  { path: 'courses/:id', component: CourseDetailsComponent },

  { path: 'enrollments', component: EnrollmentListComponent },
  { path: 'enrollments/add', component: EnrollmentFormComponent },
  { path: 'enrollments/edit/:id', component: EnrollmentFormComponent },

  { path: 'reviews', component: ReviewListComponent },
  { path: 'reviews/add', component: ReviewFormComponent },
  { path: 'reviews/edit/:id', component: ReviewFormComponent }
];
