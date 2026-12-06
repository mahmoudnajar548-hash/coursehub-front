import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Category } from '../../model/category';
import { CategoryService } from '../../service/category.service';

@Component({
  selector: 'app-category-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './category-details.html',
  styleUrls: ['./category-details.css']
})
export class CategoryDetailsComponent implements OnInit {
  category?: Category;
  errorMessage = '';

  constructor(private route: ActivatedRoute, private categoryService: CategoryService) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.categoryService.getCategoryById(id).subscribe({
      next: (data) => this.category = data,
      error: (err) => this.errorMessage = err.error?.message || 'Category not found.'
    });
  }
}
