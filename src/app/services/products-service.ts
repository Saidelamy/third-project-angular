import { Injectable } from '@angular/core';
import { Iproduct } from '../models/iproduct';
import { Store } from '../models/store';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  products: Iproduct[];
  searchLetter: string = '';
  selectedCategory: string = 'All';
  categories: string[] = ['All', 'Electronics', 'Clothes', 'Furniture'];

  constructor() {
    this.products = [
      {
        id: 1,
        name: 'hp',
        quantity: 5,
        price: 300,
        categoryId: 1,
        image: 'images/card1.jpg',
      },
      {
        id: 2,
        name: 'lenovo',
        quantity: 5,
        price: 500,
        image: 'images/card1.jpg',
        categoryId: 1,
      },
      {
        id: 3,
        name: 't-shirt',
        quantity: 13,
        price: 250,
        image: 'images/card1.jpg',
        categoryId: 2,
      },
    ];
  }

  productDetails: any = null;

  getAllProduct(): Iproduct[] {
    return this.products;
  }

  getProductByID(prodID: number): Iproduct | null {
    return this.products.find((p) => p.id === prodID) || null;
  }

  getProductByCatId(categoryName: string): number {
    switch (categoryName) {
      case 'Electronics':
        return 1;
      case 'Clothes':
        return 2;
      case 'Furniture':
        return 3;
      default:
        return -1;
    }
  }

  filterProducts(products: Iproduct[], selectedCategory: string): Iproduct[] {
    let result = products;
    if (selectedCategory !== 'All') {
      const catId = this.getProductByCatId(selectedCategory);
      result = result.filter((p) => p.categoryId === catId);
    }
    return result;
  }
}
