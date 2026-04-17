import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface FilterCriteria {
  searchText: string;
  selectedCategory: string;
  maxPrice: number;
}

@Component({
  selector: 'app-product-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-filter.component.html'
})
export class ProductFilterComponent {
  @Output() filterChanged = new EventEmitter<FilterCriteria>();

  searchText = '';
  selectedCategory = 'toutes';
  maxPrice = 2000;

  categories = ['toutes', 'électronique', 'vêtements', 'maison', 'sport'];

  get isDefault(): boolean {
    return this.searchText === '' && this.selectedCategory === 'toutes' && this.maxPrice === 2000;
  }

  onFilter() {
    this.filterChanged.emit({
      searchText: this.searchText,
      selectedCategory: this.selectedCategory,
      maxPrice: this.maxPrice
    });
  }

  reset() {
    this.searchText = '';
    this.selectedCategory = 'toutes';
    this.maxPrice = 2000;
    this.filterChanged.emit({ searchText: '', selectedCategory: 'toutes', maxPrice: 2000 });
  }
}
