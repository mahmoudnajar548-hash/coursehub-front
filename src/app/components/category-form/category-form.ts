import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CategoryService } from '../../service/category.service';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './category-form.html',
  styleUrls: ['./category-form.css']
})
export class CategoryFormComponent implements OnInit {
  categoryForm: FormGroup;
  isEditMode = false;
  categoryId?: number;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.categoryForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
      description: ['', [Validators.maxLength(255)]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.categoryId = Number(id);
      this.categoryService.getCategoryById(this.categoryId).subscribe({
        next: (data) => this.categoryForm.patchValue(data),
        error: (err) => this.errorMessage = err.error?.message || 'Category not found.'
      });
    }
  }

  onSubmit(): void {
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }
    const category = this.categoryForm.value;
    if (this.isEditMode && this.categoryId) {
      this.categoryService.updateCategory(this.categoryId, category).subscribe({
        next: () => this.router.navigate(['/categories']),
        error: (err) => this.errorMessage = err.error?.message || 'Could not update the category.'
      });
    } else {
      this.categoryService.addCategory(category).subscribe({
        next: () => this.router.navigate(['/categories']),
        error: (err) => this.errorMessage = err.error?.message || 'Could not create the category.'
      });
    }
  }
}
