import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product } from './components/product/product';
import { CreditCardPipe } from './pipes/credit-card-pipe';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Product, CreditCardPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('third-project-angular');
}
