import { Component } from '@angular/core';

interface Saree {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  tag?: string;
}

@Component({
  imports: [],
  selector: 'app-first-home',
  styleUrl: './first-home.scss',
  templateUrl: './first-home.html',
})
export class FirstHome {
  mobileMenuOpen = false;
  activeCategory = 'All';
  wishlist: number[] = [];
  cartCount = 0;

  categories = [
    'All',
    'Kanjivaram',
    'Banarasi',
    'Soft Silk',
    'Organza'
  ];

  products: Saree[] = [
    {
      id: 1,
      name: 'The Golden Hour',
      category: 'Kanjivaram',
      price: 12500,
      tag: 'BESTSELLER',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=85'
    },
    {
      id: 2,
      name: 'Royal Blue Dreams',
      category: 'Banarasi',
      price: 9800,
      tag: 'NEW ARRIVAL',
      image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900&q=85'
    },
    {
      id: 3,
      name: 'The Ivory Story',
      category: 'Organza',
      price: 7500,
      image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e0?w=900&q=85'
    },
    {
      id: 4,
      name: 'Midnight Heritage',
      category: 'Soft Silk',
      price: 11200,
      image: 'https://images.unsplash.com/photo-1610189012906-4c8e4e6f2f6b?w=900&q=85'
    },
    {
      id: 5,
      name: 'A Touch of Tradition',
      category: 'Kanjivaram',
      price: 14500,
      image: 'https://images.unsplash.com/photo-1610030469668-8e9f641aaf20?w=900&q=85'
    },
    {
      id: 6,
      name: 'The Festive Muse',
      category: 'Banarasi',
      price: 8900,
      image: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=900&q=85'
    }
  ];

  get filteredProducts(): Saree[] {
    if (this.activeCategory === 'All') {
      return this.products;
    }

    return this.products.filter(
      product => product.category === this.activeCategory
    );
  }

  selectCategory(category: string): void {
    this.activeCategory = category;
  }

  toggleWishlist(id: number): void {
    if (this.wishlist.includes(id)) {
      this.wishlist = this.wishlist.filter(item => item !== id);
    } else {
      this.wishlist = [...this.wishlist, id];
    }
  }

  isWishlisted(id: number): boolean {
    return this.wishlist.includes(id);
  }

  addToBag(): void {
    this.cartCount++;
  }

  toggleMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMenu(): void {
    this.mobileMenuOpen = false;
  }
}