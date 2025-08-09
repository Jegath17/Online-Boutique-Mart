import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-transaction-history',
  standalone: false,
  templateUrl: './transaction-history.component.html',
  styleUrls: ['./transaction-history.component.css']
})
export class TransactionHistoryComponent implements OnInit {
  uname: string | null = '';
  transactions: any[] = [];
  dynamicText: string = "Welcome to Velvet Halo Boutique!";
  

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    

    this.uname = localStorage.getItem('uname');
    this.fetchTransactionHistory();
  }

  logout() {
    sessionStorage.removeItem('uname');
    this.router.navigate(['']);
  }

  fetchTransactionHistory() {
    if (this.uname) {
      this.http.get(`http://localhost:5000/api/receipts?uname=${this.uname}`).subscribe({
        next: (response: any) => {
          this.transactions = response; 
        },
        error: (error) => {
          console.error('Error fetching transaction history:', error);
        }
      });
    }
  }
}
