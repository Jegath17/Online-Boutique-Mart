import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  img: string;
}

@Component({
  selector: 'app-kids',
  standalone: false,
  templateUrl: './kids.component.html',
  styleUrls: ['./kids.component.css']
})
export class KidsComponent {
  products: Product[] = [
    { id: 1, name: "Kids' Jeans", price: 499, stock: 20, img: '../images/img7.png' },
    { id: 2, name: "Kids' Jeans", price: 699, stock: 20, img: '../images/1kid.jpeg' },
    { id: 3, name: "Kids' Jeans", price: 499, stock: 12, img: '../images/2kid.jpeg' },
    { id: 4, name: "Kids' Jeans", price: 299, stock: 20, img: '../images/3kid.jpeg' },
    { id: 5,name: "Kids' T-Shirt", price: 499, stock: 20, img: '../images/4kid.jpeg' },
    { id: 6, name: "Kids' T-Shirt", price: 599, stock: 20, img: '../images/6kid.jpeg'},
    { id: 7, name: "Kids' T-Shirt", price: 499, stock: 20, img: '../images/img6.png' },
    { id: 8,  name: "Kids' Frock", price: 799, stock: 10, img: '../images/1frock.jpeg'},
    { id: 9,name: "Kids' Frock", price: 499, stock: 20, img: '../images/2frock.jpeg' },
    { id: 10, name: "Kids' Frock", price: 469, stock: 20, img: '../images/3frock.jpeg' },
    { id: 11, name: "Kids' Frock", price: 469, stock: 20, img: '../images/7frock.jpeg' },
    { id: 12,  name: "Kids' Frock", price: 469, stock: 20, img: '../images/7kid.jpg'},
    { id: 13, name: "Kids' Frock", price: 679, stock: 10, img: '../images/8kid.jpg' },
    { id: 14, name: "Kids'Frock", price: 999, stock: 20, img: '../images/9kid.jpg' },
    { id: 15, name: "Kids' Frock", price: 899, stock: 20, img: '../images/10kid.jpeg' },
    { id: 16, name: "Kids' Frock", price: 699, stock: 15, img: '../images/11kid.jpg' },
    { id: 17, name: "Kids' Frock", price: 2699, stock: 15, img: '../images/12frock.jpeg' },
   
  ];

  selectedDress: Product | null = null;
  cartCount: number = 0;

  showDetails(dress: Product) {
    this.selectedDress = dress;
  }

  closeModal() {
    this.selectedDress = null;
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

  navigateToPayment(amount: number) {
    window.location.href = `payment?amount=${amount}`;
  }

  addToCart(dress: Product) {
    try {
        const cartItem = sessionStorage.getItem('cart');
        const existingCart = cartItem ? JSON.parse(cartItem) : []; // Check for null before parsing
        existingCart.push(dress);
        sessionStorage.setItem('cart', JSON.stringify(existingCart));
        this.cartCount = existingCart.length; // Update cartCount based on the cart length
        sessionStorage.setItem('cartCount', this.cartCount.toString());
    } catch (error) {
        console.error("Error updating cart:", error);
    }
}


  resizeImage(target: EventTarget | null, scale: number) {
    if (target instanceof HTMLImageElement) {
      target.style.transform = `scale(${scale})`;
      target.style.transition = 'transform 0.3s'; // Smooth transition
    }
  }

  searchProducts() {
    // Implement search logic here
    alert("Search functionality not implemented yet.");
  }

  ngOnInit() {
    const storedCount = sessionStorage.getItem('cartCount');
    this.cartCount = storedCount ? parseInt(storedCount) : 0;
  }
}
