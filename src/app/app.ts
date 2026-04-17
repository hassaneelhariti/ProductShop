import { Component } from '@angular/core';
import { CommonModule, DatePipe, CurrencyPipe, DecimalPipe } from '@angular/common';
import { Product, CartItem, ProductCategory } from './models/product.model';
import { ProductFilterComponent, FilterCriteria } from './components/product-filter/product-filter.component';
import { ProductListComponent } from './components/product-list/product-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ProductFilterComponent, ProductListComponent],
  templateUrl: './app.html'
})
export class AppComponent {
  products: Product[] = [
    {
      id: 1, name: 'Smartphone XPro 15', brand: 'TechVision', category: ProductCategory.ELECTRONIQUE,
      price: 799, originalPrice: 999, stock: 15, rating: 4.6, reviewCount: 342,
      description: 'Le dernier flagship avec 5G.',
      tags: ['5G', 'OLED', '128Go', 'NFC', 'Rapide']
    },
    {
      id: 2, name: 'Jean Slim Fit', brand: 'ModaStyle', category: ProductCategory.VETEMENT,
      price: 49, originalPrice: 79, stock: 8, rating: 4.1, reviewCount: 85,
      description: 'Jean confortable pour toutes les occasions.',
      tags: ['denim', 'slim', 'casual']
    },
    {
      id: 3, name: 'Cafetière Express', brand: 'HomeDelux', category: ProductCategory.MAISON,
      price: 129, stock: 0, rating: 3.8, reviewCount: 210,
      description: 'Préparez votre café en 30 secondes.',
      tags: ['café', 'maison', 'électroménager']
    },
    {
      id: 4, name: 'Vélo de Route Pro', brand: 'SpeedRide', category: ProductCategory.SPORT,
      price: 1199, originalPrice: 1499, stock: 3, rating: 4.9, reviewCount: 47,
      description: 'Cadre carbone léger pour la performance.',
      tags: ['cyclisme', 'carbone', 'route']
    },
    {
      id: 5, name: 'Écouteurs BT 500', brand: 'SoundMax', category: ProductCategory.ELECTRONIQUE,
      price: 89, originalPrice: 120, stock: 25, rating: 4.3, reviewCount: 178,
      description: 'Son immersif avec réduction de bruit active.',
      tags: ['bluetooth', 'ANC', 'audio']
    }
  ];

  selectedProduct: Product | null = null;
  cart: CartItem[] = [];

  searchText = '';
  selectedCategory = 'toutes';
  maxPrice = 2000;

  today = new Date();

  get cartTotal(): number {
    return this.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  get filteredProducts(): Product[] {
    return this.products.filter(p => {
      const matchText = !this.searchText ||
        p.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        p.brand.toLowerCase().includes(this.searchText.toLowerCase());
      const matchCat = this.selectedCategory === 'toutes' || p.category === this.selectedCategory;
      const matchPrice = p.price <= this.maxPrice;
      return matchText && matchCat && matchPrice;
    });
  }

  onFilterChanged(criteria: FilterCriteria) {
    this.searchText = criteria.searchText;
    this.selectedCategory = criteria.selectedCategory;
    this.maxPrice = criteria.maxPrice;
  }

  onProductSelected(p: Product) {
    this.selectedProduct = p;
  }

  onAddToCart(p: Product) {
    const existing = this.cart.find(item => item.product.id === p.id);
    if (existing) {
      existing.quantity++;
    } else {
      this.cart.push({ product: p, quantity: 1 });
    }
  }
}
