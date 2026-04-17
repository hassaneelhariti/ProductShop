import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { StockStatusPipe } from '../../pipes/stock-status.pipe';
import { DiscountPipe } from '../../pipes/discount.pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, StockStatusPipe, DiscountPipe],
  templateUrl: './product-card.component.html'
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Input() selected = false;
  @Output() select = new EventEmitter<Product>();
  @Output() addToCart = new EventEmitter<Product>();

  onAddToCart(event: Event) {
    event.stopPropagation();
    this.addToCart.emit(this.product);
  }
}
