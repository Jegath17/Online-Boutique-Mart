import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  img: string;
}

@Component({
  selector: 'app-men',
  standalone: false,
  templateUrl: './men.component.html',
  styleUrls: ['./men.component.css']
})
export class MenComponent {
  products: Product[] = [
    { id: 1, name: "Men's Shirt", price: 499, stock: 20, img: '../images/1shirt.jpeg' },
    { id: 2, name: "Men's Shirt", price: 699, stock: 20, img: '../images/2shirt.jpeg' },
    { id: 3, name: "Men's Shirt", price: 499, stock: 12, img: '../images/3shirt.jpeg' },
    { id: 4, name: "Men's Shirt", price: 299, stock: 20, img: '../images/4shirt.jpg' },
    { id: 5,name: "Men's Shirt", price: 499, stock: 20, img: '../images/6shirt.jpg' },
    { id: 6, name: "Men's Shirt", price: 599, stock: 20, img: '../images/7shirt.jpeg'},
    { id: 8,  name: "Men's Shirt", price: 799, stock: 10, img: '../images/9shirt.jpeg'},
    { id: 9,name: "Men's T-Shirt", price: 499, stock: 20, img: '../images/img1.jpg' },
    { id: 10, name: "Men's T-Shirt", price: 469, stock: 20, img: '../images/1tshirt.jpg' },
    { id: 11, name: "Men's T-Shirt", price: 469, stock: 20, img: '../images/3tshirt.jpg' },
    { id: 12,  name: "Men's T-Shirt", price: 469, stock: 20, img: '../images/4tshirt.jpeg'},
    { id: 13, name: "Men's T-Shirt", price: 679, stock: 10, img: '../images/6tshirt.jpeg' },
    { id: 14, name: "Men's T-Shirt", price: 999, stock: 20, img: '../images/9tshirt.jpeg' },
    { id: 15, name: "Men's T-Shirt", price: 899, stock: 20, img: '../images/10tshirt.jpeg' },
    { id: 16, name: "Men's Jeans Pant", price: 699, stock: 15, img: '../images/img2.jpg' },
    { id: 17, name: "Velcro Veshti shirt", price: 2699, stock: 15, img: '../images/1veshti.jpeg' },
    { id: 18,  name: "Velcro Veshti shirt", price: 2699, stock: 15, img: '../images/2veshti.jpeg' },
    { id: 19, name: "Velcro Veshti shirt", price: 2699, stock: 15, img: '../images/3veshti.jpeg' },
  ];

  selectedDress: Product | null = null;
  cartCount: number = 0;

  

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
        const existingCart = cartItem ? JSON.parse(cartItem) : []; 
        existingCart.push(dress);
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
  

  searchProducts() {
 
    alert("Search functionality not implemented yet.");
  }
  showDetails(dress: Product) {
    console.log('Dress selected:', dress);
    this.selectedDress = dress;
}
  ngOnInit() {
    const storedCount = sessionStorage.getItem('cartCount');
    this.cartCount = storedCount ? parseInt(storedCount) : 0;
  }
}
