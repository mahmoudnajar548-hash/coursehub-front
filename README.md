# CourseHub Frontend (DS2 - Angular)

Angular frontend for the CourseHub DS1 Spring Boot project.

## Business context

CourseHub is an online course platform. The application manages:

- **Categories**: course topics (name, description)
- **Instructors**: teachers who publish courses (name, email, bio)
- **Courses**: published courses linked to one category and one instructor (title, price, duration, level)
- **Students**: learners registered on the platform
- **Enrollments**: a student enrolled in a course, with progress and status (`ACTIVE`, `COMPLETED`, `CANCELLED`)
- **Reviews**: a rating and comment left by an enrolled student for a course

The frontend consumes the existing DS1 REST API. It does not duplicate business rules; the backend remains the source of truth for validation, conflicts, and domain rules.

## Technologies

- Angular (standalone components)
- TypeScript
- HTML / CSS
- Angular Router
- HttpClient
- Reactive Forms / FormsModule

## Project structure

```text
src/app/
  components/
    category-list/ category-form/ category-details/
    instructor-list/ instructor-form/ instructor-details/
    student-list/ student-form/ student-details/
    course-list/ course-form/ course-details/
    course-card/              (child component: @Input/@Output)
    enrollment-list/ enrollment-form/
    review-list/ review-form/
  model/
    category.ts  instructor.ts  course.ts  student.ts  enrollment.ts  review.ts
  service/
    category.service.ts  instructor.service.ts  course.service.ts
    student.service.ts   enrollment.service.ts  review.service.ts
  pipes/
    truncate.pipe.ts          (custom pipe)
  api.config.ts               (backend URL)
  app.routes.ts
  app.ts / app.html / app.css / app.config.ts
```

## Angular routes

| Route | View | Description |
|---|---|---|
| `/courses` | Course list | List/search courses, select/delete via child component |
| `/courses/add` | Course form | Create a course |
| `/courses/edit/:id` | Course form | Edit a course |
| `/courses/:id` | Course details | Course data, rating, enrolled students |
| `/categories` | Category list | List categories |
| `/categories/add` | Category form | Create a category |
| `/categories/edit/:id` | Category form | Edit a category |
| `/categories/:id` | Category details | Category data |
| `/instructors` | Instructor list | List instructors |
| `/instructors/add` | Instructor form | Create an instructor |
| `/instructors/edit/:id` | Instructor form | Edit an instructor |
| `/instructors/:id` | Instructor details | Instructor data + revenue |
| `/students` | Student list | List students |
| `/students/add` | Student form | Create a student |
| `/students/edit/:id` | Student form | Edit a student |
| `/students/:id` | Student details | Student data + enrollments |
| `/enrollments` | Enrollment list | List enrollments |
| `/enrollments/add` | Enrollment form | Enroll a student in a course |
| `/enrollments/edit/:id` | Enrollment form | Update progress/status |
| `/reviews` | Review list | List reviews |
| `/reviews/add` | Review form | Create a review |
| `/reviews/edit/:id` | Review form | Edit rating/comment |

Default route: `/` redirects to `/courses`.

## Backend connection configuration

The backend base URL is configured in:

```ts
// src/app/api.config.ts
export const API_URL = 'http://localhost:8082/api';
```

Change the port if your Spring Boot backend runs on another port (for example `8080` or `8081`).

### Start the backend (DS1)

From the DS1 project (`coursehub`):

```powershell
# MySQL/XAMPP (default profile)
mvn spring-boot:run "-Dspring-boot.run.arguments=--server.port=8082"

# or H2 demo profile (no MySQL needed)
mvn spring-boot:run "-Dspring-boot.run.arguments=--server.port=8082 --spring.profiles.active=demo"
```

The backend must allow requests from the Angular dev server. The DS1 project includes a CORS configuration (`CorsConfig`) allowing `http://localhost:4200` on `/api/**`.

## Run the Angular app

```powershell
npm install
npm start
# or: ng serve
```

Open `http://localhost:4200`.

## Concepts covered (DS2)

- **Routing / navigation**: routes for list/add/edit/details views, `routerLink`, `router-outlet`.
- **Data binding**: interpolation (`{{ }}`), property binding (`[routerLink]`, `[ngClass]`, `[disabled]`), event binding (`(click)`, `(ngSubmit)`), two-way binding (`[(ngModel)]` for course search).
- **Directives**: structural `*ngIf`, `*ngFor`; attribute `ngClass`.
- **Component communication**: `CourseCardComponent` receives a course with `@Input()` and emits actions with `@Output()` + `EventEmitter`; `CourseListComponent` is the parent.
- **Pipes**: built-in (`uppercase`, `date`, `currency`) and custom `truncate` pipe.
- **Lifecycle hooks**: `ngOnInit` in components; `ngOnChanges` in `CourseCardComponent`; `ngOnDestroy` in `CourseDetailsComponent` (unsubscribes route params).
- **Forms**: reactive forms for add/edit with validation and error messages, connected to backend.
- **Services / HttpClient**: one service per entity, CRUD via DS1 REST APIs, basic HTTP error handling in components.
