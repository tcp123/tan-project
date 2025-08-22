// category-selector.component.ts
import { Component } from '@angular/core';
import { CategoryService } from '../../shared/category.service';

@Component({
  selector: 'app-category-selector',
  templateUrl: './category-selector.component.html'
})
export class CategorySelectorComponent {
  constructor(private categoryService: CategoryService) {}

  onCategoryChange(event: Event) {
    const category = (event.target as HTMLSelectElement).value;
    this.categoryService.updateCategory(category);
  }
}
