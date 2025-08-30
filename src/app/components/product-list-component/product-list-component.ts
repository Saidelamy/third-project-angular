import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CreditCardPipe } from '../../pipes/credit-card-pipe';

@Component({
  selector: 'app-product-list-component',
  imports: [CurrencyPipe, DatePipe, CreditCardPipe],
  templateUrl: './product-list-component.html',
  styleUrl: './product-list-component.css',
})
export class ProductListComponent {
  @Input() product: any;
}
