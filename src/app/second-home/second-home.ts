
import { Component } from '@angular/core';

@Component({
  selector: 'app-second-home',
  standalone: true,
  imports: [],
  templateUrl: './second-home.html',
  styleUrl: './second-home.scss'
})
export class SecondHome {

  cartCount = 0;

  collections = [
    {
      name: 'Kanjeevaram',
      subtitle: 'Grace in every thread',
      image: 'saree3.jpg'
    },
    {
      name: 'Banarasi',
      subtitle: 'A legacy of luxury',
      image: 'saree4.jpg'
    },
    {
      name: 'Chanderi',
      subtitle: 'Light. Elegant. Timeless.',
      image: 'saree5.jpg'
    }
  ];

  products = [
    {
      name: 'Royal Lavender Silk',
      category: 'Kanjeevaram Silk',
      price: 12500,
      image: 'saree6.jpg'
    },
    {
      name: 'Midnight Blue Elegance',
      category: 'Banarasi Silk',
      price: 9800,
      image: 'saree7.jpg'
    },
    {
      name: 'Ivory Gold Classic',
      category: 'Chanderi Silk',
      price: 7500,
      image: 'saree8.jpg'
    }
  ];

  addToCart(): void {
    this.cartCount++;
  }

}
