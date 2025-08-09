import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DressService } from '../dress.service';

@Component({
  selector: 'app-payment',
  standalone: false,
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent {
  amount: number = 0;
  selectedDressId: string | null = null; 
  quantity: number = 1; 
  totalAmount: number = 0; 

  constructor(private http: HttpClient) {}

  ngOnInit() {
    const params = new URLSearchParams(window.location.search);
    this.amount = parseFloat(params.get('amount') || '0');
    this.selectedDressId = params.get('id');
    this.updateTotalAmount(); 
  }

  increaseQuantity() {
    this.quantity++; 
    this.updateTotalAmount(); 
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--; 
      this.updateTotalAmount(); 
    }
  }

  updateTotalAmount() {
    this.totalAmount = this.amount * this.quantity; 
  }

  async processPayment() {
    const cardNumber = (document.getElementById("cardNumber") as HTMLInputElement).value;
    const cardholderName = (document.getElementById("cardholderName") as HTMLInputElement).value;
    const expiryDate = (document.getElementById("expiryDate") as HTMLInputElement).value;
    const cvv = (document.getElementById("cvv") as HTMLInputElement).value;

    if (!cardNumber || !cardholderName || !expiryDate || !cvv || !this.amount || !this.selectedDressId || this.quantity < 1) {
        alert("Please fill in all the fields.");
        return;
    }

    try {
        const progressBar = document.getElementById("progressBar") as HTMLElement;
        const progressText = document.getElementById("progressText") as HTMLElement;
        const progressContainer = document.getElementById("progressContainer") as HTMLElement;

        progressContainer.style.display = 'block';
        let width = 0;
        const interval = setInterval(() => {
            width++;
            progressBar.style.width = width + '%';
            progressText.innerHTML = `Processing... ${width}%`;

            if (width >= 100) {
                clearInterval(interval);
                progressText.innerHTML = "Payment Successful! Redirecting...";

                const paymentDetails = {
                    cardNumber,
                    cardholderName,
                    expiryDate,
                    cvv,
                    amount: this.totalAmount,
                    dressId: this.selectedDressId,
                    quantity: this.quantity 
                };
                localStorage.setItem('quantity', this.quantity.toString());
                localStorage.setItem('totalAmount', this.totalAmount.toString());

                this.http.post('http://localhost:5000/payment', paymentDetails)
                    .subscribe({
                        next: (response) => {
                            console.log(response);
                            setTimeout(() => {
                                window.location.href = "/pay-success"; 
                            }, 2000);
                        },
                        error: (error) => {
                            console.error("Error saving payment details:", error);
                            alert("An error occurred while saving payment details. Please try again.");
                        }
                    });
            }
        }, 50);
    } catch (error) {
        console.error("Payment processing error:", error);
        alert("An error occurred while processing your payment. Please try again.");
    }
}
}