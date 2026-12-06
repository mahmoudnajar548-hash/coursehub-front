import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Category } from '../../model/category';
import { CategoryService } from '../../service/category.service';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule, RouterLink, TruncatePipe],
  templateUrl: './category-list.html',
  styleUrls: ['./category-list.css']
})
export class CategoryListComponent implements OnInit {
  categories: Category[] = [];
  errorMessage = '';
  successMessage = '';

  constructor(private categoryService: CategoryService) { }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
        this.errorMessage = '';
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Could not load categories.';
      }
    });
  }

  deleteCategory(id: number | undefined): void {
    if (!id) { return; }
    if (confirm('Delete this category?')) {
      this.categoryService.deleteCategory(id).subscribe({
        next: () => {
          this.successMessage = 'Category deleted.';
          this.errorMessage = '';
          this.loadCategories();
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Could not delete this category.';
          this.successMessage = '';
        }
      });
    }
  }
}

