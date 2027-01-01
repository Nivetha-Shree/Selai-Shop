import { CommonModule } from '@angular/common';

import {
  Component,
  HostListener,
  OnInit
} from '@angular/core';


interface Product {
  name: string;
  category: string;
  price: number;
  image: string;
  tag?: string;
}


@Component({
  imports: [CommonModule],
  selector: 'app-first-home',
  standalone: true,
  styleUrl: './first-home.scss',
  templateUrl: './first-home.html',
})


export class FirstHome implements OnInit {

  isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  products: Product[] = [
    {
      name: 'Classic Silk Saree',
      category: 'Traditional Collection',
      price: 3499,
      image: '/saree3.jpg',
      tag: 'BEST SELLER'
    },
    {
      name: 'Elegant Cotton Saree',
      category: 'Everyday Collection',
      price: 1899,
      image: '/saree2.jpg'
    },
    {
      name: 'Bridal Silk Saree',
      category: 'Wedding Collection',
      price: 5999,
      image: '/saree8.jpg',
      tag: 'POPULAR'
    },
    {
      name: 'Designer Saree',
      category: 'Premium Collection',
      price: 4299,
      image: '/saree4.jpg'
    },
    {
      name: 'Banarasi Silk Saree',
      category: 'Exclusive Collection',
      price: 4999,
      image: '/saree5.jpg'
    },
    {
      name: 'Premium Party Wear',
      category: 'Designer Collection',
      price: 3799,
      image: '/saree6.jpg'
    }
  ];

  currentIndex = 0;

  visibleCards = 4;

  translateX = 0;

  cardWidth = 0;

  gap = 20;

  ngOnInit(): void {
    this.updateVisibleCards();
  }

  get maxIndex(): number {
    return Math.max(
      0,
      this.products.length - this.visibleCards
    );
  }

  get progressPercentage(): number {
    return ((this.currentIndex + 1) / (this.maxIndex + 1)) * 100;
  }

  moveProducts(direction: number): void {

    this.currentIndex += direction;

    this.currentIndex = Math.max(
      0,
      Math.min(this.currentIndex, this.maxIndex)
    );

    this.updatePosition();
  }

  updateVisibleCards(): void {

    const width = window.innerWidth;

    if (width <= 600) {
      this.visibleCards = 2;
    } else if (width <= 1000) {
      this.visibleCards = 3;
    } else {
      this.visibleCards = 4;
    }

    this.updatePosition();
  }

  updatePosition(): void {

    const viewport = document.querySelector(
      '.product-viewport'
    ) as HTMLElement | null;

    if (!viewport) return;

    const viewportWidth = viewport.clientWidth;

    const gap = window.innerWidth <= 600 ? 12 : 20;

    this.gap = gap;

    this.cardWidth =
      (viewportWidth - gap * (this.visibleCards - 1))
      / this.visibleCards;

    this.translateX =
      this.currentIndex * (this.cardWidth + gap);
  }

  @HostListener('window:resize')
  onResize(): void {
    this.currentIndex = 0;
    this.updateVisibleCards();
  }


  menuItems: string[] = [
    'Home',
    'About',
    'Collections',
    'Contact'
  ];

  isMenuOpen: boolean = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }

}