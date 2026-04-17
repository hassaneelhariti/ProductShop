import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'stockStatus', standalone: true })
export class StockStatusPipe implements PipeTransform {
  transform(stock: number): string {
    if (stock > 10) return 'En stock';
    if (stock >= 1) return 'Stock limité';
    return 'Rupture de stock';
  }
}
