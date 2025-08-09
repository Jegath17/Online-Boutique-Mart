import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  images: string;
}

interface CartItem {
  dress: Product;
  quantity: number;
}

@Component({
  selector: 'app-addcart',
  standalone: false,
  templateUrl: './addcart.component.html',
  styleUrls: ['./addcart.component.css']
})
export class AddcartComponent {
  cartItems: CartItem[] = [];

  constructor(private router: Router) {
    this.loadCartItems();
  }

  loadCartItems() {
    const cart = JSON.parse(sessionStorage.getItem('cart') || '[]');
    this.cartItems = cart;
  }
  back()
  {
    this.router.navigate(['/all']);
  }


  proceedToPayment(cartItem: CartItem) {
    const totalAmount = cartItem.dress.price * cartItem.quantity;
    alert(`Proceeding to payment for item: ${cartItem.dress.name} with total amount: $${totalAmount}`);
    
    window.location.href = `payment?id=${cartItem.dress.id}&amount=${totalAmount}`;
  }

  checkout() {
    alert('Proceeding to checkout!');
  }
}
