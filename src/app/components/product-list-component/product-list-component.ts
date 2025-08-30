import { CurrencyPipe } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../services/products-service';
import { Iproduct } from '../../models/iproduct';

@Component({
  selector: 'app-product-list-component',
  imports: [CurrencyPipe],
  templateUrl: './product-list-component.html',
  styleUrl: './product-list-component.css',
})
export class ProductListComponent implements OnInit {
  eachProduct: Iproduct | null = null;
  id: number = 0;
  constructor(private _activeRoute: ActivatedRoute, private _productService: ProductsService) {}

  ngOnInit(): void {
    this.id = Number(this._activeRoute.snapshot.paramMap.get('id'));
    this.eachProduct = this._productService.getProductByID(this.id);
  }
  @Input() product: any;
}
