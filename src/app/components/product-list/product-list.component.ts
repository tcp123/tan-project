// product-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../shared/category.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {
  selectedCategory = 'All';
  allProducts = [
    { name: 'Harry Potter', category: 'Books' },
    { name: 'Lord of the Rings', category: 'Books' },
    { name: 'Inception', category: 'Movies' },
    { name: 'Interstellar', category: 'Movies' }
  ];

  filteredProducts: string[] = [];

  constructor(private categoryService: CategoryService) {}

  ngOnInit() {
    this.categoryService.selectedCategory$.subscribe(category => {
      this.selectedCategory = category;
      this.filteredProducts = this.allProducts
        .filter(p => category === 'All' || p.category === category)
        .map(p => p.name);
    });
  }
}
