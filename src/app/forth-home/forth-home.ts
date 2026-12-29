import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-forth-home',
  styleUrl: './forth-home.scss',
  templateUrl: './forth-home.html',
})
export class ForthHome {

  menuOpen = false;

  closeMenu() {
    this.menuOpen = false;
  }

}