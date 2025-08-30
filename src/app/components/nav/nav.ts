import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-nav',
  imports: [RouterLink, FormsModule, RouterLinkActive],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {}
