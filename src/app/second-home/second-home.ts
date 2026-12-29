import { Component } from '@angular/core';

interface Saree {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  tag?: string;
}

@Component({
  imports: [],
  selector: 'app-second-home',
  styleUrl: './second-home.scss',
  templateUrl: './second-home.html',
  standalone: true,
})
export class SecondHome {
  activeCategory = 'All';
  cartCount = 0;
  menuOpen = false;
  wishlist: number[] = [];

  categories = ['All', 'Handloom', 'Silk', 'Chanderi', 'Festive'];

  sarees: Saree[] = [
    {
      id: 1,
      name: 'The Neelam Saree',
      description: 'Handwoven cotton silk · Indigo',
      price: 8400,
      category: 'Handloom',
      tag: 'MOST LOVED',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=85'
    },
    {
      id: 2,
      name: 'A Quiet Bloom',
      description: 'Chanderi silk · Floral details',
      price: 9600,
      category: 'Chanderi',
      image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900&q=85'
    },
    {
      id: 3,
      name: 'Temple Gold',
      description: 'Pure silk · Zari border',
      price: 14500,
      category: 'Silk',
      tag: 'NEW ARRIVAL',
      image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e0?w=900&q=85'
    },
    {
      id: 4,
      name: 'The Evening Raga',
      description: 'Soft silk · Deep blue',
      price: 11200,
      category: 'Festive',
      image: 'https://images.unsplash.com/photo-1610030469668-8e9f641aaf20?w=900&q=85'
    },
    {
      id: 5,
      name: 'Malli Poo',
      description: 'Handloom cotton · Ivory',
      price: 7200,
      category: 'Handloom',
      tag: 'HANDPICKED',
      image: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=900&q=85'
    },
    {
      id: 6,
      name: 'The Sandal Edit',
      description: 'Chanderi silk · Subtle zari',
      price: 10800,
      category: 'Chanderi',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=85'
    }
  ];

  get filteredSarees(): Saree[] {
    if (this.activeCategory === 'All') {
      return this.sarees;
    }

    return this.sarees.filter(
      saree => saree.category === this.activeCategory
    );
  }

  setCategory(category: string): void {
    this.activeCategory = category;
  }

  toggleWishlist(id: number): void {
    this.wishlist = this.wishlist.includes(id)
      ? this.wishlist.filter(item => item !== id)
      : [...this.wishlist, id];
  }

  isWishlisted(id: number): boolean {
    return this.wishlist.includes(id);
  }

  addToBag(): void {
    this.cartCount++;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}
