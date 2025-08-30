import { Component } from '@angular/core';
import { ProductDirective } from '../../Directives/product';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { CreditCardPipe } from '../../pipes/credit-card-pipe';
import { ProductListComponent } from '../product-list-component/product-list-component';

@Component({
  selector: 'app-product',
  imports: [ProductDirective, CurrencyPipe, DatePipe, CreditCardPipe, ProductListComponent],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products: any[] = [
    {
      id: 1,
      name: 'Prod 1',
      quantity: 5,
      price: 100,
      date: new Date(),
      creditCardNumber: '1234567812345678',
      img: 'imgs/OIP (2).webp',
    },
    {
      id: 2,
      name: 'Prod 2',
      quantity: 8,
      price: 250,
      date: new Date(),
      creditCardNumber: '9876543210987654',
      img: 'imgs/OIP (2).webp',
    },
    {
      id: 3,
      name: 'Prod 3',
      quantity: 10,
      price: 300,
      date: new Date(),
      creditCardNumber: '1111222233334444',
      img: 'imgs/OIP (2).webp',
    },
    {
      id: 4,
      name: 'Prod 4',
      quantity: 1,
      price: 500,
      date: new Date(),
      creditCardNumber: '5555666677778888',
      img: 'imgs/OIP (2).webp',
    },
  ];

  productDetails: any = null;

  // push if it array of product but = because this is obj for only one product
  handleViewDetails(product: any) {
    this.productDetails = product;
    console.log(`${product.name}`);
  }
}
