import { Routes } from '@angular/router';
import { Product } from './components/product/product';
import { AboutUs } from './components/about-us/about-us';
import { ContactUs } from './components/contact-us/contact-us';
import { ProductListComponent } from './components/product-list-component/product-list-component';
import { Notfound } from './components/notfound/notfound';
import { Login } from './components/login/login';
import { Register } from './components/register/register';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Product },
  { path: 'about', component: AboutUs },
  { path: 'contact', component: ContactUs },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'product/:id', component: ProductListComponent },
  { path: '**', component: Notfound },
];
