import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  color: string;
  size: string;
  images: string;
  category: string;
}

interface CartItem {
  dress: Product;
  quantity: number;
}

@Component({
  selector: 'app-all',
  standalone: false,
  templateUrl: './all.component.html',
  styleUrls: ['./all.component.css']
})
export class AllComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedDress: Product | null = null;
  cartCount: number = 0;
  searchTerm: string = '';
  selectedCategory: string = 'All';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.getProducts();
    const storedCount = sessionStorage.getItem('cartCount');
    this.cartCount = storedCount ? parseInt(storedCount) : 0;
  }

  getProducts() {
    this.http.get<Product[]>('http://localhost:5000/api/dresses').subscribe({
      next: (dresses) => {
        this.products = dresses.map(dress => {
          
          return {
            id: dress.id,
            name: dress.name,
            price: dress.price,
            color: dress.color,
            size: dress.size,
            stock: dress.stock,
            category: dress.category,
            images: dress.images,
          };
        }).filter(dress => dress !== null) as Product[];
        this.filterProducts();
      },
      error: (error) => {
        console.error('Error fetching dresses:', error);
      }
    });
  }

  filterProducts() {
    this.filteredProducts = this.products.filter(product => {
      const matchesCategory = this.selectedCategory === 'All' || product.category === this.selectedCategory;
      const matchesSearch = product.name && product.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }

  closeModal() {
    this.selectedDress = null;
  }

  addToCart(dress: Product) {
    try {
      const cartItem = sessionStorage.getItem('cart');
      const existingCart: CartItem[] = cartItem ? JSON.parse(cartItem) : [];

      const existingItem = existingCart.find(item => item.dress.id === dress.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        existingCart.push({ dress, quantity: 1 });
      }

      sessionStorage.setItem('cart', JSON.stringify(existingCart));
      this.cartCount = existingCart.length;
      sessionStorage.setItem('cartCount', this.cartCount.toString());
    } catch (error) {
      console.error("Error updating cart:", error);
    }
  }

  resizeImage(target: EventTarget | null, scale: number) {
    if (target instanceof HTMLImageElement) {
      target.style.transform = `scale(${scale})`;
      target.style.transition = 'transform 0.3s';
    }
  }

  back()
  {
    this.router.navigate(['/Mainfront']);
  }

  navigateToPayment(amount: number) {
    window.location.href = `payment?amount=${amount}`;
  }

  navigateToCart() {
    this.router.navigate(['/addcart']);
  }


  searchProducts() {
    this.filterProducts();
  }

  orderNow(dress: Product) {
    const quantity = prompt("Enter quantity:", "1");
    if (quantity !== null && !isNaN(Number(quantity)) && Number(quantity) > 0) {
      const totalAmount = dress.price * Number(quantity);
      this.navigateToPayment(totalAmount);
    } else {
      alert("Please enter a valid quantity.");
    }
  }

  setCategory(category: string) {
    this.selectedCategory = category;
    this.filterProducts();
  }
  deleteDress(id: string) {
    this.http.delete(`http://localhost:5000/api/dresses/${id}`)
        .subscribe({
            next: (response) => {
                console.log('Dress deleted:', response);
                this.getProducts(); // Refresh the product list after deletion
            },
            error: (error) => {
                console.error('Error deleting dress:', error);
                alert('Failed to delete dress. Please try again.');
            }
        });
}

} 