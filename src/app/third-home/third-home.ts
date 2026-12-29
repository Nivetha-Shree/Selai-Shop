import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-third-home',
  styleUrl: './third-home.scss',
  templateUrl: './third-home.html',
})
export class ThirdHome {
  menuOpen = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

}
