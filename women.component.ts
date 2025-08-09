import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  img: string;
}

interface CartItem {
  dress: Product;
  quantity: number;
}



@Component({
  selector: 'app-women',
  standalone: false,
  templateUrl: './women.component.html',
  styleUrls: ['./women.component.css']
})
export class WomenComponent {
  products: Product[] = [
    { id: 1, name: "Women's Saree", price: 3999, stock: 20, img: '../images/img3.jpeg' },
    { id: 2, name: "Women's Saree", price: 4999, stock: 20, img: '../images/1saree.jpg' },
    { id: 3, name: "Women's Saree", price: 3999, stock: 20, img: '../images/2saree.jpg' },
    { id: 4, name: "Women's Saree", price: 3999, stock: 20, img: '../images/saree18.png' },
    { id: 5, name: "Women's Saree", price: 4999, stock: 20, img: '../images/saree19.png' },
    { id: 6, name: "Women's Saree", price: 3999, stock: 20, img: '../images/saree 20.png' },
    { id: 7, name: "Women's Saree", price: 2999, stock: 20, img: '../images/3saree.jpg' },
    { id: 8, name: "Women's Saree", price: 1999, stock: 20, img: '../images/6saree.jpg' },
    { id: 9, name: "Women's Saree", price: 4999, stock: 20, img: '../images/7saree.jpg' },
    { id: 10, name: "Women's Saree", price: 4599, stock: 20, img: '../images/9saree.jpg' },
    { id: 11, name: "Women's Saree", price: 1599, stock: 20, img: '../images/10saree.png' },
    { id: 12, name: "Women's Saree", price: 3999, stock: 20, img: '../images/11saree.jpg' },
    { id: 13, name: "Women's Kurtis", price: 499, stock: 15, img: '../images/1.jpg' },
    { id: 14, name: "Women's Kurtis", price: 699, stock: 15, img: '../images/2.jpg' },
    { id: 15, name: "Women's Kurtis", price: 599, stock: 15, img: '../images/4.jpeg' },
    { id: 16, name: "Women's Kurtis", price: 699, stock: 15, img: '../images/5.jpeg' },
    { id: 17, name: "Women's Lehanga", price: 2699, stock: 15, img: '../images/1lehanga.jpeg' },
    { id: 18, name: "Women's Lehanga", price: 4599, stock: 15, img: '../images/2lehanga.jpg' },
    { id: 19, name: "Women's Lehanga", price: 4999, stock: 15, img: '../images/3lehanga.jpg' },
    { id: 20, name: "Women's Lehanga", price: 3699, stock: 15, img: '../images/4lehanga.jpg' },
    { id: 21, name: "Women's Lehanga", price: 3999, stock: 15, img: '../images/8lehanga.jpg' },
    { id: 22, name: "Women's Lehanga", price: 6499, stock: 15, img: '../images/9lehanga.jpeg' },
    { id: 23, name: "Women's Kurtis", price: 699, stock: 10, img: '../images/img4.jpg' },
    { id: 24, name: "Women's Chudithar", price: 799, stock: 10, img: '../images/img41.jpg' },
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
        this.navigateToCheckout(dress, Number(quantity));
    } else {
        alert("Please enter a valid quantity.");
    }
}

navigateToCheckout(dress: Product, quantity: number) {
    const params = new URLSearchParams({
        id: dress.id.toString(),
        name: dress.name,
        price: dress.price.toString()
    });
    window.location.href = `/checkout?${params.toString()}`; // Navigate to checkout with parameters
}

  navigateToPayment(amount: number | null = null) {
   
      window.location.href = 'addcart'; // Navigate to the addcart.html page
    
  }
  navigatePayment(amount: number | null = null) {
    
      window.location.href = 'addcart'; // Navigate to the addcart.html page
    
  }

  addToCart(dress: Product) {
    try {
      const cartItem = sessionStorage.getItem('cart');
      const existingCart: CartItem[] = cartItem ? JSON.parse(cartItem) : [];

      // Check if the item already exists in the cart
      const existingItem = existingCart.find(item => item.dress.id === dress.id);

      if (existingItem) {
        // If it exists, increase the quantity
        existingItem.quantity += 1;
      } else {
        // If it doesn't exist, add it to the cart with quantity 1
        existingCart.push({ dress, quantity: 1 });
      }

      // Update the session storage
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









