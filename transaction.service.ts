import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private apiUrl = 'http://localhost:5000/api/receipts'; 

  constructor(private http: HttpClient) {}

  getTransactions(uname: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?uname=${encodeURIComponent(uname)}`);
  }

  searchTransactionsByName(uname: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?uname=${encodeURIComponent(uname)}`);
  }
}
