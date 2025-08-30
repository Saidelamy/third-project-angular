import { Component, OnChanges } from '@angular/core';
import { ProductDirective } from '../../Directives/product';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ProductListComponent } from '../product-list-component/product-list-component';
import { Iproduct } from '../../models/iproduct';
import { FormsModule } from '@angular/forms';
import { ProductsService } from '../../services/products-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [ProductDirective, FormsModule, CurrencyPipe, ProductListComponent],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products: Iproduct[];
  searchLetter: string = '';
  selectedCategory: string = 'All';
  filteredProduct: Iproduct[] = [];
  categories: string[] = ['All', 'Electronics', 'Clothes', 'Furniture'];

  constructor(private _ProductsService: ProductsService, private router: Router) {
    this.products = this._ProductsService.getAllProduct();
    this.filteredProduct = this.products;
  }

  productDetails: any = null;

  filteredProducts() {
    this.filteredProduct = this._ProductsService.filterProducts(
      this.products,
      this.selectedCategory
    );
  }

  // ui
  decreaseProduct(product: Iproduct) {
    if (product.quantity > 0) {
      product.quantity--;
    }
  }
  handleViewDetails(id: number) {
    this.router.navigate(['/product', id]);
    console.log(id);
  }
}
