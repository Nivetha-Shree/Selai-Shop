
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
}

interface Slide {
  main: string;
  left: string;
  right: string;
}

@Component({
  selector: 'app-fifth-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './fifth-home.html',
  styleUrl: './fifth-home.scss'
})
export class FifthHome implements OnInit, OnDestroy {

  menuOpen = false;
  searchOpen = false;
  searchTerm = '';

  cartCount = 0;
  wishlist: number[] = [];

  email = '';
  newsletterMessage = '';

  currentSlide = 0;
  private carouselTimer?: ReturnType<typeof setInterval>;

  slides: Slide[] = [
    {
      main: 'saree-model.jpg',
      left: 'saree8.jpg',
      right: 'saree2.jpg'
    },
    {
      main: 'saree2.jpg',
      left: 'saree-model.jpg',
      right: 'saree3.jpg'
    },
    {
      main: 'saree3.jpg',
      left: 'saree2.jpg',
      right: 'saree4.jpg'
    },
    {
      main: 'saree4.jpg',
      left: 'saree3.jpg',
      right: 'saree5.jpg'
    },
    {
      main: 'saree5.jpg',
      left: 'saree4.jpg',
      right: 'saree6.jpg'
    },
    {
      main: 'saree6.jpg',
      left: 'saree5.jpg',
      right: 'saree-model.jpg'
    }
  ];

  get mainImage(): string {
    return this.slides[this.currentSlide].main;
  }

  get leftImage(): string {
    return this.slides[this.currentSlide].left;
  }

  get rightImage(): string {
    return this.slides[this.currentSlide].right;
  }

  categories = [
    {
      name: 'Kanchipuram Silk',
      subtitle: 'The timeless classic',
      image: 'saree7.jpg'
    },
    {
      name: 'Banarasi',
      subtitle: 'A royal tradition',
      image: 'saree8.jpg'
    },
    {
      name: 'Soft Silk',
      subtitle: 'Effortless elegance',
      image: 'saree3.jpg'
    },
    {
      name: 'Cotton Sarees',
      subtitle: 'Grace in simplicity',
      image: 'saree5.jpg'
    }
  ];

  products: Product[] = [
    {
      id: 1,
      name: 'Royal Purple Kanchipuram',
      category: 'KANCHIPURAM SILK',
      price: 18500,
      image: 'saree.jpg',
      badge: 'NEW ARRIVAL'
    },
    {
      id: 2,
      name: 'Emerald Heritage Silk',
      category: 'PURE SILK',
      price: 22000,
      image: 'saree2.jpg',
      badge: 'JUST IN'
    },
    {
      id: 3,
      name: 'Golden Zari Banarasi',
      category: 'BANARASI',
      price: 16500,
      image: 'saree3.jpg'
    },
    {
      id: 4,
      name: 'Rose Pink Soft Silk',
      category: 'SOFT SILK',
      price: 9500,
      image: 'saree4.jpg'
    }
  ];

  bestsellers: Product[] = [
    {
      id: 5,
      name: 'Traditional Maroon Silk',
      category: 'KANCHIPURAM SILK',
      price: 19500,
      image: 'saree3.jpg'
    },
    {
      id: 6,
      name: 'Peacock Blue Zari',
      category: 'PURE SILK',
      price: 17500,
      image: 'saree4.jpg'
    },
    {
      id: 7,
      name: 'Mustard Gold Elegance',
      category: 'BANARASI',
      price: 14500,
      image: 'saree5.jpg'
    },
    {
      id: 8,
      name: 'Classic Green Cotton',
      category: 'COTTON',
      price: 4500,
      image: 'saree3.jpg'
    }
  ];

  testimonials = [
    {
      name: 'Priya S.',
      text: 'The detailing and craftsmanship are absolutely beautiful. It felt special from the moment I opened the package.'
    },
    {
      name: 'Ananya R.',
      text: 'A beautiful collection with lovely traditional designs. The saree was exactly what I wanted for my special occasion.'
    },
    {
      name: 'Meera K.',
      text: 'Elegant, timeless and beautifully presented. I would happily shop here again.'
    }
  ];

  get filteredProducts(): Product[] {
    const query = this.searchTerm.trim().toLowerCase();

    if (!query) {
      return this.products;
    }

    return this.products.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  }

  ngOnInit(): void {
    this.startCarousel();
  }

  startCarousel(): void {
    this.stopCarousel();

    this.carouselTimer = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopCarousel(): void {
    if (this.carouselTimer) {
      clearInterval(this.carouselTimer);
      this.carouselTimer = undefined;
    }
  }

  nextSlide(): void {
    this.currentSlide =
      (this.currentSlide + 1) % this.slides.length;
  }

  changeSlide(index: number): void {
    this.currentSlide = index;
    this.startCarousel();
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  toggleSearch(): void {
    this.searchOpen = !this.searchOpen;

    if (!this.searchOpen) {
      this.searchTerm = '';
    }
  }

  addToCart(product: Product): void {
    this.cartCount++;
    alert(`${product.name} added to your shopping bag!`);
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

  subscribe(event: Event): void {
    event.preventDefault();

    if (!this.email.trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
      this.newsletterMessage = 'Please enter a valid email address.';
      return;
    }

    this.newsletterMessage =
      'Thank you for joining our world of timeless elegance!';

    this.email = '';
  }

  ngOnDestroy(): void {
    this.stopCarousel();
  }
}
