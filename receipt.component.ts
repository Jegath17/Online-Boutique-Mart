import { Component } from '@angular/core';
import { jsPDF } from 'jspdf';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-receipt',
  standalone:false,
  templateUrl: './receipt.component.html',
  styleUrls: ['./receipt.component.css']
})
export class ReceiptComponent {
  uname: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  quantity: number;
  totalAmount: number;
  estimatedDeliveryDate: string;

  constructor(private http: HttpClient) {
    
    this.uname = localStorage.getItem('uname');
    this.email = localStorage.getItem('email');
    this.phone = localStorage.getItem('phone');
    this.address = localStorage.getItem('address');
    this.quantity = parseInt(localStorage.getItem('quantity') || '0', 10);
    this.totalAmount = parseFloat(localStorage.getItem('totalAmount') || '0');

    const today = new Date();
    today.setDate(today.getDate() + 7);
    this.estimatedDeliveryDate = today.toLocaleDateString();
  }

  downloadReceipt() {
    const doc = new jsPDF();

    
    const logoUrl = '/images/logo1.jpg'; 
    const img = new Image();
    img.src = logoUrl;

    img.onload = () => {
        
        doc.addImage(img, 'JPEG', 20, 10, 40, 40); 

        
        const margin = 10;
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        doc.rect(margin, margin, pageWidth - 2 * margin, pageHeight - 2 * margin); 

        
        doc.text('                    ***** VELVET HALO BOUTIQUE MART ***** ', 20, 60);
        doc.text('                                          !!!   Receipt   !!!', 20, 80);
        doc.text(`Username: ${this.uname}`, 20, 100);
        doc.text(`Email: ${this.email}`, 20, 120);
        doc.text(`Phone: ${this.phone}`, 20, 140);
        doc.text(`Shipping Address: ${this.address}`, 20, 160);
        doc.text(`Quantity: ${this.quantity}`, 20, 180);
        doc.text(`Total Amount: $${this.totalAmount.toFixed(2)}`, 20, 200);
        doc.text(`Estimated Delivery Date: ${this.estimatedDeliveryDate}`, 20, 220);
        doc.text('                                Thank you Visit Again!!! ', 20, 250);

        
        doc.save('receipt.pdf');
        
        
        const purchaseDate = new Date().toISOString(); 
        const receiptData = {
            uname: this.uname,
            email: this.email,
            phone: this.phone,
            address: this.address,
            quantity: this.quantity,
            totalAmount: this.totalAmount,
            purchaseDate: purchaseDate
        };

        this.http.post('http://localhost:5000/api/receipts', receiptData).subscribe({
            next: (response: any) => {
                console.log('Receipt saved:', response.msg);
            },
            error: (error) => {
                console.error('Error saving receipt:', error);
            }
        });
    };

    img.onerror = (error) => {
        console.error('Error loading logo image:', error);
    };
}
gotohome()
{
  window.location.href = '/Mainfront';
}
}
